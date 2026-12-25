import unittest
from experiment import Trial, compare, examples, run


class ComparisonTests(unittest.TestCase):
    def test_change_in_task_mix_changes_leader(self):
        full, paired = run("all"), run("paired")
        self.assertEqual(full["leader"], "A")
        self.assertEqual(paired["leader"], "B")
        self.assertEqual(full["summary"]["A"], dict(wins=7, n=10, cents=155))
        self.assertEqual(full["summary"]["B"], dict(wins=4, n=7, cents=116))
        self.assertEqual(paired["summary"]["A"], dict(wins=3, n=6, cents=81))
        self.assertEqual(paired["summary"]["B"], dict(wins=4, n=6, cents=93))

    def test_missing_verdict_excludes_the_pair(self):
        r = run("missing")
        self.assertEqual(r["leader"], "tie")
        self.assertEqual(r["rows"][2], dict(task="T03", A="excluded", B="unknown"))
        for summary in r["summary"].values():
            self.assertEqual((summary["wins"], summary["n"]), (3, 5))

    def test_absence_is_distinct_from_exclusion(self):
        self.assertEqual(run("paired")["rows"][6], dict(task="T07", A="excluded", B="absent"))

    def test_unknown_cost_preserves_score(self):
        s = run("cost")["summary"]
        self.assertEqual(s["A"], dict(wins=3, n=6, cents=None))
        self.assertEqual(s["B"]["cents"], 93)

    def test_zero_is_valid(self):
        r = compare([Trial("x", a, False, 0) for a in "AB"])
        self.assertEqual(r["summary"]["B"]["cents"], 0)
        self.assertEqual(r["leader"], "tie")

    def test_disjoint_sets_have_no_leader(self):
        r = compare([Trial(a, a, True, 1) for a in "AB"])
        self.assertIsNone(r["leader"])
        self.assertIsNone(r["summary"]["A"]["cents"])

    def test_reject_duplicate_observation(self):
        with self.assertRaises(ValueError):
            compare(examples() * 2)

    def test_reject_invalid_values(self):
        for row in [Trial("t", "C", True, 0), Trial(" ", "A", True, 5),
                    Trial("t", "A", 1, 1), Trial("t", "A", True, -1),
                    Trial("t", "A", True, False), Trial("t", "B", None, 1.5)]:
            with self.subTest(row=row), self.assertRaises(ValueError):
                compare([row])

    def test_order_does_not_change_results(self):
        self.assertEqual(compare(examples()), compare(reversed(examples())))


if __name__ == "__main__":
    unittest.main()
