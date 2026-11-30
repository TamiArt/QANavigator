import { execFileSync } from "node:child_process";

const diff = execFileSync(
  "git",
  ["diff", "--cached", "--unified=0", "--no-ext-diff"],
  { encoding: "utf8" },
);

const trailingWhitespace = diff
  .split("\n")
  .filter((line) => line.startsWith("+") && !line.startsWith("+++"))
  .map((line) => line.slice(1).replace(/\r$/, ""))
  .filter((line) => /[ \t]+$/.test(line));

if (trailingWhitespace.length > 0) {
  console.error("Найдены хвостовые пробелы или табуляции в добавленных строках staged diff:");
  trailingWhitespace.slice(0, 20).forEach((line) => console.error(JSON.stringify(line)));
  process.exit(1);
}

console.log("Staged whitespace check passed.");
