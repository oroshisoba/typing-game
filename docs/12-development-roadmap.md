# 12 教材作成者＋Copilot の開発ロードマップ

この B バックログは教材作成者の作業であり、受講者の課題ではない。依存関係を守り、複数課題の実装を一度に依頼してよい。各段階で仕様、コード、テスト、説明の整合を確認し、実績を14へ残す。

| 状態 | ID | 実装対象 | 完了条件 |
|---|---|---|---|
| [x] | B0 | Vite React TS、npm、lint、Git | dev/lint/build が動き、lockfile と Node 版が記録済み |
| [x] | B1 | ホーム・レベル選択・CSS | 4レベル選択、意味ある HTML、画面部品の責務が明確 |
| [x] | B2 | 判定・辞書・型・単体テスト | 05 の規則、複数表記、誤入力、辞書検証をテスト |
| [x] | B3 | 1問の入力 UI とキーガイド | 物理キー、IME/repeat、フォーカス、UI テスト |
| [x] | B4 | セッション・結果・一時停止 | 各レベル5問、採点、停止/再開、終了一度だけ |
| [x] | B5 | 履歴・設定・永続化 | 再読込、破損/保存不能、削除・重複対策 |
| [x] | B6 | MVP 品質、E2E、CI | 02 の全必須要件、lint/test/build/E2E の結果、実機確認状況 |
| [x] | B7 | Motion の小さな演出例 | 正答/完了演出、動き軽減、回帰テスト。世界観・音・時間制限は別決定 |
| [x] | B8 | 完成コード教材の整備 | 13 の実コード対応、14 の実績、起動/検証手順、解説とテストが一致 |

B6 でゲームの暫定 MVP、B8 で新人向け教材の完成候補。B7 の Motion 例は技術教材としての仮決定で、RPG等の大規模機能を意味しない。

## 品質ゲート
- 02/05 の受入条件からテストを設計し、変更した範囲の検証を実施。
- 各 B の完了時点で通過/失敗/未実行を区別する。未確認を通過扱いしない。
- 実装に合わせて設計を変える場合は10へ理由を残す。教材コードは初心者が追える標準的な構成を優先。
- B8 ではクリーンな環境で受講者の手順を確認し、13のパス・関数名・説明とコードを突合。Mac/Windows の実機確認は実績のみ記録。未検証環境は残課題として明記。
- 公開、コミット/push、リリースタグ作成は事前合意を得る。

## 課題実績テンプレート
- ID / 状態：未着手・作業中・完了・阻害
- 関連要件 / 実装ファイル：
- 実行コマンドと結果：
- 設計判断・残課題：
- 13/14 の更新箇所：

## 課題実績

### B0（完了）
- ID / 状態：B0 / 完了
- 関連要件 / 実装ファイル：`package.json`、`package-lock.json`、`.nvmrc`、`src/`、`tsconfig*.json`、`vite.config.ts`、`index.html`
- 実行コマンドと結果：
  - `npm install`：成功（lockfile 生成）
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：Vite React TypeScript テンプレートを取り込み、Node バージョン管理は `.nvmrc` に `24` を記録。B1 以降でゲーム用 UI と構成へ差し替える。
- 13/14 の更新箇所：`docs/14-ai-development-log.md` に B0 実績を追記

### B1（完了）
- ID / 状態：B1 / 完了
- 関連要件 / 実装ファイル：`src/App.tsx`、`src/features/home/HomeScreen.tsx`、`src/features/home/LevelSelectScreen.tsx`、`src/styles/tokens.css`、`src/styles/global.css`、`src/features/home/HomeScreen.test.tsx`
- 実行コマンドと結果：
  - `npm run test -- src/features/home/HomeScreen.test.tsx`：失敗（RED）→ 実装後に成功（GREEN）
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：画面遷移は `App` 内の最小 state で管理し、`HomeScreen` と `LevelSelectScreen` を分離。タイピング本体は B3/B4 で接続する。
- 13/14 の更新箇所：`docs/14-ai-development-log.md` に B1 実績を追記

