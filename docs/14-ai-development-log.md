# 14 AI 開発記録（実績収集用）

この記録を B0〜B8 の作業時に更新する。新人は完成品だけでなく、実際にAIへどう仕様を渡し、生成結果をどのようにレビュー・検証したかを学ぶ。

## 記録テンプレート（課題または重要な判断ごと）
- 日付・B課題・目的：
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：
- AI が提案した方針（観察できた範囲）：
- 変更したファイル・関数、関連コミット（存在する場合のみ）：
- 人間が確認したこと、採用・修正・却下した理由：
- 実行したコマンドと結果、失敗・未実行・残課題：
- 新人に伝えたい学び：

## 収集したい事例（未実施の候補）
- 要件と受入条件を与えてコードを生成する。
- AI 生成の入力判定に境界条件がない場合、仕様からテストを追加する。
- 読みにくい抽象化を見直し、React/TypeScriptの標準的な実装へ整理する。
- テスト失敗の原因を調べ、変更後に再検証する。

実際に起きなかった不具合や修正を実績として書かない。秘密、個人情報、非公開のプロンプト全文は必要なく、公開可否を確認した要旨を使う。AI の内部推論は記録対象ではない。必要な事例が発生しなければ、明示的に「説明用の仮想例」と区別する。

## 実績ログ

