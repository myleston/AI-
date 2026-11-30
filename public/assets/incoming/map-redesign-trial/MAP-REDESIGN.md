# Movin 学园 · 地图场景重做方案（待确认）

> 目的：让人物和地图像是“同一个游戏里的东西”，而不是把人物贴在插画上。
> 本文件包含：问题诊断 → 场景标准（美术规范）→ 试做计划 → 全套生图 Prompt。
> **建议先只做第 3 节的“试做包”，我接入后给你看效果，满意再生成其余场景。**

---

## 1. 为什么现在人物和地图不和谐（以图书馆截图为例）

| 现象 | 根本原因 |
|---|---|
| 右边的林晓像是“站在桌面上” | 整张场景是**一张扁平的插画**。桌子后面的地板和桌面在画面上是同一块像素，引擎没法知道哪里是桌子、哪里是地板，只能靠手描遮挡，描不全就穿帮。 |
| 人物像贴纸、像站在舞台上的演员 | 场景是**低机位、强透视的一点透视**（地平线约在柜台高度），地面是陡峭的梯形；而人物是**平视的正面立绘**。两者的“相机”不一样，人物越往前走，缩放变化越剧烈，怎么调都不贴地。 |
| 中间一大片空地、四周塞满家具 | 场景是按“好看的插画”构图的，不是按“能走的游戏空间”设计的：可走区域小且边界模糊，家具之间没有清楚的过道。 |
| 晚上 20:23，窗外仍是金色阳光，地上还有阳光光斑 | 光照是**画死在图里的**（阳光光束、地面光斑、灯光泛光），和昼夜系统、人物身上的光都对不上。 |
| 场景浓烈发光、人物偏冷偏哑 | 两批素材的渲染方式不同：场景是高饱和、强泛光的插画；人物是平光、无环境色的立绘；也没有统一的描边规则。 |
| 每个房间的门、桌子、人比例都不一样 | 每张图单独生成，没有统一的比例尺。 |

**结论**：单靠调代码只能“遮丑”。真正的解决办法是换一套**为游戏设计的场景规范**：统一机位、统一比例、地面和家具分层、光照中性。

---

## 2. 新场景标准（美术规范，所有素材都遵守）

### 2.1 机位：高俯视 3/4 角度，近似正交
- 镜头从**约 35–40° 俯视**，正对场景（不歪斜）。
- **几乎没有透视收缩**：远处和近处的门、桌子大小只差约 10%，地面上的地板缝/地砖线**平行**，不汇聚到消失点。
- 墙只画**后墙**（以及左右墙的薄薄一条），前墙不画；**地面占画面 60–70%**。
- 这样人物在房间任何位置大小基本一致，走起来贴地、不“滑”。

### 2.2 统一比例尺（最重要）
以一个标准门为尺子：
- 标准门高 ≈ **画面高度的 1/5**（1080 高的图里约 215px）。
- 成年人物站立高 ≈ 门高的 0.8（约 175px）。
- 课桌/书桌高 ≈ 门高的 0.38；椅面高 ≈ 门高的 0.22；长椅同椅子；床高 ≈ 椅子。
- 室外大场景（校园、山上广场）**画得比一屏更大**，游戏里镜头跟随人物，人物在所有场景都是同样大小，不再出现“校园里 70px、教室里 250px”。

### 2.3 分层：底图 + 道具
- **底图（Base）**：只有地面、墙、窗、门、嵌在墙里的固定物（壁柜、黑板、壁灯、窗台）。**房间中间不放任何独立家具。**
- **道具图（Props）**：桌、椅（正面朝向和背面朝向各一）、书架、长椅、床、花坛、路灯、喷泉、布告栏……每样单独一张，透明背景，同一机位、同一比例。
- 引擎根据道具的“落地底边”自动做碰撞和前后遮挡：人走到桌子后面就会被桌子挡住；椅子分椅背层，坐下时身体在椅面和椅背之间。

### 2.4 光照：中性白天，夜晚交给引擎
- 柔和的**左上方**漫射光，阴影短而柔；**不画阳光光束、地面光斑、灯光泛光、窗外强烈逆光**。
- 灯具画成“开着但不发光晕”的样子；夜晚的亮灯、暗部由程序做。
- 室内窗户：另出一张“夜晚底图”（同一张图改成夜色窗外 + 室内暖灯），由程序在黄昏时交叉淡入。

