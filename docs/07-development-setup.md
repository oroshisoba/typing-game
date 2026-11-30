# 07 開発環境と配布

## 必要なもの

- Mac または Windows + WSL2 Ubuntu、VS Code、Git、GitHub アカウント、GitHub Copilot（利用権限とサインインを確認）。
- Node.js は Vite と依存パッケージが対応するサポート中の LTS を使用。初期候補は Node.js 24 系（採用時に公式サポート表と Vite の要件を確認）。npm を利用する。
- WSL2 では VS Code の WSL 拡張を使用。プロジェクトは `/mnt/c` ではなく `~/projects` 等の Linux 側に置き、Node/npm/Git を WSL 内に用意する。Windows 側と `node_modules` を共有しない。

```bash
node --version
npm --version
git --version
code --version
```

Node のインストール方法は既存環境に合わせて nvm / mise / Volta 等から1つ選ぶ。確定したメジャーバージョンを `.nvmrc` などに記録し、CI も合わせる。依存パッケージのバージョンは作成時点で互換性を確認し `package-lock.json` をコミットする。根拠なく全パッケージの最新版へ更新しない。

## 教材作成者の初期セットアップ（B0）

資料が入ったリポジトリを開く。Vite の React + TypeScript テンプレートを利用する。ただし資料を含む非空ディレクトリへ直接 `create-vite` を実行しない。別の一時ディレクトリに生成して必要ファイルを確認し、既存 README / docs / .github を上書きせず取り込む。生成 CLI が案内する依存関係を確認してから導入する。

```bash
# リポジトリのルートで実行。テンプレートは別ディレクトリに作る。
npm create vite@latest ../typing-game-vite-temp -- --template react-ts
# 生成物を確認して必要なファイルをリポジトリへコピー（手動またはレビューしたコマンド）
# package.json / src / public（存在する場合）/ index.html / vite.config.*
# tsconfig*.json / eslint.config.* / .gitignore など。
# README.md はコピーしない。既存設定ファイルは差分を確認する。
npm install
npm run dev
```

ターミナルに表示された localhost の URL を開く。WSL2 では通常 Windows ブラウザの localhost から利用できる。転送が動かない場合は VS Code の Ports や WSL のネットワーク設定を確認する。無条件に `--host 0.0.0.0` で LAN へ公開しない。

初期テンプレートが動作することを確認してから、B1で不要素材を整理する。各ファイルの役割を教材に残す。

## 段階的に導入するパッケージ（例）

```bash
# B2: 判定ロジックのテスト
npm install -D vitest
# B3: UI テスト
npm install -D @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom
# B6: ブラウザ E2E
npm install -D @playwright/test
npx playwright install chromium
# B7: 演出
npm install motion
```

Vitest / Testing Library / Playwright の設定は各課題で作成する。Playwright の Linux 依存ライブラリが必要な場合は公式の案内に従う。`motion/react` からインポートする。音はまずブラウザ標準 API を検討し、Howler.js は必要性が明確な場合だけ追加。

## よく使うコマンド（設定後）

| コマンド | 用途 |
|---|---|
| `npm ci` | lockfile を使い再現性のある依存導入 |
| `npm run dev` | 開発サーバー起動 |
| `npm run lint` | ESLint |
| `npm run test` | Vitest の非 watch 実行（`vitest run` を設定） |
| `npm run test:watch` | 開発中の単体/UI テスト（`vitest` を設定） |
| `npm run test:e2e` | Playwright（導入時に設定） |
| `npm run build` | 型チェック＋本番ビルド、通常 `dist/` に出力 |
| `npm run preview` | ビルド済みアプリのローカル確認 |

この資料パックには package.json やテスト設定はまだ含まれない。上記コマンドは各段階で実際に設定する。`preview` は開発確認用であって本番公開サーバーではない。

## 受講者の起動手順（教材完成後）

教材作成者が指定するタグまたはコミットを clone/checkout し、指定の Node バージョンを使用。完成済みの package.json と lockfile を使い `npm ci`、`npm run dev`、必要に応じ `npm run test` を実行する。create-vite や依存追加は不要。README と13に実際の起動方法を反映する。演習を試す場合は別ブランチを使う。ゲームを利用する児童には開発環境は不要（ホスティング等で提供する場合）。

## Git / GitHub

新規リポジトリならまず private を推奨。`node_modules/`、`dist/`、ローカル環境設定、秘密情報をコミットしない。`.github` はコミットする。main から課題単位にブランチを作る。`git diff` を確認してからコミットし、PR で変更理由・動作確認・テストを共有する。教材作成者がレビューする。新人に PR 作成は要求しない。

CI は B6 で GitHub Actions を設定する。まず Ubuntu runner で `npm ci`、lint、unit/UI test、build、Chromium E2E を実行。runner や Actions のバージョンは導入時に公式ガイドに従って選択・固定する。Mac/Windows は対象実機でも確認する。

## 配布

開発中は localhost。実利用時は HTTPS の静的ホスティングを第一候補とする。GitHub Pages を採用する場合、private リポジトリでも公開サイトになる場合があるため、公開範囲・プラン・組織設定を確認してから設定する。Vite の `base` はプロジェクトサイトなら `/リポジトリ名/` に合わせ、素材 URL は Vite の仕組みで管理する。ルート相対 URL の誤用を避ける。`dist/index.html` をダブルクリックするだけの動作は保証しない。

ネットがない状態での再起動が必須なら PWA の Service Worker / キャッシュ更新、または Tauri の導入を別途評価する。初期版では未実装。

## 公式資料（参照先、実装時に対応バージョンを確認）

- Vite: https://vite.dev/guide/ / https://vite.dev/guide/static-deploy.html
- Node.js: https://nodejs.org/en/about/previous-releases
- React: https://react.dev/learn
- TypeScript: https://www.typescriptlang.org/docs/handbook/intro.html
- Motion: https://motion.dev/docs/react-installation
- Vitest: https://vitest.dev/guide/
- Testing Library: https://testing-library.com/docs/react-testing-library/intro/
- Playwright: https://playwright.dev/docs/intro
- VS Code WSL: https://code.visualstudio.com/docs/remote/wsl
- GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
