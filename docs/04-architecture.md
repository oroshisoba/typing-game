# 04 アプリケーション初期設計

## 全体構成

```mermaid
flowchart TD
  User[物理キーボード / 利用者] --> UI[React UI]
  UI --> Game[ゲーム状態管理]
  Game --> Engine[純粋 TypeScript 入力判定]
  Data[問題データ] --> Game
  Game --> Storage[履歴・設定の保存境界]
  Storage --> Local[(localStorage)]
  Game --> UI
```

実行時はブラウザだけで動く。Node.js はビルド・開発サーバー・テストに限定。UI とゲームロジックを分け、純粋関数を React に依存せずテストできるようにする。最初は Presentational / Container の分離を小さな単位で行い、形式的な層を増やさない。

## ディレクトリ案（実装に合わせて段階追加）

```text
src/
  main.tsx
  App.tsx
  styles/
    global.css
    tokens.css
  components/              # 共通ボタンやキーガイドなど
  features/
    typing/
      TypingScreen.tsx      # 画面とゲームの結線
      TypingView.tsx        # 表示中心のコンポーネント
      engine.ts            # 入力判定（React/DOM 非依存）
      engine.test.ts
      session.ts           # セッション遷移・採点
      session.test.ts
      types.ts
    home/
    result/
    history/
    settings/
  data/
    questions.ts
  storage/
    progressStorage.ts
    progressStorage.test.ts
  assets/
  test/                    # 必要に応じて設定・補助
e2e/                      # Playwright（リリース段階）
```

空フォルダだけ先に大量生成しない。ファイル名・分割は実装段階に応じて調整してよい。教材完成時には13の読解ガイドと一致させる。初期は画面識別子と props で切り替え、URL ルーティング、Redux、DI コンテナは不要。

## 状態の責務

| 状態 | 管理 |
|---|---|
| 画面と選択レベル | App または最小の親コンポーネント |
| 現在の問題、受理済み入力、正誤数、進行状態 | セッション（当初 useState、複雑化後に必要なら useReducer を採用。教材では実際の設計理由を説明） |
| 次キー・得点・正確率 | 状態から導出。二重に保存しない |
| フォーカス、キーイベント、計測 | React のイベント処理と必要な Effect。解除処理を行う |
| 完了履歴と設定 | 保存モジュールを介して localStorage |

セッション状態：`idle`（開始前）→ `playing` → `paused` → `playing` → `finished`。途中終了は `idle` に戻る。`finished` は終了確定後のみ。一意な sessionId を開始時に生成し、同じ ID の履歴を重複追加しない。問題末尾を受理したイベントで次問へ進める（最終問なら終了）。同一キー押しっぱなしは無視する。状態更新は前の状態に対する純粋処理とし、古い状態を閉じ込めたイベントで上書きしない。

## 型の設計例（概念。教材作成時に実装・確認する）

```ts
type LevelId = 'keys' | 'vowels' | 'words' | 'kana' | 'advanced' | 'phrases';
type Question = {
  id: string;
  levelId: LevelId;
  label: string;
  accepted: readonly string[]; // 小文字英字の有限な正解候補、先頭は表示用
};
type GameStatus = 'idle' | 'playing' | 'paused' | 'finished';
type PracticeResult = {
  sessionId: string;
  levelId: LevelId;
  completedAt: string; // ISO 8601
  completedQuestions: number;
  correctKeys: number;
  wrongKeys: number;
  activeDurationMs: number;
};
```

問題データはコードに同梱した静的データで十分。入力判定の詳細は 05 を原本とする。採点値は必要な値から導出する。MVP の5問は問題リストから固定順で選択する。

## 永続化の境界

キー名例 `typing-adventure.progress.v1`、`typing-adventure.settings.v1`。JSON に `schemaVersion: 1` と `results` 配列または `settings` を持つ。結果の件数は最新100件を仮上限とし、履歴画面の集計対象もこの保持範囲であることを示す。

- 取得：JSON parse エラー・不正な型・未知バージョンを扱い、安全な既定値を返して非破壊の通知をする。破損/未知データを黙って上書きしない。
- 更新：同一 sessionId を重複保存しない。容量超過・アクセス拒否時はメモリ内で続行し、保存されないことを表示。
- 削除：対象アプリの履歴キーのみ削除（確認付き）。localStorage.clear() は禁止。
- 個人情報や生キー列は保存しない。ブラウザ・オリジンごとに別データであり端末同期しない。複数タブでの同時プレイは初期保証外（保存競合の可能性）。

## 計測・副作用

経過時間を扱う場合、`performance.now()` に基づく有効区間の合計を使う。タイマーの tick 数を実時間と見なさない。初期版の時間表示は任意。表示更新にタイマーを使う場合は Effect の cleanup を実装する。音の初期化はユーザー操作から行う。純粋な reducer や render 中に保存や音再生を行わない。React Strict Mode でも重複記録やイベント登録漏れが起きないことを確認。