### 2.5 画风统一
- 高清像素插画（HD pixel art），**1–2px 深褐色描边**（人物和道具都用），色块干净、细节适中，不要照片级质感。
- 色板：米白、深绿、胡桃木棕、金色、枫红；饱和度比现在**降低约 15%**，避免“满屏发光”。
- 人物需要同样的描边和受光方向（试做时一起验证）。

### 2.6 游戏布局规则
- 入口统一在**画面底部中央**（从下方走进来）；通往其他房间的门在**后墙**，门前留空地。
- 家具成排、成组摆放，之间留出**至少 1.5 个人宽**的过道。
- 每个场景的互动点（教员、座椅、书架、布告栏）都在走道旁边、正面可达。

### 2.7 交付规格
- 室内底图：**1920 × 1080**（或生成器支持的最大 16:9）。
- 室外大场景：**2880 × 1620**（或最大 16:9；会在游戏里放大跟随）。
- 道具：每张一个物体，透明 PNG，物体底边贴图片底部，四周留 20px 空白。若生成器只能出一整张道具表，用 4 列网格、物体互不重叠。
- 文件命名：`base-<场景>.png`、`base-<场景>-night.png`、`props-<主题>-<物件>.png`。

---

## 3. 试做包（建议先做这 5 张）

| # | 文件 | 用途 |
|---|---|---|
| 1 | `base-library.png` | 图书馆底图（空房间） |
| 2 | `base-library-night.png` | 同一图书馆的夜晚版本 |
| 3 | `props-library-*.png`（或一张道具表） | 书架、阅读桌、椅子（正/背）、借阅柜台、地毯、绿植、台灯 |
| 4 | `test-character-linxiao.png` | 林晓在新机位下的站姿 / 行走测试，验证现有人物能否直接用 |
| 5 | `test-scale-sheet.png` | 一张“比例尺”图：门、桌、椅、人并排，确认比例 |

我会用这 5 张拼出新图书馆、接入碰撞与遮挡，截图给你确认风格和比例，再生成其余场景。

---

## 4. 生图 Prompt

### 4.0 通用前缀（每条 Prompt 前都加上）

```
Game asset for a cozy career-academy RPG. High-definition pixel art with clean 1–2 px dark brown outlines, painterly but readable shading, slightly desaturated autumn palette (cream, deep green, walnut brown, muted gold, maple red).
Camera: high three-quarter top-down view, about 35–40 degrees looking down, facing the scene straight on, near-orthographic with almost no perspective convergence — floor boards and tiles run parallel, objects in the back are only slightly smaller than objects in the front.
Lighting: soft neutral daylight from the upper left, short soft shadows. NO sun rays, NO light shafts on the floor, NO glow or bloom, NO lens effects.
Scale: a standard door is 1/5 of the image height; a table is about 0.38 of a door's height; a chair seat is about 0.22 of a door's height.
No people, no animals, no text, no letters, no logos, no watermark, no UI.
```

### 4.1 底图模板（室内）

```
[通用前缀]
Empty interior base layer for a game room: only the floor, the back wall, a thin strip of the left and right walls, windows, doors and built-in fixtures. NO free-standing furniture anywhere on the floor. The floor fills the lower 65% of the image and is completely open. The entrance is an open gap at the bottom centre edge of the floor. 16:9, 1920x1080.
Room: 【房间描述】
```

夜晚版（用同一张底图做图生图 / 编辑）：

```
Same image, same composition and every object in the same place. Change only the time to night: deep blue night outside the windows, interior lit by warm wall lamps and ceiling lights, gentle warm pools of light on the floor under each lamp, the rest of the room dimmer. No bloom, no lens flare.
```

### 4.2 道具模板

单个道具：

```
[通用前缀]
Single isolated game prop on a transparent background, same high three-quarter top-down camera as the room, the object's bottom (where it touches the floor) aligned to the bottom edge of the image with 20px padding. Object: 【道具描述】
```

道具表（若只能一次出一张）：

```
[通用前缀]
Prop sheet on a transparent background: 【N】 separate objects arranged in a 4-column grid with generous empty space between them, none overlapping, every object resting on an invisible ground line at the bottom of its cell, all at the same scale and the same camera angle. Objects: 【道具列表】
```

### 4.3 各场景【房间描述】与道具

