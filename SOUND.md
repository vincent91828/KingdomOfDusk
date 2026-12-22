# 暮鐘迴廊的聲音

採用公版樂譜的短段落，重配鋼琴、豎琴與弦樂，調整音域、速度、節奏和反覆。V17.1 沿用這些錄音，預設配樂音量 24%。進入旅程後先探索 20～35 秒，探索期間每段播放 20～45 秒，淡入約 3 秒、淡出約 5 秒，段落之間留白 30～60 秒。切換區域不重置計時，下一段才選用所在地的曲子。等待中的倒數在選單和交戰期間暫停，鐘塔內停奏。這些片段由樂譜重新演奏，沒有使用現代錄音。

| 地區 | 作曲家與樂曲 | 樂譜版本及取材 |
| --- | --- | --- |
| 村莊 | Erik Satie · Gymnopédie nº 1 | 巴黎 1895，導奏和第一句 |
| 林地 | Erik Satie · Gnossienne nº 1 | Rouart, Lerolle 1913，開頭的短句與低音 |
| 海岸 | Claude Debussy · Clair de lune | Suite bergamasque，E. Fromont 1905，開頭四小節 |
| 雪嶺 | Claude Debussy · Des pas sur la neige | Préludes I，Durand 1910，開頭的足跡動機與持續低音 |
| 礦坑與地下 | Johann Sebastian Bach · BWV 1007 Prélude | Bach-Gesellschaft 27，Breitkopf & Härtel 1879，開頭四小節移低五度 |
| 火山 | Frédéric Chopin · Op. 28 nº 20 | Breitkopf & Härtel 1839，開頭四小節和聲縮編 |
| 王城 | Frédéric Chopin · Op. 28 nº 4 | Breitkopf & Härtel 1839，開頭半音下行與嘆息音型 |

配樂資料在 score.py。渲染工具 render.py 使用 FluidSynth 及 TimGM6mb（Tim Brechbill）的音色，透過 SciPy 做空間殘響與濾波，再由 FFmpeg 編碼。專案內含演奏完成的 MP3，日常打包與離線遊玩皆不需安裝渲染工具。

## 音效素材

打擊聲截取並變調、濾波及混合下列環境錄音。來源為 freedesktop sound theme，著作權為 Dr. Richard Boulanger et al，授權為 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。

- [trash-empty · Berklee44v10](https://archive.org/details/Berklee44v10)
- [bell · Berklee44v12](https://archive.org/details/Berklee44v12)

