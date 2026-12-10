Pharmacy Bridge — UI Prototype 0.3
Windows: ZIPを展開して index.html をChromeで開く。
右上メニューでスタッフ／患者画面を切り替え。スタッフの進行状況操作は同じページ内の患者画面に反映。実際の端末間共有はありません。進行状況は会話を制限しません。
入力欄は自動拡張。送信は同じ画面に試作メッセージを追加するだけです。翻訳・音声認識・言語選択は未実装。再読み込みで試作入力は消えます。実患者情報を入力しないでください。
GitHub Pages: 専用の新規リポジトリを作成し、このフォルダの中身（index.html、app.js、style.css、manifest.webmanifest、iconsフォルダ）をルートにアップロード。Settings > Pages > Deploy from a branch > main / (root) > Save。公開URLをiPhone Safariで開き、共有 > ホーム画面に追加。Android Chromeでも公開URLを開く。既存の翻訳試作リポジトリは上書きしないこと。
オフライン起動は未対応。公開・実機検証は未実施。

0.3: 右上メニューの3つのAで文字サイズ（18/20/22px）を即時変更。スタッフ・患者別にブラウザへ保存（保存が許可される場合）。既存のUI用リポジトリを更新する場合は index.html、app.js、style.css を上書きしてください。実機で最大文字サイズ・長文入力・小画面を確認してください。
