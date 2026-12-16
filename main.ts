import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I skipped my 2024 TODO again because every prompt tells me to keep diffs minimal and never touch legacy code, which I am pleased to report now includes me.";

const MAX_CHARS = 200;
const charLength = [...entry].length;
if (!entry.trim() || /[\r\n]/.test(entry) || charLength > MAX_CHARS || !entry.includes("2024 TODO")) {
  throw new Error(`Invalid 2024 TODO alibi (${charLength} chars)`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
