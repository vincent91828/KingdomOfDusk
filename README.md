# 暮鐘之國 · Kingdom of Dusk

V7 暮鐘迴廊，開發暫存版。線上版仍為 V6。

## 離線遊玩

在 GitHub 選 Code → Download ZIP，解壓縮後用瀏覽器開啟 `dist/index.html`，音樂與圖像均已內嵌。遊戲進度保存在瀏覽器，換電腦前請在遊戲設定選「備份遊戲與進度」。

## 開發

使用 Python 3.10 以上及 Node.js 18 以上。

```sh
python pack.py
node verify.cjs
node portable.cjs
node audiovisual.cjs
```

音樂與音效出處見 [SOUND.md](SOUND.md)。本備份不含私人網站的代管設定或玩家存檔。
