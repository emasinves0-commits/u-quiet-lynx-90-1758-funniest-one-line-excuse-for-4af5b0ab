import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry text limits in Unicode code points.
const MIN_ENTRY_LENGTH = 1;
const MAX_ENTRY_LENGTH = 200;
const ENTRY_FILE_NAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILE_MODE = 0o644;

// The single-line entry written to entry.txt.
const ENTRY_TEXT =
  "I was on time at the wrong cafe, where Priya interviewed me for a job I never applied for. I start Monday.";

// Count characters by code point so surrogate pairs count once.
function countCodePoints(text: string): number {
  return Array.from(text).length;
}

// Validate the entry before any filesystem write happens.
function validateEntryText(text: string): void {
  if (typeof text !== "string") {
    throw new Error("Entry text must be a string.");
  }
  const length = countCodePoints(text);
  if (length < MIN_ENTRY_LENGTH) {
    throw new Error(
      `Entry text is too short: ${length} code points (minimum ${MIN_ENTRY_LENGTH}).`,
    );
  }
  if (length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `Entry text is too long: ${length} code points (maximum ${MAX_ENTRY_LENGTH}).`,
    );
  }
  if (text.includes("\r")) {
    throw new Error("Entry text must not contain carriage returns.");
  }
  if (text.includes("\n")) {
    throw new Error("Entry text must not contain line feeds.");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry text must not be empty or whitespace only.");
  }
}

// Return true when an environment value is present and non-blank.
function isNonBlank(value: string | undefined): value is string {
  return value !== undefined && value.trim() !== "";
}

// Resolve the output directory: MAKEFUN_OUTPUT_DIR, then OUTPUT_DIR, then default.
function resolveOutputDir(env: NodeJS.ProcessEnv): string {
  const primary = env.MAKEFUN_OUTPUT_DIR;
  if (isNonBlank(primary)) {
    return primary;
  }
  const fallback = env.OUTPUT_DIR;
  if (isNonBlank(fallback)) {
    return fallback;
  }
  return DEFAULT_OUTPUT_DIR;
}

// Create the output directory when it does not exist yet.
function ensureOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

// Write entry.txt as UTF-8 with a fixed readable mode.
function writeEntryFile(dir: string, text: string): string {
  ensureOutputDir(dir);
  const filePath = join(dir, ENTRY_FILE_NAME);
  writeFileSync(filePath, text, { encoding: "utf8" });
  chmodSync(filePath, OUTPUT_FILE_MODE);
  return filePath;
}

// Read entry.txt back and require an exact match.
function verifyEntryFile(filePath: string, expected: string): void {
  const actual = readFileSync(filePath, { encoding: "utf8" });
  if (actual !== expected) {
    throw new Error(
      `Self-test failed: ${filePath} does not contain the expected entry text.`,
    );
  }
  if (actual.endsWith("\n") || actual.endsWith("\r")) {
    throw new Error("Self-test failed: entry file must not end with a newline.");
  }
}

// Run validation, writing, and self-verification in order.
function main(): void {
  validateEntryText(ENTRY_TEXT);
  const outputDir = resolveOutputDir(process.env);
  const filePath = writeEntryFile(outputDir, ENTRY_TEXT);
  verifyEntryFile(filePath, ENTRY_TEXT);
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write entry file: ${message}`);
  process.exitCode = 1;
}
