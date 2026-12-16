# 暮鐘之國 · Kingdom of Dusk

V13　水底的鐘

[V14–V17 規劃](ROADMAP.md) · [開發進度與接手位置](PROGRESS.md) · [音樂與音效出處](SOUND.md)

## 離線遊玩

使用 Code → Download ZIP，解壓縮後用瀏覽器開啟 dist/index.html。圖片、音樂和音效均已內嵌。進度存在瀏覽器，換電腦前請在遊戲設定選「備份遊戲與進度」。

## 開發

使用 Python 3.10 以上及 Node.js 18 以上。依序執行

    python pack.py
    node verify.cjs
    node portable.cjs
    node audiovisual.cjs

本備份不含代管設定或玩家存檔。
