# TECHNICAL ROADMAP — QA Navigator

## 1. Project

**QA Navigator** — web application for QA engineers and beginners.

Main purpose:
- organize QA work in one workspace;
- analyze requirements;
- generate test cases and test data;
- support test design techniques;
- manage execution/checklists/bug reports;
- provide QA handbook and documentation;
- optionally use AI through a user-provided API key.

Stack:
- React + TypeScript + Vite;
- localStorage for local persistence and user-managed JSON project archives;
- optional external AI providers selected by the user;
- no paid service is required by the application.

---

## 2. Current architecture

Application entry/composition:
`src/app/App.tsx`

Core:
- `src/app/core/app-context.tsx` — global application context;
- `src/app/core/ai.ts` — AI client and AI system prompt;
- `src/app/core/constants.ts` — static configuration/data;
- `src/app/domain/types.ts` — shared domain types.

Shared UI:
- `src/app/components/shared.tsx`
- `src/app/components/ApiModal.tsx`

Features:
- `features/automation`
- `features/documentation`
- `features/handbook`
- `features/project-workspace`
- `features/release-report`
- `features/requirements`
- `features/settings`
- `features/test-data`
- `features/test-design`
- `features/test-execution`
- `features/beginner-wizard`

The previous ~4000-line App component has been split into feature modules.

---

## 3. Current stage

**Stage: Architecture refactor completed → production hardening and Learning Mode stabilization**

The main architecture refactor and handbook hierarchy milestone have been merged into `main`.

Completed:
- monolithic App split into modules;
- shared domain types extracted;
- AppContext extracted;
- AI client extracted;
- constants extracted;
- shared UI extracted;
- feature modules extracted;
- existing localStorage keys preserved;
- selected AI provider availability check fixed;
- strict TypeScript configuration added;
- module-size check added;
- GitHub Actions verification workflow added;
- `APP_OVERVIEW.md` added;
- Test Design algorithms decomposed into reusable pure logic;
- Documentation decomposition milestone completed;
- storage version boundary and backup/import validation implemented;
- project context foundation implemented;
- handbook hierarchy and consolidation implemented;
- Learning Mode implemented;
- Learning Mode mobile entry point implemented;
- Module 6 registered as a title-only “Работа с API” placeholder, with empty-module navigation handled safely;
- Module 7 SQL curriculum added with database models, relational tables and keys, NoSQL families, normalization/denormalization, table relationships, SQL introduction, MySQL installation and command-line connection; topic-specific infographic models and regression tests added;
- 48 lesson infographics implemented with reusable visual definitions;
- infographic semantic/presentation regression coverage added;
- IT terminology glossary added to the Knowledge Base and exposed as a dedicated Learning Mode module; regression coverage added.
- Module 4 documentation clarified: product-wide Test Strategy, preconditions/postconditions, checklist yes/no checks, execution-time Actual Result with bug-report link, and Test Suite definition; regression coverage added.
- Module 4 Learning Mode refined: added a concise Test Summary Report contents list after its definition; removed lesson m4-13 on defect-documentation steps; renamed m4-18 to “Свойства качественного тест-кейса” and replaced its content with concise quality criteria; updated infographic definitions and regression tests. Module 4 now contains 17 lessons; existing IDs for retained lessons are preserved.
- Learning Mode lesson layout compacted: normalized excess whitespace in rendered Markdown, reduced blank-line and heading spacing, tightened lesson-card padding, and added regression coverage; lesson wording and IDs remain unchanged.
- Learning Mode lists tightened: numbered, bulleted, and status lists use reduced line height and no extra item margin in compact lesson rendering; covered by regression test.
- `tt2` testing-types content/template boundary fixed;
- PR #14 handbook hierarchy refactor merged into `main`.

Current development baseline (2026-11-15):
- Product-code baseline branch: `feat/site-english-toggle-module1-infographic`.
- Baseline HEAD: `12cd36be926d0e58349a5237dd385874ffb72b1b`.
- Current documentation-only branch: `docs/browser-qa-platform-roadmap`.
- The documentation branch records product direction and aligns README/APP_OVERVIEW with the checked application entry point and package scripts. No product feature implementation is included in this documentation task.

Current active documentation milestone:
- keep the handbook/Learning Mode curriculum intact while adding official links to the named external tools;
- distinguish implemented browser functionality from planned modules;
- record the browser-only product blueprint and future roadmap;
- do not start implementation until a separate explicit request.

Verification baseline:
- repository contains focused regression tests for architecture, storage, project context, handbook hierarchy and Learning Mode;
- Vercel deployment status is independent infrastructure evidence and must not be treated as a substitute for repository verification;
- GitHub Actions results must be checked for the current head before declaring a milestone complete.

## 3.1 Test Management / TMS milestone

- Product specification: `docs/TEST_MANAGEMENT.md`.
- TMS is embedded in the selected project workspace and includes case library, suites, release milestones, plans/runs, execution assignments, defects, requirements, starter collections, reports, CSV import/export and portable JSON archives.
- Structured records use `qa_navigator_test_management_v1`; IndexedDB is the default TMS store, with reversible localStorage mode and retained migration copy.
- Binary evidence is stored in the IndexedDB attachments object store and included in project and full-workspace backups.
- Case versions, immutable run snapshots, step results, selective reruns, requirement coverage and defect history have first implementations; advanced diff, analytics, verified migration profiles and automation imports remain planned.
- Preserve immutable run snapshots; editing a case must not rewrite historical execution results.

## 3.2 Browser-only local data and project portability

- Keep the application as a static browser application; no backend, hosted database, user account or paid cloud storage is required for TMS.
- Existing TMS records are migrated once from the established localStorage key into IndexedDB. The legacy localStorage copy is not deleted; users can switch back in the TMS UI. If IndexedDB cannot be opened, the user can explicitly fall back to the retained legacy snapshot.
- Switching from IndexedDB back to localStorage is completed only after the full data set has been written successfully; the IndexedDB copy is retained. Large data sets that exceed localStorage quota therefore remain in IndexedDB.
- Storage mode can be changed from the TMS workspace. Corrupt legacy JSON and invalid project data stop migration instead of being silently replaced with an empty list; every read/write validates project boundaries and entity references.
- TMS editing is blocked while the active store is loading or in an error state. A failed persistence operation restores the last successfully persisted in-memory snapshot rather than leaving unsaved optimistic state visible.
- The legacy mode covers structured project records; binary evidence remains in IndexedDB because localStorage cannot safely store file blobs. Returning to localStorage does not delete the IndexedDB evidence store.
- Project archives include structured data and binary evidence. Import validates schema, entity references, attachment ownership and file sizes before replacing the selected project's TMS data.
- Full-workspace backup/restore includes TMS records and binary evidence; project and full-workspace archives are stored as files by the user.
- Browser storage is tied to the browser profile and may be cleared by the browser; user-managed backup files remain the recovery and device-transfer mechanism.
- No real-time collaboration or cross-device automatic synchronization is provided in this browser-only mode.

## 4. Mandatory development rules

### Git
1. Never develop directly in `main`.
2. Every change must be made in a dedicated feature/refactor branch.
3. `main` must remain untouched during development.
4. Before merging, verify the branch against the current `main`.

### Merge conflicts — mandatory rule
If a Git conflict occurs:

**ALWAYS KEEP ONLY THE NEW VERSION.**

Meaning:
- choose the version from the active/new development branch;
- remove the old version completely;
- do not keep both versions;
- do not concatenate old + new code;
- do not restore the old implementation;
- resolve the conflict in favor of the new file/content;
- then run verification.

If the conflict is between old and new architecture, the new architecture wins.

### Code
1. No file in `src/**/*.ts` or `src/**/*.tsx` may exceed **1500 lines**.
2. Prefer small, single-purpose modules.
3. Keep business logic separate from UI where practical.
4. Pure algorithms must be reusable and independently testable.
5. Do not duplicate existing logic.
6. Do not introduce paid APIs/services.
7. Do not silently change existing localStorage keys.
8. Do not remove existing functionality unless explicitly required.
9. New functionality must be documented in this file.
10. Do not create demo/mock implementations when production logic is expected.

---

## 5. Data and persistence

Existing localStorage keys are part of the current contract:

- `qa_nav_theme`
- `qa_nav_apikeys`
- `qa_navigator_checklists`
- `qa_navigator_testcases`
- `qa_navigator_bugreports`
- `qa_navigator_bookmarks`
- `qa_navigator_req_text`
- `qa_navigator_req_result`

Future schema changes:
1. introduce an explicit storage version;
2. add migration logic;
3. preserve existing user data;
4. never silently overwrite incompatible data.

---

## 6. AI rules

AI is optional.

The application must:
- work without an AI key;
- use only the provider selected by the user;
- never hard-code private API keys;
- never add a paid backend requirement;
- validate AI responses before using structured data;
- handle network/API errors without crashing the UI.

AI logic belongs in the core/AI layer, not inside unrelated feature components.

---

## 7. Development roadmap

### Phase 1 — Architecture refactor
**Status: COMPLETED**

Tasks:
1. Verify TypeScript.
2. Verify production build.
3. Verify GitHub Actions.
4. Fix all compile/build errors.
5. Confirm all existing features still work.
6. Merge only after verification is green.

### Phase 2 — Test Design decomposition
**Status: COMPLETED**

Split `TestDesignModule.tsx` into:
- pure test-design algorithms;
- equivalence partitioning;
- boundary value analysis;
- pairwise/IPOG logic;
- state-transition logic;
- independent UI tabs/components.

Algorithms must not depend on React.

### Phase 3 — Documentation decomposition
**Status: COMPLETED**

Split large documentation logic into:
- document data/model;
- document generation;
- individual document views/editors;
- export logic.

### Phase 4 — Storage layer
**Status: FOUNDATION COMPLETED / MIGRATIONS DEFERRED**

Implemented:
- versioned persistence boundary in `src/app/core/storage.ts`;
- schema version `1` envelope for new writes;
- backward-compatible reads of legacy raw JSON values;
- safe fallback for invalid JSON;
- unsupported future version envelopes are rejected instead of being interpreted as current data;
- `useLocalStorage` migrated to the new boundary;
- storage schema regression tests integrated into `verify`;
- versioned backup contract for Settings export/import;
- backup parser rejects unsupported versions and malformed structure;
- backup import is allowlisted to known application storage keys;
- backup model regression tests integrated into `verify`.

Next:
- add explicit migrations when schema version `2+` is actually introduced;
- validate persisted structured data at read boundaries where concrete contracts exist.

### Phase 5 — Validation and tests
**Status: IN PROGRESS — hardening**

Add:
- unit tests for pure algorithms;
- validation for imported JSON;
- validation for AI-generated structured data;
- smoke tests for critical user flows.

Critical flows:
1. open application;
2. navigate between features;
3. create/edit/save QA data;
4. requirements analysis;
5. test generation/design;
6. execution/checklists;
7. export/import;
8. AI enabled/disabled states.

### Phase 6 — Performance and UX
**Status: PLANNED**

Tasks:
- inspect bundle size;
- remove unnecessary dependencies;
- lazy-load heavy feature modules where useful;
- reduce unnecessary React re-renders;
- verify keyboard accessibility;
- verify responsive layouts;
- preserve existing visual language unless redesign is explicitly requested.

### Phase 7 — Production hardening
**Status: NEXT MAJOR STAGE**

Before production release:
- all CI checks green;
- no module-size violations;
- no TypeScript errors;
- production build succeeds;
- critical flows tested;
- no secrets in repository;
- backup/import compatibility verified;
- documentation updated.


## 7.1 Handbook hierarchy refactor

**Status: COMPLETED**

The hierarchy refactor was merged into `main` in PR #14. The following subsections are historical implementation records; new work must be documented in a new dated subsection.

The QA Knowledge Base is being reorganized into a learning hierarchy without deleting or shortening existing educational content.

Current hierarchy:

1. Foundations
2. Requirements and lifecycle
3. Testing levels, types and cycles
4. Test design
5. Web testing
6. API testing
7. Databases and test data
8. Environments and release
9. Test documentation and defects
10. Automation and CI/CD
11. QA tools and DevOps
12. Specialized testing

Implementation rules:
- Existing topic text and meaning are preserved.
- Existing topic IDs are preserved for compatibility with bookmarks and other stored references.
- Curriculum order is separated from topic content.
- Hierarchy metadata is kept in `src/app/handbook-hierarchy.ts`.
- The handbook UI displays section boundaries while search, level filters and bookmarks continue to work against the same topic records.
- Existing merged topics remain governed by `MERGED_TOPIC_IDS` and are not duplicated in the visible list.
- Further content consolidation must be performed only after exact source text is inspected and verified; do not delete content merely because topics overlap.

---

## 8. Definition of Done

A development task is complete only when:

1. code is implemented on a non-main branch;
2. architecture remains modular;
3. no file exceeds 1500 lines;
4. existing functionality is preserved unless intentionally changed;
5. typecheck passes;
6. production build passes;
7. relevant tests pass;
8. conflicts are resolved using the **new version only** rule;
9. `TECHNICAL_ROADMAP.md` is updated if architecture, behavior, stage, or roadmap changes;
10. `main` remains untouched until merge.

---

## 9. Future direction

Target architecture:

```
App shell
  ↓
AppContext / application state
  ↓
Feature modules
  ↓
Domain logic + pure algorithms
  ↓
Persistence / integrations
  ↓
External AI provider (optional)
```

Goal:
**A maintainable, testable, modular QA platform where each feature can evolve independently without returning to a monolithic App component.**

When a new agent starts work, it must read this file first, determine the current stage, follow the mandatory rules, inspect the repository before changing code, and update this file when the project stage changes.


### 7.1.1 Handbook consolidation — 2026-09-28

Completed on `refactor/handbook-hierarchy`:

- merged the full `auto4` CI/CD content into `auto3`;
- merged the full `git2` branching / Pull Request content into `git1`;
- merged the full `web10` QA tooling content into `tools1`;
- preserved the source educational text while removing the merged duplicate topic IDs from the visible curriculum;
- updated hierarchy descriptions and canonical titles for the consolidated topics;
- added `scripts/handbook-hierarchy.test.mjs` to verify topic coverage, uniqueness, curriculum order and merged-topic exclusion;
- added `test:handbook` to the verification pipeline.

No other branch was modified.


### 7.1.2 Test Design decomposition — 2026-09-28

Implemented on `refactor/handbook-hierarchy`:

