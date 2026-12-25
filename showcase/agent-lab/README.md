# Agent Reliability Lab

**Can the winner change without changing a single result?** Two fictional agents complete different assignments. Compare all recorded outcomes, then restrict the comparison to tasks both agents attempted.

[Try it in English](https://artemoffm8.github.io/automation-portfolio/showcase/agent-lab/?lang=en) · [Разбор на GitHub](README.ru.md) · [Демо на русском](https://artemoffm8.github.io/automation-portfolio/showcase/agent-lab/?lang=ru) · [Python](experiment.py) · [Tests](test_experiment.py)

![A leads 7/10 to 4/7 across all tasks. B leads 4/6 to 3/6 on shared tasks.](results.svg)

## Read the result

A completed four extra tasks successfully. B never attempted those tasks. B also failed an extra task that A did not attempt. Those five observations alter the overall rates.

| Selection | Agent A | Agent B | Interpretation |
| --- | ---: | ---: | --- |
| All scored runs | 7/10 | 4/7 | The two denominators describe different workloads. |
| Same tasks | 3/6 | 4/6 | B passes one more shared task. |
| Remove B’s verdict on task 03 | 3/5 | 3/5 | Neither side gets a result for the incomplete pair. |
| Hide A’s cost for task 02 | 3/6 | 4/6 | The outcomes remain available. A’s total cost is unknown. |

## Run the exercise

From this directory, use Python 3.9+ with the standard library.

```sh
python3 experiment.py all
python3 experiment.py paired
python3 experiment.py missing
python3 experiment.py cost
python3 -m unittest -v
```

The Python output lists the status of each task, including missing observations and exclusions. Costs use integer cents. The example compares exact fractions before rounding percentages for display. Open the downloaded [index.html](index.html) locally to use the viewer offline.

## Limits

This is a standalone teaching example. Its 17 observations and all costs are invented. The inputs supply pass or fail verdicts directly. No model is called, no submitted code runs and no real provider is ranked. A matched sample can still be biased when missing outcomes depend on difficulty. Six pairs are too few to support a broad performance claim.
