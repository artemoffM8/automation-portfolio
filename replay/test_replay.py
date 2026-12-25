"""Integration tests use real SQLite files, process exits and concurrent writers."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from tempfile import TemporaryDirectory
import threading
import unittest

from replay import Event, deliver, experiment, initialize, snapshot


class BookingTests(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.path = Path(tmp.name) / "test.sqlite"
        initialize(self.path, "guarded")
        self.first = Event("42", "10:00")

    def test_exact_repeat(self):
        self.assertEqual(deliver(self.path, self.first), "created")
        self.assertEqual(deliver(self.path, self.first), "replayed")
        self.assertEqual(snapshot(self.path), ["10:00"])

    def test_conflict_preserves_first_booking(self):
        deliver(self.path, self.first)
        self.assertEqual(deliver(self.path, Event("42", "14:30")), "conflict")
        self.assertEqual(snapshot(self.path), ["10:00"])

    def test_same_slot_with_different_ids_is_a_different_request(self):
        for key in ("42", "43"):
            self.assertEqual(deliver(self.path, Event(key, "10:00")), "created")
        self.assertEqual(len(snapshot(self.path)), 2)

    def test_invalid_input_never_writes(self):
        for bad in ("", " ", None, 7, "x" * 81):
            for event in (Event(bad, "10:00"), Event("42", bad)):
                with self.assertRaises(ValueError):
                    deliver(self.path, event)
        self.assertEqual(snapshot(self.path), [])

    def test_rollback_on_exception(self):
        def fail(_):
            raise RuntimeError("interrupted")
        with self.assertRaises(RuntimeError):
            deliver(self.path, self.first, fail)
        self.assertEqual(snapshot(self.path), [])

    def test_concurrent_redelivery(self):
        gate = threading.Barrier(12, timeout=15)

        def send(_):
            gate.wait()
            return deliver(self.path, self.first)

        with ThreadPoolExecutor(max_workers=12) as pool:
            outcomes = list(pool.map(send, range(12)))
        self.assertCountEqual(outcomes, ["created"] + ["replayed"] * 11)
        self.assertEqual(snapshot(self.path), ["10:00"])

    def test_concurrent_conflicting_slots(self):
        slots = ["10:00", "14:30"] * 4
        with ThreadPoolExecutor(max_workers=8) as pool:
            outcomes = list(pool.map(lambda s: deliver(self.path, Event("42", s)), slots))
        self.assertCountEqual(outcomes, ["created"] + ["replayed"] * 3 + ["conflict"] * 4)
        self.assertEqual(len(snapshot(self.path)), 1)


class ExperimentTests(unittest.TestCase):
    def test_lost_ack(self):
        runs = experiment("lost_ack", 100)
        self.assertEqual([x["rows"] for x in runs["append"]["trace"]], list(range(1, 101)))
        self.assertEqual([x["rows"] for x in runs["guarded"]["trace"]], [1] * 100)
        self.assertEqual(runs["guarded"]["trace"][1]["result"], "replayed")

    def test_crash_before_commit(self):
        runs = experiment("before_commit", 3)
        for key, counts in [("append", [0, 1, 2]), ("guarded", [0, 1, 1])]:
            self.assertEqual([x["rows"] for x in runs[key]["trace"]], counts)
            self.assertEqual(runs[key]["trace"][1]["result"], "created")

    def test_modified_input(self):
        runs = experiment("changed", 3)
        self.assertEqual(runs["append"]["slots"], ["10:00", "14:30", "14:30"])
        self.assertEqual(runs["guarded"]["slots"], ["10:00"])
        self.assertEqual(runs["guarded"]["trace"][-1]["result"], "conflict")

    def test_regular_duplicates(self):
        runs = experiment("duplicate", 5)
        self.assertEqual(len(runs["append"]["slots"]), 5)
        self.assertEqual(len(runs["guarded"]["slots"]), 1)

    def test_boundaries(self):
        for args in [("invalid", 2), ("duplicate", 1), ("changed", 101)]:
            with self.assertRaises(ValueError):
                experiment(*args)


if __name__ == "__main__":
    unittest.main()