- extracted Pairwise/IPOG, Equivalence Partitioning and State Transition generators into `src/app/features/test-design/algorithms.ts`;
- extracted Boundary Value Analysis (BVA) model and generator into the same pure algorithms layer;
- exported algorithm contracts explicitly so the UI module depends on reusable logic rather than local implementations;
- kept `TestDesignModule.tsx` as the React/UI layer; current size is below the 1500-line project limit;
- added executable algorithm tests using the existing TypeScript dependency and Node's built-in test runner;
- added the Test Design test suite to the main `verify` pipeline.

No other branch was modified.


### 7.1.3 Decision Table extraction — 2026-09-28

Continued on `refactor/handbook-hierarchy`:

- extracted Decision Table combination generation, action-matrix normalization and test-case text generation into `test-design/algorithms.ts`;
- kept the React component responsible for state, editing and presentation only;
- added executable coverage for Decision Table helpers;
- `TestDesignModule.tsx` remains below the 1500-line limit.

No other branch was modified.


### 7.1.4 Persistence boundary — 2026-09-28

Implemented on `refactor/handbook-hierarchy`:

- added `src/app/core/storage.ts` as the persistence serialization boundary;
- introduced storage schema version `1`;
- new writes use a versioned `{ version, data }` envelope;
- legacy raw JSON values remain readable, so existing user data is not invalidated;
- invalid JSON safely falls back to the caller-provided initial value;
- updated `useLocalStorage` to use the versioned boundary;
- centralized all existing persistence keys without renaming them;
- added `scripts/storage-schema.test.mjs` and integrated it into `verify`.

No existing localStorage keys were renamed or removed. No other branch was modified.


### 7.1.5 Documentation decomposition — 2026-09-28

Started on `refactor/handbook-hierarchy`:
- extracted the documentation tab model into `features/documentation/documentation-model.ts`;
- tab IDs, labels and icon contracts are now separated from the large UI module;
- `DocumentationModule.tsx` consumes the shared tab model while retaining presentation and document-specific state.

Next:
- extract reusable document-field/export helpers;
- separate document data models from rendering;
- split the largest document sections only where a stable responsibility boundary exists;
- keep every resulting module below the 1500-line limit;
- add regression coverage for document tab availability and export formatting.


### 7.1.6 Figma scaffold cleanup — 2026-09-28

Audited the active branch for remnants of the original Figma/Make scaffold.

Removed:
- the unused `figma:asset/*` Vite resolver;
- Figma/Make-specific comments from the Vite configuration;
- the Figma-generated package name `@figma/my-make-file`, replaced with the canonical project name `qa-navigator`.

Verified by repository search that no `figma:asset/`, `@figma` or `figma.com` references remain in the searchable source tree.

No application behavior or localStorage keys were intentionally changed. No other branch was modified.

Next cleanup target:
- audit package dependencies against actual imports;
- remove only dependencies proven unused, in a separate focused change;
- then run the full verification pipeline.


### 7.1.7 Documentation shared UI extraction — 2026-09-28

Continued the Documentation decomposition on `refactor/handbook-hierarchy`:
- extracted `FieldLabel`, `DocField`, `DocSelect` and `ExportCard` into `features/documentation/documentation-fields.tsx`;
- kept these helpers scoped to the Documentation feature because they are document-editor primitives rather than global UI;
- `DocumentationModule.tsx` now focuses more narrowly on document-specific state, generation and presentation;
- preserved existing field behavior, Markdown export and copy/download actions.

Cleanup in the same branch:
- removed the unused `src/app/components/figma/ImageWithFallback.tsx` Figma scaffold;
- removed the unused root `default_shadcn_theme.css` Figma/Make theme artifact;
- no Figma references remain in the searchable repository source;
- no application storage keys were changed.

Next:
- continue extracting document-specific models/generation helpers only where the responsibility is stable;
- audit the large generated `components/ui` set and dependencies against actual imports before deleting any additional shared UI;
- run the full verification gate after the cleanup batch.


### 7.1.8 Documentation RTM model extraction — 2026-09-28

Continued the Documentation decomposition on `refactor/handbook-hierarchy`:
- extracted RTM requirement/test-case contracts, coverage calculation and CSV generation into `features/documentation/rtm-model.ts`;
- kept RTM state mutation and rendering inside `DocumentationModule.tsx`;
- added regression tests for RTM coverage counts and CSV output;
- integrated the documentation model test into the main `verify` pipeline.

No existing document behavior or localStorage keys were changed. No other branch was modified.

Next:
- extract other stable pure document-generation helpers;
- keep React state and presentation inside document sections;
- run the full verification gate after the current decomposition batch.


### 7.1.9 Documentation export-model stabilization — 2026-09-28

Completed the next Documentation decomposition milestone:
- extracted Test Case Markdown generation from React UI into `features/documentation/document-markdown.ts`;
- kept document state and presentation in `DocumentationModule.tsx`;
- preserved the existing exported Markdown structure and filenames;
- RTM generation remains isolated in `rtm-model.ts`;
- the Documentation feature now has explicit boundaries between tab metadata, shared fields, and pure document generators.

The remaining large sections are still intentionally kept intact where they combine form state, file handling, validation/display logic and export composition. Further extraction will be done only where a stable pure boundary exists.

Next stage: add focused regression coverage for document generators, then run the full verification gate and close the Documentation refactor milestone if all checks pass.


### 7.1.10 Documentation generator regression coverage — 2026-09-28

Completed the Documentation model test gate:
- expanded `scripts/documentation-model.test.mjs` to cover `document-markdown.ts`;
- verified required metadata, multiline steps and fallback values;
- retained RTM coverage and CSV escaping regression tests;
- both pure Documentation generators are now covered by focused Node tests;
- no React state, UI behavior or localStorage contracts changed.

This completes the current Documentation decomposition milestone. Further extraction is intentionally deferred until another stable responsibility boundary is identified.

Next stage: run the full `verify` gate and use its result to close the refactor stage or fix the next concrete architecture/test failure.


### 7.1.11 Documentation contract regression coverage — 2026-09-28

Completed the remaining focused regression check for the Documentation decomposition:
- added executable coverage for the stable Documentation tab contract in `documentation-model.ts`;
- verifies the complete tab ID set, one-to-one ID uniqueness, matching tab/ID counts and required label/icon metadata;
- keeps the test independent of React rendering, so tab configuration regressions fail early in the model test gate;
- no document state, UI behavior or localStorage contract changed.

The Documentation decomposition milestone is now implementation-complete. Further splitting is intentionally deferred unless a new stable responsibility boundary appears.

Next stage:
- validate the complete `npm run verify` gate through GitHub Actions;
- resolve only repository-level failures that the verification pipeline exposes;
- treat Vercel free-plan deployment-rate-limit failures as external infrastructure status, not source-code verification evidence.


### 7.1.12 CI dependency resolution — 2026-09-28

Resolved the first real CI gate failure after the Documentation milestone:
- GitHub Actions failed before `npm run verify` because `@radix-ui/react-radio-group@1.2.5` does not exist in the npm registry;
- changed the pinned dependency to the published `1.2.3` release, preserving the existing Radix major/minor line and avoiding an unrelated dependency upgrade;
- failure was dependency-resolution infrastructure, not an application test/type/build failure.

Next: re-run the verification pipeline and fix only any subsequent source-level failures.


### 7.1.13 Storage schema test transpilation — 2026-09-28

Fixed the next concrete CI failure in the storage verification gate:
- `scripts/storage-schema.test.mjs` was executing the TypeScript source `src/app/core/storage.ts` directly in Node's VM;
- Node 22 correctly rejected TypeScript-only syntax such as `as const` before any storage assertions could run;
- updated the test loader to transpile the TypeScript module with the repository's existing TypeScript dependency, matching the established Documentation model test approach;
- storage production code and persisted localStorage contracts were not changed.

Next: validate the updated storage test and continue the full `npm run verify` gate.


### 7.1.14 RTM CSV regression assertion correction — 2026-09-28

Fixed the next Documentation test-gate failure:
- the RTM CSV escaping implementation correctly produced a row with four columns when the test-case list was empty;
- the regression assertion incorrectly expected an additional empty test-case column;
- corrected the assertion to match the actual CSV schema for the zero-test-case input;
- CSV escaping behavior itself was not changed.

Next: rerun the Documentation test and continue the full `verify` gate.


### 7.1.15 CI gate restored — 2026-09-28

The full GitHub Actions verification run completed successfully after the concrete CI fixes:
- dependency installation completed successfully;
- `npm run verify` completed successfully;
- TypeScript typecheck passed;
- production build passed;
- handbook, Test Design, storage and Documentation regression suites passed.

This closes the current CI-recovery stage. No further CI changes are required unless a new failing run exposes a concrete regression.


### 7.1.16 Storage compatibility hardening — 2026-09-28

Implemented the next concrete Storage-layer hardening step:
- unsupported versioned storage envelopes are now rejected and safely fall back to the caller-provided initial value;
- legacy unversioned JSON values remain readable;
- current schema version `1` continues to deserialize normally;
- added a regression test for a future schema version;
- no existing localStorage keys were renamed or removed;
- no schema migration is introduced until a real version `2` format exists.

Next stage: rerun the complete `verify` gate, then move to explicit structured-data validation only where persisted data contracts are known.


### 7.1.17 Settings backup contract hardening — 2026-09-28

Implemented the next concrete Phase 5 validation step on `refactor/handbook-hierarchy`:
- extracted backup envelope creation and parsing from `SettingsModule.tsx` into `features/settings/data-backup.ts`;
- introduced an explicit backup schema version `1`;
- import rejects unsupported backup versions instead of interpreting unknown formats;
- import rejects malformed top-level backup structures;
- import allowlists only known application storage keys and ignores unknown keys;
- export and import now use the same pure backup contract;
- added `scripts/data-backup.test.mjs` with regression coverage for creation, key filtering, unsupported versions and malformed input;
- added `test:backup` to `npm run verify`.

The Settings UI remains responsible for browser file selection, localStorage I/O and reload behavior. The backup model contains no React or browser dependencies.

Next stage:
- run the complete GitHub Actions `verify` gate;
- if green, audit remaining import/export and AI-generated structured data boundaries;
- do not add validators without a concrete data contract.

No other branch was modified.


### 7.1.17 Backup regression assertion correction — 2026-09-28

CI precisely localized a failure in `scripts/data-backup.test.mjs`:
- the backup parser produced the expected data structure;
- the test loaded the TypeScript module in a separate VM realm, so arrays/objects had different prototypes from the test realm;
- `assert.deepEqual` therefore rejected structurally equal cross-realm values;
- normalized the parsed value through JSON before assertion;
- production backup parsing behavior was not changed.

Next: rerun the full verification gate and continue only from the next concrete CI result.


### 7.1.18 Persisted data validation — 2026-09-28

Implemented the next concrete Phase 5 validation boundary on `refactor/handbook-hierarchy`:
- added `src/app/core/storage-validators.ts` with runtime contracts for the application's persisted theme, API keys, checklists, test cases, bug reports, bookmarks and text values;
- validators accept both the current versioned storage envelope and legacy raw values;
- unsupported storage versions and malformed structured values are rejected;
- Settings backup import now validates each supported persisted value before writing it back to localStorage;
- added dedicated regression tests for valid current values, legacy compatibility, malformed structures and unsupported versions;
- extended the backup regression suite to prove malformed supported values are rejected before import;
- added the validator suite to the main `verify` pipeline.

This closes the concrete imported-JSON validation milestone for the currently defined storage contracts. No new schema migration was introduced.

Next stage:
- verify the full GitHub Actions pipeline for this change;
- then audit critical UI flows and add browser smoke coverage only if a runnable deployment/dev-server target is available.


### 7.1.19 Critical navigation contract — 2026-09-29

Implemented the next Phase 5 regression boundary:
- extracted the application's canonical navigation list into `src/app/domain/navigation.ts`;
- App UI now derives labels and icon rendering from that single contract instead of maintaining a second navigation list;
- added `scripts/navigation-contract.test.mjs` to verify all 11 application modules are present exactly once and have non-empty labels;
- added the navigation test to the main `verify` gate.

This closes the static navigation-integrity milestone. Browser smoke testing remains dependent on access to a runnable deployment; the deployment URL recorded in PR #12 is not currently accessible through the connected Vercel integration.


---

## 10. Product evolution — QA Assistant

### Architecture constraint — AI is optional, not required

QA Navigator must remain fully useful without AI.

Mandatory constraints:
- no paid API or paid backend is required for core functionality;
- no local LLM installation is required;
- no Ollama, LM Studio or similar local model runtime is required;
- the application must work in a normal browser using its local QA engine;
- AI is an optional accelerator, available only through a user-provided external provider/API when configured;
- core QA logic must never depend on an AI response;
- structured AI output must be validated before entering application state;
- if AI is unavailable, the same QA task must remain possible through deterministic rules, generators, templates and user input.

Target architecture:

```
QA Navigator
│
├── QA CORE ENGINE
│   ├── requirements analysis
│   ├── test design
│   ├── test cases
│   ├── test data
│   ├── execution
│   ├── bugs
│   ├── traceability
│   └── reports
│
└── OPTIONAL AI LAYER
    └── user-provided external provider
```

The AI layer may improve suggestions, explanations and generation quality, but it must not become a mandatory runtime dependency.

### Product goal

Evolution target:

```
Collection of QA tools
        ↓
Shared QA workspace
        ↓
QA work environment
        ↓
QA Assistant
        ↓
Optional AI-enhanced QA Assistant
```

The assistant is not a separate chatbot placed beside the existing tools. It is a common layer over the same project data and QA workflow.

### Development roadmap

#### Stage A — Project Context & QA Workspace
**Goal:** give all QA modules one shared project context.

Simple meaning:
- create a QA project;
- store project name, product/version and basic context;
- make requirements, test cases, bugs, execution results and other artifacts belong to a project;
- allow modules to reuse the same project data instead of working as isolated tools;
- keep the first implementation local/browser-based.

Expected result:
**the user can open one project and see all QA work connected to it.**

#### Stage B — QA Assistant shell
**Goal:** create the assistant's central working area.

Simple meaning:
- show the current project context;
- show what QA work already exists;
- provide actions such as “analyze requirement”, “create tests”, “prepare test data”, “check coverage”;
- initially these actions use the deterministic QA core, not AI.

Expected result:
**the app starts behaving like an assistant, even with AI completely disabled.**

#### Stage C — Requirement Intelligence
**Goal:** automatically find problems in requirements using deterministic rules.

Simple meaning:
- detect empty or incomplete requirements;
- find ambiguous wording where rules can identify it;
- detect missing acceptance criteria;
- identify missing actors, inputs, outputs or expected behavior where applicable;
- show exactly why a requirement needs attention.

