from dataclasses import replace
import unittest
from experiment import Order, Review, review, run


class OrderTests(unittest.TestCase):
    row = Order("P-01", "ready", 2, 20)

    def test_multiply_then_filter(self):
        draft = run("ready")["result"]
        self.assertEqual(draft["cards"], 180)
        self.assertEqual(draft["subtotals"], (("P-17", 120), ("P-36", 60)))

    def test_include_waiting_only_when_requested(self):
        self.assertEqual(run("all")["result"]["cards"], 330)

    def test_ask_with_no_total(self):
        self.assertEqual(review([self.row], None), Review("ask", "choose_scope"))

    def test_both_duplicate_types_block(self):
        for other in (self.row, replace(self.row, boxes=7)):
            self.assertEqual(review([self.row, other], "ready"), Review("hold", "duplicate"))

    def test_reject_duplicate_even_outside_scope(self):
        waiting = replace(self.row, status="waiting")
        self.assertEqual(review([self.row, waiting], "ready"), Review("hold", "duplicate"))

    def test_bad_quantities(self):
        for value in (0, -3, True, 1.5, None, "20"):
            for field in ("boxes", "cards_per_box"):
                order = replace(self.row, **{field: value})
                self.assertEqual(review([order], "all"), Review("hold", "invalid_quantity"))

    def test_empty_selection_never_produces_zero(self):
        self.assertEqual(review([], "all"), Review("hold", "empty"))
        self.assertEqual(review([replace(self.row, status="waiting")], "ready"),
                         Review("hold", "empty"))

    def test_detect_mismatch_and_suppress_output(self):
        self.assertEqual(review([self.row], "ready", 41), Review("hold", "mismatch"))
        self.assertEqual(review([self.row], "ready", 40).cards, 40)

    def test_invalid_identity_or_status(self):
        for row in (replace(self.row, ticket=""), replace(self.row, ticket=" P-01"),
                    replace(self.row, status="unknown")):
            self.assertEqual(review([row], "all"), Review("hold", "invalid_row"))

    def test_changed_input_changes_result(self):
        self.assertEqual(review([replace(self.row, boxes=3)], "ready").cards, 60)

    def test_unknown_scope_blocks(self):
        self.assertEqual(review([self.row], "some"), Review("hold", "invalid_scope"))


if __name__ == "__main__":
    unittest.main()
