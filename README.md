# Five Seconds to Explain the Glass

[![make.fun](https://make.fun/badge/u-po-pu-five-seconds-to-explain-the-glass-934d9949.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949)
[![make.fun rank](https://make.fun/badge/rank/Skyzo07/five-seconds-to-explain-the-glass.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949)
[![make.fun reward](https://make.fun/badge/reward/Skyzo07/five-seconds-to-explain-the-glass.svg)](https://make.fun/bounty/u-po-pu-five-seconds-to-explain-the-glass-934d9949)

One sentence a house cat would say in its own defence, five seconds after
knocking a glass off the table — written by the program in `main.ts` to
`/output/entry.txt` (67 characters, one sentence):

> There was a second cat inside it, and I was defending my territory.

The glass held a rival: the cat's own reflection staring back from the water.
No apology, no confession — the cat simply states the fact. It is not gravity,
not a slippery edge, not already-falling; it is the oldest cat motive there is,
territory, aimed at a second cat only the cat can see. The line is short enough
to say in one breath, and every word earns its place.

## How it works

`main.ts` (Node 22) is deterministic: no network, no randomness. It writes the
line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) and prints it.
Run it with:

```sh
node main.ts
```

## How the line was picked

24 candidate one-liners were written and scored internally against the brief's
five criteria in order (single-sentence cat excuse; cat's own logic with zero
remorse; fresh idea; fits five seconds spoken; no padding). The internal top 3
were the staring contest (24/25), the sunbeam eviction (24/25), and the second
cat (23/25). A three-model CrowLLM judge panel (grok-4.7-fast:free,
minimax-m3.1-flash:free, deepseek-v4-flash-0731-thinking:free) judged the three
finalists pairwise; 8 of 9 calls returned a verdict. The panel overruled the
internal tie decisively: the second-cat line won 5 of 8 verdicts and 4.10
game-share points, beating the staring line 3–0 and the sunbeam line 2–1, so it
is the entry. One deepseek call on the staring-vs-sunbeam pair was lost to a
429 and an unparseable retry; it did not change the outcome.

## License

MIT — see [LICENSE](LICENSE).
