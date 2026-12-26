# DJ Nitro 公式サイト（Vercel公開用）

DJ Nitro公式サイトをVercelでそのまま公開できる形にしたフォルダです。
ビルド不要の静的サイト（HTML＋画像だけ）です。Supabaseなどのデータベースは使いません。

## 中身

```
dj-nitro-site/
├── index.html    … サイト本体（1ファイル完結）
├── assets/       … 画像16点（ヒーロー、アパレル、ポスター、フライヤー）
├── icon.webp     … アイコン
├── vercel.json   … Vercel設定（index.htmlをキャッシュさせない設定入り）
└── README.md     … このファイル
```

- 合計約4.3MB。2026-12-26時点のSpace版（dj-nitro）のコピーです。
- サイト内の自動更新（約15秒ごとに新版を確認して自動で切り替わる仕組み）は、Vercel上でもそのまま動きます。`vercel.json` で `index.html` をキャッシュさせないようにしてあるためです。

## 公開手順（おすすめ：GitHub経由）

1. GitHubで新しいリポジトリを作る（例：`dj-nitro-site`。公開・非公開どちらでも可）。
2. このフォルダの中身（`index.html`、`assets/`、`icon.webp`、`vercel.json`）をリポジトリのルートに置いてpushする。
   - ※フォルダごとではなく「中身」がルートに来る形にしてください。
3. Vercel（https://vercel.com/）にログインし、「Add New…」→「Project」。
4. さっきのリポジトリを「Import」する。
5. 設定はそのままでOKです。
   - Framework Preset：`Other`
   - Root Directory：`./`（変更しない）
   - Build Command：空欄のまま
   - Output Directory：空欄のまま
6. 「Deploy」を押す。1分ほどで `https://dj-nitro-site-xxxx.vercel.app/` のようなURLが発行されます。
7. そのURLをInstagram・Threads・Xのプロフィールや告知文に貼れば完了です。

## 公開手順（CLI版・PCがある場合）

```bash
npm install -g vercel
cd dj-nitro-site
vercel        # 初回は質問に答えるだけ（設定はデフォルトでOK）
vercel --prod # 本番公開
```

## 更新のしかた

- このフォルダは2026-12-26時点のコピーです。MuseのSpace版（dj-nitro）を編集しても、Vercel側には自動では反映されません。
- 更新するときは、どちらか一方に統一してください。
  - A：このフォルダの `index.html` / `assets/` を直接直してGitHubにpushする（Vercelが自動で再デプロイします）。
  - B：Space版で編集したあと、最新ファイルをこのフォルダにコピーし直してpushする。
- push後、開きっぱなしの画面でも約15秒で自動的に新版へ切り替わります。

## 独自ドメイン（任意）

Vercelのプロジェクト画面 →「Settings」→「Domains」で、持っているドメインを追加できます。
ドメインを持っていない場合は、発行された `*.vercel.app` のURLのままで問題ありません。