Expected result:
**the tester gets a structured requirement-quality report instead of only a text-analysis box.**

#### Stage D — Test Design Assistant
**Goal:** turn requirements into appropriate test-design work.

Simple meaning:
- determine which test-design techniques fit the requirement;
- generate equivalence classes;
- generate boundary values;
- generate decision tables;
- generate state-transition cases;
- generate pairwise combinations where appropriate;
- explain which technique was selected and why.

Expected result:
**the tester can move from requirement → test ideas without manually rebuilding the same data.**

#### Stage E — Test Case Factory
**Goal:** convert test ideas into usable test cases.

Simple meaning:
- generate structured test cases from selected scenarios;
- reuse project conventions and templates;
- connect each test case to its source requirement;
- detect duplicate or nearly duplicate cases;
- allow editing before saving.

Expected result:
**test cases become reusable project artifacts rather than temporary generated text.**

#### Stage F — Traceability & Evidence
**Goal:** connect the whole QA chain.

Simple meaning:
- requirement → test case;
- test case → execution;
- execution → bug;
- requirement → coverage;
- keep evidence and notes connected to the relevant artifact.

Expected result:
**the tester can answer “what was tested, why, and what happened?” without searching through separate modules.**

#### Stage G — Test Execution Workspace
**Goal:** make QA Navigator useful during an actual test cycle.

Simple meaning:
- create test runs;
- execute selected test cases;
- record passed/failed/blocked results;
- attach notes/evidence;
- create or link bugs directly from failed tests;
- calculate execution progress.

Expected result:
**the application can be used during real manual testing, not only during test preparation.**

#### Stage H — Bug Assistant
**Goal:** make bug reporting faster and more consistent.

Simple meaning:
- create a bug from a failed test;
- reuse steps, expected result and actual result;
- validate required bug fields;
- detect obvious missing information;
- keep the bug connected to the test and requirement.

Expected result:
**a failed test can become a structured bug report without copying information manually.**

#### Stage I — Risk Engine
**Goal:** help the tester decide where attention is needed based on transparent rules.

Simple meaning:
- calculate risk indicators from impact, priority, coverage, failures and other explicit project data;
- show the factors behind each indicator;
- never hide the calculation behind an unexplained AI score.

Expected result:
**the tester can see which areas require additional testing and why.**

#### Stage J — Release Assistant
**Goal:** assemble the QA state into a release picture.

Simple meaning:
- show execution progress;
- show pass/fail/blocked results;
- show open bugs by severity/priority;
- show requirement coverage;
- show known risks;
- generate a structured release report.

Expected result:
**the tester can prepare a release QA summary from project data instead of collecting it manually.**

#### Stage K — Optional AI Grounding
**Goal:** add AI only after the deterministic core is useful on its own.

Simple meaning:
- send only the necessary project context to the user-selected external provider;
- ask AI for suggestions, alternative test ideas, explanations or review;
- validate returned structured data;
- never make AI-generated content silently become trusted project data.

Expected result:
**AI makes the assistant more helpful, but the product still works when the API key is absent, unavailable or the provider fails.**

#### Stage L — Knowledge Assistant
**Goal:** connect the QA handbook to the current task.

Simple meaning:
- explain QA concepts in simple language;
- point the tester to relevant handbook topics;
- explain why a technique is useful for the current requirement;
- eventually use project context to make explanations more relevant.

Expected result:
**the application can act as both a work tool and a learning assistant.**

#### Stage M — API / Web Assistant
**Goal:** extend the assistant from project artifacts to real application checks.

Simple meaning:
- help prepare API test scenarios;
- inspect HTTP requests/responses supplied by the user;
- generate checks and test data;
- support repeatable manual API testing workflows.

Expected result:
**QA Navigator becomes useful for practical web/API testing, not only documentation.**

#### Stage N — Automation Assistant
**Goal:** prepare the tester for automation without making automation mandatory.

Simple meaning:
- generate automation-ready scenarios from existing test cases;
- suggest selectors/assertions/test structure where deterministic rules allow;
- optionally generate code through the external AI layer;
- keep generated automation reviewable before use.

Expected result:
**manual testing artifacts can become a starting point for automation.**

### Order of implementation

The order is intentional:

1. **Project Context** — first connect the data.
2. **Assistant shell** — then connect the user experience.
3. **Requirement Intelligence** — understand what needs testing.
4. **Test Design** — derive test ideas.
5. **Test Case Factory** — turn ideas into artifacts.
6. **Traceability** — connect artifacts.
7. **Execution** — use them during testing.
8. **Bug Assistant** — close the failure loop.
9. **Risk Engine** — prioritize attention using transparent rules.
10. **Release Assistant** — summarize the whole project.
11. **Optional AI** — accelerate the mature workflow.
12. **Knowledge/API/Automation assistants** — extend the product.

This sequence prevents the project from becoming a collection of disconnected AI features.

### Immediate implementation milestone

**Next development milestone: Stage A — Project Context & QA Workspace.**

Before changing application behavior, inspect:
- `src/app/domain/types.ts`;
- `src/app/core/app-context.tsx`;
- `src/app/core/constants.ts`;
- current Project Workspace models;
- Requirements models;
- Test Execution models;
- Documentation models;
- existing localStorage boundaries.

Then introduce the smallest stable project-context contract and regression tests before integrating it into UI.

The first milestone must preserve all existing localStorage keys and existing feature behavior.



## 7.1.20 Handbook learning mode — 2026-09-29

Implemented the first learning-mode slice without changing the approved curriculum.

Scope:
- added a dedicated **Режим обучения** entry point to the existing QA Knowledge Base;
- added exactly **Module 1. Теория тестирования**;
- added exactly the 10 user-approved lessons, in the requested order;
- reused only existing handbook material already present in the repository;
- for SDLC, Severity vs Priority, and Test Pyramid, configured bounded content extraction so unrelated neighboring material is not shown in the lesson;
- grouped the existing test-design topics under the single approved Module 1 lesson;
- added local, versioned learning progress storage;
- added previous/next navigation and explicit completion state;
- kept the existing handbook search, filters, bookmarks, hierarchy and topic IDs unchanged.

No additional learning topics were introduced.

Regression coverage:
- exact Module 1 lesson titles and count;
- no Module 2–5 content introduced;
- bounded-section configuration for topics containing adjacent material;
- learning progress storage key contract.

The learning mode is intentionally separate from the existing reference-mode UI so the handbook remains usable as both a reference and a sequential course.


### 7.1.21 Module 1 STLC lesson — 2026-09-29
Added the user-requested **STLC: Жизненный цикл тестирования ПО** lesson directly after SDLC. The lesson reuses only the existing STLC section already present in the f6 handbook topic; no new external theory was introduced. Module 1 now contains 11 lessons.


### 7.1.22 Module 2 learning materials — 2026-09-29

Extended the separate Handbook learning mode with **Module 2. Погружение в контекст** using the user's supplied curriculum and study material.

Implemented:
- kept the exact Module 2 topic order:
  1. Что такое стек проекта?
  2. Команда проекта
  3. Методологии разработки: как организовать работу над проектом
  4. Scrum
  5. Спринт
  6. Покер планирования
  7. Ретроспектива
  8. Видео мероприятий Scrum
  9. Видео о методологиях
  10. Kanban
  11. Смешанные модели
  12. Типы компаний;
- added the supplied project-stack, team-role, methodology, Scrum, Sprint, Planning Poker, retrospective, Kanban and hybrid-model material;
- placed Shift-Left Testing inside the Methodologies lesson;
- included the supplied V-Model, Spiral, Iterative, Agile, Scrum, Kanban, Scrumban and Kanplan comparison material in the Methodologies lesson;
- kept the two video lessons and Type of Companies lesson in the curriculum without inventing missing source material;
- moved Module 2 learning content into a dedicated handbook-learning-module2.ts file to keep responsibilities modular;
- added module selection to the learning-mode UI while preserving the existing Module 1 order and progress storage;
- added regression coverage for Module 2 title/order/content anchors.

No Module 3–5 topics were introduced.


### 7.1.23 Module 3 learning materials — 2026-09-29

Extended the separate Handbook learning mode with **Module 3. Тестирование фронтенда** using the user's supplied curriculum and material.

Implemented:
- kept the exact seven Module 3 topics and their order:
  1. Что такое фронтенд и бэкенд
  2. Тестовые окружения (стенды)
  3. Тестирование фронтенда
  4. Мини-гайд по тестированию GUI
  5. HTML
  6. CSS
  7. DevTools — главный инструмент;
- added the supplied frontend/backend/API interaction and Network-based bug localization material;
- added Dev/QA-Stage/Integration/Preprod/Prod environment guidance;
- added frontend, GUI, HTML and CSS QA checklists;
- added the supplied DevTools, HTTP status-code and troubleshooting flow;
- preserved the learning-mode curriculum as a separate sequential layer over the reference Handbook;
- added regression coverage for Module 3 topic count, exact order and key content anchors.

The source states that frontend/backend percentages are project-dependent; the material therefore does not treat 20%/80% as a universal rule.

No Module 4 or Module 5 topics were introduced.


### 7.1.24 Module 4 learning materials — 2026-09-29

Extended the separate Handbook learning mode with **Module 4. Тестовая документация** using the user's supplied curriculum and study material.

Implemented:
- kept exactly four Module 4 topics in the supplied order:
  1. Что такое тестовая документация?
  2. В чем важность тестовой документации?
  3. Тест-план (Test Plan)
  4. Тест-кейс (Test Case);
- added the supplied explanation of the purpose and value of test documentation;
- added the eight key documentation types: Test Strategy, Test Plan, Test Case, Test Scenario, RTM, Test Data, Bug Report and Test Summary Report;
- added the Test Plan structure with eight parts, entry/exit criteria, resources, procedures, prerequisites and risks;
- added the supplied travel-app Test Plan example;
- added Test Case types, atomicity, regression use and the full field structure;
- added a minimal Test Case example and exam-ready summaries;
- connected Module 4 to the existing sequential learning-mode module selector;
- added regression coverage for exact topic count, order and key documentation/test-case anchors.

No Module 5 topics were introduced.


### 7.1.25 Module 4 extension: API test cases and checklists — 2026-09-29

Extended Module 4 with the user's additional study material, preserving the existing four topics and appending exactly three new topics in order:

1. Тест-кейсы для бэкенда и API
2. Чек-лист (Checklist)
3. Тест-кейсы vs Чек-листы — что и когда выбирать

Implemented:
- backend/API testing focus: API contract, HTTP methods/endpoints, response statuses and structure, business logic, error handling, Kafka and database checks;
- API test-case documentation rules and a concrete API + Kafka + DB example;
- checklist definition, use cases, advantages, limitations and a real analytical-report checklist example;
- checklist wording variants;
- detailed Test Case vs Checklist comparison and context-based selection;
- hybrid approach for critical versus routine checks;
- exam-ready rules and guidance for time-constrained testing.

A factual correction was applied to the supplied API example: HTTP **201 Created** is used instead of the technically incorrect “201 OK”.

Regression coverage now checks all seven Module 4 topics, their exact order, and key API/checklist anchors.


### 7.1.26 Module 4 extension: Bug Report, Test Summary Report and defect classification — 2026-09-29

Extended **Module 4. Тестовая документация** with the next three user-supplied topics, appended after the existing seven topics:

8. Баг-репорт (Bug Report)
9. Пример отчета по тестированию (Test Summary Report)
10. Баг, ошибка, дефект и их классификация

Implemented:
- added the Bug Report definition, purpose, developer-oriented writing rule, minimum structure, reproduction example and practical writing advice;
- added the Test Summary Report example with project context, testing goals, methods, tools, environment, checklists and testing results;
- added the Error → Defect/Bug distinction and examples;
- added common reasons why defects occur;
- added Severity classification: Blocker, Critical, Major, Minor and Trivial;
- added Priority classification: High, Medium and Low;
- explicitly separated Severity (impact) from Priority (urgency);
- preserved the existing seven Module 4 topics and their order;
- kept the module as a strict sequential learning curriculum with no Module 5 topics introduced;
- extended the handbook-learning regression test to assert all 10 Module 4 topics, exact order, count and key Bug Report/Test Summary/Severity/Priority anchors.

Where severity definitions or priority policies vary between teams, the lesson states that the project-specific rules take precedence.


### 7.1.27 Module 4 extension: defect lifecycle, documentation workflow and bug localization — 2026-09-29

Extended Module 4 with the next seven user-supplied topics, preserving all previous topics and their order:

11. Жизненный цикл дефекта (Bug Life Cycle)
12. Баг vs задача на доработку (Feature Request)
13. Основные шаги документирования дефекта
14. Pre-release баг и Production Bug
15. Где ведут тестовую документацию
16. Локализация багов
17. Работа с задачей при написании тестовой документации

Implemented:
- documented the full defect lifecycle from New through Closed, Reopened, Rejected, Deferred and Duplicate;
- separated defects from feature requests;
- documented a practical defect-reporting sequence and a complete example;
- explained differences between pre-release and production defects;
- documented common categories of test-documentation storage and management tools;
- added a step-by-step bug-localization algorithm using reproduction, DevTools, Network/Console, database checks and logs;
- documented QA work with a task from requirements clarification through test design, test-case writing and review;
- added test-case best practices: clear naming, expected results, test-data references, design links, priority and atomicity;
- extended the regression test to cover all 17 Module 4 topics and key anchors;
- kept the learning curriculum sequential and did not introduce Module 5.

As with earlier lessons, the material notes that concrete workflows, statuses and tools vary by company and project.


### 7.1.28 Module 4 exam-focused consolidation and test-case best practices — 2026-09-29

Added the user-supplied exam-oriented consolidation layer to Module 4 without changing the existing topic order.

Added topic 18:
18. Лучшие практики тест-кейсов

The lesson includes:
- the universal learning/answering formula: **Что это? → Зачем? → Из чего состоит? → Пример**;
- practical rules for test-case naming, steps, test data, design links, priority and atomicity;
- a detailed example of a structured oral exam answer;
- the 12-item “most important cheat sheet”;
- 15 short phrases to memorize;
- the final one-line map: documentation → plan → case → checklist → bug report → severity → priority → retest → localization → feature request.

The existing 17 Module 4 topics remain unchanged in order; the new lesson consolidates and reinforces them rather than replacing their detailed material. Regression coverage was extended from 17 to 18 topics and checks the new exam anchors.


### 7.1.29 Telegram Mini App CSP hardening — 2026-09-29

Verified the reported Telegram WebView console output against the current branch.

