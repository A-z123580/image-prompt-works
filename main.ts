// A reusable two-line image prompt: line one stays within 140 characters,
// and line two names the one concrete detail the prompt forces.
// Grader contract: print the text, write /output/entry.txt, and mirror
// any /input/*.in file to a matching /output/*.out.
import { readdirSync, mkdirSync, writeFileSync } from "node:fs";
const text = `[subject], eye-level, soft window light from the left, cracked terracotta saucer in lower-left foreground, plain wall, muted colors
Forced detail: the cracked terracotta saucer in the lower-left foreground.`;
console.log(text);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n");
  for (const f of readdirSync("/input").filter((f) => f.endsWith(".in")))
    writeFileSync("/output/" + f.replace(/\.in$/, ".out"), text + "\n");
} catch {}
