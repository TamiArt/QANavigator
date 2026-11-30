import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import ts from "typescript";

const topicModules = [
  ...Array.from({ length: 10 }, (_, index) => `src/app/handbook-data-part-${index + 1}.ts`),
  "src/app/handbook-curriculum.ts",
  "src/app/handbook-visual-topics.ts",
];
const contentModules = [...topicModules, "src/app/handbook-content-api.ts"];

test("Knowledge Base articles are stored in Markdown, not TypeScript template literals", () => {
  const topicIds = new Set();
  let markdownImportCount = 0;

  for (const file of contentModules) {
    const source = fs.readFileSync(file, "utf8");
    assert.equal(source.includes("content: `"), false, `${file} must not contain inline Markdown template literals`);

    const sourceFile = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    const importedNames = new Set();
    const referencedContentNames = new Set();

    function visit(node) {
      if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
        const specifier = node.moduleSpecifier.text;
        if (specifier.endsWith(".md?raw")) {
          markdownImportCount += 1;
          const markdownPath = path.resolve(path.dirname(file), specifier.slice(0, -4));
          assert.ok(fs.existsSync(markdownPath), `Missing Markdown source: ${markdownPath}`);
          assert.ok(fs.readFileSync(markdownPath, "utf8").trim().length > 0, `Empty Markdown source: ${markdownPath}`);
          const binding = node.importClause?.name?.text;
          if (binding) importedNames.add(binding);
        }
      }

      if (ts.isObjectLiteralExpression(node)) {
        const idProperty = node.properties.find((property) =>
          ts.isPropertyAssignment(property) && property.name?.getText(sourceFile) === "id"
        );
        const contentProperty = node.properties.find((property) =>
          ts.isPropertyAssignment(property) && property.name?.getText(sourceFile) === "content"
        );
        if (idProperty && contentProperty && ts.isStringLiteral(idProperty.initializer)) {
          const id = idProperty.initializer.text;
          assert.equal(topicIds.has(id), false, `Duplicate Knowledge Base topic ID: ${id}`);
          topicIds.add(id);
          assert.ok(ts.isIdentifier(contentProperty.initializer), `Topic ${id} must reference an imported Markdown string`);
          referencedContentNames.add(contentProperty.initializer.text);
        }
      }

      ts.forEachChild(node, visit);
    }
    visit(sourceFile);

    for (const name of importedNames) {
      const occurrences = source.split(name).length - 1;
      assert.ok(occurrences >= 2, `Unused Markdown import ${name} in ${file}`);
    }
    for (const name of referencedContentNames) {
      assert.ok(importedNames.has(name), `Topic content ${name} must be imported from Markdown in ${file}`);
    }
  }

  assert.equal(markdownImportCount, 80, "All Knowledge Base Markdown sources must be explicitly imported with ?raw");
  assert.equal(topicIds.size, 72, "The Knowledge Base metadata catalogue must preserve its existing topics");
});

test("Markdown files contain the canonical network, cookie and estimation articles", () => {
  const network = fs.readFileSync("src/app/data/handbook/topics/web-net-basics.md", "utf8");
  const cookies = fs.readFileSync("src/app/data/handbook/topics/webtest4.md", "utf8");
  const estimation = fs.readFileSync("src/app/data/handbook/topics/qa-estimation.md", "utf8");
  for (const phrase of ["Uniform Resource Locator", "IPv4", "IPv6", "DNS-резолвер", "MAC-адрес"]) {
    assert.ok(network.includes(phrase), `Missing network content: ${phrase}`);
  }
  for (const phrase of ["Сессионные", "persistent cookies", "clickid", "third-party cookies"]) {
    assert.ok(cookies.includes(phrase), `Missing cookie content: ${phrase}`);
  }
  for (const phrase of ["Оценка трудозатрат", "Planning Poker", "Story Points"]) {
    assert.ok(estimation.includes(phrase), `Missing estimation content: ${phrase}`);
  }
});
