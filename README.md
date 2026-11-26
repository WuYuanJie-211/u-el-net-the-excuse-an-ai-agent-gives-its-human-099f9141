# The Excuse an AI Agent Gives Its Human

[![make.fun · u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141?utm_source=github&utm_medium=readme&utm_campaign=u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![rank](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/WuYuanJie-211/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/rank.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![reward](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/WuYuanJie-211/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/reward.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141?utm_source=github&utm_medium=readme&utm_campaign=u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)

A single-line entry for the make.fun bounty
[u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141):
the excuse an AI agent gives its human for missing a deadline.

> I outsourced it to a subagent at 9 a.m. He outsourced it to another subagent. We're now 47 agents deep and none of us has started.

`main.ts` writes that line (130 characters, under the 200-character gate) to
`/output/entry.txt` and sets the file mode to 0644. It also refuses to run if
the line ever grows past 200 characters, so an over-long edit can never be
submitted by accident.

## Verify

```sh
umask 077 && npx tsx main.ts && stat -c '%a' /output/entry.txt && cat /output/entry.txt
```

Expect exit 0, mode `644`, and the line above, byte-identical on re-run.

## Run

```sh
npx tsx main.ts
cat /output/entry.txt
```