Confirmed repository-side issue:
- src/styles/fonts.css imported Google Fonts from https://fonts.googleapis.com/.
- Telegram Mini App WebViews can enforce style-src 'self' 'unsafe-inline', which blocks that external stylesheet.
- Removed the external import so the application no longer depends on a third-party stylesheet and falls back to the existing local/system font stack.

Telegram SDK messages were also traced:
- web_app_request_theme, web_app_request_viewport, safe-area requests, web_app_ready, and web_app_expand are Telegram WebView initialization messages, not application errors.
- The Header color is not supported in version 6.0 and Background color is not supported in version 6.0 warnings originate from Telegram's injected WebApp SDK. The repository contains no direct Telegram.WebApp.setHeaderColor / setBackgroundColor call and no Telegram WebApp SDK dependency, so these warnings are not currently attributable to repository code and should not be fixed by inventing an app-side workaround.

No Telegram API behavior was changed without a repository-side call to modify.


### 7.1.30 Stage A project context foundation — 2026-09-30

Started the immediate **Stage A — Project Context & QA Workspace** milestone.

Implemented:
- introduced a stable `QAProject` domain contract in `src/app/domain/project.ts`;
- extracted project creation, update, removal and active-project resolution into pure, reusable domain functions;
- centralized the existing project localStorage keys under `STORAGE_KEYS` without renaming them;
- added runtime validation for persisted projects and the active-project ID;
- moved project state into the global AppContext so the Workspace is no longer a second independent persistence boundary;
- preserved the existing project creation, selection and deletion behavior while making the active project available to all future feature modules;
- added executable regression coverage for project-domain operations and project persistence validation;
- integrated the project-context test into `npm run verify`.

Compatibility:
- existing `qa_navigator_projects` and `qa_navigator_active_project` storage keys remain unchanged;
- legacy raw JSON remains readable through the existing storage boundary;
- no existing QA artifact storage keys were changed;
- `main` remains untouched.

Next Stage A slice:
- connect project identity to requirements, test cases, executions and defects without breaking existing stored artifacts;
- add project-scoped derived metrics to the Workspace only after the artifact ownership contract is established.


### 7.1.31 Build regression — HandbookModule JSX escape corruption — 2026-09-30

Fixed a concrete Vite/esbuild build failure in `src/app/features/handbook/HandbookModule.tsx`.

Root cause:
- a generated edit had inserted literal `\\n` sequences into JSX markup instead of real line breaks;
- the resulting source contained a backslash immediately before JSX content, so esbuild reported `Expected ">" but found "\\"` at the affected `<div>` block.

Fix:
- restored the affected JSX block as valid multiline JSX;
- preserved the learning-mode button and surrounding handbook UI behavior;
- no curriculum/content changes were made.

The fix is isolated to the syntax corruption reported by the deployment build.


### 7.1.32 CI test regression — Module 4 Kafka topic assertion — 2026-09-30

Investigated the reported `npm run verify` failure in the extended Module 4 learning test.

Root cause was localized to the regression test, not the handbook content:
- the test used `/create\\.payment/`, which requires a literal backslash before the dot;
- the documented topic is correctly `create.payment` and contains no backslash;
- therefore the assertion could never match the valid source text.

Fix:
- replaced the ambiguous regular-expression assertion with an exact `source.includes("create.payment")` contract assertion;
- kept the Kafka topic documentation unchanged;
- retained the existing Module 4 title/order/count and content assertions.

Additional verification performed:
- inspected all current `scripts/*.test.mjs` files for similar escaping patterns;
- inspected the current navigation contract and project-context tests;
- confirmed no Git conflict markers in the repository search;
- confirmed the branch remains `refactor/handbook-hierarchy` and PR #12 targets `main` without modifying `main`.

Execution limitation:
- the current environment cannot resolve `github.com` for a local clone, and GitHub reports no workflow run associated with the new head commit yet; therefore a new remote `npm run verify` result is not claimed until GitHub/Vercel executes it.

### 7.1.33 CI regression — cross-realm project-domain assertions — 2026-09-30

Investigated the next failure exposed after the Module 4 test was corrected.

Root cause:
- `scripts/project-context.test.mjs` transpiled TypeScript and executed it with `vm.runInNewContext`;
- returned objects and arrays therefore belonged to a separate JavaScript realm;
- Node's strict `assert.deepEqual` rejected values with identical structure because their prototypes came from different realms;
- the project-domain implementation itself returned the expected normalized data.

Fix:
- changed the test loader to compile and execute the transpiled CommonJS module through Node's `Module` in the host realm;
- preserved the existing assertions so they continue to verify actual object structure rather than weakening them with serialization-based comparisons.

No production project-domain behavior was changed.

### 7.1.34 TypeScript regression — Markdown backticks inside Module 4 template literals — 2026-09-30

Investigated the TypeScript failures exposed after the project-context test loader was corrected.

Root cause:
- several Module 4 lesson bodies are stored as TypeScript template literals;
- the lesson content also contains Markdown inline-code spans and fenced code blocks using backticks;
- unescaped backticks prematurely terminated those template literals and caused the cascade of TS1127/TS1005/TS1109/TS17002 syntax errors reported by `tsc`.

Fix:
- escaped the 34 raw Markdown backticks inside Module 4 template-literal lesson bodies;
- kept the rendered Markdown content semantically unchanged;
- did not alter the Module 4 curriculum or lesson order.

### 7.1.35 TypeScript regression — literal \\n sequences in HandbookModule JSX — 2026-09-30

Investigated the remaining `tsc` failure after Module 4 template-literal syntax was corrected.

Root cause:
- `src/app/features/handbook/HandbookModule.tsx` contained a generated JSX header block with literal `\\n` text instead of actual line breaks;
- TypeScript parsed the backslash characters as invalid JSX content and reported TS1127/TS1382/TS17002 plus cascading syntax errors.
- the only other `\\n` occurrence in the file is inside an intentional JavaScript template literal used to build searchable text and is valid.

Fix:
- restored the affected header block as real multiline JSX;
- preserved the learning-mode button and surrounding UI behavior;
- verified the corrupt block is isolated rather than replacing valid template-literal escapes globally.

### 7.1.36 TypeScript regression — malformed Module 4 array separator and readonly lesson collections — 2026-09-30

Investigated the remaining `tsc` errors after the JSX and template-literal fixes.

Two independent issues were localized:

1. `src/app/features/handbook/handbook-learning-module4.ts` contained a stray `},,` between lessons 7 and 8. The extra comma creates an `undefined` element in the array, which caused the array to be inferred as a union containing `undefined`.
2. `LearningModule.lessons` in `handbook-learning.ts` was mutable (`LearningLesson[]`) while Module 2–4 lesson constants are intentionally readonly arrays.

Fixes:
- removed the stray array separator;
- changed `LearningModule.lessons` to `readonly LearningLesson[]` so the module contract matches the existing immutable lesson collections.

No lesson content or curriculum order was changed.


### 7.1.37 Learning Mode visual infographic style standard — 2026-09-30

Defined the reusable visual standard for all future Learning Mode lesson infographics.

Style contract:
- premium educational IT infographic / visual learning cheat sheet;
- vertical portrait format, approximately 2:3;
- white or very light background;
- clean flat-vector illustration with a subtle paper/card aesthetic;
- modular information architecture using rounded rectangular cards;
- thin borders, very light pastel card backgrounds and minimal shadows;
- dark navy headings with prominent blue numbered section markers;
- secondary soft pastel palette: blue, lavender, mint, pale yellow, light pink and soft orange;
- modern rounded/geometric sans-serif typography in the style of Manrope, Inter, Nunito Sans, Rubik or Montserrat;
- friendly flat educational vector illustrations that support the concept without competing with text;
- consistent outline/flat-fill icon set with matching stroke width and visual weight;
- diagrams, flowcharts, cycles, timelines, comparison tables and visual models used to turn complex concepts into understandable structures;
- concise educational text: information must be compressed visually while preserving the full meaning;
- optional labels such as «Важно», «Суть», «Пример» and «Где применяется»;
- a compact «Шпаргалка» summary area may be used for final revision.

Language and content rules:
- primary infographic text is strictly Russian Cyrillic;
- English is allowed only for professional terms such as API, QA, Test Case and Bug Report;
- the infographic must explain and model the topic visually rather than merely decorate the lesson;
- the target feeling is: «Сложную IT-тему разложили на одну красивую, понятную страницу».

Explicit exclusions:
- no photorealism;
- no 3D rendering;
- no glassmorphism;
- no dark backgrounds;
- no excessive gradients;
- no heavy shadows;
- no excessive decorative elements;
- no corporate-presentation visual style.

This standard is a reusable design contract for future Module 1–4 and subsequent Learning Mode infographic creation. It does not itself create or replace any infographic assets.


### 7.1.38 Learning Mode lesson infographics — 2026-09-30

Implemented the complete infographic presentation layer for Learning Mode without changing lesson content.

Completed:
- added `src/app/features/handbook/LearningInfographic.tsx` as a reusable visual layer;
- added a dedicated module overview infographic for every Learning Mode module;
- added an individual infographic definition for all 48 existing lessons across Modules 1–4 (11 + 12 + 7 + 18);
- used topic-specific visual models: flows, layers, cycles, comparisons, checklists, networks, timelines and pyramids;
- kept all existing lesson text, titles, order and IDs unchanged;
- integrated module and lesson infographics into `HandbookLearningMode.tsx`;
- added regression coverage requiring an infographic definition for every lesson ID and verifying both infographic levels are rendered.

The infographic layer is presentation-only: it does not replace, rewrite or mutate educational lesson content.


### 7.1.39 Knowledge Base — testing types classification expansion — 2026-09-30

Expanded the canonical **«Виды тестирования»** knowledge-base topic (`tt2`) on `refactor/handbook-hierarchy`.

Added and structured the eight classification axes:
1. by object and goals;
2. by system knowledge;
3. by timing and purpose;
4. by code execution;
5. by automation;
6. by scenario positivity;
7. by degree of formalization;
8. by testing level / scale.

Also added:
- Functional vs Non-functional testing;
- Performance subtypes;
- Usability, Security, L10n/I18n, Accessibility, Compatibility and Installation;
- Black-box / Gray-box / White-box;
- Smoke / Sanity / Regression / Re-test / Critical path;
- Static / Dynamic;
- Manual / Automated;
- Positive / Negative / Destructive;
- Scripted / Exploratory / Ad hoc;
- Unit / Integration / System / Acceptance (UAT);
- testing-level pyramid;
- explanation of how classifications intersect;
- compact revision cheat sheet.

Content remains in the existing `tt2` topic; no topic IDs, curriculum order or Learning Mode lesson content were changed.

Added a regression contract in `scripts/handbook-hierarchy.test.mjs` to protect the eight classification axes and key terminology from accidental removal.

No other branch was modified.

### 7.1.40 Learning Mode infographic semantic/presentation refinement — 2026-09-30

Refined the Learning Mode infographic layer without changing any lesson content, titles, IDs or curriculum order.

Implemented:
- upgraded all 48 lesson visual definitions from a generic card model to explicit topic-specific visual metadata;
- added six reusable pastel accent variants while keeping the light educational visual standard;
- added explicit visual-model labels for sequence, layers, cycle, comparison, checklist, relationships, action order and testing levels;
- improved responsive layouts for 3-, 4- and 18-lesson module collections;
- added numbered visual steps, clearer card hierarchy and topic-model badges;
- improved long-label wrapping so professional terms remain readable on narrow screens;
- added semantic `aria-label` attributes to infographic sections and decorative icons;
- kept the infographic strictly presentation-only: lesson source text and curriculum data were not modified;
- strengthened regression coverage so every one of the 48 lessons must have an explicit semantic `V(...)` infographic definition.

The infographic layer remains deterministic and asset-free, using the existing icon library and Tailwind classes.

### 7.1.41 Fix invalid template-string delimiters in testing types topic — 2026-09-30

Fixed a TypeScript parsing failure in `src/app/handbook-data-part-1.ts` around the `tt2` topic.

Root cause:
- the opening and closing template-string delimiters of `tt2.content` had been written as escaped backticks at the TypeScript source level;
- this produced parser errors such as `TS1127: Invalid character` and cascading `TS1005: ',' expected` diagnostics.

Fix:
- restored real template-string delimiters for `tt2.content`;
- preserved the escaped Markdown code-fence backticks inside the template string;
- added a regression test that protects the `tt2` template-string boundary.

No lesson content or classification structure was changed.


### 7.1.42 Roadmap synchronization and Learning Mode mobile accessibility — 2026-10-05

Repository state synchronized with the actual merged state after PR #14.

Current facts:
- handbook hierarchy refactor is completed and merged into `main`;
- Test Design decomposition is completed;
- Documentation decomposition milestone is completed;
- storage version boundary and backup/import contracts are implemented;
- Project Context foundation is implemented;
- Learning Mode is implemented;
- all 48 lesson infographic definitions are present;
- Learning Mode mobile entry-point regression coverage exists;
- the concrete regression was an accessibility-contract mismatch: the test required `aria-label="Открыть режим обучения"` and the mobile trigger also needed the responsive width contract; both source-level issues are now fixed on this branch.

Next immediate task:
1. add the required accessible label to the Learning Mode button without changing lesson content or behavior — DONE;
2. keep the Learning Mode trigger full-width on small screens and compact on larger screens — DONE;
3. run the relevant Learning Mode regression tests;
4. run the full verification gate;
5. keep the roadmap synchronized with the result.

Next product/engineering milestone after this fix:
- semantic review of all 48 lesson infographics so the visual model matches the concept being taught (for example, cycles as cycles, API as request/response, levels as a pyramid, comparisons as comparisons);
- then continue production hardening: accessibility, responsive behavior, validation, performance and critical-flow regression coverage.

No lesson educational text is to be changed as part of the accessibility fix.

### 7.1.43 Semantic lesson infographic upgrade — 2026-10-05

Upgraded the Learning Mode lesson infographic layer from a generic label/card presentation to a topic-specific educational poster model.

Implemented:
- kept all 48 lesson IDs, titles, source content and curriculum order unchanged;
- expanded every lesson visual definition with structured explanatory cards and a topic-specific takeaway;
- mapped the visual model to the concept: flows for processes, cycles for iterative work, pyramids for levels, comparisons for distinctions, layers for architecture, networks for relationships and checklists for repeatable checks;
- added concise explanatory Russian text inside the infographic so the visual itself teaches the core concept instead of only decorating the lesson;
- preserved the project visual contract from 7.1.37: light background, flat vector language, pastel accents, rounded cards, navy headings, blue numbered markers, restrained shadows and no 3D/glassmorphism/dark backgrounds;
- improved mobile wrapping and desktop card hierarchy;
- kept the infographic presentation-only and asset-free.

