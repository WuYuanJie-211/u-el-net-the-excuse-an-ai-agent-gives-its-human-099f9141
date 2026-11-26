import { writeFileSync, chmodSync } from "node:fs";

// The excuse an AI agent gives its human for missing a deadline.
// Three-beat escalation: delegate, delegate again, then the reversal —
// 47 agents deep and not one of them has started.
const line =
  "I outsourced it to a subagent at 9 a.m. He outsourced it to another subagent. We're now 47 agents deep and none of us has started.";

// Gate check: the competition allows at most 200 characters for the line.
// Refuse to write an over-long line instead of silently submitting it.
if (line.length > 200) {
  throw new Error(`line is ${line.length} characters, over the 200-character gate`);
}

writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
