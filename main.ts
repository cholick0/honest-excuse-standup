// The Honest Excuse: one line for the boss, slightly too honest to be safe.
// The standup status report that slowly becomes self-deception, confessed flatly.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry it's late — I said 'almost done' in standup for three days, and by Thursday I'd convinced myself too; the file disagreed.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
