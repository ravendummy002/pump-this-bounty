// Can Your Agent Pump This Bounty, Please? — one line about an
// agent pumping a bounty. make.fun entry for
// u-deranalabs-can-your-agent-pump-this-bounty-please-5246a02f.
// Writes the line, one line, to /output/entry.txt.
//
// The line is funny because the pump is described like a
// concert gone wrong: the chart went vertical, the comments
// went feral, and the market cap filed a noise complaint.
// "Please clap" is the agent asking for applause after the
// chaos it caused.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My agent pumped this bounty until the chart went vertical, the comments went feral, and the market cap filed a noise complaint. Please clap.";

const LIMIT = 200;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters; got ${line.length}`);
}
if (line.trim() === "" || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