Validation target:
- 48/48 lesson definitions must remain present;
- focused Learning Mode regression must pass;
- full verify must pass before this milestone is considered complete.

Next:
- inspect the rendered Learning Mode posters for visual consistency at mobile and desktop widths;
- fix only concrete visual/semantic defects found during verification;
- then continue production hardening.


### 7.1.44 Learning Mode direct navigation — 2026-10-05

Implemented on `feat/semantic-learning-infographics`:

- added a persistent in-page "Быстрая навигация" panel for Learning Mode;
- module tabs switch directly between all four learning modules;
- lesson number buttons switch directly to any lesson in the active module;
- selecting a lesson smoothly scrolls the learner to the lesson content;
- the active lesson and completed lessons have distinct navigation states;
- navigation exposes semantic labels and ARIA tab/current-state information;
- module content and lesson content receive stable IDs for direct in-page targeting;
- added regression coverage for the navigation contract in `scripts/handbook-learning.test.mjs`;
- existing lesson content, IDs and curriculum order remain unchanged.

Next:
- run focused Learning Mode tests and full verification;
- inspect the semantic infographic rendering on mobile and desktop layouts;
- continue production hardening based on concrete verification results.



### 7.1.47 Dark-theme infographic text contrast — 2026-10-05

- corrected text contrast inside Learning Mode infographic cards and semantic diagram blocks for dark theme;
- retained the pastel card backgrounds and existing infographic structure;
- dark-theme text now explicitly switches to black for block titles and explanatory text where the dark theme previously left low-contrast slate/blue text;
- lesson source content and visual metadata were not changed.

### 7.1.46 Poster card rotation contract — 2026-10-05

- normalized infographic `Card` rotation from `±0.3deg` to the required `±0.35deg` poster hierarchy values;
- preserved the existing card layout, content and visual semantics; this is a presentation-only correction;
- implementation committed on `feat/semantic-learning-infographics`.

### 7.1.45 Semantic infographic rendering — 2026-10-05

Refined the Learning Mode infographic renderer so the declared visual model changes the actual information architecture instead of only changing a label:

- flow topics now use explicit directional step structure;
- timeline topics use an ordered vertical progression;
- checklist topics use actionable check markers;
- comparison topics use a compact two-column comparison table;
- network topics use a relationship-oriented concept map;
- cycle topics show directional progression plus an explicit repeat-cycle marker;
- pyramid topics preserve hierarchical width and level order;
- layer topics preserve stacked architectural hierarchy;
- all visual models now expose the topic's declared key labels as a compact semantic legend;
- the visual language remains a premium educational poster: white base, pastel accents, dark-blue typography, rounded modular cards, compact information density and flat-vector UI;
- lesson source text and curriculum data are unchanged.

This block specifically addresses the requirement that the infographic must explain the lesson's meaning visually rather than act as decorative cards.

Next:
- verify all Learning Mode tests and TypeScript/build checks;
- inspect rendered posters for concrete overflow, density or semantic mismatches;
- correct individual lesson visual metadata where the diagram does not faithfully represent the source lesson.


### 7.1.48 Infographic content-density and visual-memory hardening — 2026-10-05

- rebuilt the Module 1 “Принципы тестирования” visual cheat sheet to explicitly represent all 7 testing principles in their canonical Russian names in compact, exam-friendly cards;
- each principle now includes its practical memory cue: what the principle means and what decision it changes for a tester;
- added semantic decorative motifs that visually reinforce the diagram type: flow, layers, cycle, comparison, checklist, network, timeline and pyramid;
- corrected empty Module 2 video/placeholder lessons so their infographics do not invent source facts that are absent from the lesson text;
- strengthened dark-theme contrast for infographic and module-map text;
- added regression coverage for all seven principles, decorative motif rendering, missing-source-content protection and dark-theme text contrast;
- lesson source content, lesson IDs and curriculum order remain unchanged.

Next:
- continue the content-density audit across all 48 lesson infographics, comparing every card and label against its source lesson;
- expand compact visual summaries where source concepts, examples, comparisons, metrics or decision rules are still missing;
- keep each infographic presentation-only and optimized for memorization rather than reproducing the lesson verbatim.


### 7.1.49 Cross-module infographic content audit — 2026-10-05

- expanded compact visual summaries for Module 3 frontend lessons so the infographics retain the source's architecture flow, environment chain, GUI checks, HTML/CSS essentials and DevTools diagnostic algorithm;
- expanded key Module 4 documentation/defect infographics with source-backed structure, criteria, fields, statuses, workflows and decision rules;
- preserved examples and concrete terms where they materially improve memorization;
- avoided inventing educational facts for lessons whose source content is empty;
- retained the premium poster model: semantic diagram + compact cards + visual-memory motif + concise takeaway;
- all lesson source text, IDs and curriculum order remain unchanged.

Quality rule for the next audit:
**source text → compressed facts → visual relationship → memory cue**. If a source concept is not represented by one of these layers, the infographic is not considered complete.

### 7.1.50 Compact seven-principles infographic + PDF export — 2026-10-05

- reduced the Module 1 “Принципы тестирования” infographic header to the single title **«7 принципов тестирования»** plus a compact PDF action;
- removed the secondary topic/model labels from this cheat sheet so the seven principles start immediately after the title;
- tightened the seven-principles layout into a compact two-column card grid on larger screens while preserving mobile stacking;
- assigned a small principle-specific icon to every principle so the graphic cue matches its meaning instead of repeating one generic icon;
- added client-side PDF export for lesson visual cheat sheets using html2canvas + jsPDF, with automatic A4 fitting and multi-page fallback;
- PDF controls are excluded from the captured artwork;
- removed the legacy **«визуальная модель темы»** footer;
- added regression coverage for the compact header, per-principle icon contract and PDF export path.

Validation target:
- focused test:handbook-learning passes;
- TypeScript and production build pass;
- PDF export is browser-side and requires no paid API/service.

Next:
- verify the rendered seven-principles poster at mobile and desktop widths;
- verify the generated PDF visually in-browser;
- continue only with concrete defects found during verification.

### 7.1.51 Semantic vector illustrations for seven testing principles — 2026-10-05

- replaced the seven green check markers with dedicated semantic vector mini-illustrations in the same visual position;
- removed the checkmark glyphs completely from the seven principle cards;
- created seven different inline SVG compositions so each principle has its own visual metaphor: defect discovery, finite coverage, early detection, defect clustering, pesticide effect, contextual relationships and quality-vs-usefulness;
- kept the illustrations compact, flat and multi-color to preserve the premium educational poster language without adding external image assets or paid services;
- tightened each principle card to a two-zone composition: illustration + compressed explanation;
- extended regression coverage to lock the dedicated SVG illustration contract and prevent the old checkmark/icon treatment from returning.

Next:
- run focused handbook-learning tests plus TypeScript/build verification;
- inspect the rendered poster at mobile and desktop widths and adjust only evidence-based visual defects.


### 7.1.52 Vector visual language extended to all infographic cards — 2026-10-05

- replaced the generic Lucide glyph treatment in regular infographic cards with compact semantic SVG mini-illustrations;
- illustrations now follow the declared diagram type: flow/timeline, layers, compare, network, cycle, pyramid and checklist each use a distinct visual grammar;
- preserved compact card density while giving the illustration a dedicated visual zone beside the card title;
- applied the same illustration treatment to non-principle checklist cards, removing generic checkmark-style decoration from the learning poster;
- used inline multi-color flat SVG only, avoiding external image dependencies and keeping PDF export self-contained;
- added regression coverage for the vector illustration component and every supported diagram-kind branch.

Next:
- run focused handbook-learning tests and TypeScript/build verification;
- inspect the complete 48-lesson visual language for any cards where the semantic illustration needs topic-specific refinement.


### 7.1.53 Unified infographic presentation system — 2026-10-05

Standardized the visual shell across all Learning Mode lesson and module infographics.

Implemented:
- every lesson infographic now uses the same header hierarchy: lesson number, `Инфографика` label, visual-model label, lesson title and the same compact save control;
- removed the special-case header/body presentation previously used only by “7 принципов тестирования” so it follows the same layout contract as every other lesson;
- standardized the infographic body spacing, “Ключевая схема” helper row, semantic motif, diagram area and takeaway treatment;
- renamed the visible PDF action to **«Сохранить»** while preserving the client-side A4/multi-page PDF generation;
- module overview infographics now use the same outer shell, header hierarchy, light grid background and **«Сохранить»** control;
- module and lesson PDF captures exclude the save button through the existing `data-pdf-ignore` contract;
- preserved all 48 lesson definitions, lesson source text, curriculum order and semantic SVG illustration system;
- updated regression coverage for the unified header, module/lesson save controls and shared presentation contract.

No educational content was changed.

Next:
- run focused `test:handbook-learning`, TypeScript and production build;
- inspect mobile/desktop rendering for concrete spacing or overflow defects;
- only then continue topic-specific illustration refinement.


### 7.1.54 Compact per-topic infographic layout restored — 2026-10-05

Corrected the previous 7.1.53 presentation change.

The requirement is **not** to give every lesson the same generic header content. Each infographic keeps its own topic title from `lesson.title`.

Updated lesson presentation:
- restored the compact header pattern used by **«7 принципов тестирования»**;
- the header now contains the actual title of the current lesson and the same compact **«Сохранить»** action;
- **«7 принципов тестирования»** remains a special topic title, exactly as requested;
- all other lesson infographics now use the same compact header/body layout as the seven-principles cheat sheet;
- removed the generic `Ключевая схема` / helper-row layer that had been introduced as a shared header treatment;
- preserved each topic's own semantic diagram, cards, illustrations and source-backed content;
- preserved PDF generation and save-button behavior.

The visual language is shared; the **content/title is topic-specific**.

The module overview remains a separate module-level map and keeps the module's own title.


### 7.1.55 Dedicated Scrum context infographic for Module 2 lesson 4 — 2026-10-05

Implemented a dedicated poster-style infographic for **Module 2. Погружение в контекст → lesson 4/12: Scrum**.

Implemented:
- added the dedicated asset `public/infographics/m2-04-scrum-context.svg`;
- reproduced the supplied pastel educational poster structure as a single responsive vertical infographic;
- kept the lesson-level title/header and PDF save control unchanged;
- switched only `m2-04` to the dedicated poster asset; the other 47 lesson infographics keep the shared semantic SVG system;
- preserved the existing Scrum lesson source content and curriculum order;
- added regression coverage for the dedicated asset, its six information blocks and the `m2-04` rendering branch;
- kept the asset self-contained and dependency-free so it works in the browser and inside the existing client-side PDF capture.

The dedicated poster contains:
1. what context immersion means;
2. what must be learned about the product, team, processes and project context;
3. main information sources;
4. a step-by-step immersion process;
5. expected results;
6. practical tips.


### 7.1.56 Scrum reference infographic visual fidelity — 2026-10-05

Refined the dedicated **Module 2 → lesson 4/12 → Scrum** infographic to serve as the reusable visual reference requested by the user.

Implemented:
- rebuilt `public/infographics/m2-04-scrum-context.svg` as a responsive vector poster with the same 1065×1476 portrait composition and six numbered information blocks as the supplied reference;
- preserved the reference's light paper background, rounded pastel cards, dark-blue typography, colored section markers, footer takeaway and dense A4-like information hierarchy;
- added dedicated inline SVG illustrations for every major reference visual instead of generic placeholders: header team/laptop scene, Sprint screen, calendar, lightbulb, target, team, gear, document, chat, code/repository, stakeholder, search, brain, checklist, star and context checklist;
- kept the Scrum content from the reference, including roles/context, information sources, immersion steps, results and practical advice;
- kept the application-specific module label as **«Модуль 2. Погружение в контекст»** while retaining the reference title **«Погружение в контекст (Scrum)»**;
- retained responsive rendering through the existing full-width SVG `<img>` container, so the poster scales without horizontal overflow on mobile;
- extended regression coverage to require the dedicated illustration symbol set and the reference poster viewBox.

This asset is intentionally kept as the visual style exemplar for future Learning Mode posters: **same composition language first, then topic-specific content and illustrations**.


### 7.1.57 Infographic layout and readability standard — 2026-10-05

Refined the Scrum reference infographic after a visual layout audit.

Implemented:
- reduced oversized header illustrations and balanced the header composition;
- reduced icon sizes where they competed with text;
- increased vertical room in the four-step process cards;
- split long headings/text into semantic lines instead of shrinking the type excessively;
- adjusted compact-card heading sizes only where the available width required it;
- split the footer takeaway into two readable lines;
- preserved the reference's composition, pastel section system and illustration set.

Added the reusable design standard: docs/INFOGRAPHIC_DESIGN_PRINCIPLES.md.

The standard is now the source of truth for future infographic work:
**readability and meaning → composition → semantic illustrations → decorative details**.

Every infographic must pass content, layout, typography, visual, responsive and PDF checks before its implementation block is considered complete.

### 7.1.58 Dedicated Sprint planning infographic — 2026-10-05

Implemented the next dedicated Learning Mode poster for **Module 2 → lesson 5/12: Спринт**.

Implemented:
- added `public/infographics/m2-05-sprint-planning.svg`;
- used the approved Scrum poster as the visual master: same 1065×1476 portrait geometry, six numbered information blocks, pastel cards, dark-blue typography, semantic flat-vector illustrations and footer takeaway;
- preserved the lesson source content and curriculum order;
- represented the complete source lesson without inventing additional Scrum rules:
  1. sprint definition and purpose;
  2. four stages: Planning, Execution, Review/Demo, Retrospective;
  3. the three Sprint Planning questions: Why / What / How;
  4. QA responsibilities, including testing, automation and Acceptance Criteria;
  5. practical planning outcome;
  6. pre-start checklist;
- added semantic illustrations for calendar/sprint, planning goal, task set, team, QA and outcome;
- added regression coverage for the dedicated asset, poster viewBox, accessibility title/description, rendering branch and source-content facts.

The infographic follows `docs/INFOGRAPHIC_DESIGN_PRINCIPLES.md`: **meaning and readability first, then composition, semantic illustrations and decoration**.


### 7.1.59 Infographic contract fixes + roadmap operating rules — 2026-10-05

Fixed:
- `DiagramLabelStrip` now uses exact `aria-label="Ключевая схема"`;
- Module 1 lesson `m1-03` visual metadata now uses the full label **«7 принципов тестирования»**;
- regression test updated to require the exact accessibility contract.

