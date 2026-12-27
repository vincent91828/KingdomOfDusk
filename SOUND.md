# 暮鐘之國的聲音

V19.9 起全部改為原創配樂，不再使用古典名曲。樂器是真實錄音，樂譜寫在 score.py。

## 莉亞的搖籃曲

全遊戲共用一段七個音的旋律，D A B♭ A F G E。第八個音 D 從來沒有出現，和走不到的第八天一樣。每個地區用不同的調式與樂器唱同一段。敲響暮鐘等五個結局會補上第八個音，留下守夜的結局不會。

## 場景

| 地區 | 黃昏 | 昨日 |
| --- | --- | --- |
| 暮溪村、風車丘陵 | 悶住的鋼琴、木笛、大提琴 | 音樂盒、陶笛、民謠豎琴 |
| 林地、湖畔 | 弓弦琴、低音木笛和走音的回應、五拍的撥弦 | 長笛、單簧管、拇指琴 |
| 海岸 | 小提琴、不守時的浮標鐘、法國號 | 豎琴與長笛、顫音琴 |
| 雪嶺、斷劍峽谷 | 腳印般的鋼琴、遠處的鐘、低聲合唱 | 手鐘、雙簧管 |
| 礦坑、地脈 | 弓拉的顫音琴、三次回聲的滴水 | 木琴的下工步伐、法國號 |
| 熔爐、貨運井 | 法國號、沒有人在敲的鐵砧 | 有鼓的勞動歌 |
| 王城、教堂、修道院 | 和弦彼此不相認的管風琴、最後一口氣走音的吟唱 | 正常的聖詠、女聲合唱 |

- 沉在海裡的街放的是村莊的音樂，隔著海水聽。沉鐘庭同樣悶在水下。
- 世界盡頭那座暮溪村放的也是村莊的音樂，低了三個半音。
- 頭目在附近時，當地音樂會變低變悶，底下浮出沒有旋律的脈動。首領戰全程使用這一層。
- 暮鐘塔內維持停奏。

## 播放方式

src/soundtrack.js 將每個地區拆成一段安靜的底層與數段樂句，遊戲中即時組合。底層播兩到三輪後留白 12～24 秒，樂句之間隔 4～13 秒。在新地區停留約 1.6 秒就會漸變換曲。切換時代時，當下的樂句淡出，約兩秒後換另一個時代的聲音。選單與交戰期間不起新樂句。預設配樂音量維持 24%。

底層刻意不放三度音，所以黃昏的小調樂句和昨日的大調樂句都能疊在同一段底層上。新增樂句時請遵守這一點。

## 重新渲染

平常打包不需要這一步。樂器來自 Versilian Studios 的 [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) 與 [Versilian Community Sample Library](https://github.com/sgossner/VCSL)，兩者皆為 CC0。將兩個版本庫放在同一個目錄，並安裝 NumPy、SciPy 與 FFmpeg。

    DUSK_SAMPLES=樂器目錄 python render.py
    DUSK_SAMPLES=樂器目錄 python render.py village_dusk1 snow_bed

- score.py 是樂譜，instruments.py 是樂器與合唱，render.py 是空間與混音。
- tuning.json 記錄每個樣本實測的音高，演奏時據此校正。
- 合唱由程式合成，不是真人錄音。

## 音效素材

打擊聲截取並變調、濾波及混合下列環境錄音。來源為 freedesktop sound theme，著作權為 Dr. Richard Boulanger et al，授權為 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。

- [trash-empty · Berklee44v10](https://archive.org/details/Berklee44v10)
- [bell · Berklee44v12](https://archive.org/details/Berklee44v12)

