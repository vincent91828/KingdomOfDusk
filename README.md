# 暮鐘之國 · Kingdom of Dusk

V15　遺物與權能

每件遺物都有自己的像素畫、取得演出與能力說明。按 L 或從行囊開啟「遺物」收藏，點選已取得的物品可重看演出。按 F 查配方，旅程初期請到鐵匠或爐臺鍛造。Z 保留上一次事件的回溯。用 B 找魔物、查看交手紀錄或追蹤足跡。魔物特性在遭遇時顯示，落敗後原地退回。

沿用舊旅程的存檔、背包與裝備。V14 的舊旅程可繼續隨地鍛造、使用 4 倍速與熟敵速決。要從頭體驗新進程，先到設定備份遊戲與進度。開新旅程會覆蓋自動存檔。

[版本規劃](ROADMAP.md) · [開發進度](PROGRESS.md) · [音樂與音效出處](SOUND.md)

## 離線遊玩

使用 Code → Download ZIP，解壓縮後用瀏覽器開啟 dist/index.html。圖片、音樂和音效均已內嵌。進度存在瀏覽器，換電腦前請在遊戲設定選「備份遊戲與進度」。

## 開發

使用 Python 3.10 以上及 Node.js 18 以上。打包與 V15 局部檢查

    python pack.py
    node verify.cjs --relics

完整的舊版路線和影音檢查可按需另行執行。

    node verify.cjs
    node portable.cjs
    node audiovisual.cjs

本備份不含代管設定或玩家存檔。
