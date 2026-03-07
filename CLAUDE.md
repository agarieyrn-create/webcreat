# CLAUDE.md — AI Assistant Guide for `webcreat`

This file provides guidance for Claude and other AI assistants working on this repository.

## Project Overview

**Repository:** `agarieyrn-create/webcreat`
**Purpose:** Web制作エージェントチーム — 5つの専門AIエージェントが協力して多ジャンルのウェブサイトを自動生成するシステム
**Status:** 10サイト制作完了 + エージェントシステム稼働中

---

## Repository Structure

```
webcreat/
├── CLAUDE.md                  # このファイル
├── package.json               # Node.js プロジェクト設定
├── notion-portfolio.md        # Notion用ポートフォリオまとめ
├── agents/                    # Web制作エージェントシステム
│   ├── orchestrator.js        # オーケストレーター (エントリーポイント)
│   ├── architect.js           # Web構成スペシャリスト
│   ├── designer.js            # ビジュアルデザインスペシャリスト
│   ├── developer.js           # フロントエンド機能スペシャリスト
│   ├── ux-specialist.js       # UXスペシャリスト
│   ├── ui-specialist.js       # UIスペシャリスト
│   └── demo.js                # デモスクリプト (APIキー不要)
└── sites/                     # 生成済みウェブサイト (10種類)
    ├── 01-corporate/          # TechNova Corp — 企業コーポレートサイト
    ├── 02-saas-lp/            # AIFlow — SaaSランディングページ
    ├── 03-ecommerce/          # LUXE — ファッションECサイト
    ├── 04-restaurant/         # Sakura Kitchen — レストランサイト
    ├── 05-portfolio/          # Yuki Creative — ポートフォリオ
    ├── 06-blog/               # TechInsight — テックブログ
    ├── 07-event/              # DevConf 2026 — カンファレンスサイト
    ├── 08-nonprofit/          # GreenHope — NPO寄付サイト
    ├── 09-real-estate/        # HouseFind — 不動産検索サイト
    └── 10-fitness/            # FitLife — フィットネスアプリLP
```

---

## Agent System — エージェントシステム

### 概要

5つの専門AIエージェントがClaude claude-opus-4-6 APIを使って協力し、ウェブサイトを自動生成します。

### エージェント構成

| エージェント | ファイル | 責務 |
|---|---|---|
| 🏗️ **Architect** | `agents/architect.js` | 情報アーキテクチャ、ページ構成、SEO構造 |
| 🎨 **Designer** | `agents/designer.js` | カラーパレット、タイポグラフィ、デザインシステム |
| 👥 **UX Specialist** | `agents/ux-specialist.js` | ペルソナ設計、ユーザーフロー、CRO最適化 |
| 🖥️ **UI Specialist** | `agents/ui-specialist.js` | UIコンポーネント、レイアウト、アニメーション |
| ⚙️ **Developer** | `agents/developer.js` | JavaScript実装、インタラクション、機能開発 |
| 🎯 **Orchestrator** | `agents/orchestrator.js` | 全エージェントの統括・調整 |

### オーケストレーションフロー

```
Input: Brief (JSON)
  │
  ▼
Phase 1: Architect.analyze()   → 情報設計
  │
  ├── Phase 2: Designer.design()      ┐ 並列実行
  └── Phase 3: UX.plan()             ┘
        │
        ▼
  Phase 4: UI.design()         → コンポーネント設計
        │
        ▼
  Phase 5: Developer.build()   → 機能実装
        │
        ▼
  Output: 設計ドキュメント + JavaScript
```

### 使用方法

```bash
# 依存関係インストール
npm install

# APIキー設定
export ANTHROPIC_API_KEY=your-api-key

# デモ (APIキー不要)
npm run demo

# サイト生成
npm start

# カスタムブリーフで生成
node agents/orchestrator.js --brief='{"type":"landing_page","company_name":"MyApp","industry":"SaaS"}'
```

---

## Generated Sites — 制作サイト

各サイトは単一のHTMLファイル (CSS + JS 内包) として実装されています。

### サイト一覧

| # | サイト名 | ジャンル | 主な機能 |
|---|---|---|---|
| 01 | TechNova Corp | 企業コーポレート | パーティクル背景、カウンター、お問い合わせフォーム |
| 02 | AIFlow | SaaS LP | タイプライター、料金比較、FAQアコーディオン |
| 03 | LUXE | ECサイト | カート (localStorage)、フィルター、商品モーダル |
| 04 | Sakura Kitchen | レストラン | タブメニュー、予約フォーム、ギャラリー |
| 05 | Yuki Creative | ポートフォリオ | カスタムカーソル、ケーススタディモーダル、スキルバー |
| 06 | TechInsight | テックブログ | ダークモード、リアルタイム検索、カテゴリフィルター |
| 07 | DevConf 2026 | カンファレンス | カウントダウンタイマー、チケット購入モーダル |
| 08 | GreenHope | NPO | 寄付モーダル、キャンペーン進捗バー、ボランティア登録 |
| 09 | HouseFind | 不動産 | 物件フィルター、お気に入り (localStorage)、詳細モーダル |
| 10 | FitLife | アプリLP | カルーセル、料金トグル、スマホモックアップ |

