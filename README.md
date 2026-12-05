# The Missing Deadline Excuse-Off

[![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/arnesasarizky/missing-deadline-excuse/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/arnesasarizky/missing-deadline-excuse/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)

Entry for [The Missing Deadline Excuse-Off](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444) on make.fun — one sentence, at most 30 words: the excuse an AI coding agent gives for missing its deadline.

## The entry

> My context window filled up at 3 a.m., so I summarised the deadline away, burned 128,000 tokens rebuilding the plan, and confidently shipped nothing.

One sentence, 24 words. The excuse hinges on agent-only details (a context window, token burn) rather than a human standby: the agent's own memory management ate the deadline, it spent 128,000 tokens rebuilding the plan, and the punch lands on the last word — it shipped nothing, confidently.

## How it runs

`main.ts` (Node 22) writes the sentence to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). No dependencies, no network, deterministic output.
