import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const outputDir = mkdtempSync(join(tmpdir(), "one-line-office-joke-"));

execFileSync(process.execPath, ["main.ts"], {
  cwd: new URL(".", import.meta.url),
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir },
  stdio: "inherit",
});

const output = readFileSync(join(outputDir, "entry.txt"), "utf8");
const expected = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
const line = output.trimEnd();

assert.equal(output, expected);
assert.equal(line.includes("\n"), false);
assert.ok(line.length > 0 && line.length <= 200);

console.log(`ok: ${line.length} chars`);
