"""A standalone decision exercise using fictional orders for a print shop."""
import argparse
import json
from dataclasses import asdict, dataclass, replace
from typing import Optional, Tuple


@dataclass(frozen=True)
class Order:
    ticket: str
    status: str
    boxes: int
    cards_per_box: int


@dataclass(frozen=True)
class Review:
    decision: str
    reason: str
    cards: Optional[int] = None
    subtotals: Tuple[Tuple[str, int], ...] = ()


def review(orders, scope, printed_total=None):
    """Validate identities and units, require a scope, then verify a draft total."""
    tickets = {}
    for order in orders:
        if (not isinstance(order.ticket, str) or not order.ticket.strip()
                or order.ticket.strip() != order.ticket
                or order.status not in ("ready", "waiting")):
            return Review("hold", "invalid_row")
        if order.ticket in tickets:
            return Review("hold", "duplicate")
        if any(type(n) is not int or n <= 0 for n in (order.boxes, order.cards_per_box)):
            return Review("hold", "invalid_quantity")
        tickets[order.ticket] = order
    if scope is None:
        return Review("ask", "choose_scope")
    if scope not in ("ready", "all"):
        return Review("hold", "invalid_scope")
    use = [order for order in tickets.values() if scope == "all" or order.status == "ready"]
    if not use:
        return Review("hold", "empty")
    subtotals = tuple((o.ticket, o.boxes * o.cards_per_box) for o in use)
    count = sum(value for _, value in subtotals)
    if printed_total is not None and (type(printed_total) is not int or printed_total != count):
        return Review("hold", "mismatch")
    return Review("draft", "checked", count, subtotals)


def run(case):
    if case not in ("ready", "ambiguous", "all", "duplicate", "mismatch"):
        raise ValueError("Unknown exercise")
    orders = [Order("P-17", "ready", 3, 40), Order("P-28", "waiting", 2, 75),
              Order("P-36", "ready", 5, 12)]
    if case == "duplicate":
        orders.append(replace(orders[0], boxes=4))
    scope = {"ambiguous": None, "all": "all"}.get(case, "ready")
    printed = 181 if case == "mismatch" else None
    return {"input": [asdict(o) for o in orders], "scope": scope, "printed": printed,
            "result": asdict(review(orders, scope, printed))}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("case", choices=["ready", "ambiguous", "all", "duplicate", "mismatch"],
                        nargs="?", default="ready")
    print(json.dumps(run(parser.parse_args().case), indent=2))
