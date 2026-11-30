import{calibrate,finalCalibration}from'./reference-calibration.js';
import{fits,findRoute}from'./world-physics.js';
const exit=(to,x=.5,y=.94)=>({id:'exit-'+to,name:'返回'+({campus:'主校区',gate:'学园大门',hill:'山上广场',dorm:'宿舍庭院','jp-hall':'日式大厅','eu-hall':'欧式大厅'}[to]||''),x,y,to});
const portal=(id,name,x,y,to,description)=>({id,name,x,y,to,description});
const action=(id,name,x,y,activity,detail)=>({id,name,x,y,activity,detail});
const hall=(type)=>({sheet:'halls',tile:type==='jp'?0:1,name:type==='jp'?'日本企业楼 · 木庭大厅':'外资企业楼 · 石拱大厅',spawn:[.5,.92],floor:[[.08,.56,.92,.98]],portals:[portal('brief','企业讲堂',.30,.57,type+'-brief','企业介绍与岗位报名'),portal('course','课业教室',.50,.57,type+'-course',type==='jp'?'SIer 需求与交付':'咨询问题分析'),portal('interview','面试教室',.70,.57,type+'-interview','五题情境面试'),exit('campus')],npcs:[{row:3,x:.62,y:.78,text:'三间教室都开放，走近门口按 E 进入。'}]});
const classRoom=(type,kind)=>({sheet:kind==='brief'?'extras':'rooms',tile:kind==='brief'?(type==='jp'?0:1):kind==='interview'?2:type==='jp'?0:1,name:(type==='jp'?'日本企业楼':'外资企业楼')+' · '+({brief:'企业讲堂',course:'课业教室',interview:'面试教室'}[kind]),spawn:[.5,.93],floor:[[.44,.48,.57,.98],[.1,.85,.9,.98],[.1,.53,.9,.62]],portals:[exit(type+'-hall')],objects:[action('teacher',kind==='brief'?(type==='jp'?'Rakuten 招聘说明员':'PwC 招聘说明员'):kind==='course'?'课程教员':'面试教员',.5,.56,kind,type),{id:'seat',name:'坐下休息',x:.39,y:.83,approach:[.47,.85],activity:'seat'}],npcs:[{row:type==='jp'?1:2,x:.5,y:.54,fixed:true,activity:kind,detail:type}]});
export const SCENES={
 gate:{sheet:'outdoor',tile:0,name:'Movin 学园 · 秋日入口',spawn:[.5,.91],floor:[[.4,.12,.6,.98],[.08,.73,.9,.84]],portals:[portal('campus','进入 Movin 学园',.5,.20,'campus','由大门进入秋日主校区')],objects:[action('welcome','学园导览',.69,.77,'guide')],npcs:[{row:3,x:.56,y:.8,text:'欢迎！沿石板路穿过大门，就到主校区。'}]},
 campus:{sheet:'outdoor',tile:1,name:'主校区 · 银杏广场',spawn:[.5,.94],floor:[[.31,.44,.76,.99],[.2,.47,.42,.55],[.69,.62,.97,.77],[.1,.87,.92,.99],[.30,.40,.39,.54]],blocks:[{ellipse:[.54,.65,.12,.105]}],portals:[portal('main','主教学楼',.54,.45,'main','职业探索与综合学习'),portal('jp','日本企业楼',.89,.66,'jp-hall','Rakuten · SIer · 日企面试'),portal('eu','外资企业楼',.14,.90,'eu-hall','PwC · 咨询课程 · 外企面试'),portal('sorting','分院大厅',.23,.50,'sorting','认识自己，探索职业方向'),portal('hill','山上阶梯',.335,.43,'hill','沿山路前往大讲堂与图书馆'),exit('gate',.5,.97),portal('dorm','宿舍小径',.82,.94,'dorm','回到你的房间')],objects:[action('board','学园布告栏',.68,.85,'notices')],npcs:[{row:1,x:.42,y:.55,text:'企业讲堂有岗位介绍，也可以登记演示报名。'},{row:2,x:.72,y:.81,text:'面试前先了解企业与岗位，准备会更有方向。'},{row:3,x:.38,y:.88,text:'山上的喷泉很漂亮，一起去图书馆吧。'}]},
 hill:{sheet:'outdoor',tile:2,name:'山上广场 · 知识之泉',spawn:[.5,.94],floor:[[.13,.43,.88,.98],[.35,.32,.54,.52]],blocks:[{ellipse:[.505,.655,.255,.15]}],portals:[portal('auditorium','大讲堂',.26,.45,'auditorium','下一次活动正在筹备'),portal('library','图书馆',.84,.47,'library','行业分析与安静自习'),exit('campus')],objects:[action('fountain','中央喷泉',.5,.84,'fountain')],npcs:[{row:3,x:.78,y:.85,text:'图书馆的书架上有行业分析读物。'}]},
 'jp-hall':hall('jp'),'eu-hall':hall('eu'),
 'jp-brief':classRoom('jp','brief'),'eu-brief':classRoom('eu','brief'),'jp-course':classRoom('jp','course'),'eu-course':classRoom('eu','course'),'jp-interview':classRoom('jp','interview'),'eu-interview':classRoom('eu','interview'),
 main:{sheet:'halls',tile:3,name:'主教学楼 · 中央大厅',spawn:[.5,.92],floor:[[.08,.56,.92,.98]],portals:[exit('campus')],objects:[action('growth','成长档案',.3,.6,'profile'),action('courses','综合课程',.5,.6,'courses'),action('calendar','活动日程',.7,.6,'calendar')],npcs:[{row:2,x:.6,y:.77,text:'学习、面试和岗位报名都会留在成长档案。'}]},
 sorting:{sheet:'halls',tile:2,name:'分院大厅 · 发现方向',spawn:[.5,.92],floor:[[.08,.56,.92,.98]],portals:[exit('campus')],objects:[action('sort','分院导师',.5,.6,'sort')],npcs:[{row:1,x:.5,y:.6,fixed:true,activity:'sort'}]},
 library:{sheet:'rooms',tile:3,name:'图书馆 · 秋窗书室',spawn:[.5,.93],floor:[[.43,.45,.58,.98],[.12,.82,.9,.98],[.12,.48,.9,.60]],portals:[exit('hill')],objects:[action('book-sier','SIer 行业分析',.18,.56,'book','sier'),action('book-consult','咨询行业分析',.82,.56,'book','consult'),action('book-digital','数字化转型观察',.72,.88,'book','digital'),{id:'study',name:'自习书桌',x:.38,y:.78,approach:[.47,.84],activity:'seat'}],npcs:[{row:3,x:.54,y:.66,text:'靠近书架按 E，可以打开行业分析读物。',fixed:true}]},
 auditorium:{sheet:'extras',tile:2,name:'大讲堂 · 筹备中',spawn:[.5,.94],floor:[[.44,.40,.57,.98],[.12,.86,.9,.98],[.12,.45,.9,.57]],portals:[exit('hill')],objects:[action('staff','活动工作人员',.5,.53,'preparing')],npcs:[{row:2,x:.5,y:.53,fixed:true,activity:'preparing'}]},
 dorm:{sheet:'outdoor',tile:3,name:'宿舍庭院 · 灯下归处',spawn:[.5,.94],floor:[[.22,.40,.79,.98]],portals:[portal('bedroom','我的房间 · 201',.5,.41,'bedroom','休息、阅读和准备下一次探索'),exit('campus')],objects:[{id:'bench',name:'庭院长椅',x:.205,y:.66,approach:[.25,.71],activity:'seat'}],npcs:[{row:3,x:.4,y:.7,text:'今天辛苦了，明天继续一起探索。'}]},
 bedroom:{sheet:'extras',tile:3,name:'我的房间 · 201',spawn:[.5,.93],floor:[[.40,.48,.62,.98],[.2,.82,.85,.98],[.43,.6,.8,.9]],portals:[exit('dorm')],objects:[action('desk','个人书桌',.7,.72,'profile'),{id:'bed',name:'床边休息',x:.31,y:.72,approach:[.44,.78],activity:'seat'}],npcs:[]}
};
export function isFloor(scene,x,y){return fits(SCENES[scene],x,y)}
export function route(scene,start,end){return findRoute(SCENES[scene],start,end)}

