# 《貓哥傳奇》兩族人物和戶外照明

## 人物模組

創角預覽、玩家、單機的敵族斥候、連線旅人和兩座城鎮的八位任務人物都由 `src/human.js` 載入。角色檔案與貼圖隨網站提供。怪物使用各物種的專用骨架。

- `src/character-module/` 由 character-module 移植，保留臉部雕塑位移、膚色映射、眼皮、虹膜、下顎、嘴型和髮束動畫。沿用遊戲的 Three.js、座標系與骨架。素材說明和 Three.js 授權隨網站放在 `art/people/SOURCES.md` 和 `art/people/js/3d/THREE-LICENSE.txt`。
- `src/portrait.js` 依遊戲原有的種族、性別和專精決定外觀。`src/groom.js` 製作瀏海、後髮、編辮、法師額飾、祭司日輪和獵鷹羽飾。`src/hero-heritage.js` 在卡斯臉型加上尖耳、顴骨、戰紋與隨下顎移動的獠牙。
- `src/npc.js` 依委託編號選擇村民外觀。靠近村民按 F，說話者會依文字長度和語氣做表情、動嘴，聽者以視線回應。這是文字驅動的演出，沒有另外錄製配音。關閉視窗或離開交談範圍會停止演出。
- `src/adventurer.js` 沿用移動、跑步和閃避混合。`src/combat-pose.js` 解算持劍、握盾、拉弓和施法姿勢。`src/hero-arms.js` 與 `src/traveler-gear.js` 裝配武器、防具、披肩和皮革配件。角色共用基礎模型與貼圖，各自擁有骨架、材質實例、表情權重和動作時間。切換預覽或玩家離線時會釋放該角色的資源。
- `porcelain.webp` 下載失敗時人物會沿用模型膚色，建立下一名角色時會重試。主角的必要模型若無法讀取，遊戲會改用舊版備援角色。

## 基礎模型

