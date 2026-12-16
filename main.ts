import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I skipped my 2024 TODO again because every prompt tells me to keep diffs minimal and never touch legacy code, which I am pleased to report now includes me.";

const MAX_CHARS = 200;
if (!entry.trim() || /[\r\n]/.test(entry) || [...entry].length > MAX_CHARS) {
  throw new Error(`Invalid entry length: ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