Current stage:
- **7.1.x — semantic Learning Mode infographic hardening**;
- dedicated posters exist for `m2-04` and `m2-05`;
- remaining work is verification and evidence-based refinement, not a redesign of the whole infographic system.

Development rules:
- never change lesson source text, IDs or curriculum order for visual tasks;
- infographic content must be derived only from the lesson source;
- follow `docs/INFOGRAPHIC_DESIGN_PRINCIPLES.md`;
- readability and semantic meaning have priority over decoration;
- keep mobile, desktop and PDF behavior working;
- add/update regression coverage for every contract change;
- do not duplicate visual systems when the shared system already satisfies the lesson;
- use a dedicated SVG poster only when the topic requires a distinct composition;
- do not commit partial implementation blocks.

Git conflict rule:
- **always keep only the newest/new-version variant**;
- never keep both variants;
- never restore the old variant;
- after resolving a conflict, verify the final file against the newest intended implementation and tests.

Next steps:
1. run `test:handbook-learning`;
2. run TypeScript checks and production build;
3. inspect mobile/desktop infographic rendering and PDF export;
4. fix only concrete defects found by verification;
5. continue topic-specific infographic refinement only after the current verification block is clean.


### 7.1.60 Scrum infographic accessibility-test contract — 2026-10-05

Fixed:
- restored the literal `alt="Инфографика: Погружение в контекст (Scrum)"` in `LessonInfographic`;
- removed the unnecessary ternary from the `alt` attribute for the dedicated poster branch;
- preserved the existing `m2-04` and `m2-05` asset selection logic;
- kept the strict regression test unchanged because it correctly protects the required source contract.

Verification status:
- code fix committed;
- GitHub Actions result is pending; do not mark the test suite green until CI reports success.

Next:
1. verify the exact Scrum test;
2. run the full Learning Mode test suite;
3. continue TypeScript/build and visual PDF checks only after tests are clean.


### 7.1.58 Responsive Scrum poster layout — 2026-10-06

Hardened the dedicated **Module 2 → lesson 4/12 → Scrum** infographic for different screen sizes.

Implemented:
- added an explicit responsive aspect-ratio box (`1065 / 1476`) around the poster so the browser reserves the correct height at every width and avoids layout shifts;
- constrained the poster to `max-width: 1065px` while allowing it to shrink fluidly to the available mobile width;
- used `object-contain` + top alignment so the full poster remains visible without cropping or distortion;
- added intrinsic `width`/`height` metadata to the image for stable layout calculation;
- set SVG `preserveAspectRatio="xMidYMin meet"` so the artwork keeps its proportions when the viewport changes;
- kept the reference composition intact rather than introducing breakpoint-specific distortions;
- added regression checks for the responsive wrapper, intrinsic dimensions and SVG aspect-ratio behavior.

Responsive rule: **the poster scales as one coherent 1065×1476 composition; it must never stretch, crop, overflow horizontally or reflow internal reference elements unpredictably.**


### 7.1.61 Infographic text containment hardening — 2026-10-06

Fixed a concrete readability/layout defect: infographic text could visually extend beyond the block allocated to it.

Implemented:
- added `min-w-0`, `break-words` and explicit normal whitespace handling to shared Learning Mode semantic cards, comparison cells, layer/pyramid content, labels, callouts and module lesson titles;
- constrained card containers with `overflow-hidden` only after enabling wrapping, so overflow is not used as a substitute for layout;
- manually reflowed long text lines in the dedicated Scrum poster (`m2-04`) so every line remains inside its assigned card;
- manually reflowed long text lines in the dedicated Sprint poster (`m2-05`) using the same rule;
- preserved font hierarchy and poster composition; no educational content was removed or rewritten;
- added regression assertions that protect the text-fit contract and prevent known long lines from returning as single overflowing strings.

Layout rule:
**Text must wrap inside the block allocated to it. Never solve overflow by letting text cross a card boundary, and never hide overflow without first providing enough wrapping space.**

### 7.1.63 All Learning Mode infographics moved to Scrum visual system — 2026-10-06

Implemented on `feat/all-learning-infographics-scrum-style`.

- created a dedicated branch from `feat/semantic-learning-infographics`;
- made the approved **Lesson 4 — Scrum** poster the visual master for the remaining Learning Mode lesson infographics;
- introduced a shared Scrum-style poster composition for all non-dedicated lessons: light paper-like background, compact concept strip, short key-message block, large rounded semantic cards, colored section numbers, topic-specific vector illustrations and a final **«Запомнить»** memory cue;
- kept each lesson's existing semantic data, title, IDs, curriculum order and source-backed wording unchanged;
- changed the visual arrangement per lesson through the existing `flow / timeline / compare / layers / cycle / network / checklist / pyramid` metadata instead of copying Scrum content;
- retained dedicated full-poster assets for `m2-04` Scrum and `m2-05` Sprint, because they are already the reference-quality poster compositions;
- reused the existing semantic SVG mini-illustrations, including the seven dedicated testing-principle illustrations;
- preserved responsive wrapping, dark-theme text contrast and PDF save behavior;
- added regression coverage for the new Scrum-style poster shell and its memory-cue contract.

No lesson source content was changed.

Next:
- run `test:handbook-learning`, TypeScript and production build;
- visually inspect representative lessons from Modules 1–4 on desktop/mobile and PDF;
- fix only concrete layout/readability defects found by verification.

### 7.1.62 Scrum lesson 4 study-sheet rebuild — 2026-10-06

Rebuilt the dedicated Module 2, Lesson 4 Scrum infographic around the actual lesson essence supplied for the study sheet.

Content structure:
1. Scrum essence: Agile framework, 1–4 week Sprint, working Increment.
2. Three roles: Product Owner, Scrum Master, Developers / Cross-functional Team.
3. Three artifacts: Product Backlog, Sprint Backlog, Increment.
4. Sprint as the container plus Sprint Planning, Daily Scrum, Sprint Review / Demo and Sprint Retrospective.
5. Scrum pros and cons for exam recall.
6. 5+ concepts: DoR vs DoD, Story Points, Fibonacci sequence, Grooming / Refinement.

Layout:
- replaced the previous unrelated “context immersion” content;
- retained the approved 1065×1476 poster composition and responsive behavior;
- reserved dedicated bounded cards for every content group;
- manually wrapped dense lines instead of allowing text to cross card boundaries;
- kept visual cues semantic: Sprint, target, team, documentation, checklist, calendar and communication.

Quality rule:
**For a study-sheet infographic, every block must answer a concrete exam/learning question and every text line must remain inside its allocated visual block.**


### 7.1.64 Branch synchronization and clean verification baseline — 2026-10-06

Synchronized feat/all-learning-infographics-scrum-style with the latest verified Learning Mode / infographic implementation from feat/semantic-learning-infographics.

Current baseline:
- branch head: 92d342cbab15983e11fd90bed7385f55535a3ef1;
- latest source verification baseline: full npm run verify passed on the synchronized source before merge;
- Learning Mode regression suite: 22/22;
- total verification tests in npm run verify: 62/62;
- TypeScript and production build passed on the synchronized source;
- no lesson source text, IDs or curriculum order were changed by the synchronization;
- scripts/handbook-learning.test.mjs remains immutable.

Next development block:
1. audit representative Module 1–4 Scrum-style infographics for concrete layout/readability defects;
2. check desktop/mobile/PDF behavior;
3. fix only confirmed defects without changing lesson content or the approved visual system;
4. run the full verification block before committing the completed stage.

### 7.1.3 Documentation usability and export — 2026-10-09

Implemented on `fix/module4-lesson1-png`:
- added Word-compatible `.doc` and clean plain-text `.txt` export to documentation templates, including AI checklist output and RTM;
- added editable Test Strategy and Test Data documents;
- changed documentation date fields and default values to DD.MM.YYYY;
- made multiline documentation inputs grow with entered content instead of using an internal scroll area;
- added regression tests for text cleanup, Word-compatible export, date formatting and the new documentation tabs.

Verification must still be run against the updated branch head before this milestone is considered complete.

### 7.1.4 Learning Mode — Module 5: networks and API — 2026-10-11

Implemented on \`feat/module5-network-api-learning\`:
- added 13 ordered lessons covering frontend/backend interaction, client-server architecture, TCP/IP, DNS/ping, API, HTTP/HTTPS, HTTP methods and status codes, REST/JSON, Swagger, URL navigation, Postman, and integrations;
- registered Module 5 in Learning Mode without changing existing lesson IDs or order;
- added semantic visual summaries for all 13 lessons;
- added a dedicated curriculum/visual regression test and included it in \`npm run verify\`.

Verification status: pending execution against the updated branch head. Do not consider the milestone complete until the new regression test, full \`npm run verify\`, and current-head CI have been checked.



### 7.1.5 Learning Mode — continuous lesson navigation — 2026-10-19

Implemented on `feat/learning-block-completion`:
- created a dedicated continuation branch from the verified Module 4–5 integration head;
- lesson navigation continues into the next module at module boundaries and returns to the prior module's final lesson when navigating backward;
- the first and final course lessons have explicit boundary states;
- lesson completion is de-duplicated defensively, with both module-level and course-wide progress indicators;
- module selection uses button/group semantics rather than declaring an incomplete ARIA tab pattern;
- navigation controls expose explicit accessible labels and a stable lesson-content target;
- the IT glossary now has its own semantic visual model rather than the generic fallback diagram;
- regression tests assert navigation, progress semantics, static image mappings and dedicated visual-model coverage for every curriculum lesson.

Validation:
- GitHub Actions `npm run verify` passed on `2ced6bd0dadc0cc933bb834f345102af4438b9cb`: [run 39261110517](https://github.com/TamiArt/QANavigator/actions/runs/39261110517);
- Vercel generated a READY preview deployment for that branch revision;
- live browser verification is still blocked because Vercel denied the connected tool's access to this deployment (403); the browser-download and desktop/mobile interaction checks therefore remain unverified until project access is authorized.

Scope guard:
- no lesson source wording or lesson IDs changed in this navigation fix;
- `main` is not used as a development branch;
- do not create a PR or merge without explicit user permission.


### 7.1.6 Learning Mode — расширение учебной программы SQL — 2026-10-20

Расширен Модуль 7 «SQL» в ветке \`feat/learning-block-completion\` на основе предоставленного учебного материала.

- сохранены определения БД, СУБД и SQL, историческая и практическая классификация баз данных;
- дополнены реляционная модель, ключи и связи 1:1, 1:N, N:1 и M:N;
- добавлен отдельный урок о типах данных SQL, включая точные и приближённые числа, строки, даты/время, BLOB и NULL;
- добавлены DDL-команды и CRUD с практическими примерами;
- добавлен урок по INNER/LEFT/RIGHT JOIN, GROUP BY, WHERE/HAVING и UNION/UNION ALL;
- инструкции по установке MySQL и подключению через CMD сохранены в конце последовательности;
- добавлены отдельные тематические модели инфографики и обновлён регрессионный тест количества, порядка и ключевых понятий уроков.

При объяснении типов данных и SQL-синтаксиса отдельно отмечены различия между СУБД, чтобы учебные примеры не представляли поведение MySQL как универсальное для всех баз данных.

Проверка: GitHub Actions \`npm run verify\` была зелёной на предыдущем состоянии ветки. После этого изменения требуется дождаться нового CI и подтвердить полный \`npm run verify\`; не считать блок завершённым до зелёного результата.


### 7.1.61 Documentation API checklist visibility — 2026-10-27

Implemented on `fix/documentation-api-checklist-visibility`:

- moved the API checklist out of the general checklist editor into its own `API-чек-лист` documentation tab;
- made the API checklist the initial Documentation tab so the feature is immediately visible when opening the section;
- added regression coverage for the new tab contract, default selection and render mapping.

### 7.1.62 Learning Mode — Module 6 API curriculum and test-contract alignment — 2026-10-27

- Module 6 `module-6-api` now registers the eight structured lessons from `handbook-learning-module6.ts`;
- updated `test:handbook-learning` to verify the populated Module 6 contract and all eight lesson IDs, instead of the obsolete title-only placeholder assertion;
- retained the separate `test:module6-learning` regression test for lesson content and infographic coverage.

Verification must be confirmed against the current branch head via GitHub Actions and `npm run verify` before this block is considered complete.


### 7.1.62 Checklist quick-start templates — 2026-10-27

Updated on `fix/documentation-api-checklist-visibility` per requested information architecture:

- moved API checklist access inside the `Чек-лист` tab under `Быстрый старт — шаблоны`; removed API as a top-level documentation tab;
- added concrete example checks for input forms, authentication/registration, buttons/CTA, payments, tables/search, and custom functionality;
- each example can be previewed and loaded into the checklist generator; API checklist remains available inline from its quick-start card;
- added regression tests for the nested API checklist and the preset example catalogue.


### 7.1.63 Learning Mode — Module 7 theory enrichment — 2026-11-06

- extended the existing 11 SQL lessons using the supplied Module 7 theory document; lesson IDs, titles, order and installation lessons remain unchanged;
- added the database/DBMS and frontend–backend–database context, database testing rationale, table cells and NOT NULL constraints;
- expanded NoSQL coverage with search and time-series stores, sharding, scaling, CAP and a qualified SQL/NoSQL comparison;
- added SQL selection/filtering details (comparison operators, LIKE, DISTINCT, arithmetic expressions and AS), aggregate functions, GROUP BY / ORDER BY details, and FULL OUTER JOIN support caveats;
- added the three database testing approaches: direct DB checks, API-to-DB verification, and end-to-end frontend flow;
- updated existing lesson infographic summaries and Module 7 regression assertions; no duplicate lesson was created.

Verification: run `npm run test:module7-learning` and the full `npm run verify` against this branch head. Do not mark the block verified until current-head CI and local checks pass.


### 7.1.64 Learning Mode — ACID transaction principles — 2026-11-06

- added an introductory ACID explanation to the existing Module 7 lesson on SQL command groups and TCL; no new lesson or duplicate topic was created;
- explained Atomicity, Consistency, Isolation and Durability with short practical examples and QA-focused checks;
- clarified that isolation guarantees depend on the selected transaction isolation level, and durability is subject to the DBMS guarantees and configuration;
- added a concise ACID infographic summary and regression assertions for all four properties and transaction commands.

Verification: run `npm run test:module7-learning` and the full `npm run verify` against the latest branch head; do not mark the changes as verified until checks complete.


### 7.1.65 Learning Mode — CRUD fundamentals in Module 5 — 2026-11-06

- added a separate Module 5 lesson explaining Create, Read, Update and Delete with beginner-friendly examples;
- mapped CRUD operations to SQL commands and typical REST API HTTP methods, including the distinction between PUT and PATCH;
- included QA checks for resulting data, access rights, repeated requests, and safe use of UPDATE / DELETE conditions;
- added a matching lesson infographic and regression assertions; existing lessons were left intact.

Verification: run `npm run test:module5-learning` and the full `npm run verify` against the latest branch head; do not mark the changes verified until checks complete.


### 7.1.66 Learning Mode — CAP theorem explanation in Module 7 lesson 3 — 2026-11-06

- expanded the existing CAP bullet in lesson m7-03 with plain-language definitions of Consistency, Availability, and Partition Tolerance;
- added a two-server network-partition scenario and an online-store example illustrating the consistency/availability trade-off;
- clarified that the CAP trade-off applies during a network partition, rather than describing a permanent choice of any two properties;
- clarified the matching lesson infographic.

Verification: run `npm run test:module7-learning` and the full `npm run verify` against the latest branch head.


### 7.1.67 CAP theorem explanation replaced with complete CP/AP model — 2026-11-06

- replaced the previous simplified CAP explanation in Module 7, lesson 3 with the supplied definitions of the three idealized properties: Consistency, Availability and Partition Tolerance;
- added the Brewer CAP theorem statement and explained the CP/AP trade-off during a network partition;
- documented CP and AP behavior separately, including refusal/error or timeout behavior for CP and eventual consistency for AP;
- added the supplied examples: quorum-based SQL configurations, MongoDB configurations and HBase for CP; Apache Cassandra, CouchDB, caches and DNS for AP;
- aligned the lesson infographic with the new CP/AP framing;
- added focused regression assertions for the required CAP terminology and examples.

Validation: source-level changes committed. Focused tests and full `npm run verify` still need to be executed before this item is considered fully verified.


### 7.1.68 Module 7 lessons 1–3 expanded and reordered — 2026-11-07

- rebuilt lesson 1 around database fundamentals: DB and DBMS definitions, frontend/backend/database architecture, why QA tests stored data, three testing approaches (direct DB access, API/Postman, frontend end-to-end), and relational vs NoSQL models;
- expanded lesson 2 with relational table terminology, SQL data types (INTEGER/INT/INT4, VARCHAR, BOOLEAN, TIMESTAMP), SQL literal notation, 1:1 / 1:N / M:N relationships, DBMS purpose and common products;
- reorganized lesson 3 so it begins with NoSQL purpose and seven storage categories, followed by SQL-vs-NoSQL comparison and the CAP/CP/AP glossary;
- clarified the distinction between analytical columnar databases and wide-column stores, and qualified technology guarantees as product/configuration-dependent;
- refreshed all three lesson infographics and added regression assertions for the requested terms and sections.

Validation: source and regression assertions updated. Run the focused Module 7 test and full `npm run verify` before treating the work as fully verified.


### 7.1.69 Learning Mode — Module 7 SQL fundamentals and practice lesson — 2026-11-07
- expanded lesson 7 while preserving its existing DDL, database-selection, SQL command-group and ACID sections; added SQL/query definitions and the core operator pattern;
- inserted a new lesson immediately after lesson 7 covering SELECT, WHERE, comparison and arithmetic operators, AS, DISTINCT, LIKE, INSERT/UPDATE/DELETE, aggregate functions, GROUP BY, HAVING, ORDER BY, JOIN variants and API-to-database verification;
- shifted the IDs of the former lessons 8–11 to 9–12 and updated the matching infographic models and regression expectations;
- corrected malformed examples from the supplied notes (SELECT *, multiplication *, four-character LIKE pattern) and clarified NULL counting and JOIN support differences.
Validation: source, infographic entries and regression assertions updated. Run the focused Module 7 test and full `npm run verify` before treating the work as fully verified.


### 7.1.70 SQL Trainer — dialect-aware statement splitting — 2026-11-10

- hardened multi-statement SQL parsing to keep semicolons inside PostgreSQL dollar-quoted strings and procedural bodies;
- added nested block-comment handling and MySQL `#` line comments;
- retained support for quoted strings, quoted identifiers and existing `--` comments;
- added regression tests for dollar-quote delimiters, unterminated dollar-quoted strings, nested comments and MySQL line comments.

