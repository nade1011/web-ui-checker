# Web UI Checker
公開デモ
https://web-ui-checker.vercel.app/
WebページのUIや基本的な表示問題を自動チェックするWebアプリケーションです。

URLを入力すると、Playwrightで対象ページを開き、UIに関するチェックを実行して結果をブラウザ上に表示します。

現在はポートフォリオとして開発中です。

公開デモでは、安全性とサーバー負荷を考慮し、チェック対象のWebサイトを固定しています。
そのため、入力欄に入力されたURLに関係なく、デモ用サイトを対象にチェックを実行します。

また、無料サーバーを利用しているため、初回のチェックには時間がかかります。

## Features

現在、以下のチェックに対応しています。

### Horizontal Overflow Check

- ページ幅と表示領域の幅を比較
- 横方向のオーバーフローを検出

### Broken Images Check

- ページ内の `<img>` 要素を取得
- 画像の読み込み状態を確認
- 読み込みに失敗している画像を検出

## Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend

- Python
- FastAPI

### Browser Automation

- Playwright

## Architecture

```text
Browser
   ↓
Next.js / React
   ↓
Next.js API
   ↓
FastAPI
   ↓
Playwright
   ↓
Target Web Page
   ↓
Check Results
   ↓
React UI
```

フロントエンドとチェック処理を分離し、Next.jsからFastAPIへHTTPリクエストを送る構成にしています。

## Current Checks

### Horizontal Overflow

Playwrightからページの以下の値を取得します。

- `document.documentElement.scrollWidth`
- `document.documentElement.clientWidth`

`scrollWidth > clientWidth` の場合、横方向のオーバーフローが存在すると判定します。

### Broken Images

ページ内の `<img>` 要素を取得し、各画像の `naturalWidth` を確認します。

`naturalWidth === 0` の画像を読み込み失敗として検出します。

## Project Structure

```text
web-ui-checker/
├─ backend/
│  ├─ checks/
│  │  ├─ overflow.py
│  │  └─ broken_images.py
│  ├─ main.py
│  └─ ui_checker.py
│
├─ src/
│  ├─ app/
│  │  ├─ api/
│  │  └─ page.tsx
│  │
│  └─ components/
│     └─ UrlForm.tsx
│
└─ README.md
```

## Development Status

現在開発中です。

今後はチェック項目、エラーハンドリング、結果表示、テストなどを追加し、Web UI / QA支援ツールとして機能を拡張する予定です。

## Purpose

このプロジェクトでは、以下の技術を組み合わせたWebアプリケーション開発を実践しています。

- React / TypeScriptによるフロントエンド開発
- Next.jsによるWebアプリケーション構築
- FastAPIによるPython API開発
- Playwrightによるブラウザ自動操作・UIチェック
- フロントエンドとバックエンド間のHTTP / JSON通信
- UIチェック処理のモジュール化