### B2（完了）
- ID / 状態：B2 / 完了
- 関連要件 / 実装ファイル：`src/features/typing/types.ts`、`src/features/typing/engine.ts`、`src/features/typing/engine.test.ts`、`src/data/questions.ts`
- 実行コマンドと結果：
  - `npm run test -- src/features/typing/engine.test.ts`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功（6 tests）
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：判定は `judgeKey` 純粋関数で prefix ベース判定。辞書は `validateQuestionSet` で重複・非英字・prefix衝突を検証して起動時にチェックする。
- 13/14 の更新箇所：`docs/14-ai-development-log.md` に B2 実績を追記

### B3（完了）
- ID / 状態：B3 / 完了
- 関連要件 / 実装ファイル：`src/features/typing/TypingScreen.tsx`、`src/features/typing/TypingView.tsx`、`src/features/typing/TypingScreen.test.tsx`、`src/App.tsx`
- 実行コマンドと結果：
  - `npm run test -- src/features/typing/TypingScreen.test.tsx`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功（8 tests）
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：`TypingScreen` は入力処理（repeat/IME/修飾キー除外）と状態更新を担当し、表示は `TypingView` へ分離。1問完了時の終了通知を実装したが、複数問セッションは B4 で拡張する。
- 13/14 の更新箇所：`docs/14-ai-development-log.md` に B3 実績を追記

### B4（完了）
- ID / 状態：B4 / 完了
- 関連要件 / 実装ファイル：`src/features/typing/session.ts`、`src/features/typing/session.test.ts`、`src/features/result/ResultScreen.tsx`、`src/features/result/ResultScreen.test.tsx`、`src/features/typing/TypingScreen.tsx`
- 実行コマンドと結果：
  - `npm run test -- src/features/typing/session.test.ts`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test -- src/features/result/ResultScreen.test.tsx`：成功
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：5問セッション進行は `session.ts` の純粋関数へ分離し、`TypingScreen` はイベントと状態更新の結線に集中。
- 13/14 の更新箇所：`docs/14-ai-development-log.md` に B4 実績を追記

### B5（完了）
- ID / 状態：B5 / 完了
- 関連要件 / 実装ファイル：`src/storage/progressStorage.ts`、`src/storage/progressStorage.test.ts`、`src/features/history/HistoryScreen.tsx`、`src/features/settings/SettingsScreen.tsx`、`src/App.tsx`
- 実行コマンドと結果：
  - `npm run test -- src/storage/progressStorage.test.ts`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：localStorage は専用モジュールで管理し、破損データ・保存失敗をエラー結果として返す。履歴は sessionId 重複を除外して最大100件に制限。
- 13/14 の更新箇所：`docs/14-ai-development-log.md` に B5 実績を追記

### B6（完了）
- ID / 状態：B6 / 完了
- 関連要件 / 実装ファイル：`playwright.config.ts`、`e2e/typing-flow.spec.ts`、`.github/workflows/ci.yml`、`vitest.config.ts`、`package.json`
- 実行コマンドと結果：
  - `npm run test:e2e`：成功（1 scenario）
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：Vitest が E2E spec を拾わないよう `vitest.config.ts` に `exclude: ['e2e/**']` を追加。CI は lint/test/build/e2e を直列実行。
- 13/14 の更新箇所：`docs/14-ai-development-log.md` に B6 実績を追記

### B7（完了）
- ID / 状態：B7 / 完了
- 関連要件 / 実装ファイル：`src/features/typing/TypingFeedbackMotion.tsx`、`src/features/typing/TypingFeedbackMotion.test.tsx`、`src/features/typing/TypingView.tsx`、`src/App.tsx`
- 実行コマンドと結果：
  - `npm run test -- src/features/typing/TypingFeedbackMotion.test.tsx`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：`motion/react` で最小の表示アニメーションを実装。アプリ設定 + OS の `prefers-reduced-motion` を統合して静的表示へ切替可能。
- 13/14 の更新箇所：`docs/14-ai-development-log.md` に B7 実績を追記

### B8（完了）
- ID / 状態：B8 / 完了
- 関連要件 / 実装ファイル：`docs/13-code-reading-guide.md`、`docs/14-ai-development-log.md`、`README.md`
- 実行コマンドと結果：
  - `npm run lint`：成功
  - `npm run test`：成功
  - `npm run build`：成功
  - `npm run test:e2e`：成功
- 設計判断・残課題：`docs/13` を実在ファイル参照で更新し、検証コマンドを README に明記。学習導線を実装状態に一致させた。
- 13/14 の更新箇所：`docs/13-code-reading-guide.md` を全面更新、`docs/14-ai-development-log.md` に B4〜B8 実績を追記

### 追加要望（完了）/ Backspace 編集対応
- ID / 状態：追加要望 / 完了
- 関連要件 / 実装ファイル：`src/features/typing/TypingScreen.tsx`、`src/features/typing/session.ts`、`src/features/typing/session.test.ts`、`src/features/typing/TypingScreen.test.tsx`、`docs/05-typing-engine.md`
- 実行コマンドと結果：
  - `npm run test -- src/features/typing/session.test.ts src/features/typing/TypingScreen.test.tsx`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：Backspace は「採点対象外の編集キー」とし、`prefix` を1文字戻す。正答数・誤答数は変更しない。
- 13/14 の更新箇所：`docs/05-typing-engine.md` と `docs/14-ai-development-log.md` を更新

### 追加要望（完了）/ 入力状態表示（入力済み/未入力）
- ID / 状態：追加要望 / 完了
- 関連要件 / 実装ファイル：`src/features/typing/TypingView.tsx`、`src/features/typing/TypingScreen.tsx`、`src/features/typing/TypingScreen.test.tsx`、`src/styles/global.css`
- 実行コマンドと結果：
  - `npm run test -- src/features/typing/TypingScreen.test.tsx`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：`guide` を `prefix` で分割し、入力済みと未入力を同時表示。入力済みを強調色+太字で可視化。
- 13/14 の更新箇所：`docs/13-code-reading-guide.md` と `docs/14-ai-development-log.md` を更新

### 追加要望（完了）/ si/shi・tu/tsu・ti/chi の両対応
- ID / 状態：追加要望 / 完了
- 関連要件 / 実装ファイル：`src/data/questions.ts`、`src/data/questions.test.ts`、`docs/05-typing-engine.md`
- 実行コマンドと結果：
  - `npm run test -- src/data/questions.test.ts`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test -- src/data/questions.test.ts src/features/typing/engine.test.ts`：成功
