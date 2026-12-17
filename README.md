# 暮鐘之國 · Kingdom of Dusk

V14　荒野圖鑑

同種魔物有固定的生命、攻防和外形。場上共 70 種魔物、202 處遭遇。走近或指向魔物後按 B，可翻到牠的圖鑑頁。交手或完成近距離試打後，按「推演損血」才會顯示預估結果。迎戰落敗會回到原地，保留生命和觀察，沒有掉落。沿用 V13 的存檔欄位與鍛造素材。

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
