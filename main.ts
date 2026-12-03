import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Our meeting to reduce meetings ran long, so we scheduled a follow-up and invited everyone who had escaped.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