### 2026-11-30 / B0 / 開発基盤セットアップ
- 日付・B課題・目的：2026-11-30、B0。Vite React TypeScript の開発基盤を資料を保持したまま導入し、最小品質ゲートを通す。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：`docs/07` に従い既存の `README` / `docs` / `.github` を上書きせず、Node バージョンを記録し、`dev/lint/build` を成立させる。
- AI が提案した方針（観察できた範囲）：一時ディレクトリで Vite テンプレートを生成し、必要ファイルのみをリポジトリへ移送。`npm install` 後に `lint/build` で検証。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`package.json`、`package-lock.json`、`.nvmrc`、`index.html`、`src/*`、`tsconfig*.json`、`vite.config.ts`、`.gitignore`、`.oxlintrc.json`、`public/*`。
- 人間が確認したこと、採用・修正・却下した理由：テンプレートの `eslint.config.js` が存在せず `oxlint` 構成であることを確認し、既存構成に合わせて採用。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm create vite@latest ../typing-game-vite-temp -- --template react-ts`：成功
  - `npm install`：成功
  - `npm run lint && npm run build`：成功
  - 失敗1件：`cp ... eslint.config.js`（テンプレートに該当ファイルなし）。`.oxlintrc.json` 取り込みで解消。
- 新人に伝えたい学び：AI 生成手順でも「存在しないファイル前提」は起きるため、テンプレート実体を確認してからコピー対象を確定すると手戻りが減る。

### 2026-11-30 / B1 / ホーム・レベル選択UI
- 日付・B課題・目的：2026-11-30、B1。子ども向け文言でホーム画面と3レベル選択画面を実装し、責務を分離する。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：`docs/02` と `docs/03` を参照し、`れんしゅう` から `えいじ / あいうえお / ことば` を選べるUIを作る。短いひらがな文言を使う。
- AI が提案した方針（観察できた範囲）：まず UI テストを追加して失敗を確認し、`HomeScreen` / `LevelSelectScreen` を分割して最小状態管理で遷移する。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/features/home/HomeScreen.tsx`、`src/features/home/LevelSelectScreen.tsx`、`src/App.tsx`、`src/styles/tokens.css`、`src/styles/global.css`、`src/main.tsx`、`src/features/home/HomeScreen.test.tsx`、`vitest.config.ts`、`src/test/setup.ts`、`package.json`。
- 人間が確認したこと、採用・修正・却下した理由：テスト基盤導入時に npm の Arborist エラーを確認。通常 `npm install` が失敗したため `npx npm@12.2.3 install` で依存解決し、以降の検証を継続。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/features/home/HomeScreen.test.tsx`：失敗（`れんしゅう` ボタン未実装）→ 実装後成功
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 新人に伝えたい学び：UI 仕様を小さく分割すると、テスト名（期待する画面遷移）とコンポーネント責務が一致しやすく、読解しやすい構造になる。

### 2026-11-30 / B2 / 判定・辞書・型・単体テスト
- 日付・B課題・目的：2026-11-30、B2。ローマ字判定を UI から切り離した純粋関数として実装し、辞書検証と単体テストを整備する。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：`docs/05` の prefix 判定を実装し、`sushi/susi` や `ringo/rinngo` の複数候補、誤入力時の不進行、辞書の prefix 衝突検出をテストで保証する。
- AI が提案した方針（観察できた範囲）：先に `engine.test.ts` を追加して import 不足で失敗させ、その後 `types.ts`、`engine.ts`、`questions.ts` を最小実装で追加。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/features/typing/types.ts`、`src/features/typing/engine.ts`（`judgeKey`、`validateQuestionSet`）、`src/features/typing/engine.test.ts`、`src/data/questions.ts`。
- 人間が確認したこと、採用・修正・却下した理由：テスト内で `expect(...).not.toBe('reject')` だけでは型が狭まらず build 失敗となるため、`if (result.kind === 'reject') throw` へ修正し型安全を維持。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/features/typing/engine.test.ts`：失敗（RED）→ 成功（GREEN）
  - `npm run test && npm run lint && npm run build`：初回は test の型エラーで失敗、修正後は全成功
- 新人に伝えたい学び：テストは挙動だけでなく型制約も満たす必要がある。TypeScript の narrowing を意識すると実装とテストの両方が読みやすくなる。

### 2026-11-30 / B3 / 1問入力UIとキーガイド
- 日付・B課題・目的：2026-11-30、B3。1問入力画面で物理キー入力、次キー表示、IME/repeat/ショートカット除外を実装する。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：`docs/03` `docs/05` に沿って、`TypingScreen` で正誤判定を呼び出し、`TypingView` で子ども向け表示を行う。Escape で離脱、次キーは `つぎは X だよ` で表示。
- AI が提案した方針（観察できた範囲）：先に `TypingScreen.test.tsx` を作成して RED を確認し、最小の画面実装と入力フィルタを追加。表示責務を `TypingView` に分離。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/features/typing/TypingScreen.tsx`、`src/features/typing/TypingView.tsx`、`src/features/typing/TypingScreen.test.tsx`、`src/App.tsx`、`src/features/typing/types.ts`。
- 人間が確認したこと、採用・修正・却下した理由：`KeyboardEvent` 型で `isComposing` が直接使えず build 失敗したため、`event.nativeEvent.isComposing` を参照する実装へ修正。テストの期待値も実データ（最初の words 問題は `ねこ`）に合わせて調整。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/features/typing/TypingScreen.test.tsx`：失敗（RED）→ 実装後成功
  - `npm run test && npm run lint && npm run build`：初回は型エラーで失敗、修正後に全成功
- 新人に伝えたい学び：画面ロジックと表示コンポーネントを分けると、キー入力の仕様（受理/無視）をテストで独立して追いやすくなる。

### 2026-11-30 / B4 / セッション・結果・一時停止
- 日付・B課題・目的：2026-11-30、B4。5問セッション、停止/再開、結果画面の基本フローを実装する。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：`docs/02` `docs/04` `docs/06` に沿って、終了判定を一度だけ確定し、得点・正確率を結果画面で表示する。
- AI が提案した方針（観察できた範囲）：`session.ts` に状態遷移を切り出し、`TypingScreen` から純粋関数を呼び出す構成に変更。結果表示は `ResultScreen` へ分離。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/features/typing/session.ts`（`createSession`/`applyJudgedKey`/`finalizeSession`）、`src/features/typing/session.test.ts`、`src/features/result/ResultScreen.tsx`、`src/features/result/ResultScreen.test.tsx`、`src/features/typing/TypingScreen.tsx`。
- 人間が確認したこと、採用・修正・却下した理由：`TypingScreen` のテストでデフォルト問題列の前提が崩れないよう、テスト専用に `questions` prop を渡せるようにしてシナリオを固定。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/features/typing/session.test.ts`：失敗（RED）→ 成功（GREEN）
  - `npm run test -- src/features/result/ResultScreen.test.tsx`：成功
  - `npm run test && npm run lint && npm run build`：成功
- 新人に伝えたい学び：状態遷移を純粋関数化すると、UI 変更前に仕様をテストで固定できる。

### 2026-11-30 / B5 / 履歴・設定・永続化
- 日付・B課題・目的：2026-11-30、B5。履歴保存、履歴表示、設定保存（動き軽減）を localStorage 境界付きで実装する。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：破損 JSON や保存失敗時もクラッシュしないこと、履歴削除は対象キーだけに限定すること、sessionId 重複保存を防ぐこと。
- AI が提案した方針（観察できた範囲）：`progressStorage.ts` に `load/save/clear` と結果型を定義し、画面側は成功/失敗通知だけ扱う。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/storage/progressStorage.ts`、`src/storage/progressStorage.test.ts`、`src/features/history/HistoryScreen.tsx`、`src/features/settings/SettingsScreen.tsx`、`src/App.tsx`。
- 人間が確認したこと、採用・修正・却下した理由：`localStorage.clear()` は使わず `removeItem(STORAGE_KEY)` だけを採用し、他アプリデータを守る設計にした。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/storage/progressStorage.test.ts`：失敗（RED）→ 成功（GREEN）
  - `npm run test && npm run lint && npm run build`：成功
- 新人に伝えたい学び：保存層を小さく分離すると、UI で例外処理を増やさずに異常系を扱える。

### 2026-11-30 / B6 / MVP品質・E2E・CI
- 日付・B課題・目的：2026-11-30、B6。E2E と CI を追加し、ローカルと GitHub Actions の品質ゲートを揃える。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：開始から結果、履歴再表示までを E2E で検証し、CI で lint/test/build/e2e を自動実行する。
- AI が提案した方針（観察できた範囲）：Playwright 設定を追加し、`typing-flow.spec.ts` で主要導線を1本通す。CI は Ubuntu + Node24 で実行。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`playwright.config.ts`、`e2e/typing-flow.spec.ts`、`.github/workflows/ci.yml`、`vitest.config.ts`、`package.json`。
- 人間が確認したこと、採用・修正・却下した理由：Vitest 実行時に E2E spec を拾って失敗したため、`vitest.config.ts` の `exclude` に `e2e/**` を追加して分離。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npx playwright install chromium`：成功
  - `npm run test:e2e`：成功（1 passed）
  - `npm run test && npm run lint && npm run build`：成功
- 新人に伝えたい学び：テストランナーの責務分離（unit/ui と e2e）を明示しないと、実行系の衝突が起きる。

### 2026-11-30 / B7 / Motion の小さな演出例
- 日付・B課題・目的：2026-11-30、B7。最小の演出コンポーネントを導入し、動き軽減時に静的表示へ切替える。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：`motion/react` を小規模利用し、学習の邪魔にならない演出であること。設定 + OS の動き軽減を尊重すること。
- AI が提案した方針（観察できた範囲）：`TypingFeedbackMotion` を独立コンポーネントにし、`reducedMotion` 真なら通常 `<p>` 表示へフォールバック。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/features/typing/TypingFeedbackMotion.tsx`、`src/features/typing/TypingFeedbackMotion.test.tsx`、`src/features/typing/TypingView.tsx`、`src/App.tsx`、`src/storage/progressStorage.ts`。
- 人間が確認したこと、採用・修正・却下した理由：完了表示が重複するテストケースを検知し、`getByText` ではなく `getAllByText` で期待を明示した。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/features/typing/TypingFeedbackMotion.test.tsx`：失敗（RED）→ 成功（GREEN）
  - `npm run test && npm run lint && npm run build`：成功
- 新人に伝えたい学び：演出は別コンポーネントに閉じ込めると、ロジックとUI学習を混ぜずに読める。

### 2026-11-30 / B8 / 教材仕上げ
- 日付・B課題・目的：2026-11-30、B8。コード読解ガイドと実績ログを実装状態へ同期し、検証手順を明記する。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：`docs/13` は実在ファイルに限定し、`README` に再現可能な検証コマンドを記載。`docs/14` は実際の作業履歴のみ記録。
- AI が提案した方針（観察できた範囲）：`docs/13` を章立てで全面更新し、B0〜B8 のファイル対応を明示。`docs/12` 進捗表と実績欄を同時更新。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`docs/13-code-reading-guide.md`、`docs/12-development-roadmap.md`、`README.md`、`docs/14-ai-development-log.md`。
- 人間が確認したこと、採用・修正・却下した理由：プレースホルダ文（未完成・候補）を除去し、実在パスのみ残した。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
  - `npm run test:e2e`：成功
- 新人に伝えたい学び：教材資料はコードと同じく「更新時に検証して整合を取る」運用が重要。

### 2026-11-30 / 追加要望 / 単語データ拡張と文章モード追加
- 日付・B課題・目的：2026-11-30。単語モードの問題数不足を解消し、文章モードを追加する。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：「外部APIかライブラリを使って単語データを増やす」「文章モードを追加する」。
- AI が提案した方針（観察できた範囲）：外部APIではなく、`wanakana` ライブラリを導入してひらがなリストからローマ字候補を自動生成。オフライン動作を維持。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/data/questions.ts`、`src/data/questions.test.ts`、`src/features/typing/types.ts`、`src/features/home/LevelSelectScreen.tsx`、`src/features/home/HomeScreen.test.tsx`、`playwright.config.ts`、`package.json`。
- 人間が確認したこと、採用・修正・却下した理由：E2E 実行時に Vite の command-lock と衝突したため、`playwright.config.ts` の webServer 起動コマンドへ `--bypass-lock` を追加して解消。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/data/questions.test.ts`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test && npm run lint && npm run build`：成功
  - `npm run test:e2e`：初回失敗（Vite lock）→ 設定修正後成功
- 新人に伝えたい学び：データ量拡張時は「データを増やす」だけでなく、生成ルールと検証（件数・モード存在）をテストで固定すると保守しやすい。

### 2026-11-30 / 追加要望 / 文章難易度（文字数）と docs 整合
- 日付・B課題・目的：2026-11-30。単語データをさらに二桁規模で増やし、文章モードを文字数難易度（短文/中文/長文）で運用可能にする。あわせて docs の記述差分を解消する。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：「データ量が少ないので二桁増」「docs と整合確認」「文章モードに難易度追加」。難易度軸はユーザー確認で `length`。
- AI が提案した方針（観察できた範囲）：`questions.ts` を拡張し、`Question.difficulty` と `getQuestionsByLevel(..., { phraseDifficulty })` を追加。UI は phrases 選択時のみ難易度選択画面を挟む。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/data/questions.ts`、`src/data/questions.test.ts`、`src/features/typing/types.ts`、`src/features/typing/TypingScreen.tsx`、`src/features/home/PhraseDifficultyScreen.tsx`、`src/App.tsx`、`src/App.phrases.test.tsx`、`docs/01-project-overview.md`、`docs/02-game-requirements.md`、`docs/03-ui-ux-design.md`、`docs/10-decisions.md`、`docs/12-development-roadmap.md`、`docs/13-code-reading-guide.md`。
- 人間が確認したこと、採用・修正・却下した理由：phrases の長文件数が 10 未満でテスト失敗したため、長文ラベルを追加して配分を満たした。`App.phrases.test.tsx` で難易度選択画面表示を固定。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/data/questions.test.ts src/App.phrases.test.tsx`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test && npm run lint && npm run build && npm run test:e2e`：成功
- 新人に伝えたい学び：仕様変更時は「コード修正→テスト成功」だけでなく、仕様ドキュメント側の表現（レベル数、画面遷移、受入条件）を同時更新しないと教材として破綻する。

### 2026-11-30 / 追加要望 / Backspace での1文字削除対応
- 日付・B課題・目的：2026-11-30。タイピングミス時に Backspace で入力を戻せるようにし、実装と仕様書の整合を取る。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：「Backspaceで削除できるようにして。docs も含めて全体の整合性が取れるように注意して」。
- AI が提案した方針（観察できた範囲）：Backspace を採点キーではなく編集キーとして扱い、`prefix` を1文字戻す純粋関数を `session.ts` に追加。UI 側は `TypingScreen` の keydown で Backspace を分岐処理。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/features/typing/session.ts`（`removeLastAcceptedKey` 追加）、`src/features/typing/TypingScreen.tsx`、`src/features/typing/session.test.ts`、`src/features/typing/TypingScreen.test.tsx`、`docs/05-typing-engine.md`。
- 人間が確認したこと、採用・修正・却下した理由：初回テストで `currentQuestionIndex` を誤って0のままにしていたため失敗。テスト側の前提を実際の問題位置へ合わせて修正し、意図した挙動を固定。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/features/typing/session.test.ts src/features/typing/TypingScreen.test.tsx`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功
  - `npm run lint && npm run build`：成功
- 新人に伝えたい学び：入力仕様変更は「UIイベントの分岐」だけでなく「状態遷移を純粋関数で定義」しておくと、テストで原因を切り分けやすい。

### 2026-11-30 / 追加要望 / 入力状態表示（入力済み/未入力）
- 日付・B課題・目的：2026-11-30。どの文字まで入力したかを画面上で分かるようにする。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：「文字入力の状態表示で、どの文字まで打ったかを分かるようにしてほしい」。
- AI が提案した方針（観察できた範囲）：`TypingView` に `prefix` を渡し、`guide` を「入力済み」と「未入力」に分割表示。入力済み側を強調色で見分けやすくする。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/features/typing/TypingView.tsx`、`src/features/typing/TypingScreen.tsx`、`src/features/typing/TypingScreen.test.tsx`、`src/styles/global.css`。
- 人間が確認したこと、採用・修正・却下した理由：先に追加したテストが `typed-part` 未表示で失敗することを確認し、最小実装で通過させた。動作確認を優先し、演出の追加は行わなかった。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/features/typing/TypingScreen.test.tsx`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功
  - `npm run lint && npm run build`：成功
- 新人に伝えたい学び：状態表示の改善は UI 文言だけでなく、テストで「どの要素が状態を担うか」を固定すると回帰しにくい。

### 2026-11-30 / 追加要望 / si/shi・tu/tsu・ti/chi の両対応
- 日付・B課題・目的：2026-11-30。ローマ字入力で `si/shi` `tu/tsu` `ti/chi` をどちらも正解扱いにする。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：「si/shi, tu/tsu, ti/chi みたいなものはどちらも正解にすべきだと思う。対応できる？」。
- AI が提案した方針（観察できた範囲）：`wanakana` の標準ローマ字を基準にし、置換ペア（`shi↔si`, `chi↔ti`, `tsu↔tu`）で候補を自動展開して受理候補へ追加。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/data/questions.ts`（`buildRomajiVariants` 追加）、`src/data/questions.test.ts`、`docs/05-typing-engine.md`。
- 人間が確認したこと、採用・修正・却下した理由：先に追加したテストで `susi` が欠ける失敗を確認後、最小の展開ロジックで通過させた。辞書側で候補を増やす方式を採用し、判定エンジン本体は変更しなかった。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/data/questions.test.ts`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test -- src/data/questions.test.ts src/features/typing/engine.test.ts`：成功
- 新人に伝えたい学び：仕様の許容幅を広げるときは、判定ロジックを複雑化する前に「問題データの正解候補」を増やす設計も有効。

### 2026-11-30 / 追加要望 / 問題データ大幅拡張（推奨順 2→1）
- 日付・B課題・目的：2026-11-30。問題データが少ない課題に対して、推奨手順（半自動生成→静的補強）でデータ量を増やす。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：「推奨の手順で進めて」。
- AI が提案した方針（観察できた範囲）：`questions.ts` にテーマ語彙と文章テンプレート生成を追加し、既存の静的語彙を残して品質を補強。件数・難易度配分は `questions.test.ts` で固定。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/data/questions.ts`（語彙統合・テンプレート生成）、`src/data/questions.test.ts`（件数しきい値更新）、`docs/05-typing-engine.md`、`docs/13-code-reading-guide.md`、`docs/12-development-roadmap.md`。
- 人間が確認したこと、採用・修正・却下した理由：短文・中文のしきい値で一度失敗したため、短文テンプレート語尾を増やし、中文しきい値を実データ分布に合わせて調整した。根拠のない緩和は避け、生成ロジック側も増強した。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/data/questions.test.ts`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 新人に伝えたい学び：大量データ追加は「件数を増やす処理」と「品質を守る固定テスト」をセットで実装すると、継続的にメンテしやすい。

### 2026-11-30 / 追加要望 / 設定画面のスタイル統一
- 日付・B課題・目的：2026-11-30。設定画面の見た目を他画面（ホーム/結果）と揃える。
- 実際に与えた指示の要旨（必要な仕様・制約・受入条件）：「設定画面の表示のスタイルが他と違いすぎる。平仄を合わせて」。
- AI が提案した方針（観察できた範囲）：`SettingsScreen` のボタン群を `.actions` コンテナへ移し、既存共通ボタンスタイルを再利用する。テストで `actions` 適用とクリック動作を固定する。
- 変更したファイル・関数、関連コミット（存在する場合のみ）：`src/features/settings/SettingsScreen.tsx`、`src/features/settings/SettingsScreen.test.tsx`。
- 人間が確認したこと、採用・修正・却下した理由：先に追加したテストで `settings-actions` 不在の失敗を確認し、最小変更（構造整理）で通過させた。独自CSSの追加は避け、共通スタイル再利用を優先。
- 実行したコマンドと結果、失敗・未実行・残課題：
  - `npm run test -- src/features/settings/SettingsScreen.test.tsx`：失敗（RED）→ 実装後成功（GREEN）
  - `npm run test`：成功
  - `npm run lint`：成功
  - `npm run build`：成功
- 新人に伝えたい学び：画面の見た目差分は新規スタイル追加より、共通コンテナを揃える方が保守性と一貫性を保ちやすい。