// Walkable floors follow the painted furniture, with approach points outside desks.
for(const type of ['jp','eu']){const course=SCENES[type+'-course'];course.floor=[[.32,.50,.69,.98],[.1,.85,.9,.98]];course.objects[0].x=.42;course.objects[0].y=.53;course.npcs[0].x=.42;course.npcs[0].y=.53;course.objects[1].x=.26;course.objects[1].y=.76;course.objects[1].approach=[.34,.81];const iv=SCENES[type+'-interview'];iv.floor=[[.24,.70,.85,.98],[.24,.46,.35,.92],[.66,.46,.85,.92],[.24,.64,.85,.72]];iv.objects=[{id:'teacher',name:'入座开始模拟面试',x:.5,y:.64,approach:[.5,.73],activity:'interview',detail:type}];iv.npcs[0].x=.5;iv.npcs[0].y=.38;iv.npcs[0].approach=[.5,.73];}
SCENES.library.floor=[[.405,.45,.63,.98],[.12,.94,.9,.98],[.12,.46,.9,.52]];SCENES.library.objects[0].x=.17;SCENES.library.objects[0].y=.49;SCENES.library.objects[1].x=.85;SCENES.library.objects[1].y=.49;SCENES.library.objects[2].approach=[.62,.95];SCENES.library.objects[3].x=.35;SCENES.library.objects[3].y=.68;SCENES.library.objects[3].approach=[.42,.72];

