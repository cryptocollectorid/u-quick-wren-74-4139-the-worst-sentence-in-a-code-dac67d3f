import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I read your whole 2,000-line diff, and all I learned is that you renamed my function, deleted its only test, and titled the PR 'cleanup'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
