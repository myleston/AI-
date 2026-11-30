# Movin 学园 · 待生成美术素材清单与 Prompt

本文件列出代码无法自行补足、需要重新生成的素材。生成后放进 `public/assets/incoming/`（自建文件夹），把文件名告诉我，我负责裁剪、建立动作图集、标定碰撞与接入代码。

**优先级：A（最影响体验）> B > C（锦上添花）**

---

## 0. 通用风格说明（每张都附在 Prompt 前面）

```
Style: highly detailed, high-resolution pixel-art illustration in the style of a cozy retro JRPG / visual novel background, warm golden autumn light, ginkgo and red maple accents, stone paths, warm interior lamps. Rich texture on facades, wood grain, fabrics and plants. Clean readable shapes, no blur, no photo realism. Palette: cream, deep green, warm brown, gold, autumn red. No text, no letters, no logos, no watermark, no UI, no people unless asked.
```

人物通用说明：

```
Character style: adult job-seeker / professional, realistic adult proportions (about 7.5 heads tall, NOT chibi, NOT big-head), business-casual clothing, painted pixel-art matching a detailed autumn academy RPG. Full body, head to shoes fully visible, nothing cropped. Transparent background (PNG with alpha). No ground shadow, no outline glow, no coloured halo around the silhouette, no text.
```

> ⚠ 现有人物图集边缘有红 / 黄色描边残留（抠图色），代码已经做了清理，但新素材请务必导出**真正透明背景的 PNG**。如果工具做不到透明，请使用纯色 `#00FF00` 背景，人物边缘不要与背景混色。

---

## A1. 新增 NPC 角色动作图集（最高优先）

**为什么需要**：现在只有 4 种人物外观，14 名 NPC 不得不共用（例如分院导师、日企教员、面试教员长得一样；所有学员是同一个人）。人物图鉴和场景里都看得出来。

**每个角色生成 2 张图**（同一角色两张图服装、发型、比例必须一致）：

### 图 1：行走图（Walk sheet）

- 画布 **1600 × 1200**，**5 列 × 3 行**，每格 320 × 400，人物居中，脚底统一贴在每格底部往上 20px 的同一条基线上。
- 行 1：正面（朝向镜头）；行 2：左侧（朝画面左走）；行 3：背面。
- 列 1：站立待机；列 2–5：四帧行走循环（左脚着地 → 双腿交汇 → 右脚着地 → 双腿交汇）。
- 右侧方向由代码把左侧镜像得到，不需要画。

Prompt 模板（把【角色描述】换成下面各角色）：

```
[通用人物说明]
Sprite sheet, 5 columns x 3 rows, equal cells, same character in every cell, identical scale, feet on the same baseline in every cell, generous empty space between figures.
Row 1: facing the viewer. Row 2: side view walking to the LEFT. Row 3: back view.
Column 1: standing idle. Columns 2-5: a 4-frame walk cycle (left foot contact, passing, right foot contact, passing), natural arm swing, no bouncing scale change.
Character: 【角色描述】
```

### 图 2：姿势图（Pose sheet）

- 画布 **1600 × 800**，**5 列 × 2 行**，每格 320 × 400，同样的基线规则。
- 行 1：①坐姿·正面（坐在看不见的椅子上，大腿水平，双手放膝上）②坐姿·背面 ③坐姿·左侧 ④屈膝准备坐下（正面，半蹲）⑤起身中（正面）。
- 行 2：①交谈手势（正面，一只手抬起讲解）②伸手取物 / 俯身（左侧）③挥手打招呼（正面）④阅读（正面站立捧书）⑤点头 / 倾听（正面）。

```
[通用人物说明]
Pose sheet, 5 columns x 2 rows, equal cells, same character as the walk sheet, identical scale and feet baseline.
Row 1: (1) sitting on an invisible chair facing the viewer, thighs horizontal, hands on knees; (2) sitting seen from behind; (3) sitting seen from the left side; (4) bending knees about to sit, facing viewer; (5) rising from a seat, facing viewer.
Row 2: (1) talking with one hand raised explaining, facing viewer; (2) leaning forward reaching for an object, left side view; (3) waving hello, facing viewer; (4) standing reading an open book, facing viewer; (5) listening and nodding, facing viewer.
Character: 【角色描述】
```

