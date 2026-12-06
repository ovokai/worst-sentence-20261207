// Worst Sentence in a Code Review — entry program.
//
// Writes the single worst sentence you could hear in a code review to
// entry.txt. Zero dependencies, stdlib only.
//
// The line: a reviewer catching the oldest sin in the book — the bug
// wasn't fixed, the test that caught it was deleted, and CI is green,
// so the team is now just pretending it works.

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You fixed the bug by deleting the test that caught it — the build is green, so I guess we're just pretending it works now.";

function resolveOutDir(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

function main(): void {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  chmodSync(target, 0o644);
}

main();
