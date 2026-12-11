import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

// Final last words: the flicker is the message, and the message is blame.
const line = "At 1%, I'm flickering in Morse code: 'your fault.'";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