// The upper stair flight is behind the sorting hall; approach its visible courtyard-side landing.
Object.assign(SCENES.campus.portals.find(p=>p.id==='hill'),{x:.13,y:.14,approach:[.335,.43]});

calibrate(SCENES);

finalCalibration(SCENES);

// Each chair has a reachable approach, separate from the doorway hit target.
for(const type of ['jp','eu']){const s=SCENES[type+'-interview'];Object.assign(s.portals[0],{x:.82,y:.95});Object.assign(s.objects[0],{name:'坐下开始模拟面试',direction:3});s.npcs[0].name=type==='jp'?'田中面试教员':'Emma 面试教员'}
SCENES.campus.objects.push({id:'garden-bench',name:'银杏树下长椅 · 坐下',x:.265,y:.645,approach:[.33,.70],activity:'seat',direction:0});
SCENES.bedroom.objects.find(o=>o.id==='bed').name='坐在床边休息';
// Retraced open stone paths: the flower beds are solid, including foreground corners.
SCENES.hill.walkPolygons=[[[.13,.57],[.88,.57],[.94,.64],[.89,.74],[.94,.79],[.80,.85],[.67,.94],[.67,.98],[.32,.98],[.32,.93],[.22,.86],[.08,.79],[.11,.72],[.06,.65]],[[.20,.50],[.31,.50],[.31,.59],[.20,.59]],[[.75,.50],[.85,.50],[.85,.59],[.75,.59]]];
SCENES.hill.blocks=[{polygon:[[.34,.585],[.63,.585],[.72,.61],[.80,.65],[.84,.71],[.82,.77],[.73,.81],[.60,.825],[.38,.825],[.24,.80],[.17,.755],[.16,.70],[.20,.65],[.28,.62]]}];
SCENES.auditorium.walkPolygons=[[[.39,.59],[.61,.59],[.65,.93],[.95,.93],[.95,.985],[.05,.985],[.05,.93],[.35,.93]],[[.16,.49],[.85,.49],[.85,.575],[.61,.61],[.39,.61],[.16,.575]],[[.035,.68],[.075,.68],[.075,.96],[.035,.96]],[[.925,.68],[.965,.68],[.965,.96],[.925,.96]]];
for(const [i,x]of [.12,.19,.265,.335,.665,.735,.81,.88].entries())SCENES.auditorium.objects.push({id:'audience-'+i,name:'观众席 '+(i+1)+' · 坐下',x,y:.865,approach:[x,.955],activity:'seat',direction:3});
SCENES.auditorium.occluders=[{depth:.875,polygon:[[.085,.69],[.145,.69],[.16,.74],[.16,.86],[.15,.87],[.145,.80],[.09,.80],[.085,.87]]}];
Object.assign(SCENES.hill.npcs[0],{x:.82,y:.82});
