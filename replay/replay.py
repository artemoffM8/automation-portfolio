"""Run a reproducible delivery experiment with two disposable SQLite databases."""
import argparse
import json
from pathlib import Path
import sqlite3
import subprocess
import sys
import tempfile
from contextlib import closing
from dataclasses import dataclass

CRASH_EXIT = 73
MODES = ("append", "guarded")
CASES = ("lost_ack", "before_commit", "changed", "duplicate")
SCHEMA = """
CREATE TABLE bookings (
    id INTEGER PRIMARY KEY,
    event_id TEXT NOT NULL,
    slot TEXT NOT NULL
);
"""


@dataclass(frozen=True)
class Event:
    event_id: str
    slot: str

    def validate(self):
        for value in (self.event_id, self.slot):
            if not isinstance(value, str) or not value.strip() or len(value) > 80:
                raise ValueError("Both fields must contain 1–80 characters of text")


def initialize(path, mode):
    if mode not in MODES:
        raise ValueError("Unknown storage policy")
    with closing(sqlite3.connect(path)) as db:
        db.execute(SCHEMA)
        if mode == "guarded":
            db.execute("CREATE UNIQUE INDEX one_booking ON bookings(event_id)")


def deliver(path, event, checkpoint=None):
    """Return a decision only after committing. Each call opens its own connection."""
    event.validate()
    with closing(sqlite3.connect(path, isolation_level=None, timeout=10)) as db:
        db.execute("BEGIN IMMEDIATE")
        try:
            insert = db.execute(
                "INSERT INTO bookings(event_id, slot) VALUES (?, ?) ON CONFLICT DO NOTHING",
                (event.event_id, event.slot),
            )
            if insert.rowcount == 1:
                result = "created"
            else:
                stored, = db.execute(
                    "SELECT slot FROM bookings WHERE event_id = ?", (event.event_id,)
                ).fetchone()
                result = "replayed" if stored == event.slot else "conflict"
            if checkpoint:
                checkpoint("before_commit")
            db.commit()
        except BaseException:
            db.rollback()
            raise
        if checkpoint:
            checkpoint("lost_ack")
        return result


def snapshot(path):
    with closing(sqlite3.connect(path)) as db:
        return [row[0] for row in db.execute("SELECT slot FROM bookings ORDER BY id")]


def interrupted_delivery(path, event, stop_at):
    """Only the disposable child exits abruptly. Its parent reopens SQLite."""
    code = """
import os, sys
from replay import CRASH_EXIT, Event, deliver
def interrupt(point):
    if point == sys.argv[4]:
        os._exit(CRASH_EXIT)
deliver(sys.argv[1], Event(sys.argv[2], sys.argv[3]), interrupt)
"""
    child = subprocess.run(
        [sys.executable, "-B", "-c", code, str(Path(path).resolve()),
         event.event_id, event.slot, stop_at],
        cwd=Path(__file__).resolve().parent, timeout=15, check=False,
    )
    if child.returncode != CRASH_EXIT:
        raise RuntimeError(f"Child missed checkpoint, exit status {child.returncode}")


def experiment(case, attempts):
    if case not in CASES or not 2 <= attempts <= 100:
        raise ValueError("Choose a known scenario and 2–100 deliveries")
    results = {}
    with tempfile.TemporaryDirectory() as root:
        for mode in MODES:
            path = Path(root) / (mode + ".sqlite")
            initialize(path, mode)
            trace = []
            for i in range(attempts):
                slot = "14:30" if case == "changed" and i else "10:00"
                event = Event("B-1042", slot)
                if i == 0 and case in ("before_commit", "lost_ack"):
                    interrupted_delivery(path, event, case)
                    decision = "stopped"
                else:
                    decision = deliver(path, event)
                trace.append({"result": decision, "rows": len(snapshot(path))})
            results[mode] = {"trace": trace, "slots": snapshot(path)}
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--case", choices=CASES, default="lost_ack")
    parser.add_argument("--attempts", type=int, default=100)
    parser.add_argument("--json", action="store_true", help="print the complete trace")
    args = parser.parse_args()
    if not 2 <= args.attempts <= 100:
        parser.error("--attempts must be between 2 and 100")
    result = experiment(args.case, args.attempts)
    if args.json:
        print(json.dumps({"case": args.case, "attempts": args.attempts, **result}))
    else:
        print(f"B-1042 / {args.case} / {args.attempts} deliveries")
        for mode, run in result.items():
            first, last = run["trace"][0], run["trace"][-1]
            print(f"{mode:8}  after first: {first['rows']:3}  "
                  f"final: {last['rows']:3}  last decision: {last['result']}")


if __name__ == "__main__":
    main()
