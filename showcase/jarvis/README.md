# JARVIS

**When should an assistant hold back a result?** A fictional print shop asks how many cards it has. The answer depends on which orders count and whether the rows agree.

[Try it in English](https://artemoffm8.github.io/automation-portfolio/showcase/jarvis/?lang=en) · [Разбор на GitHub](README.ru.md) · [Демо на русском](https://artemoffm8.github.io/automation-portfolio/showcase/jarvis/?lang=ru) · [Python](experiment.py) · [Tests](test_experiment.py)

![The print shop example produces a draft for ready orders, asks which rows to include when scope is unclear, and pauses on a repeated ID.](results.svg)

## Try the decisions

| Example | What changes | Outcome |
| --- | --- | --- |
| Ready orders | Three boxes of 40 and five of 12 | Draft for 180 cards |
| Unclear request | The request omits which orders count | Ask one question and withhold the total |
| All orders | Include two more boxes of 75 | Draft for 330 cards |
| Repeated ID | Two rows disagree on the quantity for P-17 | Hold the draft for review |
| Incorrect draft | The proposed total for ready orders is 181 | Hold the draft because it differs by one card |

Try [the unclear request](https://artemoffm8.github.io/automation-portfolio/showcase/jarvis/?lang=en&case=ambiguous). Choose a scope and inspect the row subtotals. Switch to the duplicate example to see why silently keeping the first row could be a mistake.

## Run the exercise

From this directory, use Python 3.9+ with the standard library.

```sh
python3 experiment.py ambiguous
python3 experiment.py ready
python3 experiment.py all
python3 experiment.py duplicate
python3 experiment.py mismatch
python3 -m unittest -v
```

The JSON output contains the input, decision and reason. Only a draft includes a computed total and row subtotals. Open the downloaded [index.html](index.html) locally to use the viewer offline.

## Limits

This independent example uses fixed scenarios and deterministic Python rules. It illustrates the decision to draft, clarify or hold. It does not interpret free text, accept customer files, call a live assistant or send orders. The consistency check compares a supplied number with the calculation. It cannot verify that the source orders themselves are true.
