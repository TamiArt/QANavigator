import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import ts from "typescript";

const hierarchySource = fs.readFileSync("src/app/handbook-hierarchy.ts", "utf8");
const curriculumSource = fs.readFileSync("src/app/handbook-curriculum.ts", "utf8");

function parseQuotedIds(source, start, end) {
  const block = source.slice(start, end);
  return [...block.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
}

function parseSections(source) {
  const sectionMatches = [...source.matchAll(/topicIds:\s*\[([\s\S]*?)\],/g)];
  return sectionMatches.map((match) => [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]));
}

function parseArray(source, name) {
  const start = source.indexOf(`export const ${name} = [`);
  assert.notEqual(start, -1, `${name} declaration must exist`);
  const end = source.indexOf("];", start);
  assert.notEqual(end, -1, `${name} array must be closed`);
  return parseQuotedIds(source, start, end);
}

function parseSet(source, name) {
  const start = source.indexOf(`export const ${name} = new Set([`);
  assert.notEqual(start, -1, `${name} declaration must exist`);
  const end = source.indexOf("]);", start);
  assert.notEqual(end, -1, `${name} set must be closed`);
  return parseQuotedIds(source, start, end);
}

test("handbook hierarchy covers every active curriculum topic exactly once", () => {
  const sections = parseSections(hierarchySource);
  const hierarchyIds = sections.flat();
  const curriculumIds = parseArray(curriculumSource, "CURRICULUM_ORDER");
  const mergedIds = new Set(parseSet(curriculumSource, "MERGED_TOPIC_IDS"));

  assert.equal(new Set(hierarchyIds).size, hierarchyIds.length, "topic IDs must not be duplicated across sections");

  const activeCurriculum = curriculumIds.filter((id) => !mergedIds.has(id));
  assert.deepEqual(new Set(hierarchyIds), new Set(activeCurriculum), "hierarchy must match the active curriculum exactly");
});

test("handbook section order follows curriculum order", () => {
  const sections = parseSections(hierarchySource);
  const curriculumIds = parseArray(curriculumSource, "CURRICULUM_ORDER");
  const order = new Map(curriculumIds.map((id, index) => [id, index]));

  let previous = -1;
  for (const section of sections) {
    const positions = section.map((id) => order.get(id)).filter((value) => value !== undefined);
    assert.ok(positions.length > 0, "each handbook section must contain curriculum topics");
    assert.ok(Math.min(...positions) >= previous, "handbook sections must follow curriculum order");
    previous = Math.max(...positions);
  }
});

test("merged topic IDs are not visible in the hierarchy", () => {
  const hierarchyIds = parseSections(hierarchySource).flat();
  const mergedIds = parseSet(curriculumSource, "MERGED_TOPIC_IDS");
  for (const id of mergedIds) {
    assert.equal(hierarchyIds.includes(id), false, `merged topic ${id} must not appear in visible hierarchy`);
  }
});


test("handbook data has balanced template literals and no hidden whitespace hazards", () => {
  const files = [
    "src/app/handbook-data-part-1.ts",
    "src/app/handbook-data-part-2.ts",
    "src/app/handbook-data-part-3.ts",
    "src/app/handbook-data-part-4.ts",
    "src/app/handbook-data-part-5.ts",
    "src/app/handbook-data-part-6.ts",
    "src/app/handbook-data-part-7.ts",
    "src/app/handbook-data-part-8.ts",
    "src/app/handbook-data-part-9.ts",
    "src/app/handbook-data-part-10.ts",
  ];

  for (const file of files) {
    const source = fs.readFileSync(file, "utf8");
    let unescapedBackticks = 0;
    let escaped = false;

    for (const char of source) {
      if (char === "\\") {
        escaped = !escaped;
        continue;
      }
      if (char === "`" && !escaped) unescapedBackticks += 1;
      escaped = false;
    }

    assert.equal(unescapedBackticks % 2, 0, `${file} must have balanced unescaped template delimiters`);
    assert.equal(source.includes("\u00a0"), false, `${file} must not contain non-breaking spaces`);
    assert.equal(source.includes("\r"), false, `${file} must not contain carriage returns`);
    assert.equal(source.includes("\t"), false, `${file} must not contain tab characters`);
  }
});
test("handbook TypeScript sources have no syntax diagnostics", () => {
  const files = [
    "src/app/handbook-data-part-1.ts",
    "src/app/handbook-data-part-2.ts",
    "src/app/handbook-data-part-3.ts",
    "src/app/handbook-data-part-4.ts",
    "src/app/handbook-data-part-5.ts",
    "src/app/handbook-data-part-6.ts",
    "src/app/handbook-data-part-7.ts",
    "src/app/handbook-data-part-8.ts",
    "src/app/handbook-data-part-9.ts",
    "src/app/handbook-data-part-10.ts",
    "src/app/handbook-data.ts",
    "src/app/handbook-curriculum.ts",
    "src/app/handbook-hierarchy.ts",
  ];

  for (const file of files) {
    const source = fs.readFileSync(file, "utf8");
    const result = ts.transpileModule(source, {
      fileName: file,
      reportDiagnostics: true,
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ES2022,
      },
    });
    const errors = (result.diagnostics ?? [])
      .filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error)
      .map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, "\\n"));

    assert.deepEqual(errors, [], `${file} must not contain TypeScript syntax errors`);
  }
});