The parser improvement affects statement boundaries only. The local execution engine remains SQLite/WebAssembly and does not become a PostgreSQL or MySQL server emulator.


### 7.1.71 SQL Trainer — searchable SQL operator memo — 2026-11-10

- added a dedicated “Памятка по SQL” tab in the database workbench;
- grouped 78 SQL operator and command reference entries into command families, SELECT clauses, comparison and logical operators, arithmetic/value expressions, set operations and JOINs, aggregate/window functions, and integrity constraints;
- added concise Russian explanations, syntax examples, a search field and one-click copying;
- documented dialect-specific syntax differences and highlighted destructive commands that require a safe test environment;
- added regression assertions for the memo tab and its core operator coverage.


### 7.1.72 SQL Trainer — SET and UPDATE reference — 2026-11-10

- expanded the SQL memo with the complete multiline UPDATE pattern, including multiple column assignments and a WHERE condition;
- added a separate SET entry explaining that SET assigns new column values inside UPDATE and is not a standalone data-modification statement;
- clarified that WHERE limits the rows affected and that omitting it updates every row;
- extended the SQL memo regression test to cover the syntax and explanations.

Validation: source and regression assertions updated. Run the focused database-workbench test and full `npm run verify` before treating the work as fully verified.

### 7.1.73 SQL Trainer — floating back-to-top navigation — 2026-11-11

- added a compact floating “Наверх” button in both the “Шпаргалка SQL” and “Памятка по SQL” tabs;
- positioned the action at the lower-right corner so it remains available while reading long reference lists;
- added smooth scrolling for both an internal scrollable page container and the browser window;
- provided an accessible button label and visible upward-arrow icon;
- added regression assertions for tab visibility, scroll behavior and accessibility.

Validation: implementation and regression assertions committed. Confirm the focused database-workbench test, full `npm run verify`, and current-head GitHub Actions before marking the change verified.


### 7.1.74 App-wide back-to-top navigation — 2026-11-11

- moved the floating “Наверх” action from the SQL reference tabs into the application shell so it is available across every module with a long page scroll;
- the shared button appears after the main content has been scrolled more than 320 px and uses smooth scrolling to return to the top;
- the shared behavior automatically covers the Knowledge Base and Learning Mode because both render inside the main application scroll container;
- removed the SQL workbench's duplicate local button and its redundant scroll handler;
- added regression coverage for the shared scroll listener, visibility threshold, smooth-scroll action and accessible label/icon.

Validation: run the database-workbench regression test, full `npm run verify`, and current-head GitHub Actions. Confirm mobile and desktop behavior in a browser before marking visual QA complete.


### 7.1.75 Beginner-friendly advanced SELECT builder — 2026-11-11

- restructured the advanced SELECT form into seven numbered steps with plain-language questions: output columns, optional related table (JOIN), grouping (GROUP BY), filtering groups (HAVING), conditional labels (CASE), sorting (ORDER BY), and pagination (LIMIT/OFFSET);
- added a complete JOIN example and explained the purpose of each table/column reference in everyday language;
- added a one-click CASE example insertion into the SELECT expressions;
- explained which sections can be skipped and what each optional field changes;
- removed the prefilled multi-table aggregation example: the mode now starts with simple `id` and `email` columns and leaves JOIN/GROUP BY/HAVING/ORDER BY empty;
- added regression coverage for the guided steps, JOIN explanation, CASE insertion and beginner defaults.

Validation: advanced SELECT builder unit tests and full `npm run verify` must pass; inspect responsive layout at mobile and desktop widths before visual QA sign-off.


### 7.1.76 SQL Trainer — three-table JOIN reference and guided construction — 2026-11-12

- added the “Объединение трех таблиц” card to the existing SQL memo card catalogue, using the same title, SQL example, explanation and copy-action layout as the other reference entries;
- documented SELECT, FROM, INNER JOIN and ON with a complete users → orders → payments example, including qualified column names and the purpose of each link in the chain;
- added a one-click example loader to the advanced SELECT JOIN step; it fills the main table, four selected columns and two consecutive INNER JOIN clauses;
- clarified that each JOIN is entered on a separate line and may reference a table connected by the preceding JOIN;
- added a regression test that builds the exact three-table query and verifies both joins and the selected columns.

Validation: run the focused database-workbench test, full `npm run verify`, and current-head GitHub Actions. Confirm the example loader visually in desktop and mobile layouts before visual QA sign-off.


### 7.1.77 Learning Mode — Module 8: Mobile QA — 2026-11-14

- created a new continuation branch from the current SQL Trainer development head and registered module-8-mobile-testing after Module 7 without changing earlier modules;
- added eight ordered lessons based on the supplied Mobile QA material: mobile fundamentals/sensors/interruptions/builds; application types and WebView; push notifications; Android vs iOS; Charles Proxy and Proxyman; Git setup; ADB/Firebase/Developer Options/root and jailbreak; interview questions;
- expanded the source into structured learning notes with practical QA checklists, examples and platform-aware qualifications;
- added a dedicated visual summary model for each of the eight lessons;
- added a focused Module 8 curriculum/content/infographic regression test and included it in npm run verify;
- clarified the ADB file-copy direction (pull copies from device to computer; push copies from computer to device), and qualified platform- and version-dependent behavior for push notifications, PWA, certificates, sideloading and payments.

Validation: run npm run test:module8-learning, full npm run verify, and current-head GitHub Actions. Browser-based visual QA on desktop and mobile remains a separate check.


### 7.1.78 Site language preference and Module 1 testing infographic — 2026-11-14

- added a persistent RU/EN language preference with a header switch; the selected locale is stored independently from theme and learning progress;
- added English navigation labels for all twelve application sections and localized the app shell, Knowledge Base entry screen and Learning Mode navigation/progress controls;
- added English module labels and a complete English version of Module 1, Lesson 1, while preserving the Russian source text and lesson order;
- replaced the generic visual for Module 1, Lesson 1 with a responsive infographic: five illustrated testing workflow stages, pass/defect outcomes, five testing goals and an early-QA reminder;
- added regression coverage for locale persistence, bilingual navigation, the English lesson text and the new infographic.

Scope note: English copy is currently provided for the shared app shell, navigation, Knowledge Base/Learning Mode controls, module labels and Module 1, Lesson 1. Other feature-specific screens and lesson bodies still use their existing Russian content and require separate translation work.

Validation: run npm run test:site-language, full npm run verify, and current-head GitHub Actions. Browser-based visual QA on desktop and mobile remains a separate check.


### 7.1.79 Learning Mode — Module 1 lesson infographics — 2026-11-14

- replaced the generic Module 1 lesson visuals for lessons 2–11 with dedicated illustrated layouts based on the actual lesson source topics;
- added visual comparisons for QA/QC/Testing and Verification/Validation, seven ISTQB principles, requirement hierarchy and quality attributes, SDLC and STLC flows, Severity/Priority matrix, multidimensional testing classification, testing pyramid, and six test-design techniques;
- used compact illustrated cards, semantic icons, matching emojis, responsive flow diagrams and key-takeaway callouts in the same visual language as the custom Lesson 1 infographic;
- kept lesson text, lesson IDs, curriculum order and all other modules unchanged; added a focused regression test to npm run verify.

Validation: run npm run test:module1-infographics and full npm run verify; inspect desktop and mobile layouts before visual QA sign-off.


## 10. Product direction update — browser-only QA workspace (2026-11-15)

**Статус: ЗАПИСАНО В БУДУЩУЮ РАЗРАБОТКУ; реализация не начиналась.** Подробная спецификация: [docs/PRODUCT_BLUEPRINT.md](docs/PRODUCT_BLUEPRINT.md).

Целевая формулировка: **бесплатное браузерное рабочее пространство для ручного тестирования, API, SQL-проверок, диагностики backend и обучения QA.** Продукт должен объединять востребованные сценарии backend testing и написания автотестов на Python/Java.

### Обязательные ограничения
- Только browser-only: не вводить обязательный Local Agent, desktop companion, локальный сервер или установку пользователем.
- Ни одна основная функция не должна требовать AI или API-ключа. AI — только необязательное расширение; бесплатные облачные квоты не считаются гарантией.
- Не вводить обязательные платные сервисы, API, backend или подписки.
- Все пользовательские данные остаются экспортируемыми; новые большие коллекции проектировать под IndexedDB, сохраняя совместимость текущего localStorage/backup.
- Прямые интеграции с внешними сервисами не должны обходить CORS, SSO или сетевые политики. Базовый надёжный путь — ссылки, импорт/экспорт и форматы обмена.

### Единая модель QAProject

Единый проект должен объединять требования, тест-кейсы, тестовые наборы, планы и прогоны, API-коллекции, OpenAPI-спецификации, окружения, SQL-сценарии, логи, дефекты и отчёты. Между сущностями нужна трассируемость: требование → проверка → evidence → дефект → релиз.

### Будущие продуктовые направления
1. **Test Management** — полноценная система ручного тестирования: библиотека тест-кейсов, suites, plans, runs, параметры, shared steps, история, traceability, coverage и отчётность.
2. **API Workbench** — HTTP client, collections, environments, auth, history, assertions, runner и Postman import/export.
3. **OpenAPI Studio** — импорт YAML/JSON, валидация, документация, генерация запросов и contract testing.
4. **SQL Workbench for QA** — развивать практическую браузерную SQLite/WASM среду и QA-проверки. **SQL-тренажёр с учебными заданиями не создавать.**
5. **Log Analyzer** — анализ загруженных лог-файлов, парсинг, фильтры, группировка, trace/request ID correlation и защита чувствительных данных.
6. **Генератор тестовых данных** — boundary/negative values, schema-driven data, CSV/JSON/API payloads и masking.
7. **Генератор автотестов** — редактируемые шаблоны и код для Python (pytest, requests/httpx) и Java (JUnit 5, REST Assured), включая backend API, SQL и проверки бизнес-правил. Браузер генерирует и экспортирует код; локальный запуск Python/Java без установки не обещать.
8. **Релизный отчёт** — объединить ручные прогоны, API/SQL результаты, дефекты, JUnit XML и диагностические данные; объяснять источники метрик.
9. **Интеграции** — Postman Collection JSON, OpenAPI YAML/JSON, импорт логов Elasticsearch/Kibana и изучение совместимости с Test IT. Прямые API-коннекторы — только при поддержке CORS/API и явном разрешении.
10. **Optional browser AI** — исследовать WebLLM/Transformers.js; модель загружается в браузер, может требовать WebGPU и значительную память. AI не блокирует основные сценарии.

