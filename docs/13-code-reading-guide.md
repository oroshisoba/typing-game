# 13 コード読解ガイド

このガイドは、実装済みコードを読む順番と確認ポイントをまとめる。  
最初にゲームを起動し、次に「入力→判定→状態更新→保存」の流れを追う。

## L0: アプリ全体をつかむ
- 読むファイル:
  - `README.md`
  - `docs/02-game-requirements.md`
  - `docs/12-development-roadmap.md`
- 確認:
  - ホーム→レベル選択→練習→結果→履歴の画面遷移
  - B0〜B8 の実装順と品質ゲート

## L1: 起動とビルドの入口
- 読むファイル:
  - `package.json`
  - `vite.config.ts`
  - `src/main.tsx`
- 確認:
  - `npm run dev/test/build/test:e2e` の役割
  - React アプリのマウント入口

## L2: 型と問題データ
- 読むファイル:
  - `src/features/typing/types.ts`
  - `src/data/questions.ts`
- 確認:
  - `LevelId`、`Question`、`SessionState`、`SessionResult`
  - レベル別問題（`keys / vowels / words / phrases`）と `wanakana` によるローマ字生成
  - テーマ語彙・文章テンプレートの半自動生成と静的語彙の統合

## L3: ローマ字判定の純粋関数
- 読むファイル:
  - `src/features/typing/engine.ts`
  - `src/features/typing/engine.test.ts`
- 確認:
  - `judgeKey` の prefix 判定
  - `validateQuestionSet` の辞書検証（重複/非英字/prefix衝突）

## L4: セッション状態遷移
- 読むファイル:
  - `src/features/typing/session.ts`
  - `src/features/typing/session.test.ts`
- 確認:
  - `createSession` → `applyJudgedKey` → `finalizeSession`
  - `pauseSession` / `resumeSession`
  - `removeLastAcceptedKey`（Backspace で1文字戻す、採点は増やさない）
  - `computeAccuracy` の丸めと分母0処理

## L5: 入力UIとイベント処理
- 読むファイル:
  - `src/features/typing/TypingScreen.tsx`
  - `src/features/typing/TypingView.tsx`
  - `src/features/typing/TypingScreen.test.tsx`
- 確認:
  - `keydown` の受理条件（IME/repeat/修飾キー除外）
  - Backspace の編集挙動（入力済みを1文字戻す）
  - 入力状態表示（入力済み/未入力の分割表示）
  - Escape と「やすむ/つづける」
  - 次キー表示と完了時通知

## L6: 画面遷移と保存連携
- 読むファイル:
  - `src/App.tsx`
  - `src/features/home/HomeScreen.tsx`
  - `src/features/home/LevelSelectScreen.tsx`
  - `src/features/result/ResultScreen.tsx`
  - `src/features/history/HistoryScreen.tsx`
  - `src/features/settings/SettingsScreen.tsx`
- 確認:
  - `screen` state を使った遷移制御
  - phrases 選択時だけ難易度選択（短文/中文/長文）を挟む分岐
  - 練習完了時の保存と結果表示
  - 履歴表示と設定操作

## L7: localStorage 境界と異常系
- 読むファイル:
  - `src/storage/progressStorage.ts`
  - `src/storage/progressStorage.test.ts`
- 確認:
  - `loadProgress/saveResult/clearHistory`
  - 破損 JSON、容量不足、重複 sessionId の扱い
  - `loadSettings/saveSettings` での動き軽減保存

## L8: Motion の最小導入
- 読むファイル:
  - `src/features/typing/TypingFeedbackMotion.tsx`
  - `src/features/typing/TypingFeedbackMotion.test.tsx`
- 確認:
  - `motion/react` を使った最小アニメーション
  - 動き軽減時は静的表示へフォールバック

## L9: 品質保証とCI
- 読むファイル:
  - `vitest.config.ts`
  - `playwright.config.ts`
  - `e2e/typing-flow.spec.ts`
  - `.github/workflows/ci.yml`
- 確認:
  - 単体/UI/E2E の分担
  - CI の実行順（lint → test → build → e2e）

## まず試す確認コマンド
- `npm run test`
- `npm run lint`
- `npm run build`
- `npm run test:e2e`

上記4つが通る状態を基準に、読解時の「どこまで保証されているか」を説明する。
