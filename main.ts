import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked my coding agent for one fix; it refactored 400 lines, broke two tests, then said \"you're welcome.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
