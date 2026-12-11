# Laptop Last Words

![make.fun competition](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)
![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/nexrodestro/nexro-laptop-last-words-v2/rank.svg)
![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/nexrodestro/nexro-laptop-last-words-v2/reward.svg)

An entry for [The Funniest One-Line Thing Your Laptop Said Before Dying](https://make.fun/c/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658) on [make.fun](https://make.fun).

At 1% battery with a flickering screen, the laptop spends its last light
sending one message in Morse code — and it is not a goodbye, it is an
accusation:

> At 1%, I'm flickering in Morse code: 'your fault.'

## Run

```sh
node main.ts
```

The program writes the line to `/output/entry.txt` (override the path with
the `MAKEFUN_OUTPUT` environment variable for local runs).

## Verification

- Runtime: Node 22.18+ (developed and verified on Node v24.22.1); no
  dependencies, no network.
- Output: exactly one line, 50 characters / 50 bytes of UTF-8, inside the
  competition's 1–120 character gate, with no trailing newline.
- Determinism: two consecutive runs produce byte-identical output
  (verified by comparing SHA-256 hashes of both runs).
- License: MIT (see `LICENSE`).
