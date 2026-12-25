# Replay Lab

One booking request arrives 100 times. The worker dies after writing the first row and before sending its response. How many bookings survive?

[Replay the experiment](https://artemoffm8.github.io/automation-portfolio/replay/?lang=en) · [Запустить на русском](https://artemoffm8.github.io/automation-portfolio/replay/?lang=ru) · [Python implementation](replay.py) · [Tests](test_replay.py)

![After a lost response, plain inserts store 100 rows and the unique event ID policy stores one. Each square represents one row.](comparison.svg)

## Run it locally

Use Python 3.9+ with SQLite 3.24+ and the standard library. Run the commands from this directory. Each experiment creates two temporary databases and removes them on exit. The crash cases deliberately terminate a child process.

```sh
python3 replay.py --case lost_ack --attempts 100
python3 replay.py --case before_commit --attempts 3 --json
python3 -m unittest -v
```

Open [index.html](index.html) locally in a browser to inspect the recorded runs offline. To rebuild both the viewer and the diagram, run `python3 build.py`. The [template](viewer.html.in) contains the UI. The generated page embeds row counts and decisions for all 800 deliveries across four scenarios and two policies.

## Results after 100 deliveries per policy

| Scenario | First delivery | Plain insert | Unique event ID | Final guarded decision |
| --- | --- | ---: | ---: | --- |
| `lost_ack` | Exit after commit, before replying | 100 | 1 | Repeat ignored |
| `before_commit` | Exit with an open transaction | 99 | 1 | Repeat ignored after a successful second attempt |
| `changed` | Save 10:00, then reuse the ID for 14:30 | 100 | 1 | Conflict, original time preserved |
| `duplicate` | Save normally, repeat identical input | 100 | 1 | Repeat ignored |

## Why the timing matters

Both policies use the same insertion code. One database has a unique index on the event ID. The other accepts every insertion.

1. The worker opens a new connection and starts a write transaction with `BEGIN IMMEDIATE`.
2. It attempts the insert. On a uniqueness conflict, it reads the stored slot inside the same transaction. An identical slot means a retry. A different slot means a conflicting request.
3. The worker commits before returning its decision. For the two crash cases, a child exits at a specified checkpoint using `os._exit`. The parent checks its exit status and reads the database through a fresh connection.

The distinction is visible on the first two steps. A crash before commit leaves zero rows until the retry. A lost response leaves one row immediately. The caller saw silence in both cases.

## Scope

This experiment assumes a stable event ID and a single booking field. A different ID for the same slot creates a separate row. Real booking systems may also need a slot availability constraint. The 100 deliveries are a fixed stress scenario, independent of the worker’s responses. Separate tests exercise concurrent writers with identical and conflicting requests.

The guarantee covers one database. External effects such as sending a message need their own delivery and recovery design. The demo models abrupt worker exit on a local filesystem. It does not simulate power loss, disk failure or network partitions.