**试做：图书馆**
- 底图：`a grand academy library: tall built-in bookshelves along the back wall with a carved wooden gallery railing above, three tall arched windows in the back wall showing autumn trees, a wooden library sign above the centre (blank, no letters), warm herringbone parquet floor, wall sconces between the windows.`
- 道具：`tall freestanding double-sided bookshelf filled with books; long wooden reading table for four with brass reading lamps; wooden chair seen from the front; the same wooden chair seen from the back; curved wooden librarian counter with a small globe; rectangular red-and-gold patterned rug lying flat on the floor; potted fern in a ceramic pot; rolling library ladder.`

**主校区（室外大场景，2880×1620）**
```
Outdoor base layer: a large autumn campus plaza seen from the high three-quarter view. Back edge: the facades of three buildings standing side by side — a cream stone academy main building with a columned entrance and wide steps in the centre, a red-brick European-style building with an arched door on the left, a Japanese timber-frame building with a tiled roof on the right; a stone staircase climbing a hillside between the left and centre buildings; a small path leading off the right edge toward dormitories. The plaza itself is wide open grey-beige stone paving with clear walkways, curbs and a few flat flower-bed borders; nothing free-standing on it. Ginkgo and red maple trees only along the edges and behind the buildings.
```
道具：`round three-tier stone fountain with a low basin wall; round raised flower bed with autumn flowers; wooden park bench with iron legs (front view and back view); cast-iron street lamp; wooden notice board with a small tiled roof (blank papers); bicycle rack with two bicycles; café table with two chairs; ginkgo tree in a round stone planter; red maple tree in a round stone planter.`

**学园大门（室外，1920×1080）**
```
Outdoor base layer: the academy's main gate seen from the high three-quarter view, two brick-and-stone gate pillars with an ornate black iron arch (blank sign plate, no letters) at the back centre, open iron gates, brick walls with iron railings to both sides, a wide stone-paved approach road filling the lower 65% of the image, campus buildings visible through the gate.
```
道具：`iron wall lantern; low flower-bed border with autumn flowers; small welcome signboard (blank).`

**山上广场（室外大场景，2880×1620）**
```
Outdoor base layer: a hilltop plaza seen from the high three-quarter view. Back edge: a classical cream-stone auditorium building with a columned portico on the left and a library building with a large arched window on the right, a narrow stone stair climbing further up the hill between them, distant autumn mountains. The plaza is wide open stone paving with two clear walkways connecting both building entrances; nothing free-standing on it.
```
道具：`large ornate three-tier fountain with a wide circular basin and a stone bench rim; curved flower bed segment; stone bench; tall cast-iron lamp post.`

**宿舍庭院（室外，1920×1080）**
```
Outdoor base layer: a cozy two-storey dormitory courtyard seen from the high three-quarter view, the dormitory facade with a central arched double door, balconies with flower boxes and warm windows along the back, stone-paved courtyard filling the lower 65%, open and empty.
```
道具：`wooden courtyard bench (front and back view); street lamp; potted maple; stone planter with flowers.`

**我的房间（室内）**
- 底图：`a small cozy single dormitory room: wooden floor, cream walls with wainscoting, one arched window with curtains in the back wall, a built-in wardrobe on the right of the back wall, a door at the bottom centre.`
- 道具：`single wooden bed with green blanket (seen from the side, headboard on the left); wooden study desk with drawers, desk lamp and books; wooden desk chair (front and back view); small bookshelf; round rug lying flat; nightstand with lamp.`

**主教学楼大厅（室内）**
- 底图：`a grand academy entrance hall: polished cream marble floor, three arched doorways in the back wall leading to service rooms (career profile, courses, calendar), each with a blank plaque above, tall arched windows on the side walls, brass pendant lights.`
- 道具：`curved wooden reception desk; large potted plant on a stone pedestal; notice stand (blank); waiting bench.`

**分院大厅（室内）**
- 底图：`a ceremonial sorting hall: tall arched windows in the back wall with four hanging banners in green, gold, red and navy (simple symbols, no letters), dark wooden bookshelves built into the side walls, warm stone floor.`
- 道具：`mentor's large carved wooden desk; high-backed leather chair (front view); antique globe on a stand; upholstered armchair (front and back view); round patterned rug lying flat; potted maple.`

