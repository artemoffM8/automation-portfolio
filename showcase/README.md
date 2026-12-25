# Two experiments in verification

[Agent Reliability Lab](agent-lab/) explores how task selection changes an evaluation. [JARVIS](jarvis/) explores when an assistant should withhold a total. Each example uses fictional data, runs offline and includes a small Python implementation.

To reproduce both viewers and their diagrams, run these commands from this directory with Python 3.9+.

```sh
python3 -m unittest discover -s agent-lab
python3 -m unittest discover -s jarvis
python3 build.py
```

The generated pages embed the example results and work without a server. Edit [page.html.in](page.html.in) to change the viewer. Continuous integration reruns both test suites, rebuilds the pages and checks that the committed output matches.
