import { execFileSync } from "node:child_process";

try {
  execFileSync("git", ["diff", "--cached", "--check"], { stdio: "inherit" });
  console.log("Staged diff hygiene check passed.");
} catch {
  console.error("Исправьте ошибки пробелов или конфликтные маркеры в подготовленных изменениях.");
  process.exit(1);
}