### サイトを開く

```bash
# macOS
open sites/01-corporate/index.html
open sites/03-ecommerce/index.html

# Linux
xdg-open sites/01-corporate/index.html

# または直接ブラウザにドラッグ&ドロップ
```

---

## Development Workflow

### Branch Strategy

- **Main branch:** `main` — 安定・本番コード
- **Feature branches:** `feature/<short-description>`
- **Claude branches:** `claude/<task-description>-<session-id>`
- `main` への直接pushは禁止

### Commit Conventions

[Conventional Commits](https://www.conventionalcommits.org/) に従う:

```
<type>(<scope>): <short summary>

types: feat, fix, docs, style, refactor, test, chore
```

例:
```
feat(sites): add fitness app landing page
fix(ecommerce): fix cart quantity update bug
docs: update CLAUDE.md with agent system details
```

---

## Code Conventions

### HTML/CSS/JavaScript

- インデント: **2スペース**
- 文字列: **シングルクォート**
- ファイル末尾: **改行あり**
- 1行最大: **100文字**
- コメント: 「なぜ」を説明する (「何をしているか」は不要)

### セキュリティ

- ユーザー入力を直接 `innerHTML` に入れない
- 入力サニタイジングを必ず実施
- フォームバリデーション (クライアントサイド + サーバーサイドの両方で)
- `localStorage` に機密情報を保存しない

### パフォーマンス

- `Intersection Observer` でスクロールアニメーション
- `requestAnimationFrame` でアニメーションを最適化
- `prefers-reduced-motion` に対応
- 外部ライブラリ依存を最小化

### 命名規則

| 対象 | 規則 | 例 |
|---|---|---|
| 変数・関数 | camelCase | `cartItems`, `addToCart()` |
| 定数 | UPPER_SNAKE_CASE | `MAX_RETRIES`, `API_URL` |
| クラス | PascalCase | `CartManager`, `ModalController` |
| CSSクラス | kebab-case | `card-header`, `btn-primary` |
| ファイル | kebab-case | `ui-specialist.js` |
| HTML ID | kebab-case | `hero-section`, `cart-sidebar` |

---

## AI Assistant Instructions

### What to Do

1. **Read before editing** — 既存ファイルを必ず読んでから修正する
2. **Follow conventions** — コードベースのスタイルに合わせる
3. **Minimal changes** — 要求された変更のみ行い、関係ないコードはリファクタしない
4. **Security first** — XSS、SQLインジェクション等のOWASP Top 10脆弱性を導入しない
5. **Test your work** — 変更後にサイトが動作することを確認する
6. **Commit clearly** — Conventional Commitsの形式でコミットメッセージを書く
7. **Keep CLAUDE.md updated** — 構造変更時はこのファイルを更新する
8. **No external dependencies** — サイトはVanilla JS/CSS/HTMLのみで実装する
9. **サニタイジング** — `innerHTML` 使用時はユーザー入力を必ずエスケープする

### What Not to Do

- 不要な依存関係を追加しない (npm パッケージ等)
- 過度にエンジニアリングしない — シンプルで直接的な解決策を優先する
- コードが既に示している内容のコメントを追加しない
- 要求以上の機能を追加しない
- `main` に直接 push しない
- シークレット、トークン、認証情報をコミットしない
- `console.log`、デバッグコード、一時的なコードを残さない
- `innerHTML` に未サニタイジングのユーザー入力を直接入れない

### Adding New Sites

1. `sites/XX-sitename/` ディレクトリを作成する
2. 単一の `index.html` ファイルに全CSS/JSを内包する
3. 既存サイトのパターンに従う
4. このCLAUDE.mdの「制作サイト」表を更新する
5. `notion-portfolio.md` を更新する

### Modifying the Agent System

1. `agents/` 内の各ファイルを読んでから修正する
2. APIキーは常に環境変数から読み込む (`process.env.ANTHROPIC_API_KEY`)
3. モデルは `claude-opus-4-6` を使用する
4. ストリーミングを活用する (長い出力の場合)
5. 適切なエラーハンドリングを実装する

### Checking In With Users

以下の場合はユーザーに確認する:
- ファイルまたはブランチを削除する前
- 強制プッシュする前
- CI/CDパイプラインを変更する前
- インフラまたはデプロイ設定を変更する前

---

## Security Guidelines

- システム境界でのユーザー入力検証
- HTMLに挿入する前に全てのユーザーデータをエスケープ
- APIキーは環境変数に保存 (ソースコードに書かない)
- `localStorage` に機密データを保存しない
- フォームにCSRF対策を実装する (サーバーサイド連携時)

---

## Updating This File

このファイルを最新に保つこと。プロジェクトの進化に合わせて更新する。

---

*Last updated: 2026-03-07 — エージェントシステム + 10サイト制作完了*
