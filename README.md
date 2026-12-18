# 暮鐘之國 · Kingdom of Dusk

V15.3　遺物與權能

從暮溪村出發，讓王城的鐘再次響起。方向鍵或 WASD 移動，靠近物件按 E 調查，也可直接點選。交戰失利時會退回原處，保留生命。靠近營火就能記下歸途。

地圖上浮動的遺物與收藏共用像素圖，碰觸後會升起、綻光，等你確認。鐵匠、手札、圖鑑和裝備選單隨探索開啟。獲得潮針後每場交戰都從原速開始，隨回合逐漸加快。部分權能藏在重返舊地的路上。

本版使用獨立的進度欄位，首次開啟會從新旅程開始。舊版瀏覽器進度保留在原欄位，不會自動匯入。

[版本規劃](ROADMAP.md) · [開發進度](PROGRESS.md) · [音樂與音效出處](SOUND.md)

## 離線遊玩

在遊戲設定選「下載離線版」，或從 GitHub 選 Code → Download ZIP，解壓縮後用瀏覽器開啟 dist/index.html。圖片、音樂和音效已內嵌。移機前請選「備份遊戲與進度」，開啟下載的 HTML 即可接續旅程。

## 開發

使用 Python 3.10 以上及 Node.js 18 以上。打包與本版局部檢查

    python pack.py
    node verify.cjs --relics
    node audiovisual.cjs --v15
    node portable.cjs

完整的路線與影音檢查可另行執行

    node verify.cjs
    node audiovisual.cjs

GitHub 備份不含代管設定或玩家存檔。
