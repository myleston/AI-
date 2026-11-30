import{buildingFor}from'./interiors.js';
export const WORLD={w:1536,h:1024,cell:16};
export const places=[
{id:'dorm',name:'宿舍区',description:'沿北侧楼梯前往宿舍庭院与自己的房间',x:462,y:90,w:48,h:65,door:{x:456,y:88}},
{id:'hall',name:'分院会议厅',x:260,y:250,w:340,h:290,door:{x:264,y:392}},
{id:'main',name:'主教学楼',x:777,y:200,w:580,h:370,door:{x:776,y:392}},
{id:'jp',name:'日企研修室',x:1317,y:260,w:330,h:250,door:{x:1320,y:392}},
{id:'eu',name:'外企咨询学院',x:280,y:565,w:440,h:250,door:{x:280,y:712}},
{id:'cn',name:'中国企业馆',x:1280,y:560,w:430,h:270,door:{x:1288,y:712}},
{id:'event',name:'活动大讲堂',x:775,y:780,w:420,h:250,door:{x:776,y:936}}];
const rect=(x,y,a,b,c,d)=>x>=a&&x<=c&&y>=b&&y<=d;
export function walkable(x,y,scene='campus'){
 if(scene==='dorm')return rect(x,y,65,290,703,420)||rect(x,y,358,410,410,490);
 if(scene==='bedroom')return rect(x,y,245,165,478,452)||rect(x,y,65,360,695,450)||rect(x,y,250,280,690,450)||rect(x,y,358,440,410,485);
 const b=buildingFor(scene);if(b)return b.floor.some(r=>rect(x,y,...r));
 if(scene==='interview')return rect(x,y,175,260,565,455)||rect(x,y,350,430,425,488)||rect(x,y,550,375,720,437);
 if(scene!=='campus')return rect(x,y,304,252,470,491)||rect(x,y,74,276,690,301)||rect(x,y,74,377,690,400);
 if(!(rect(x,y,20,365,1516,977)||rect(x,y,438,66,488,405)||rect(x,y,1068,66,1116,405)))return false;
 // One continuous ground surface; remove actual footprints, not disconnected road slivers.
 const blocks=[[30,448,492,687],[1090,450,1505,688],[567,650,998,903],[20,752,436,977],[1123,754,1516,977]];
 if(blocks.some(r=>rect(x,y,...r)))return false;
 if(((x-768)/124)**2+((y-505)/58)**2<1)return false;
 return ![[574,630,10],[969,628,10],[530,490,11],[1012,480,11],[676,464,10],[861,465,10]].some(([a,b,r])=>(x-a)**2+(y-b)**2<r*r);
}
export function canTravel(a,b,scene='campus'){
 const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/2));
 for(let i=0;i<=n;i++)if(!walkable(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,scene))return false;
 return true;
}
export function advance(p,dx,dy,dt,speed,scene='campus'){
 const mag=Math.hypot(dx,dy);if(!mag)return {...p};const delta=Math.min(dt,.04)*speed;
 const nx=p.x+dx/mag*delta,ny=p.y+dy/mag*delta;
 let next={...p};if(canTravel(next,{x:nx,y:next.y},scene))next.x=nx;
 if(canTravel(next,{x:next.x,y:ny},scene))next.y=ny;return next;
}
export function nearest(x,y,scene='campus'){
 const w=scene==='campus'?1536:768,h=scene==='campus'?1024:512;let best=null,dist=Infinity;
 for(let yy=8;yy<h;yy+=16)for(let xx=8;xx<w;xx+=16){const d=(x-xx)**2+(y-yy)**2;if(d<dist&&walkable(xx,yy,scene)){best={x:xx,y:yy};dist=d}}
 return best;
}
export function findPath(start,end,scene='campus'){
 const s=nearest(start.x,start.y,scene),t=nearest(end.x,end.y,scene),cols=scene==='campus'?96:48;
 const key=p=>Math.floor(p.y/16)*cols+Math.floor(p.x/16), goal=key(t),queue=[s],came=new Map([[key(s),null]]),coords=new Map([[key(s),s]]);let cursor=0;
 while(cursor<queue.length){const p=queue[cursor++],k=key(p);if(k===goal){const out=[];let at=k;while(at!==null){out.push(coords.get(at));at=came.get(at)}return out.reverse()}
 for(const [dx,dy] of [[16,0],[-16,0],[0,16],[0,-16],[16,16],[-16,16],[16,-16],[-16,-16]]){const n={x:p.x+dx,y:p.y+dy},nk=key(n);if(came.has(nk)||!walkable(n.x,n.y,scene)||!walkable(p.x+dx,p.y,scene)||!walkable(p.x,p.y+dy,scene)||!canTravel(p,n,scene))continue;came.set(nk,k);coords.set(nk,n);queue.push(n)}}return [];
}