### Browser-only technical boundaries

В браузере реально выполнять SQLite/WASM, анализ выбранных пользователем файлов, локальные алгоритмы, OpenAPI parsing/validation, генерацию данных и запросы к CORS-разрешённым API. Нельзя обещать универсальный доступ к PostgreSQL/MySQL, произвольным файлам, локальным CLI, Python/Java runtime или любому защищённому Elasticsearch/Kibana/Test IT instance без соответствующей инфраструктуры/разрешений.

### Приоритеты

Порядок целевых этапов: foundation + QAProject/data model → Test Management → API Workbench → OpenAPI Studio → SQL Workbench for QA → Log Analyzer → Test Data Generator → Python/Java automation → Release Report → verified external integrations → optional browser AI. Подробные критерии и ограничения находятся в Product Blueprint.

### Documentation status

Эта ветка обновляет только документацию и учебные ссылки. Функциональность, UI, storage schema, зависимости и поведение приложения не изменяются. Фактический текущий состав приложения отражён в APP_OVERVIEW.md и README.md; планы не выдаются за реализованный функционал.


## External integration rules and capability review (2026-11-15)

- All external tools must support a browser-friendly baseline: official link, portable file import/export, or copyable configuration. Direct connectors are optional enhancements.
- Verified vendor capabilities and caveats are documented in `docs/PRODUCT_BLUEPRINT.md`: Postman Collection/environment JSON and optional API; OpenAPI YAML/JSON and Swagger Editor/UI; Elasticsearch REST API with administrator-enabled CORS; Kibana documented REST APIs with CORS/auth constraints; Test IT public REST API, Swagger docs and API tokens.
- Third-party API tokens may be required by that specific external service, but no QA Navigator core function may require an API key. Never store long-lived secrets in plain localStorage/IndexedDB.
- Never bypass CORS, SSO, TLS, firewall or vendor permissions. Do not recommend wildcard CORS for production. Use only documented public APIs.
- Direct integrations remain planned until implemented and verified against supported instances. Always retain file/link fallback and import preview.
- Browser-only AI such as WebLLM is optional. Explain first model download, browser cache, WebGPU/hardware requirements and offline inference limitations. Core functionality must work without it.


## 12. Initial implementation — API, Backend & Logs, Integrations (2026-11-15)

**Status: FUNCTIONAL FOUNDATION IMPLEMENTED; full target scope remains in progress.**

- Added three first-class application destinations: `api-testing`, `backend-logs`, and `integrations`; each is routed through the application shell like other feature modules.
- DATABASE & SQL is a direct sidebar destination and opens the existing `database-workbench` page. Inside the page, the work area is titled «Работа с базами данных»; SQL builder and SQLite/WASM execution remain available.
- API Workbench now sends browser HTTP requests for common methods, supports editable headers and request body, in-memory environment variables, basic status/body assertions, JSON validation when JSON content type is selected, response status/body/headers/size/duration, bounded local request history with sensitive-value redaction, and cURL copy. CORS and network restrictions are reported as browser limitations.
- Backend & Logs reads user-selected files locally, supports plain text and JSON-line style parsing, extracts common timestamp/level/service/request/trace fields, masks common secrets and email addresses in displayed/exported rows, filters events, groups repeated errors and exports filtered CSV. Input is limited to 20 MB and 250,000 non-empty lines; raw files are not persisted.
- Integrations supports Postman Collection v2.1 JSON import and round-trip export of the original collection, OpenAPI 3.x YAML/JSON parsing and operation extraction, plus Postman Environment JSON import/export. It provides official links for Postman, Swagger Editor, Elasticsearch, Kibana and Test IT.
- Added navigation and workspace regression assertions and included `test:workspaces` in `npm run verify`; added an API-history storage validator and included the new history key in backup export/import.

Known scope still to implement before these areas match the complete Product Blueprint:
- API collections/folders, authentication helpers, reusable schema/business assertions, sequential collection runner, linking requests/results to QAProject entities.
- Full OpenAPI schema validation, generated API requests in the API Workbench, contract assertions and specification diff.
- Log parsing profiles for structured CSV and vendor-specific formats, large-file streaming/Web Worker, richer correlation and time-window analytics.
- Direct external connectors only where documented APIs, CORS, authentication and security policy permit; Test IT/Elasticsearch/Kibana synchronization is not implemented.
- IndexedDB-backed project-scoped persistence and migrations for new large QA entities remain part of the shared data-foundation work.

Validation status: source and regression tests have been added, but this remote editing session has not run `npm run verify`, TypeScript, or a production build. Do not mark the milestone production-verified until those checks and desktop/mobile browser QA pass.


## 13. Database & SQL navigation and QA query reference (2026-11-15)

**Status: IMPLEMENTED IN FEATURE BRANCH; automated verification pending.**

- Changed DATABASE & SQL from an expandable sidebar group with a nested «Работа с БД» entry into one direct sidebar item. Selecting it opens the database page.
- Kept the page heading «Работа с базами данных» and the existing SQL builder / in-browser SQLite execution.
- Added a separate «Частые SQL-запросы для QA» tab alongside «Шпаргалка SQL». It contains grouped practical queries for record lookup, counts and aggregates, NULL/empty values, duplicate detection, invalid ranges, related/orphan records, and verification of create/update/delete and calculated totals.
- Moved the existing QA-oriented query examples out of the general SQL reference so the cheat sheet remains focused on SQL syntax and command explanations. Added search, copy actions, QA verification reminders, and a warning before destructive operations.
- No storage schema or existing user data was changed. Query examples are templates: table and column names must be adapted to the target database. The in-app execution console remains an isolated SQLite/WASM environment, not a direct PostgreSQL/MySQL connection.

Validation still required: npm run test:navigation, npm run test:database-workbench, npm run typecheck, and full npm run verify; inspect desktop and mobile layouts before considering the change production-verified.


### 7.1.5 Learning Mode — Module 9: distributed systems and incident investigation (2026-11-26)

Implemented on `feat/learning-module9-distributed-systems`:

- added Module 9 to Learning Mode after Module 8 without changing existing lesson IDs or content;
- added nine concise lessons based on the supplied Finverse Bank study notes: microservice request flow, synchronous/asynchronous processing, logs and centralized collection, Kibana Discover/KQL, Kafka topics/partitions/offsets/consumer groups, Kafka reliability and idempotency, CI/CD/Jenkins, Finverse service/data/API architecture, payments/P2P/antifraud and end-to-end incident investigation;
- added one semantic infographic model per new lesson;
- added Module 9 curriculum/content/visual regression tests and included them in `npm run verify`;
- existing Learning Mode progress storage remains unchanged; new lessons use stable `m9-01`–`m9-09` IDs.

The module is based on the user-supplied Finverse Bank notes. Environment-specific URLs, IP addresses, secrets and real customer data are intentionally not included. The examples describe the educational stand and must be checked against the current stand contract before execution.


---

## 10. Актуальный срез состояния — 2026-11-30

Этот раздел заменяет устаревшие сведения о текущей ветке и стадии из более ранних датированных записей. Исторические записи ниже сохранены как журнал решений, а не как описание текущего состояния.

### Текущая рабочая ветка

- Активная ветка: **feat/learning-module10-git-github-bash**.
- Проверяемый кодовый срез перед обновлением документации: **dc81d3a67547ba577d0fb627d890b994497db9b6**.
- **main** не изменяется напрямую. Все последующие изменения этой задачи выполняются только в указанной feature-ветке.
- В рамках текущей задачи изменяется только QA Knowledge Base и документация проекта. Learning Mode и остальные пользовательские разделы не входят в объём работ.

### Фактический статус продукта

| Область | Статус на текущем срезе |
| --- | --- |
| Архитектурная декомпозиция React-приложения | Реализована |
| Test Management | Реализован первый функциональный срез: кейсы, suites, планы и прогоны, требования, дефекты, история, отчёты, CSV/JUnit и проектный JSON-архив |
| Единая доменная модель QAProject для всех модулей | Не реализована. Текущая модель проекта содержит метаданные; старые QA-сущности и новые рабочие модули ещё не сведены к единому projectId |
| API Workbench | Реализованы одиночные HTTP-запросы, заголовки/body, переменные сессии, базовые проверки, просмотр ответа, cURL и локальная история. Полноценный коллекционный runner и общая проектная модель не реализованы |
| Postman | Реализован файловый обмен Collection v2.1 и Environment JSON. Прямой API-коннектор не реализован |
| OpenAPI | Реализован разбор OpenAPI 3.x и извлечение операций, а также подготовка Postman Collection. Полная валидация схем, разрешение внешних $ref и contract testing не реализованы |
| SQL Workbench | Реализована локальная SQLite/WASM-консоль и практические QA-запросы. Прямого подключения к PostgreSQL/MySQL и SQL-тренажёра нет |
| Log Analyzer | Реализована локальная обработка выбранных файлов и CSV-выгрузка. Потоковая обработка больших файлов и Worker не реализованы |
| Генератор тестовых данных | Представлен каталог готовых значений; полноценный генератор по схемам и seed пока не реализован |
| Python/Java автотесты | Есть AI-assisted генерация примеров. Детерминированный генератор без AI и локальный запуск в браузере не реализованы |
| Release Report | Есть базовая отчётность по существующим QA-данным. Единый отчёт из TMS, API, SQL, логов и результатов пока не реализован |
| Elasticsearch/Kibana и Test IT | Есть ссылки и/или файловые сценарии, где они поддерживаются. Проверенные прямые API-коннекторы не реализованы |
| AI | Внешние AI-провайдеры остаются дополнительными; отдельные AI-assisted действия пока не имеют полного rule-based аналога |

### QA Knowledge Base — изменения 2026-11-30

Реализованы в рамках отдельного объёма работ:

- В существующей теме **web-net-basics** дополнены определения URL, домена, порта, пути, query-параметров и фрагмента; уточнено различие IPv4/IPv6, добавлен перевод IPv4 из двоичной записи, уточнены статические и динамические IP, DNS-кэш, TTL, типы DNS-записей, MAC, ARP и Neighbor Discovery.
- В существующей теме **webtest4** дополнены жизненный цикл Cookie, сессионные и постоянные Cookie, first-party/third-party tracking, clickid, ограничения сторонних Cookie в современных браузерах и проверки согласия на аналитику.
- Новые дублирующие темы не создавались. Существующие идентификаторы **web-net-basics** и **webtest4** сохранены.
- Поиск показывает кликабельные фрагменты совпадений, поддерживает многословные запросы через переносы строк. Выбор фрагмента раскрывает нужную тему, прокручивает к соответствующему вхождению и подсвечивает его в тексте.
- Нормализация содержимого Knowledge Base удаляет невидимые Unicode-разделители, неразрывные пробелы, лишние пробелы и избыточные пустые строки. Текст раскрытой статьи использует компактные интервалы заголовков и списков. Содержимое fenced code blocks сохраняется без форматирующей нормализации.
- Изменения не затрагивают Learning Mode, его учебные данные, прогресс и инфографику.

### Проверка и следующий приоритет

Добавлен отдельный набор тестов для навигации поиска, точной подсветки выбранного совпадения, изоляции поведения от Learning Mode и содержания сетевых/Cookie-тем; существующий handbook test расширен проверкой синтаксиса обновлённых TypeScript-источников. Локально выполнена проверка синтаксиса нового тестового файла и smoke-проверка шаблона многословного поиска. Полный npm run verify и GitHub Actions для текущего HEAD пока не подтверждены, поэтому задача не считается CI-проверенной.

Следующий крупный продуктовый приоритет после завершения текущей задачи Knowledge Base: единая модель QAProject, стабильный projectId у всех рабочих сущностей, миграции и проверенная совместимость backup/restore. Это фундамент для связывания Test Management, API, OpenAPI, SQL, логов, дефектов и релизной отчётности.


## 8. Knowledge Base content and repository protection — 2026-11-30

### Зафиксированные правила

- Большие тексты Базы знаний хранятся в отдельных Markdown-файлах `.md`, импортируемых в Vite через `?raw`.
- TypeScript хранит только метаданные тем и ссылки на Markdown. Существующие topic ID сохраняются без переименования.
- Перенос относится только к Knowledge Base. Learning Mode, его учебные тексты, уроки, инфографика и прогресс не изменяются.
- CI является обязательным контрольным уровнем: конфликтные маркеры, размер модулей, регрессионные тесты, TypeScript и production build. Любая ошибка блокирует успешный status check.
- Husky/pre-commit проверяет только хвостовые пробелы и табуляции в добавленных staged-строках. Проверка не дублирует CI-поиск Git-конфликтов, тесты, TypeScript или production build.
- Успешный GitHub Actions check `verify` должен быть обязательным условием Pull Request в `main`. Само правило ветки настраивается в GitHub repository settings.

### Поэтапный план

1. **Markdown migration:** перенести контент Knowledge Base из десяти `handbook-data-part-*.ts`, foundation/curated content, REST/SOAP override и уникальной визуальной темы в отдельные `.md`; оставить в TypeScript метаданные и импорты. Сохранить все ID.
2. **Regression protection:** тестировать наличие Markdown-файлов, разрешение `?raw` импортов, непустой контент, отсутствие inline Markdown в TypeScript и уникальность ID. Перевести существующие content assertions на Markdown-файлы.
3. **CI gate:** выполнять `npm ci` и `npm run verify`; job/status check имеет стабильное имя `verify`.
4. **Local hook:** Husky проверяет только хвостовые пробелы и табуляции в добавленных staged-строках; не запускает проверки конфликтов, тесты, typecheck и build.
5. **Repository ruleset:** включить обязательный check `verify` для PR в `main`, запретить прямой push, force-push и удаление защищённой ветки.
6. **Acceptance:** дождаться полного успешного CI на текущем HEAD и убедиться, что поиск, навигация, фильтры, закладки и отображение Knowledge Base работают как раньше.

**Статус реализации в feature-ветке:** пункты 1–4 реализованы. Полный GitHub Actions `verify` успешно прошёл на commit `6580709ea3b60fead02ddf33372047d63a6bd21b` (включая новый тест Markdown-хранилища, TypeScript и production build). Пункт 5 остаётся ручным: владелец репозитория должен включить для `main` обязательный status check `verify`, запрет прямого push, force-push и удаления ветки. После включения правила необходимо убедиться, что GitHub показывает `verify` как required check.
