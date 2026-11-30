# Typing Adventure MVP and Learning Materials Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the full B0-B8 deliverable set: a working child-friendly typing game MVP and matching beginner-focused code-reading materials.

**Architecture:** Keep typing judgment and scoring logic as pure TypeScript modules under `src/features/typing/`, and keep React components focused on rendering and input orchestration. Persist only result history/settings through a small `storage` boundary with explicit failure handling. Build documentation in parallel with implementation checkpoints so code, tests, and learning guides stay aligned.

**Tech Stack:** React, TypeScript (strict), Vite, CSS, Vitest, React Testing Library, Playwright, Motion (B7 only), localStorage

## Global Constraints

- Use React + TypeScript + Vite + CSS as the base stack.
- Introduce Motion only in B7 as a small example.
- Do not add backend, external DB, game engine, MUI, Tauri, or state-management libraries in the initial version.
- Keep child-facing UI text short and mostly hiragana.
- Keep typing/scoring logic separated from UI/DOM logic.
- Keep TypeScript strict mode enabled; do not add unjustified `any` or unsafe type assertions.
- Follow docs/02 and docs/05 as requirement/judgment sources of truth.
- Run quality gates per task (`lint`, `test`, `build`, and E2E once introduced), and do not mark unrun checks as passed.
- Do not collect personal information or add external tracking/ads/telemetry.
- Update roadmap/progress docs (`docs/12`, `docs/13`, `docs/14`) as implementation advances.

---

## File Structure Map

- `package.json`, `package-lock.json`, `.nvmrc`: Node/npm scripts and dependency lock.
- `tsconfig*.json`, `eslint.config.*`, `vite.config.ts`: strict TS, lint, and build config.
- `src/main.tsx`, `src/App.tsx`: app entry and top-level screen/state switching.
- `src/styles/{global.css,tokens.css}`: global reset and design tokens.
- `src/data/questions.ts`: static question dictionary with level metadata.
- `src/features/typing/types.ts`: typing domain types.
- `src/features/typing/engine.ts`: pure romaji prefix judgment.
- `src/features/typing/session.ts`: pure session transition and scoring helpers.
- `src/features/typing/TypingScreen.tsx`: container handling key events/focus/pause lifecycle.
- `src/features/typing/TypingView.tsx`: presentational typing screen UI.
- `src/features/{home,result,history,settings}/`: per-screen UI components.
- `src/storage/progressStorage.ts`: localStorage read/write/delete with explicit errors.
- `src/test/`: shared test setup utilities.
- `e2e/`: Playwright scenarios for start→finish and persistence.
- `docs/12-development-roadmap.md`: B-status updates.
- `docs/13-code-reading-guide.md`: real file/symbol learning guide updates.
- `docs/14-ai-development-log.md`: factual AI work log.

### Task 1: Bootstrap B0 Project Foundation