### 需要生成的角色（【角色描述】）

| 优先 | 角色 | 【角色描述】（英文直接填入 Prompt） |
|---|---|---|
| A | 森 千夏 教授 · 分院导师 | `Japanese woman about 55, silver-streaked hair in a low bun, round gold glasses, dark green academic shawl over a cream blouse, long brown pleated skirt, low heels, holding a small leather notebook, calm and kind expression.` |
| A | 山本 真理 · Rakuten 讲堂说明员（演示角色） | `Japanese woman about 30, straight long black hair, navy blazer, white blouse, grey trousers, plain lanyard with a blank badge (no logo), holding a tablet, friendly professional smile.` |
| A | 小林 彩 · 日企面试教员 | `Japanese woman about 40, dark hair tied back, charcoal grey suit, light blue shirt, holding a clipboard, serious but fair expression.` |
| A | Daniel 陈 · PwC 讲堂说明员（演示角色） | `East Asian man about 32, short neat black hair, rimless glasses, light grey suit with no tie, white shirt, plain lanyard with a blank badge (no logo), holding a tablet.` |
| A | Oliver 王 · 外企面试顾问 | `East Asian man about 45, short greying hair, dark brown tweed jacket, cream knit sweater, beige chinos, brown leather shoes, warm but sharp expression.` |
| A | 中村 葵 · Movin 职业顾问 | `Japanese man about 35, wavy short brown hair, olive green knit vest over a white shirt, dark trousers, small round pin badge, welcoming smile.` |
| B | 高桥 翔 · 活动工作人员 | `Japanese man about 25, short spiky hair, dark green staff polo shirt, khaki cargo trousers, sneakers, wireless headset, carrying a folder.` |
| B | 王 可欣 · 学员 | `Chinese woman about 28, shoulder-length hair, black-rimmed glasses, oversized cream knit sweater, light blue jeans, canvas tote bag with books.` |
| B | 铃木 遥 · 学员 / 迎新志愿者 | `Japanese woman about 25, short bob hair, mustard yellow wool coat, white turtleneck, brown skirt, green volunteer armband.` |
| B | 李 思雨 · 学员 | `Chinese woman about 30, long straight hair, navy trench coat, cream scarf, black slacks, leather shoulder bag.` |
| B | 陈 雨桐 · 学员 | `Chinese woman about 27, burgundy beret, burgundy wool coat, black tights, ankle boots, holding a notebook.` |
| B | 中岛 莲 · 学员 | `Japanese man about 29, short black hair, grey blazer over a black turtleneck, black slacks, holding a document folder.` |

另外，**主角林晓、田中 由纪（米色外套女性）、Ethan Clarke（藏青西装男性）、佐藤 美咲（绿色开衫学员）**沿用现有形象，但请各补一张「图 2 姿势图」，同时补一张「图 1 行走图」（现有行走只有 2 帧，并且没有侧面站立帧，导致侧面待机时仍是迈步姿势）。描述如下：

- 林晓：`Japanese man about 27, messy short dark brown hair, beige casual blazer over a white shirt, brown leather crossbody satchel, dark grey trousers, dark sneakers.`
- 田中 由纪：`Japanese woman about 45, chin-length auburn-brown bob, beige blazer, white blouse, dark brown pencil skirt, brown low heels.`
- Ethan Clarke：`man about 35, neat black hair, navy suit, light blue shirt, no tie, brown belt and brown shoes.`
- 佐藤 美咲：`Japanese woman about 26, long dark hair in a low ponytail, sage green cardigan, cream blouse, brown trousers, cream sneakers, small cream backpack.`

---

## A2. 日本企业楼走廊（独立场景）

**为什么需要**：要求是“大厅 → 走廊 → 三间教室”，目前企业楼只有大厅，三扇门直接开在大厅后墙。

