Pharmacy Bridge — UI Prototype 0.1

1. ZIPを展開し、index.htmlをChromeで開くと基本画面を確認できます。
2. 右上メニューからスタッフ／患者画面を切り替えます。
3. GitHubで既存版とは別のリポジトリ（例 pharmacy-bridge-ui）を作成し、展開した中身をルートにアップロードします。iconsフォルダも必要です。
4. Settings > Pages > Deploy from a branch > main / (root) > Save。公開URLを両端末で開きます。
5. iPhone: Safariの共有メニューからホーム画面に追加（Webアプリとして開く設定が表示される場合は有効にする）。Android: Chromeのメニューからホーム画面に追加／インストール（表示名は環境による）。

会話は固定サンプル。入力、送信、言語変更は未実装。メニューは開発用切替のみ。
PWAのmanifestとアイコンを用意。サービスワーカーは意図的に未導入（更新時の古いキャッシュを避けるため）。オフライン起動は保証しない。公開と実機確認は未実施。GitHub Pagesは公開サイトになるため実患者情報は使わないこと。
