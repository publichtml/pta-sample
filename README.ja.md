# PTA Sample

カテゴリー付きマイクロポストを管理するRuby on Railsサンプルアプリケーションです。

[English README is here](README.md)

## 概要

このアプリケーションは以下の機能に対して完全なCRUD（作成、読み取り、更新、削除）機能を提供します：
- **Categories（カテゴリー）**: カスタムカテゴリーでコンテンツを整理
- **Microposts（マイクロポスト）**: カテゴリーに関連付けられた投稿を作成

## システム要件

- **Docker**: アプリケーション実行に必要
- **Docker Compose**: 開発環境のオーケストレーションに使用
- **Node.js**: Playwrightテストに必要（ホストマシンにインストール）

アプリケーションで使用している技術：
- **Rubyバージョン**: 4.0.1
- **Railsバージョン**: 8.1.2
- **データベース**: SQLite3

## はじめに

### 1. Dockerイメージのビルド

アプリケーションコンテナをビルドします（Ruby依存関係も同時にインストールされます）：

```bash
docker compose build
```

### 2. テスト用依存関係のインストール

テスト用のNode.js依存関係をインストールします（ホストマシン上で実行）：

```bash
npm install
```

### 3. データベースセットアップ

データベースを作成して初期化します：

```bash
# データベースの作成
docker compose run --rm app rails db:create

# マイグレーションの実行
docker compose run --rm app rails db:migrate

# （オプション）サンプルデータでシード
docker compose run --rm app rails db:seed
```

### 4. アプリケーションの起動

Rails開発サーバーを起動します：

```bash
docker compose up
```

アプリケーションは [http://localhost:3000](http://localhost:3000) で利用できます。

アプリケーションを停止するには、`Ctrl+C`を押すか、以下を実行します：

```bash
docker compose down
```

## 機能

### カテゴリー
- カスタム名で新しいカテゴリーを作成
- すべてのカテゴリーを一覧表示
- 既存のカテゴリーを編集
- カテゴリーを削除

### マイクロポスト
- コンテンツとカテゴリー選択でマイクロポストを作成
- 関連するカテゴリーと共にすべてのマイクロポストを表示
- マイクロポストのコンテンツとカテゴリーを編集
- マイクロポストを削除

## テスト

このプロジェクトはエンドツーエンドテストに[Playwright](https://playwright.dev/)を使用しています。

### テストスイート

テストスイートには以下が含まれます：
- **ホームページテスト**（3テスト）: ナビゲーションとホームページ機能
- **カテゴリーCRUDテスト**（4テスト）: カテゴリーの完全なCRUD操作
- **マイクロポストCRUDテスト**（4テスト）: マイクロポストの完全なCRUD操作

### テストの実行

```bash
# すべてのテストを実行
npm test

# ヘッドモードでテストを実行（ブラウザを表示）
npm run test:headed

# デバッグモードでテストを実行
npm run test:debug

# Playwright UIモードを開く
npm run test:ui

# テストレポートを表示
npm run test:report
```

### テストファイルの場所

すべてのテストファイルは `e2e/` ディレクトリにあります：
- `e2e/homepage-navigation-links.spec.ts` - ホームページのナビゲーションリンク表示
- `e2e/should-navigate-to-category-page.spec.ts` - カテゴリーページへの遷移
- `e2e/should-navigate-to-micropost-page.spec.ts` - マイクロポストページへの遷移
- `e2e/should-create-new-category.spec.ts` - カテゴリーの新規作成
- `e2e/should-display-category-list.spec.ts` - カテゴリー一覧の表示
- `e2e/should-edit-existing-category.spec.ts` - カテゴリーの編集
- `e2e/should-delete-category.spec.ts` - カテゴリーの削除
- `e2e/should-create-new-micropost.spec.ts` - マイクロポストの新規作成
- `e2e/should-display-micropost-list.spec.ts` - マイクロポスト一覧の表示
- `e2e/should-edit-existing-micropost.spec.ts` - マイクロポストの編集
- `e2e/should-delete-micropost.spec.ts` - マイクロポストの削除

### テスト計画

詳細なテスト計画は [tests/pta-sample.plan.md](tests/pta-sample.plan.md) で確認できます。

## プロジェクト構造

```
pta-sample/
├── app/
│   ├── controllers/      # アプリケーションコントローラー
│   ├── models/           # ActiveRecordモデル
│   └── views/            # ビューテンプレート
├── db/
│   ├── migrate/          # データベースマイグレーション
│   └── schema.rb         # データベーススキーマ
├── e2e/                  # Playwrightエンドツーエンドテスト
├── tests/                # テスト計画とドキュメント
├── config/               # アプリケーション設定
└── public/               # 静的アセット
```

## 開発

### データベースのリセット

データベースをリセットするには：

```bash
docker compose run --rm app rails db:reset
```

これによりデータベースを削除し、再作成し、マイグレーションを実行し、シードします。

### コンソール

Railsコンソールを開くには：

```bash
docker compose run --rm app rails console
```

### 依存関係の更新

Gemfileを変更した場合は、Dockerイメージを再ビルドします：

```bash
docker compose build
```

または、再ビルドせずに新しいgemをインストールすることもできます：

```bash
docker compose run --rm app bundle install
```

### コンテナ内でコマンドを実行

コンテナ内で任意のRailsコマンドを実行するには：

```bash
docker compose run --rm app rails <コマンド>
```

例：
```bash
# 新しいモデルを生成
docker compose run --rm app rails generate model Post title:string

# マイグレーションのステータスを確認
docker compose run --rm app rails db:migrate:status
```

### ログの確認

アプリケーションログを確認するには：

```bash
docker compose logs -f app
```

## ライセンス

このプロジェクトは教育およびデモンストレーション目的で利用可能です。
