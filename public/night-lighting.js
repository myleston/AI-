// Light positions align with painted lamp heads / doorways, in scene coordinates.
export const SCENE_LIGHTS={campus:[[.074,.423,.080],[.361,.234,.068],[.407,.323,.065],[.505,.321,.068],[.657,.321,.068],[.353,.684,.10],[.421,.545,.065],[.586,.594,.075],[.94,.707,.095],[.575,.385,.10],[.855,.432,.10],[.065,.723,.085]],gate:[[.366,.48,.12],[.634,.48,.12],[.15,.74,.12],[.85,.74,.12]],hill:[[.16,.52,.10],[.84,.52,.10],[.36,.73,.11],[.64,.73,.11],[.5,.65,.08]],dorm:[[.35,.57,.11],[.65,.57,.11],[.5,.50,.12],[.18,.73,.10],[.82,.73,.10]]};
let mask;
export function nightLighting(c,scene,day){const lamps=SCENE_LIGHTS[scene];if(!lamps||day.darkness<=0)return;const strength=day.darkness/.76;
 if(!mask){mask=document.createElement('canvas');mask.width=960;mask.height=540}const g=mask.getContext('2d');g.clearRect(0,0,960,540);g.globalCompositeOperation='source-over';g.fillStyle=`rgba(2,5,14,${strength*.87})`;g.fillRect(0,0,960,540);
 // Remove shadow around actual lights, revealing crisp original colors instead of white fog.
 g.globalCompositeOperation='destination-out';for(const[lx,ly,r]of lamps){const x=lx*960,y=ly*540,R=r*960,light=g.createRadialGradient(x,y,2,x,y+R*.35,R);light.addColorStop(0,'rgba(0,0,0,.99)');light.addColorStop(.3,'rgba(0,0,0,.94)');light.addColorStop(.7,'rgba(0,0,0,.55)');light.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=light;g.fillRect(x-R,y-R,R*2,R*2.5)}g.globalCompositeOperation='source-over';c.drawImage(mask,0,0);
 for(const[lx,ly,r]of lamps){const x=lx*960,y=ly*540,R=r*960*.28;c.save();c.globalAlpha=strength;const halo=c.createRadialGradient(x,y,0,x,y,R);halo.addColorStop(0,'rgba(255,226,152,.8)');halo.addColorStop(.12,'rgba(255,193,75,.35)');halo.addColorStop(1,'rgba(255,180,60,0)');c.fillStyle=halo;c.fillRect(x-R,y-R,R*2,R*2);c.restore()}
}
