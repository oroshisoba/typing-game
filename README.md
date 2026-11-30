# タイピングぼうけん（仮称）

小学校低学年〜中学年向けのタイピングゲームと、HTML/CSS/JavaScript の基礎知識がある React 初学者向けの完成コード教材。初期資料 v2（2026-11-29）にもとづく B0〜B8 の教材用実装（4レベル: えいじ/あいうえお/ことば/ぶんしょう）を収録。

## 教材作成者の Quick Start

1. このフォルダの内容（隠しフォルダ `.github` を含む）を Git リポジトリのルートに配置し、Mac または WSL2 Ubuntu の VS Code で開く。
2. [プロジェクト概要](docs/01-project-overview.md)、[決定事項](docs/10-decisions.md)、[開発ロードマップ](docs/12-development-roadmap.md) を確認する。
3. Copilot Chat に [最初の依頼](docs/09-copilot-guide.md) を送る。共通指示が参照されているか確認する。
4. 既存実装（B0〜B8）が要件に一致しているかを確認し、必要な追加変更だけを Copilot に依頼する。教材作成者が仕様、設計、差分、品質を確認する。新人はこの開発工程に参加する必要はない。
5. [コード読解ガイド](docs/13-code-reading-guide.md) と [AI 開発記録](docs/14-ai-development-log.md) を最新版コードと突合し、教材リリースをレビューする。受講者に渡すのは検証済みのコードと解説。

## 新人の Quick Start（教材完成後）

教材作成者が指定したリリースタグまたはコミットを使う。まずゲームを動かす（[環境](docs/07-development-setup.md)）。次に [学習ロードマップ](docs/08-learning-roadmap.md) と [コード読解ガイド](docs/13-code-reading-guide.md) を順番に読む。Copilot は質問・解説・レビューに活用し、原則としてファイルは変更しない。ゼロからの実装、PR 作成、学習期間の固定は要求しない。

## 技術とゲームの概要

React + TypeScript + Vite + CSS + Motion。Node.js/npm は開発時のみ。Mac/Windows のブラウザで実行。バックエンド、外部 DB、ゲームエンジンなし。初期の保存は localStorage。時間制限なしの練習を暫定の基本とし、ゲーム性は未決定。児童の個人情報は入力させない。単語/文章のローマ字候補生成には `wanakana` を利用し、文章モードは文字数で短文/中文/長文の難易度を選択できる。

## 検証コマンド

| コマンド | 用途 |
|---|---|
| `npm run lint` | 静的検証 |
| `npm run test` | 単体/UI テスト |
| `npm run build` | 型チェック + 本番ビルド |
| `npm run test:e2e` | Playwright E2E |

## 資料一覧

| 資料 | 内容 |
|---|---|
| [01 プロジェクト概要](docs/01-project-overview.md) | 二つの目的・技術選定 |
| [02 ゲーム要件](docs/02-game-requirements.md) | ルール・受入基準 |
| [03 UI/UX](docs/03-ui-ux-design.md) | 画面・入力・子ども向け配慮 |
| [04 アーキテクチャ](docs/04-architecture.md) | 責務・状態・保存 |
| [05 入力判定](docs/05-typing-engine.md) | ローマ字の判定仕様 |
| [06 テスト](docs/06-test-strategy.md) | 品質・受入確認 |
| [07 開発環境・配布](docs/07-development-setup.md) | 作成者と受講者の環境 |
| [08 学習ロードマップ](docs/08-learning-roadmap.md) | 完成品を読む順序・到達目標 |
| [09 Copilot ガイド](docs/09-copilot-guide.md) | 作成者と受講者のプロンプト |
| [10 決定事項](docs/10-decisions.md) | 確定・仮決定・未決 |
| [11 指導者ガイド](docs/11-instructor-guide.md) | 教材運用・評価 |
| [12 開発ロードマップ](docs/12-development-roadmap.md) | Copilot による実装順・受入・進捗 |
| [13 コード読解ガイド](docs/13-code-reading-guide.md) | 実装済みコードに対応した読解手順 |
| [14 AI 開発記録](docs/14-ai-development-log.md) | 実際の依頼、設計判断、検証の記録 |
| [Copilot 共通指示](.github/copilot-instructions.md) | 役割別の行動規則 |

仕様原本は02/05、設計は03/04、開発進捗は12、学習順は08、判断の原本は10。実装後に13の参照先を実ファイル・関数と一致させる。14には実際に観察・実施したことだけ記録する。
