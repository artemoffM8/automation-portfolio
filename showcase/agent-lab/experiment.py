"""Small public exercise in comparing two fictional agents. Standard library only."""
import argparse
import json
from dataclasses import dataclass, replace
from typing import Optional


@dataclass(frozen=True)
class Trial:
    task: str
    agent: str
    passed: Optional[bool]
    cents: Optional[int]


def examples():
    # The first six tasks are shared. The rest deliberately skew the task mix.
    results = [(1, 1), (1, 0), (0, 1), (0, 1), (1, 1), (0, 0),
               (1, None), (1, None), (1, None), (1, None), (None, 0)]
    return [Trial(f"T{i:02}", agent, bool(flag), 10 + i + extra)
            for i, pair in enumerate(results, 1)
            for agent, flag, extra in zip(("A", "B"), pair, (0, 2))
            if flag is not None]


def compare(trials, paired=True):
    """Match exact task IDs. A missing verdict never counts as a failure."""
    runs = {}
    for trial in trials:
        if not isinstance(trial.task, str) or not trial.task.strip() or trial.agent not in ("A", "B"):
            raise ValueError("Expected a task and agent A or B")
        if trial.passed is not None and type(trial.passed) is not bool:
            raise ValueError("Verdict must be boolean or absent")
        if trial.cents is not None and (type(trial.cents) is not int or trial.cents < 0):
            raise ValueError("Cost must be nonnegative integer cents or absent")
        task = runs.setdefault(trial.task, {})
        if trial.agent in task:
            raise ValueError("Duplicate observation for the same task and agent")
        task[trial.agent] = trial

    table = []
    buckets = {"A": [], "B": []}
    for task, pair in sorted(runs.items()):
        complete = len(pair) == 2 and all(t.passed is not None for t in pair.values())
        row = {"task": task}
        for agent in buckets:
            run = pair.get(agent)
            status = "absent"
            if run is not None:
                if run.passed is None:
                    status = "unknown"
                else:
                    status = "pass" if run.passed else "fail"
                    if complete or not paired:
                        buckets[agent].append(run)
                    else:
                        status = "excluded"
            row[agent] = status
        table.append(row)

    totals = {}
    for agent, bucket in buckets.items():
        wins = sum(r.passed for r in bucket)
        known = all(r.cents is not None for r in bucket)
        totals[agent] = {"wins": wins, "n": len(bucket),
                         "cents": sum(r.cents for r in bucket) if known and bucket else None}
    a, b = totals["A"], totals["B"]
    leader = None
    if a["n"] and b["n"]:
        delta = a["wins"] * b["n"] - b["wins"] * a["n"]
        leader = "A" if delta > 0 else "B" if delta < 0 else "tie"
    return {"summary": totals, "leader": leader, "rows": table}


def run(case):
    if case not in ("all", "paired", "missing", "cost"):
        raise ValueError("Unknown exercise")
    trials = examples()
    if case == "missing":
        trials = [replace(t, passed=None) if (t.task, t.agent) == ("T03", "B") else t
                  for t in trials]
    if case == "cost":
        trials = [replace(t, cents=None) if (t.task, t.agent) == ("T02", "A") else t
                  for t in trials]
    return compare(trials, paired=case != "all")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("case", choices=["all", "paired", "missing", "cost"], nargs="?", default="paired")
    print(json.dumps(run(parser.parse_args().case), indent=2))
