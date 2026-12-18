import { writeFileSync } from "node:fs";

// The entry text is the Node program main.mjs below (under 1000 chars).
const program = `// CSV dedupe: header once, exact duplicate rows removed, first wins.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const name = readdirSync("/input").find((f) => f.endsWith(".in"));
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\\n");
// Ignore a single trailing empty line left by the final newline.
if (lines[lines.length - 1] === "") lines.pop();

const seen = new Set();
const kept = lines.length === 0 ? [] : [lines[0]];
// Data rows are compared whole against a Set: O(1) lookup per row,
// one linear pass in all. Pushing a row only on first sight keeps
// the first occurrence and the original order; the header is kept
// separately, printed once and unchanged.
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) {
    seen.add(row);
    kept.push(row);
  }
}
const output = kept.length === 0 ? "" : kept.join("\\n") + "\\n";
writeFileSync("/output/" + name.slice(0, -3) + ".out", output);
`;

writeFileSync("/output/entry.txt", program);