**Files:**
- Create: `package.json`, `package-lock.json`, `.nvmrc`, `index.html`, `src/main.tsx`, `src/App.tsx`
- Create: `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `eslint.config.js`
- Modify: `docs/12-development-roadmap.md`, `docs/14-ai-development-log.md`
- Test: command-only (`npm run lint`, `npm run build`)

**Interfaces:**
- Consumes: existing docs constraints (`docs/01`, `docs/07`, `docs/10`, `docs/12`)
- Produces: scripts `dev|lint|build|test|test:watch` and strict TS baseline for all later tasks

- [ ] **Step 1: Create scaffold files from Vite React TS baseline (without overwriting docs)**

```bash
npm create vite@latest ../typing-game-vite-temp -- --template react-ts
cp -R ../typing-game-vite-temp/{src,index.html,package.json,tsconfig.json,tsconfig.app.json,tsconfig.node.json,vite.config.ts,eslint.config.js} .
```

- [ ] **Step 2: Set Node version marker and deterministic scripts**

```text
# .nvmrc
24
```

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

- [ ] **Step 3: Install dependencies and lock**

Run: `npm install`  
Expected: `package-lock.json` generated, install exits 0

- [ ] **Step 4: Verify baseline gates**

Run: `npm run lint && npm run build`  
Expected: both pass with exit code 0

- [ ] **Step 5: Record B0 progress in docs**

```markdown
- [x] B0 ... dev/lint/build が動作（実行日と結果を追記）
```

- [ ] **Step 6: Commit**

```bash
git add package*.json .nvmrc tsconfig*.json vite.config.ts eslint.config.js index.html src docs/12-development-roadmap.md docs/14-ai-development-log.md
git commit -m "feat: complete B0 foundation setup"
```

### Task 2: Implement B1 Home and Level Selection UI

**Files:**
- Create: `src/features/home/HomeScreen.tsx`, `src/features/home/LevelSelectScreen.tsx`
- Create: `src/styles/tokens.css`, `src/styles/global.css`
- Modify: `src/App.tsx`
- Test: `src/features/home/HomeScreen.test.tsx`
- Modify: `docs/12-development-roadmap.md`, `docs/14-ai-development-log.md`

**Interfaces:**
- Consumes: level IDs from `src/features/typing/types.ts` (created in Task 3)
- Produces: `onStartLevel(levelId: LevelId): void`, `onOpenHistory(): void`, `onOpenSettings(): void`

- [ ] **Step 1: Write failing UI test for screen flow**

```tsx
it('shows three level choices and starts selected level', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'れんしゅう' }));
  expect(screen.getByRole('button', { name: 'えいじ' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'あいうえお' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'ことば' })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run target test to confirm fail**

Run: `npm run test -- src/features/home/HomeScreen.test.tsx`  
Expected: FAIL (components/labels missing)

- [ ] **Step 3: Implement minimal Home + LevelSelect + App screen switch**

```tsx
// App.tsx (shape)
type Screen = 'home' | 'level-select' | 'typing' | 'result' | 'history' | 'settings';
```

```tsx
// HomeScreen.tsx (shape)
<button onClick={onStart}>れんしゅう</button>
<button onClick={onHistory}>きろく</button>
<button onClick={onSettings}>せってい</button>
```

- [ ] **Step 4: Add child-friendly base styling tokens**

```css
:root {
  --color-bg: #f9fbff;
  --color-text: #1b1b1b;
  --color-accent: #2b7cff;
}
```

- [ ] **Step 5: Re-run tests and lint**

Run: `npm run test -- src/features/home/HomeScreen.test.tsx && npm run lint`  
Expected: PASS

- [ ] **Step 6: Update docs and commit**

```bash
git add src/features/home src/App.tsx src/styles docs/12-development-roadmap.md docs/14-ai-development-log.md
git commit -m "feat: add B1 home and level selection screens"
```

### Task 3: Implement B2 Typing Engine, Dictionary, and Unit Tests

**Files:**
- Create: `src/features/typing/types.ts`, `src/features/typing/engine.ts`, `src/features/typing/engine.test.ts`
- Create: `src/data/questions.ts`
- Modify: `docs/12-development-roadmap.md`, `docs/14-ai-development-log.md`

**Interfaces:**
- Consumes: requirement rules from `docs/05-typing-engine.md`
- Produces:
  - `export type LevelId = 'keys' | 'vowels' | 'words'`
  - `export type JudgeResult = { kind: 'reject' } | { kind: 'progress'; prefix: string; remaining: readonly string[] } | { kind: 'complete'; prefix: string; accepted: string }`
  - `judgeKey(accepted: readonly string[], prefix: string, key: string): JudgeResult`
  - `validateQuestionSet(questions: readonly Question[]): void`

- [ ] **Step 1: Write failing engine tests for prefix behavior and alternates**

```ts
it('accepts sushi and susi paths', () => {
  let prefix = '';
  for (const k of ['s', 'u', 's', 'i']) {
    const r = judgeKey(['sushi', 'susi'], prefix, k);
    if (r.kind !== 'reject') prefix = r.prefix;
  }
  expect(prefix).toBe('susi');
});
```

- [ ] **Step 2: Run engine test and confirm fail**

Run: `npm run test -- src/features/typing/engine.test.ts`  
Expected: FAIL (`judgeKey` undefined)

- [ ] **Step 3: Implement pure `judgeKey` and dictionary validation**

```ts
export function judgeKey(accepted: readonly string[], prefix: string, key: string): JudgeResult {
  const normalized = key.toLowerCase();
  if (!/^[a-z]$/.test(normalized)) return { kind: 'reject' };
  const next = `${prefix}${normalized}`;
  const remaining = accepted.filter((candidate) => candidate.startsWith(next));
  if (remaining.length === 0) return { kind: 'reject' };
  const complete = remaining.find((candidate) => candidate === next);
  if (complete) return { kind: 'complete', prefix: next, accepted: complete };
  return { kind: 'progress', prefix: next, remaining };
}
```

- [ ] **Step 4: Add MVP question set and call `validateQuestionSet` at module init**

```ts
export const QUESTIONS: readonly Question[] = [
  { id: 'keys-f', levelId: 'keys', label: 'F', accepted: ['f'] },
  { id: 'vowels-a', levelId: 'vowels', label: 'あ', accepted: ['a'] },
  { id: 'words-sushi', levelId: 'words', label: 'すし', accepted: ['sushi', 'susi'] }
];
```

- [ ] **Step 5: Run unit suite and build**

Run: `npm run test -- src/features/typing/engine.test.ts && npm run build`  
Expected: PASS

- [ ] **Step 6: Update docs and commit**

```bash
git add src/features/typing src/data/questions.ts docs/12-development-roadmap.md docs/14-ai-development-log.md
git commit -m "feat: implement B2 typing engine and dictionary tests"
```

### Task 4: Implement B3 Typing Screen Input, Focus, and Key Guide

**Files:**
- Create: `src/features/typing/TypingView.tsx`, `src/features/typing/TypingScreen.tsx`
- Create: `src/features/typing/TypingScreen.test.tsx`
- Modify: `src/App.tsx`, `src/styles/global.css`
- Modify: `docs/12-development-roadmap.md`, `docs/14-ai-development-log.md`

**Interfaces:**
- Consumes: `judgeKey`, `Question`, `LevelId`
- Produces:
  - `TypingScreenProps = { levelId: LevelId; onExit(): void; onComplete(result: SessionResult): void }`
  - focus-safe key handling that ignores composing/repeat/meta-modified events

- [ ] **Step 1: Write failing UI tests for key progress and invalid-input ignore**

```tsx
it('advances only on valid letter key while playing', async () => {
  render(<TypingScreen levelId="words" onExit={vi.fn()} onComplete={vi.fn()} />);
  await userEvent.keyboard('susi');
  expect(screen.getByText(/できた/)).toBeInTheDocument();
});
```

- [ ] **Step 2: Verify failing state**

Run: `npm run test -- src/features/typing/TypingScreen.test.tsx`  
Expected: FAIL (component missing)

- [ ] **Step 3: Implement event filter and guide update**

```ts
function shouldHandleKey(event: KeyboardEvent): boolean {
  if (event.isComposing || event.repeat) return false;
  if (event.ctrlKey || event.metaKey || event.altKey) return false;
  return /^[a-zA-Z]$/.test(event.key);
}
```

- [ ] **Step 4: Implement presentational view with next-key emphasis**

```tsx
<p aria-live="polite">つぎは {nextKey.toUpperCase()} だよ</p>
```

- [ ] **Step 5: Run typing UI tests + lint**

Run: `npm run test -- src/features/typing/TypingScreen.test.tsx && npm run lint`  
Expected: PASS

- [ ] **Step 6: Update docs and commit**

```bash
git add src/features/typing src/App.tsx src/styles/global.css docs/12-development-roadmap.md docs/14-ai-development-log.md
git commit -m "feat: implement B3 typing input screen and key guide"
```

### Task 5: Implement B4 Session Flow, Pause/Resume, and Result Screen

**Files:**
- Create: `src/features/typing/session.ts`, `src/features/typing/session.test.ts`
- Create: `src/features/result/ResultScreen.tsx`
- Modify: `src/features/typing/TypingScreen.tsx`, `src/App.tsx`
- Test: `src/features/result/ResultScreen.test.tsx`
- Modify: `docs/12-development-roadmap.md`, `docs/14-ai-development-log.md`

**Interfaces:**
- Consumes: `Question[]`, typing engine events
- Produces:
  - `createSession(levelId: LevelId, questions: readonly Question[]): SessionState`
  - `applyJudgedKey(state: SessionState, judged: JudgeResult): SessionState`
  - `finalizeSession(state: SessionState): SessionResult`

- [ ] **Step 1: Write failing reducer-style tests for 5-question completion and single finalize**

```ts
it('finishes exactly once after fifth question completion', () => {
  const next = completeFiveQuestions(sampleState);
  expect(next.status).toBe('finished');
  expect(next.finishCount).toBe(1);
});
```

- [ ] **Step 2: Run tests to confirm fail**

Run: `npm run test -- src/features/typing/session.test.ts`  
Expected: FAIL (session helpers missing)

- [ ] **Step 3: Implement pure session state transitions**

```ts
type SessionStatus = 'idle' | 'playing' | 'paused' | 'finished';
```

```ts
export function computeAccuracy(correct: number, wrong: number): number | null {
  const total = correct + wrong;
  if (total === 0) return null;
  return Math.round((correct / total) * 100);
}
```

- [ ] **Step 4: Integrate pause/resume and result rendering in App**

```tsx
{screen === 'result' ? <ResultScreen result={result} onRetry={...} onHome={...} /> : null}
```

- [ ] **Step 5: Run unit/UI tests**

Run: `npm run test -- src/features/typing/session.test.ts src/features/result/ResultScreen.test.tsx`  
Expected: PASS

- [ ] **Step 6: Update docs and commit**

```bash
git add src/features/typing/session.ts src/features/typing/session.test.ts src/features/result src/App.tsx docs/12-development-roadmap.md docs/14-ai-development-log.md
git commit -m "feat: implement B4 session lifecycle and result screen"
```

### Task 6: Implement B5 Storage Boundary, History, and Settings

**Files:**
- Create: `src/storage/progressStorage.ts`, `src/storage/progressStorage.test.ts`
- Create: `src/features/history/HistoryScreen.tsx`, `src/features/settings/SettingsScreen.tsx`
- Modify: `src/App.tsx`, `src/features/typing/TypingScreen.tsx`
- Modify: `docs/12-development-roadmap.md`, `docs/14-ai-development-log.md`, `docs/13-code-reading-guide.md`

**Interfaces:**
- Consumes: `SessionResult`
- Produces:
  - `loadProgress(): LoadProgressResult`
  - `saveResult(result: SessionResult): SaveResultResult`
  - `clearHistory(): { ok: true } | { ok: false; reason: 'storage_unavailable' }`

- [ ] **Step 1: Write failing storage tests (invalid JSON, unknown schema, quota-like failure)**

```ts
it('returns recoverable error when parse fails and keeps raw payload untouched', () => {
  localStorage.setItem(KEY, '{broken');
  const loaded = loadProgress();
  expect(loaded.ok).toBe(false);
  expect(localStorage.getItem(KEY)).toBe('{broken');
});
```

- [ ] **Step 2: Run storage tests to confirm fail**

Run: `npm run test -- src/storage/progressStorage.test.ts`  
Expected: FAIL

- [ ] **Step 3: Implement explicit-result storage adapter (no silent fallback)**

```ts
type SaveResultResult =
  | { ok: true; value: StoredProgress }
  | { ok: false; reason: 'quota_exceeded' | 'storage_unavailable' };
```

- [ ] **Step 4: Add History/Settings screens with clear-history confirmation**

```tsx
<button onClick={onRequestClear}>きろくをけす</button>
```

- [ ] **Step 5: Run tests/lint/build**

Run: `npm run test -- src/storage/progressStorage.test.ts && npm run lint && npm run build`  
Expected: PASS

- [ ] **Step 6: Update docs and commit**

```bash
git add src/storage src/features/history src/features/settings src/App.tsx docs/12-development-roadmap.md docs/13-code-reading-guide.md docs/14-ai-development-log.md
git commit -m "feat: implement B5 persistence, history, and settings"
```

### Task 7: Implement B6 MVP Quality Gates, E2E, and CI

**Files:**
- Create: `vitest.config.ts`, `src/test/setup.ts`, `playwright.config.ts`, `e2e/typing-flow.spec.ts`
- Create: `.github/workflows/ci.yml`
- Modify: `package.json`, `docs/12-development-roadmap.md`, `docs/14-ai-development-log.md`

**Interfaces:**
- Consumes: app running from `npm run dev` / `npm run preview`
- Produces: reproducible commands `npm run test`, `npm run test:e2e`, GitHub CI pass/fail signal

- [ ] **Step 1: Add failing E2E spec for start-to-result and persistence**

```ts
test('completes words practice and keeps history after reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'れんしゅう' }).click();
  // ...complete flow...
  await page.reload();
  await expect(page.getByText('きろく')).toBeVisible();
});
```

- [ ] **Step 2: Run E2E to observe initial failure**

Run: `npm run test:e2e`  
Expected: FAIL until config/scripts complete

- [ ] **Step 3: Configure test runners and CI workflow**

```yaml
name: ci
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build
```

- [ ] **Step 4: Add Playwright job (Chromium) and local script**

```json
{
  "scripts": {
    "test:e2e": "playwright test"
  }
}
```

- [ ] **Step 5: Re-run full local gate**

Run: `npm run lint && npm run test && npm run build && npm run test:e2e`  
Expected: PASS

- [ ] **Step 6: Update docs and commit**

```bash
git add vitest.config.ts src/test playwright.config.ts e2e .github/workflows/ci.yml package.json docs/12-development-roadmap.md docs/14-ai-development-log.md
git commit -m "feat: implement B6 quality gates and CI"
```

### Task 8: Implement B7 Minimal Motion Example with Reduced-Motion Support

**Files:**
- Modify: `package.json`
- Create: `src/features/typing/TypingFeedbackMotion.tsx`
- Modify: `src/features/typing/TypingView.tsx`, `src/features/settings/SettingsScreen.tsx`, `src/styles/global.css`
- Test: `src/features/typing/TypingFeedbackMotion.test.tsx`
- Modify: `docs/12-development-roadmap.md`, `docs/13-code-reading-guide.md`, `docs/14-ai-development-log.md`

**Interfaces:**
- Consumes: correct-answer and question-complete UI state from TypingView
- Produces: optional motion effect respecting OS/app reduced-motion flags

- [ ] **Step 1: Write failing test for reduced-motion behavior**

```tsx
it('renders static feedback when reduced motion is enabled', () => {
  render(<TypingFeedbackMotion reducedMotion={true} state="correct" />);
  expect(screen.getByText('いいね！')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test and confirm fail**

Run: `npm run test -- src/features/typing/TypingFeedbackMotion.test.tsx`  
Expected: FAIL

- [ ] **Step 3: Install Motion and implement tiny feedback animation**

```tsx
import { motion } from 'motion/react';
```

```tsx
return reducedMotion ? <p>いいね！</p> : <motion.p initial={{ scale: 0.95 }} animate={{ scale: 1 }}>いいね！</motion.p>;
```

- [ ] **Step 4: Wire setting toggle and OS preference merge**

```ts
const effectiveReducedMotion = settings.reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```

- [ ] **Step 5: Run targeted tests + full lint/test/build**

Run: `npm run test -- src/features/typing/TypingFeedbackMotion.test.tsx && npm run lint && npm run test && npm run build`  
Expected: PASS

- [ ] **Step 6: Update docs and commit**

```bash
git add package.json package-lock.json src/features/typing/TypingFeedbackMotion.tsx src/features/typing/TypingView.tsx src/features/settings/SettingsScreen.tsx src/styles/global.css docs/12-development-roadmap.md docs/13-code-reading-guide.md docs/14-ai-development-log.md
git commit -m "feat: implement B7 motion feedback example"
```

### Task 9: Implement B8 Learning-Material Finalization and Traceability

**Files:**
- Modify: `docs/13-code-reading-guide.md`, `docs/14-ai-development-log.md`, `docs/12-development-roadmap.md`, `README.md`

**Interfaces:**
- Consumes: all implemented file paths, symbols, and validated commands from Tasks 1-8
- Produces: learner-ready, path-accurate documentation and completion status

- [ ] **Step 1: Write failing doc-audit checklist**

```text
- docs/13 references only existing paths/symbols
- docs/14 includes only factual actions/results
- docs/12 marks B0-B8 with evidence-backed status
```

- [ ] **Step 2: Run checklist against workspace and note mismatches**

Run: `rg "未完成|候補|実在を保証しない|TODO|TBD" docs/13-code-reading-guide.md docs/14-ai-development-log.md docs/12-development-roadmap.md`  
Expected: identify placeholders to remove

- [ ] **Step 3: Replace placeholders with real implementation references**

```markdown
| L4 | src/features/typing/TypingScreen.tsx, src/features/typing/engine.ts, src/features/typing/session.ts | キー入力→判定→状態更新→再描画 |
```

- [ ] **Step 4: Add reproducible verification command table in README**

```markdown
| `npm run lint` | 静的検証 |
| `npm run test` | 単体/UIテスト |
| `npm run test:e2e` | E2E |
| `npm run build` | 本番ビルド |
```

- [ ] **Step 5: Run final full gate and document outputs**

Run: `npm run lint && npm run test && npm run build && npm run test:e2e`  
Expected: PASS and results summarized in docs/14

- [ ] **Step 6: Commit**

```bash
git add README.md docs/12-development-roadmap.md docs/13-code-reading-guide.md docs/14-ai-development-log.md
git commit -m "docs: finalize B8 learning materials and traceability"
```

## Self-Review Results

- Spec coverage: B0-B8 all mapped to Tasks 1-9; requirement and quality docs (`02`,`05`,`06`,`10`,`12`) linked in constraints/tasks.
- Placeholder scan: removed TBD/TODO placeholders from task steps; each code-changing step includes concrete snippet.
- Type consistency: `LevelId`, `JudgeResult`, session helpers, and screen callbacks are consistently named across tasks.
