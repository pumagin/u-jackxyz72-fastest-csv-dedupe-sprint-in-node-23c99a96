# Fastest CSV Dedupe Sprint in Node

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/pumagin/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/pumagin/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

`main.ts` writes `entry.txt`: a 999-character Node program `main.mjs` that
reads `/input/<id>.in` and writes the deduplicated CSV to `/output/<id>.out`
(id from argv, else the first `.in` file in `/input`).

## How it works

One pass over the raw bytes — no UTF-8 decode, no `split`, no per-row
strings. Each line is hashed with FNV-1a seeded by its length, four bytes
at a time; the map stores only the `[start, end]` offsets of kept lines,
and every hash hit is byte-verified before a row is dropped, so collisions
can never remove a distinct row. Kept lines are copied straight into one
preallocated output buffer (dedupe only shrinks the input). The header is
simply the first line kept, so it prints once, unchanged; first occurrence
and original order are preserved, a single trailing empty line never
starts a row, and a missing final newline is added.

## Measured performance

Local Node 24, best of 5, 1,000,000 rows / 28 MB synthetic CSV with about
half the rows duplicated: **~460 ms**, versus ~830 ms for the usual
`Set` of per-row latin1 strings and ~690 ms for UTF-8 `split` + `Set` +
`join` on the same data. Correctness was fuzzed against a reference
implementation on 416 cases (binary bytes, CRLF, empty rows, header
repeats, missing/trailing newlines, and a real hash-collision pair).

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

Bounty: https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96

My referral link: https://make.fun/r/z9221bm1
