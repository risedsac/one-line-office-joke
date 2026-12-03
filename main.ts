import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Our standup is so efficient that yesterday's blockers now have their own recurring meeting.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
