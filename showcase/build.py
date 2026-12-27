"""Generate self-contained case studies and GitHub diagrams from public examples."""
import json
from pathlib import Path
import runpy

ROOT = Path(__file__).resolve().parent
CASES = {"agent-lab": ("all", "paired", "missing", "cost"),
         "jarvis": ("ready", "ambiguous", "all", "duplicate", "mismatch")}
# Description and image text for link previews.
PREVIEWS = {
    "agent-lab": ("Compare two fictional agents on all tasks, then only on the tasks both attempted. The leader changes.",
                  "Agent A leads overall, 7 of 10 to 4 of 7. Agent B leads on the same six tasks, 4 to 3."),
    "jarvis": ("A print shop needs a card count. Decide when to draft the order, ask a question or put it on hold.",
               "Three outcomes for a print order: draft, ask or hold."),
}


def chart(key, data):
    lab = key == "agent-lab"
    color = "#c4b4ff" if lab else "#61e1c0"
    title = "AGENT RELIABILITY LAB" if lab else "JARVIS"
    parts = [f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="240" viewBox="0 0 960 240" role="img">
<title>{title} / fictional examples</title>
<rect width="960" height="240" rx="18" fill="#121a29"/>
<g font-family="Arial,sans-serif" fill="#f3f5ff">
<g font-family="Menlo,monospace" font-size="16" letter-spacing="1.5">
<text x="32" y="38" fill="{color}">{title}</text><text x="928" y="38" text-anchor="end" fill="#aebed5">SYNTHETIC DATA</text></g>
<path d="M32 58H928" stroke="#394154"/>''']
    if lab:
        for i, (case, caption) in enumerate([("all", "All recorded tasks"), ("paired", "Same six tasks")]):
            x = 32 + i * 466
            parts.append(f'<text x="{x}" y="98" font-weight="bold" font-size="25">{caption}</text>')
            for j, agent in enumerate("AB"):
                s = data[case]["summary"][agent]
                shade = color if agent == "A" else "#8ecbff"
                y = 124 + j * 48
                w = 248 * s["wins"] / s["n"]
                parts.append(f'''<text x="{x}" y="{y+17}" fill="{shade}" font-size="22">{agent}</text>
<rect x="{x+36}" y="{y}" width="248" height="19" rx="5" fill="#30394c"/>
<rect x="{x+36}" y="{y}" width="{w:.3f}" height="19" rx="5" fill="{shade}"/>
<text x="{x+306}" y="{y+18}" font-size="23">{s["wins"]} / {s["n"]}</text>''')
    else:
        for i, (case, caption, line) in enumerate([("ready", "Ready orders", "180 cards"),
                ("ambiguous", "Unclear scope", "Which orders?"), ("duplicate", "Repeated ID", "Check P-17")]):
            x = 32 + i * 308
            result = data[case]["result"]
            shade = [color, "#ffd991", "#ffad9d"][i]
            if result["cards"] is not None:
                line = str(result["cards"]) + " cards"
            if i:
                parts.append(f'<path d="M{x-20} 82v127" stroke="#394154"/>')
            parts.append(f'''<text x="{x}" y="102" font-size="21" fill="#c6d3e2">{caption}</text>
<text x="{x}" y="152" font-size="39" font-weight="bold" fill="{shade}">{result["decision"].upper()}</text>
<text x="{x}" y="197" font-size="24">{line}</text>''')
    return "".join(parts) + "</g></svg>\n"


def build():
    template = (ROOT / "page.html.in").read_text(encoding="utf-8")
    for key, scenarios in CASES.items():
        folder = ROOT / key
        run = runpy.run_path(str(folder / "experiment.py"))["run"]
        data = {s: run(s) for s in scenarios}
        name = "Agent Reliability Lab" if key == "agent-lab" else "JARVIS"
        text = template.replace("__NAME__", name).replace("__KEY__", key)
        description, alt = PREVIEWS[key]
        text = text.replace("__DESC__", description).replace("__ALT__", alt)
        payload = json.dumps(data, separators=(",", ":")).replace("<", r"\u003c")
        text = text.replace("__DATA__", payload)
        (folder / "index.html").write_bytes(text.encode())
        (folder / "results.svg").write_bytes(chart(key, data).encode())


if __name__ == "__main__":
    build()
