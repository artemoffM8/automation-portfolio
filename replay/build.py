"""Rebuild the offline viewer and the profile diagram from recorded SQLite runs."""
import json
from pathlib import Path
from replay import CASES, experiment

HERE = Path(__file__).resolve().parent


def render_plot(rows, x, color):
    cells = []
    for i in range(100):
        shade = color if i < rows else "#303849"
        cells.append(f'<rect x="{x + i % 20 * 13}" y="{109 + i // 20 * 13}" '
                     f'width="10" height="10" rx="2.5" fill="{shade}"/>')
    return "".join(cells)


def diagram(record):
    a, b = [record[k]["trace"][-1][0] for k in ("append", "guarded")]
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="960" height="236" viewBox="0 0 960 236" role="img">
<title>100 deliveries after a lost response. {a} rows with plain inserts and {b} with a unique event ID.</title>
<rect width="960" height="236" rx="16" fill="#121a29"/>
<g font-family="ui-monospace,Menlo,monospace" font-size="16" fill="#c6d2e8">
<text x="34" y="39" fill="#99b7ff" font-weight="bold">REPLAY LAB</text>
<text x="170" y="39">01 / LOST RESPONSE</text>
<text x="925" y="39" text-anchor="end">PYTHON + SQLITE</text>
<path d="M34 59H926 M480 80V206" stroke="#394154"/>
<text x="34" y="91">PLAIN INSERT</text><text x="510" y="91">UNIQUE EVENT ID</text>
{render_plot(a, 34, "#ff997b")}{render_plot(b, 510, "#55e1bd")}
<text x="34" y="203">Booking rows</text><text x="510" y="203">Booking rows</text>
</g>
<g font-family="Arial,sans-serif" font-size="70" font-weight="bold" text-anchor="end">
<text x="448" y="164" fill="#ff997b">{a}</text><text x="925" y="164" fill="#55e1bd">{b}</text>
</g></svg>
"""


def build():
    data = {}
    for case in CASES:
        run = experiment(case, 100)
        data[case] = {
            k: {"trace": [[step["rows"], step["result"]] for step in v["trace"]]}
            for k, v in run.items()
        }
    source = (HERE / "viewer.html.in").read_text(encoding="utf-8")
    assert source.count("__TRACES__") == 1
    page = source.replace("__TRACES__", json.dumps(data, separators=(",", ":")))
    (HERE / "index.html").write_bytes(page.encode())
    (HERE / "comparison.svg").write_bytes(diagram(data["lost_ack"]).encode())


if __name__ == "__main__":
    build()