- 尺寸 **1672 × 941**（与现有场景相同），视角与现有教室一致：正面略俯视的“舞台式”RPG 视角。
- 画面下方 40% 必须是**空旷、连续的木地板走道**（人物要能走），不要在地板上放家具。
- 三扇**和式推拉门**分布在左墙、后墙中央、右墙（或后墙一字排开），每扇门上方有一块**空白的木制门牌**（不要写字，由程序叠加“企业讲堂 / 课业教室 / 面试教室”文字）。
- 画面最下方中央留出通往大厅的出口（地板延伸到画面底边）。

```
[通用风格说明]
Interior of a Japanese-style company school building corridor, polished wooden floor corridor in the lower 40% of the image left completely empty and walkable, three wooden sliding shoji classroom doors (one on the left wall, one in the centre of the back wall, one on the right wall), each with a BLANK rectangular wooden name plaque above it (no text), paper lanterns and warm pendant lights, wooden beams, a small ikebana alcove, autumn maple leaves visible through a side window, warm late-afternoon light. Front-facing slightly top-down RPG stage view, 16:9, 1672x941. No people, no text.
```

## A3. 外资企业楼走廊（独立场景）

结构必须与日式走廊**不同**（不要只换颜色）：

```
[通用风格说明]
Interior of a European academic building gallery corridor, cream stone arches and columns, herringbone parquet floor in the lower 40% left completely empty and walkable, three tall dark-oak classroom doors with brass handles along the back wall between the arches, each with a BLANK brass name plaque above it (no text), wall sconces, framed paintings, a potted fern, tall arched windows showing red maple trees, warm autumn light. Front-facing slightly top-down RPG stage view, 16:9, 1672x941. No people, no text.
```

## A4. 日企面试教室（独立场景）

**为什么需要**：两栋楼的面试教室目前共用同一张欧式背景（`reference-interview`），日企楼需要自己的和式面试室。现有那张保留给外资企业楼。

```
[通用风格说明]
Interior of a Japanese-style mock interview room, tatami-edged wooden floor, shoji windows with autumn garden view, a low-profile wooden interview desk at the back centre with one interviewer chair behind it, ONE empty candidate chair in front of the desk facing it (seen from behind, so the seated candidate will face away from the viewer), a waiting bench on the left wall, a small tokonoma alcove with a hanging scroll (no readable text), warm lights. The floor in the lower 40% and around the candidate chair must be open and walkable. Front-facing slightly top-down RPG stage view, 16:9, 1672x941. No people, no text.
```

---

## B1. 人物图鉴立绘（每个角色一张，可选）

现在图鉴用的是动作图集里的站立帧，分辨率较低。若想要更精致的图鉴：

```
[通用人物说明]
Character portrait illustration, full body, standing in a relaxed three-quarter pose, 800x1200, transparent background, same design as: 【角色描述】
```

## B2. 主教学楼走廊 / 服务台（可选）

主教学楼目前是大厅里三个互动点（成长档案 / 综合课程 / 活动日程）。若想做成真正走廊：

```
[通用风格说明]
Interior of a grand academy main building corridor, marble floor in the lower 40% left completely empty and walkable, a career service reception desk on the left, a course notice board in the centre of the back wall, a calendar / events board on the right, each with a BLANK plaque above (no text), arched windows with autumn trees, brass chandeliers. Front-facing slightly top-down RPG stage view, 16:9, 1672x941. No people, no text.
```

---

## C. 不需要生成的部分

- **夜景**：已改为程序实时光照（灯具与窗户位置按原图逐个标定），不需要额外夜景图。
- **门牌文字**：由程序叠加，便于修改和多语言，所以素材里的门牌请保持空白。
- **校园、山上广场、宿舍、图书馆、大讲堂、分院大厅、各讲堂 / 课业教室、个人房间**：现有场景质量足够，继续使用。

## 交付给我时请附上

1. 文件名与对应的角色 / 场景。
2. 是否为透明背景（或使用了哪种纯色背景）。
3. 如果某个格子的姿势画错了（比如方向反了），告诉我哪一格，我会在裁剪数据里跳过或镜像。