基礎人體、髮型、服飾、眨眼姿態及移動動畫取自 Kasper Olesen 的 [CharacterCreator 輸出資料](https://github.com/kblood/CharacterCreator/tree/e41b9b4368fe923ea2d83e4e635b898ce233d815/output)。[作者的授權說明](https://github.com/kblood/CharacterCreator/blob/master/LICENSE-NOTES.md#generated-files-owner-decision-2026-10-03)將本專案所用的 MakeHuman 系統素材和作者自製動畫列為 CC0 1.0。遊戲沒有打包該專案的外掛程式碼。

將下列輸入檔放入同一目錄，再執行 `python3 scripts/bake-people.py /path/to/output`，可重建 `public/art/people/` 下的 12 個基礎 GLB。臉部位移資料依賴既有頂點順序，換模型前請保留原檔並核對拓撲。遊戲執行時無須 Python 或外部模型服務。

| 輸入 | 用途 |
| --- | --- |
| `base_body.glb`、`base_body_anim.glb`、`base_body.joints.json` | 身體遮罩、男女體型、臉部表情、53 個骨架關節、站立及步行奔跑動作 |
| `hair_short02.glb`、`hair_short04.glb`、`hair_braid01.glb` | 舊版髮型資料，現役角色改用動態髮束 |
| `clothing_trenchcoat.glb`、`clothing_shirt.glb`、`clothing_jeans.glb` | 外套、襯衣、長褲及外套內層 |
| `clothing_boots.glb`、`clothing_dress.glb` | 兩種體型的靴子和村民洋裝 |

轉檔時套用臉部與體型參數，調整外套開衩和長度，去掉衣物下方被遮蔽的三角面，重算關節的綁定姿態。只保留移動與待機片段，以及左右眼一起閉合的表情。人物模組會在載入時加入其他表情。網站圖示 `traveler.webp` 取自遊戲人物實拍。

## 材質與光線

[Poly Haven 的 CC0 素材](https://polyhaven.com/en/license)下載後由本站提供。[Meadow](https://polyhaven.com/a/meadow) 的 HDR 環境光放在 `public/art/meadow.hdr`。[Fabric Leather 02](https://polyhaven.com/a/fabric_leather_02) 提供皮革底色與 OpenGL 法線，轉為 `leather-diff.webp` 和 `leather-nor_gl.webp`。

高畫質模式在支援浮點色彩緩衝區的裝置上使用深度緩衝區做環境遮蔽、柔光與近景景深。流暢模式降低解析度，停用陰影、河岸即時倒影和後製。模型和貼圖仍會載入。

## 雙族邊境

選擇種族的背景圖 `art/oath.webp` 為本作以 OpenAI 圖像工具生成的原創插畫。第二步使用遊戲內人物與場景即時預覽。角色頭像由當下的 3D 角色即時拍攝。`src/hero-heritage.js` 和 `src/traveler-gear.js` 在既有骨架上製作獸族外觀和職業裝備，`src/kas.js` 製作灰牙寨建築與烽火，`src/monsters.js` 建立食屍蟲、荒原狼和棘背蛛。

# 村莊建築與噴泉素材

村屋、攤位、街燈、木箱、路牌、噴泉和市集陳設皆由 `src/village.js` 以幾何模型建立。建材的底色與法線貼圖取自下列四組 [Poly Haven 的 CC0 素材](https://polyhaven.com/en/license)，可免費使用、修改與隨遊戲散布。

| 素材來源 | 檔名前綴 | 使用位置 |
| --- | --- | --- |
| [Rough Wood](https://polyhaven.com/a/rough_wood) | `rough_wood` | 樑柱、門板、百葉窗、攤架、木桶 |
| [White Plaster Rough 01](https://polyhaven.com/a/white_plaster_rough_01) | `white_plaster_rough_01` | 村屋外牆 |
| [Granite Wall](https://polyhaven.com/a/granite_wall) | `granite_wall` | 基座砌石、煙囪 |
| [Rock 01](https://polyhaven.com/a/rock_01) | `rock_01` | 石階、屋瓦、噴泉石雕 |

## 貼圖處理

每組採用 1024 × 1024 的 JPG 原檔，下載位置為 `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{id}/{id}_{map}_1k.jpg`。其中 `id` 是上表的檔名前綴，`map` 是 `diff` 或 `nor_gl`。使用 `cwebp -q 84` 轉檔，保留原始尺寸。八張 WebP 共約 1.9 MiB，放在 `public/art/buildings/`，遊戲執行時從站內載入。

`src/village-materials.js` 用 sRGB 讀取底色，以線性資料讀取 OpenGL 切線空間法線。材質粗糙度、氧化、雨漬、接縫陰影和噴泉水紋由著色器計算。

# 山谷景觀與素材

`public/art/valley/` 的 16 張 WebP 共約 7.4 MiB，來源為 [Poly Haven 的 CC0 素材](https://polyhaven.com/license)，可免費使用、修改並隨遊戲散布。遊戲從本站讀取檔案，不需要第三方服務或 API 金鑰。

| 素材來源 | 本地檔名前綴 | 原始貼圖與用途 |
| --- | --- | --- |
| [Lago d’Isola](https://polyhaven.com/a/lago_disola) | `skyline` | 雪山天際線與天空的曝光映射全景 |
| [Cobblestone Floor 08](https://polyhaven.com/a/cobblestone_floor_08) | `lane` | 2k 底色、2k 法線與 1k ARM，供廣場、巷道與石橋使用 |
| [Leafy Grass](https://polyhaven.com/a/leafy_grass) | `floor` | 2k 底色、1k 法線，供林地和草原使用 |
| [Brown Mud 03](https://polyhaven.com/a/brown_mud_03) | `path` | 1k 底色，供土徑與石路邊緣混合使用 |
| [Bark Willow 02](https://polyhaven.com/a/bark_willow_02) | `bark` | 1k 底色與法線，供樹幹、枝條與木樁使用 |
| [Cliff Side](https://polyhaven.com/a/cliff_side) | `cliff` | 1k 底色與法線，供峭壁使用。河面也會取樣法線產生波紋 |
| [Mossy Rock](https://polyhaven.com/a/mossy_rock) | `stone` | 1k 底色，供苔石與河岸使用 |
| [Island Tree 01](https://polyhaven.com/a/island_tree_01) | `leaves` | 1k 葉片底色與透明遮罩 |
| [Fir Tree 01](https://polyhaven.com/a/fir_tree_01) | `twig` | 1k 針葉枝梢底色與透明遮罩 |

## 轉檔與繪製

- 天際線取自 [8192 × 4096 全景原圖](https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/lago_disola.jpg)，透過 `cwebp -q 95 -crop 4432 1360 3760 800` 擷取雪山區域。遠景在圓柱上以鏡像方式銜接，隨時段調色。鏡頭附近的山壁、樹林、瀑布與石橋皆為獨立三維幾何。
- 地表貼圖的來源格式為 `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/{size}/{id}/{id}_{map}_{size}.jpg`，其中 `id` 為上表來源網址的最後一段，`map` 為 `diff`、`nor_gl` 或 `arm`。底色使用 sRGB，其餘資料以線性值取樣。ARM 的紅、綠通道分別控制石面遮蔽與粗糙度。
- 枝葉取自 `https://dl.polyhaven.org/file/ph-assets/Models/jpg/1k/{id}/{id}_{map}_1k.jpg`，使用 `leaves_diff`、`leaves_alpha`、`twig_diff` 與 `twig_alpha`。樹木形狀、分枝和風動由 `src/world.js` 與 `src/grove.js` 產生。
- `src/valley.js` 在開啟陰影且支援浮點色彩緩衝區的裝置上，於接近河岸時啟用 512 × 288 平面倒影。其餘情況以隨時間變化的水色、波紋與視角反光呈現水面。

# 貓哥傳奇 · 邊境原聲

[七首曲子的試聽組曲](https://cs1086.github.io/windbell-village/music/preview.mp3) 長約 66 秒，依序摘錄下列主題。遊戲只在開聲後按需取得個別曲目，試聽檔不會自動下載。

| 出現時機 | 曲名 | 主要音色 | 秒數 |
| --- | --- | --- | ---: |
| 風鈴村與埃爾獵場 | 石路晨鐘 | 長笛、豎琴、弦樂 | 70 |
| 灰牙寨與卡斯獵場 | 炭火未熄 | 法國號、大提琴、皮鼓 | 63 |
| 赤羽沙海 | 翼下流沙 | 雙簧管、手鼓、豎琴 | 53 |
| 霜冠冰原 | 浮冰之下 | 小提琴、鐘琴、長笛 | 56 |
| 迷霧叢林 | 根與微光 | 木琴、單簧管、長笛 | 61 |
| 一般交戰 | 兩色軍旗 | 跳弓、號角、低音鼓 | 44 |
| 霜冠巨魔王附近 | 霜冠的重量 | 低弦、銅管、鑼與戰鼓 | 55 |

旋律、和聲、編制與遊戲音效為本作設計。原始樂器演奏取自 Versilian Studios [VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/)（CC0），由 Sam Gossner 和 Simon Dalzell 錄製，Elan Hickler / Soundemote 協助剪輯。[錄音版本](https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e) 固定在下載腳本。混音規劃參考 [audio-design](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/audio-design/SKILL.md)，瀏覽器音訊參考 [game-audio](https://github.com/PlayableIntelligence/game-creator/blob/main/skills/game-audio/SKILL.md)。遊玩時無需帳號、付費服務或外部合成器。

一般交戰結束約六秒後，音樂會在下一拍淡回原地區。距離存活的巨魔王十五公尺內切換王戰曲，退至二十三公尺外或擊敗牠後解除，避免玩家進退時反覆重播開頭。快速換區時保留最近兩首解碼資料。腳步、風聲、動物、法術以及怪物攻擊提示使用 Web Audio 即時合成，依相機朝向調整左右聲道。

## 重新製作配樂

遊戲發行檔已附 MP3。想改編再輸出時，可在專案根目錄以 Python 3、NumPy、SciPy 和含 libmp3lame 的 FFmpeg 執行下列指令。錄音快取應放在遊戲公開目錄以外。

```sh
python3 scripts/soundtrack/recordings.py /tmp/knight-samples
python3 scripts/soundtrack/render.py /tmp/knight-samples public/music ffmpeg
```

編曲資料在 `scripts/soundtrack/score.py`。壓縮前以約 −18.5 LUFS 為目標，殘響接回小節開頭。改編時同步核對 `src/score.js` 的速度和試聽版。
