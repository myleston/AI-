const door=(id,name,x,y,kind,content)=>({id,name,door:{x,y},kind,content,x,y:y-25,w:76,h:75});
const layouts={
 main:{tile:[0,0],entry:{x:384,y:472},floor:[[336,212,431,500],[45,270,723,341]],points:[[180,280],[584,280],[384,232]]},
 jp:{tile:[1,0],entry:{x:632,y:472},floor:[[65,242,684,307],[598,205,680,500]],points:[[176,264],[392,264],[632,224]]},
 eu:{tile:[0,1],entry:{x:384,y:472},floor:[[340,222,428,500],[67,286,700,345]],points:[[184,304],[584,304],[384,240]]},
 cn:{tile:[1,1],entry:{x:384,y:472},floor:[[83,184,695,237],[83,200,184,432],[595,200,695,432],[83,388,695,434],[335,410,435,500]],points:[[144,208],[384,208],[632,208]]}
};
const contents={
 main:{style:'main',name:'主教学楼 · 中央大厅',rooms:[['101 咨询基础教室','course','case'],['102 职业探索室','sort',''],['103 产品公开课','course','product']]},
 jp:{style:'jp',name:'日企教学楼 · 樱庭走廊',rooms:[['和室一 · 咨询研修','course','case'],['和室二 · SPI 对策','course','spi'],['和室三 · 模拟面试','interview','Toyota']]},
 eu:{style:'eu',name:'外企教学楼 · 拱廊',rooms:[['West 101 · STAR 表达','course','global'],['West 102 · 咨询面试','interview','Accenture'],['West 103 · 咨询案例','course','case']]},
 cn:{style:'cn',name:'中国企业馆 · 庭院回廊',rooms:[['知新堂 · AI 产品课','course','product'],['笃行堂 · 产品面试','interview','ByteDance'],['致远堂 · 案例讨论','course','case']]},
 hall:{style:'main',name:'分院会议厅 · 接待大厅',rooms:[['分院仪式室','sort',''],['职业探索教室','course','product'],['咨询体验室','course','case']]},
 event:{style:'eu',name:'活动大讲堂 · 前厅',rooms:[['第一报告厅','lecture',''],['第二报告厅 · AI 课程','course','product'],['嘉宾研修室','course','global']]}
};
export const buildings=Object.fromEntries(Object.entries(contents).map(([id,b])=>{const l=layouts[b.style];return[id,{...b,...l,id,doors:b.rooms.map(([name,kind,content],i)=>door(id+'-'+i,name,...l.points[i],kind,content))}]}));
export function buildingFor(scene){return scene.startsWith('hallway:')?buildings[scene.slice(8)]:null}
