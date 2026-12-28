# ピカッと らいときょうだい｜停電パトロール

公開版 v144 のゲーム本体・画像・3D（GLB）・音源・テストをまとめた移行用コピーです。既存の公開サイトはこのコピーによって変更されません。

## ローカルで遊ぶ

Windows の PowerShell で、このフォルダから以下を実行します（Python 3 が必要です）。

```powershell
py -m http.server 8000 --bind 127.0.0.1 --directory dist
```

ブラウザで http://127.0.0.1:8000/ を開きます。HTML はダブルクリックではなく HTTP 経由で開いてください。ゲームを止めるときは PowerShell で Ctrl+C。

ステージ2から試す: http://127.0.0.1:8000/?playtest=1&scenario=cave-light

テスト（Node.js が必要）: `node underworld-test.mjs`、`node stage3-ufo-test.mjs`、`node playtest-save-test.mjs`。

## 移行の範囲

- ゲームの入口は `dist/index.html` です。公開する場合は `dist/` 内を静的ホストに配置します。公開用の gh-pages ブランチにも同じ dist/ を配置しています。
- 既存 Sites のホスティング設定・ローカルの編集履歴・プレイヤーのセーブは含みません。セーブはブラウザとサイトのURL単位なので、URLを変えても進行は自動で引き継がれません。
- ソースや素材の再配布・一般公開の可否を一括で保証するものではありません。最初は非公開リポジトリを推奨します。

一般公開版 v144 は新しい復旧進行用セーブ枠を使用します。従来の保存データは削除せず、同じブラウザで新しい進行を保存します。