- 設計判断・残課題：`wanakana` 標準ローマ字を基準にしつつ、`shi/si`・`chi/ti`・`tsu/tu` の相互置換候補を自動生成して同時受理。
- 13/14 の更新箇所：`docs/05-typing-engine.md` と `docs/14-ai-development-log.md` を更新

### 追加要望（完了）/ 問題データの大幅拡張（半自動生成+静的補強）
- ID / 状態：追加要望 / 完了
- 関連要件 / 実装ファイル：`src/data/questions.ts`、`src/data/questions.test.ts`、`docs/05-typing-engine.md`、`docs/13-code-reading-guide.md`、`docs/14-ai-development-log.md`
- 実行コマンドと結果：
  - `npm run test -- src/data/questions.test.ts`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：推奨順（2→1）に従い、テーマ語彙・文章テンプレートの半自動生成で母集団を拡張し、静的語彙で不自然な偏りを補正。
- 13/14 の更新箇所：`docs/05-typing-engine.md`、`docs/13-code-reading-guide.md`、`docs/14-ai-development-log.md` を更新

### 追加要望（完了）/ 設定画面スタイルの統一
- ID / 状態：追加要望 / 完了
- 関連要件 / 実装ファイル：`src/features/settings/SettingsScreen.tsx`、`src/features/settings/SettingsScreen.test.tsx`
- 実行コマンドと結果：
  - `npm run test -- src/features/settings/SettingsScreen.test.tsx`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 設計判断・残課題：他画面と同じ `.actions` レイアウトを適用し、ボタンサイズ・余白・視覚トーンを統一。
- 13/14 の更新箇所：`docs/14-ai-development-log.md` を更新
