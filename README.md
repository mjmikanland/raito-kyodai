# みかん電気研究所
依存なしのブラウザゲーム。dist を静的サーバーで配信。回路モデルは circuit.mjs。操作は回路図のスイッチまたは操作ボタン。効果音は初期オフ、進行記録は端末の同じブラウザの localStorage に保存。線の光は導通を簡略表示したもの。家庭用電源の実物での実験は想定しない。

## v2: 停電パトロール
ルートに3D街探索、徒歩・作業車の乗降、5地点で回路修理、ミニマップと拡大地図を追加。従来の回路単体は `dist/lab.html`。地図と進行は別キーで端末内保存。点灯復旧は、パズルの解説を確認して「復旧して街へ」を選んだ時に反映。Three.js のライセンスは dist/vendor/LICENSE。WebGL2 非対応時は操作できる立体俯瞰表示に切り替え。

## らいと＆れふと / v3

赤い「らいと」と青い「れふと」。徒歩では二人で移動し、Cキーまたは「交代」で操作役を変更。ミッションを受け、青いひし形に近づいてアクション。研究所、商店街、変電所、パン屋、灯台広場の5地点。電気研究所は別モードとして保持。旧版の復旧記録を引き継ぐ。

`dist/characters/{light,left}.glb` はBlenderで作った独自ローポリモデル。地面原点、glTF Y-up、正面 +Z。歩行・喜び動作は名前付きの腕/脚ノードを使うゲーム内制御。GLBにアニメーションクリップは内蔵しない。Canvas版は同じモデルからレンダリングしたPNGを使う。再生成: `blender -b -t 3 -P make-characters.py`。

検証: `node patrol-test.mjs`、`node town-test.mjs`、`node test.mjs`。

## v4 キャラと下方向移動

キャラシートの電球と鼻下の笑顔を基準に、形・服装を作り直した。電球から重複シェルを除き、黒い輪郭には背面カリングを使う。再生成は Blender 書き出し後に `python pack-views.py`（Pillow）で俯瞰用 8 方向 WebP を更新。徒歩の下入力はカメラの向きを維持し、キャラの前を下方向に切り替える。車の下入力は後退のまま。

## v5 絵本の街
建物の色・曲面屋根・丸窓・アーチ扉を改訂。研究所は電球屋根と赤いポスト、商店は縞の日よけ、灯台は屋根のランプ。WebGLに紙肌と街の外の丘・雲も追加。俯瞰モードでも同じ配色・建物モチーフと点灯状態を維持する。走行範囲・建物の当たり判定・依頼・保存データは変更しない。

## v6 スワイプ視点
画面をスワイプ/ドラッグして左右一周・上下の角度を変更。徒歩・運転の入力は作品の向き基準のまま。「視点を戻す」または V キーで初期視点。俯瞰モードにも対応し、前景でキャラが隠れる場合は建物を半透明にする。

## v50 kitchen and arcade

- The kitchen refrigerator comes from `make-fridge.py`. WebGL uses `Fridge_Door_Hinge` in the Blender-exported GLB; the non-WebGL views are renders of the same asset.
- `dist/kakukaku-arcade/` ports the owner’s カクカクキャッチャー3D v3 (source commit `03572304056289d69b21d764dda42b56e8fc96b7`). The town keeps its own coin and collection ledger; the original site and island save are untouched.
- The yard camera provides the rendered bearing for movement, including while easing into and out of the basketball view.

### ブロリーズの野外ステージ
2026-11-07の既存キャラクターセット「band_GLB_expression_v2_set.zip」から、いそまる（左・ベース）、みかん（中央・ドラム）、クキゾウ（右・ギター）を使用。元の3ファイルは変更せず、`bake-live-band.py` でゲーム用に再配置・軽量化し同梱。WebGL非対応時の画像は、このゲーム用モデルからレンダリングしたもの。点灯前は小さく拍をとり、点灯後は左右交互のドラムと、ベース・ギターの手の動きを強調。WebGLなしの場合はキャラクター別に絵を揺らす。曲の収録はなし。

### 夜の地球・地下の素材
- エンディングの地球は NASA Earth Observatory, [Black Marble 2016](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/)（夜間光の衛星合成画像）を日本が見える球面に再投影して着色したゲーム演出です。最新の停電観測データではありません。再生成: `python build-night-globe.py BlackMarble_2016_01deg.jpg dist/props/underground/earth-japan.webp`。
- 地下の小物は `bake-underground.py` で Blender レンダリングし、透明 WebP として収録。床と壁のテクスチャは `bake-cave-textures.py` で生成。歩行・カメラ・進行条件は変更していません。
