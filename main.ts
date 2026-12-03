import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "We booked a meeting to cancel meetings, then a follow-up to ask why it ran long.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