**日本企业楼 · 大厅 / 走廊（室内）**
- 大厅底图：`a Japanese-style company building lobby: polished wooden floor, shoji screens and wooden beams, one wide central doorway in the back wall leading to a corridor, a reception counter niche on the left wall, paper lanterns.`
- 走廊底图：`a Japanese-style wooden corridor: three sliding shoji classroom doors evenly spaced along the back wall, each with a BLANK wooden name plaque above, paper lanterns, an ikebana alcove at the left end, polished wooden floor.`
- 道具：`low wooden bench; ikebana stand; umbrella stand; potted bonsai.`

**外资企业楼 · 大厅 / 走廊（室内）**
- 大厅底图：`a European-style company building lobby: cream stone arches and columns, herringbone parquet floor, one grand central arched doorway in the back wall leading to a gallery, brass wall sconces, tall arched windows on the side walls.`
- 走廊底图：`a European-style stone gallery corridor: three dark oak classroom doors with brass handles evenly spaced along the back wall between stone pilasters, each with a BLANK brass plaque above, herringbone parquet floor.`
- 道具：`leather bench; console table with flower vase; marble bust on a pedestal; potted fern.`

**日企 / 外企 课业教室（室内）**
- 日企底图：`a Japanese-style classroom: large green chalkboard in the back wall (blank), wooden teacher's lectern built against the back wall, shoji windows on the side walls, wooden floor.`
- 外企底图：`a European-style seminar room: dark green chalkboard with simple diagrams (no letters) in the back wall, arched windows, wood panelling, parquet floor.`
- 道具（各一套，风格对应）：`student desk for two with books and a laptop; student chair (front view and back view); teacher's desk; bookshelf; potted plant.`

**日企 / 外企 企业讲堂（室内）**
- 底图：`a corporate seminar hall: a low stage along the back wall with a lectern and a large blank projection screen (no logo, no text), wall lamps, side windows; 【Japanese timber style / European panelled style】.`
- 道具：`long seminar desk for two; upholstered seminar chair (front view and back view); brochure stand (blank brochures).`

> 企业 Logo（Rakuten、PwC）不要画进图里，由程序在屏幕上叠加，避免生成器画错且便于说明“演示用途”。

**日企 / 外企 面试教室（室内）**
- 日企底图：`a Japanese-style interview room: shoji windows showing a garden, tokonoma alcove with a hanging scroll (no letters) on the back wall, wooden floor with a tatami-edged rug area.`
- 外企底图：`a European-style interview office: tall arched window, built-in bookshelves on the back wall, parquet floor.`
- 道具：`interviewer's desk (wide, front view); interviewer's chair seen from the front (behind the desk); candidate's chair seen from the BACK; waiting sofa; side table with a plant.`

**大讲堂（室内，1920×1080）**
- 底图：`a large academy auditorium: a raised stage with red curtains and a lectern against the back wall, tall arched windows on the side walls, wooden floor with a wide central aisle and two side aisles left open.`
- 道具：`one row of four connected red theatre seats (front view and back view); staff table with a sign stand (blank).`

### 4.4 人物机位测试（试做包第 4、5 张）

```
[通用前缀，去掉 "No people"]
Character test sheet on a transparent background, high three-quarter top-down camera matching the rooms: the same young Japanese man (messy short dark brown hair, beige casual blazer over a white shirt, brown leather crossbody satchel, dark grey trousers, dark sneakers), adult proportions about 7 heads tall, 1–2 px dark brown outline. Five poses in a row: standing facing down-screen, standing facing left, standing facing up-screen (back), mid-stride walking facing down-screen, sitting on an invisible chair facing down-screen. Feet on the same baseline.
```

```
[通用前缀]
Scale reference sheet on a transparent background, all objects standing side by side on one ground line at the same scale: a standard wooden door, a student desk, a wooden chair, a park bench, a single bed seen from the side, and a plain grey human silhouette 1.75 m tall. Label nothing.
```

---

## 5. 接入后会带来的变化（给你判断是否值得）

- 人物在所有场景大小一致，室外大场景镜头跟随人物移动。
- 走到桌子、书架、喷泉后面会被正确遮挡，不再“站在桌面上”。
- 碰撞直接来自道具的落地范围，不再手描多边形，空气墙基本消失。
- 夜晚窗外是夜色、室内亮灯，和学园时间一致。
- 代价：场景需要整体重新生成（约 19 张底图 + 约 10 组道具）；现有人物可能需要按新机位补一套（试做第 4 张决定）。
