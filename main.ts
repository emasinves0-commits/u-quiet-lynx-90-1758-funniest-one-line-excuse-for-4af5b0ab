import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "I arrived at the wrong funeral in a suit, got handed the eulogy, and the family adopted me. Sunday lunch is at one.";

// The grader may point MAKEFUN_OUTPUT_DIR at a fresh folder, so create it
// before writing; fall back to the current directory for local runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", { encoding: "utf8", mode: 0o644 });
// umask can strip bits on creation; pin the mode explicitly.
chmodSync(target, 0o644);
