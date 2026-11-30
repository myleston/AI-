import{residents}from'./daylight.js';
import {PEOPLE} from './world-objects.js';
import {findPath,nearest,canTravel} from './navigation.js';
import {buildingFor} from './interiors.js';
const stop=(x,y,activity,duration,line,pose='idle')=>({x,y,activity,duration,line,pose});
export const CAMPUS_PLANS=[
[stop(1256,420,'准备咨询课',8,'先把问题定义清楚。'),stop(1000,590,'检查课程笔记',12,'这个案例，还可以多问一句。','read'),stop(800,400,'巡视教学楼',6,'该去看看新同学了。')],
[stop(300,712,'等待课后交流',9,'一个好故事，需要具体的行动。'),stop(616,605,'长椅休息',12,'休息一下，再想想案例。','sit'),stop(650,420,'散步思考',6,'今天会听到怎样的经历呢？')],
[stop(1288,712,'准备产品课',10,'先找用户的问题，再谈功能。'),stop(1048,740,'查看活动布告',12,'新课和沙龙都排好了。'),stop(920,590,'整理教学案例',9,'验证假设，比堆功能更重要。','read')],
[stop(1160,420,'前往 SPI 练习',6,'先把条件列出来。'),stop(1050,590,'复习推理题',14,'这道题不能漏掉第二个条件。','read'),stop(1336,712,'课间散步',8,'练完一题，稍微走一走。')],
[stop(584,590,'整理项目经历',12,'这次要把个人贡献讲清楚。','read'),stop(360,712,'等候同学',8,'有人一起练习案例吗？'),stop(520,420,'前往下一堂课',7,'带着一个问题去上课。')],
[stop(1048,720,'查看校园活动',10,'记得把说明会加入日历。'),stop(1040,936,'休息看风景',12,'这里的秋天真好看。'),stop(1080,420,'寻找下一堂课',8,'今天去听听新的方向吧。')],
[stop(280,712,'准备咨询面试',9,'用一个真实项目练习表达。'),stop(520,748,'复盘练习记录',13,'数据来源也要交代清楚。','read'),stop(800,420,'与同学交流',8,'你最近在准备哪类岗位？')],
[stop(500,420,'迎接新学员',12,'欢迎！有问题可以来问我。'),stop(1040,720,'检查布告栏',9,'今天的活动通知已更新。'),stop(520,920,'巡查校园入口',10,'走近教室门口，按 E 就能进入。')]
];
export function createNpcWorld(scene){const hall=buildingFor(scene);let specs;
 if(scene==='bedroom')specs=[];
 else if(scene==='dorm')specs=[3,4,5,6].map((row,i)=>({row,plan:[stop(200+i*112,312,'宿舍庭院休息',14,'今天辛苦了，明天一起上课吧。'),stop(200+i*112,398,'晚间散步',12,'回房间前，再吹一会儿晚风。')]}));
 else if(scene==='campus')specs=PEOPLE.map((p,row)=>({row,plan:CAMPUS_PLANS[row]}));
 else if(hall){const a=hall.doors[0].door,b=hall.doors[1].door,c=hall.entry;specs=[{row:7,plan:[stop(a.x,a.y,'教室门口接待',8,'需要帮你找教室吗？'),stop(c.x,c.y-35,'巡查大厅',8,'预约活动后，可以在日历查看。'),stop(b.x,b.y,'整理课程安排',10,'今天的教室都准备好了。','read')]}]}
 else if(scene==='interview')specs=[{row:1,fixed:true,anchor:{x:384,y:163},plan:[stop(392,280,'等候面试学员',12,'别紧张，先慢慢梳理你的经历。','sit'),stop(392,280,'查看面试提纲',12,'记得解释你本人采取的行动。','sit')]}];
 else {const row=scene==='jp'?0:scene==='cn'?2:1;specs=[{row,plan:[stop(392,280,'讲台答疑',10,'有问题可以直接来问我。'),stop(392,345,'巡视课堂',7,'思考时，也可以先记下关键词。'),stop(392,280,'准备教学材料',12,'下一段案例很有意思。','read')]}]}
 const actors=specs.map((s,i)=>{const first=nearest(s.plan[0].x,s.plan[0].y,scene);return {...s,id:scene+'-npc-'+s.row,name:PEOPLE[s.row].name,x:first.x,y:first.y,dir:0,index:0,wait:i===0?1:2+i*.6,route:[],moving:false,distance:0,frame:0,elapsed:0,activity:s.plan[0].activity,pose:s.plan[0].pose,held:false,bubble:null,nextSpeech:2+i*3.4,visited:new Set([0])}});
 return {scene,actors,clock:0};
}
export function tickNpcs(world,dt,day=null){dt=Math.min(Math.max(dt,0),.05);world.clock+=dt;
 for(const a of world.actors){
 if(day&&world.scene==='campus'&&a.row>=3&&a.row<=6&&!a.held){if(day.night&&!a.returning){a.dayPlan=a.plan;a.plan=[stop(456,88,'返回宿舍',9999,'天黑了，沿楼梯回宿舍休息。')];a.index=0;a.wait=0;a.route=findPath(a,a.plan[0],world.scene).slice(1);a.returning=true;a.activity='返回宿舍';a.pose='idle';}else if(!day.night&&a.returning){a.plan=a.dayPlan;a.index=0;a.wait=.1;a.route=[];a.returning=false;a.hidden=false;residents.delete(a.row)}if(a.returning&&!a.route.length){a.hidden=true;residents.add(a.row)}}
 if(world.scene==='dorm'){a.hidden=!residents.has(a.row);if(a.hidden){a.moving=false;a.frame=0;continue}}
 if(a.hidden){a.moving=false;a.frame=0;a.bubble=null;continue}a.elapsed+=dt;a.moving=false;if(a.bubble&&a.bubble.until<world.clock)a.bubble=null;if(a.held){a.frame=0;continue}
 if(a.wait>0){a.wait-=dt;a.frame=0;if(a.wait<=0){a.index=(a.index+1)%a.plan.length;const goal=a.plan[a.index];a.route=findPath(a,goal,world.scene).slice(1);a.activity='前往：'+goal.activity;a.pose='idle';if(a.fixed)a.route=[];if(!a.route.length){a.wait=goal.duration;a.activity=goal.activity;a.pose=goal.pose;a.visited.add(a.index)}}}
 else if(a.route.length){const origin={x:a.x,y:a.y};let remaining=(world.scene==='campus'?58:40)*dt;let moved=0;while(remaining>0&&a.route.length){const next=a.route[0],dx=next.x-a.x,dy=next.y-a.y,d=Math.hypot(dx,dy);if(d<.001){a.route.shift();continue}const amount=Math.min(d,remaining),p={x:a.x+dx/d*amount,y:a.y+dy/d*amount};if(!canTravel(a,p,world.scene)){a.route=findPath(a,a.plan[a.index],world.scene).slice(1);break}a.dir=Math.abs(dx)>Math.abs(dy)?dx<0?1:2:dy<0?3:0;a.x=p.x;a.y=p.y;moved+=amount;remaining-=amount;if(amount>=d-.001)a.route.shift()}
 a.moving=moved>.001;if(a.moving){const dx=a.x-origin.x,dy=a.y-origin.y;a.dir=Math.abs(dx)>Math.abs(dy)?dx<0?1:2:dy<0?3:0}a.distance+=moved;a.frame=a.moving?Math.floor(a.distance/12)%2:0;
 if(!a.route.length){const goal=a.plan[a.index];a.wait=goal.duration;a.activity=goal.activity;a.pose=goal.pose;a.visited.add(a.index);a.moving=false;a.frame=0}}
 if(world.clock>=a.nextSpeech&&world.actors.filter(n=>n.bubble).length<2){const goal=a.plan[a.index];a.bubble={text:a.moving?'去'+goal.activity.replace(/^前往：/,'')+'。':goal.line,until:world.clock+4};a.nextSpeech=world.clock+18+(a.row*7)%17}
 }
}
export function npcObject(a){const anchor=a.fixed?a.anchor:a;return{id:a.id,name:a.name,kind:'npc',person:a.row,x:anchor.x,y:anchor.y,door:{x:a.x,y:a.y},activity:a.activity,actor:a,text:PEOPLE[a.row].text,plan:a.plan.map(p=>p.activity)}}
export function holdNpc(a,player){a.held=true;a.moving=false;a.frame=0;const dx=player.x-a.x,dy=player.y-a.y;a.dir=Math.abs(dx)>Math.abs(dy)?dx<0?1:2:dy<0?3:0}
export function releaseNpcs(world){world.actors.forEach(a=>a.held=false)}
export const TOPICS=[['now','你现在在做什么？'],['advice','有什么准备建议？'],['plan','今天有什么安排？']];
export function npcReply(o,topic){const p=PEOPLE[o.person];if(topic==='now')return `我现在${o.activity||'正在学园里交流'}。${p.text}`;if(topic==='plan')return `接下来我会按这个顺序活动：${(o.plan||['答疑','准备资料','课间休息']).join(' → ')}。忙完一轮后，还会再回到这里。`;return [p.text,'选一个具体经历，说明你本人采取的行动，再解释结果如何验证。','不确定方向时，先上一堂短课，再用一次练习看看自己还缺什么。'][o.person%3]}
