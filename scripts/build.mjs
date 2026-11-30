import fs from 'node:fs';
import path from 'node:path';
fs.mkdirSync('dist/server',{recursive:true});
fs.mkdirSync('dist/.openai',{recursive:true});
fs.mkdirSync('dist/drizzle',{recursive:true});
const assets={};
function collect(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory()){collect(file);continue}if(file.endsWith('.png'))continue;const ext=path.extname(file),binary=['.png','.webp','.jpg'].includes(ext);assets['/'+path.relative('public',file)]={data:fs.readFileSync(file,binary?'base64':'utf8'),binary,type:({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg'})[ext]||'application/octet-stream'};}}
collect('public');
const handler=`
export default {async fetch(request,env){try{const p=new URL(request.url).pathname;if(p.startsWith('/api/'))return await api(request,env.DB);const key=p==='/'?'/index.html':p,a=assets[key];if(!a)return new Response('Not found',{status:404});const body=a.binary?Uint8Array.from(atob(a.data),c=>c.charCodeAt(0)):a.data;return new Response(body,{headers:{'Content-Type':a.type+(a.binary?'':'; charset=utf-8'),'Cache-Control':a.binary?'public, max-age=3600':'no-cache','X-Content-Type-Options':'nosniff'}})}catch(e){console.error(e);return Response.json({error:'服务暂时不可用，请稍后重试'},{status:500})}}};`;
fs.writeFileSync('dist/server/index.js',fs.readFileSync('public/sier-lessons.js','utf8')+'\n'+fs.readFileSync('public/career-data.js','utf8')+'\n'+fs.readFileSync('worker/notifications.js','utf8')+'\n'+fs.readFileSync('worker/interviews.js','utf8').replace(/^import[^\n]+\n/,'')+'\n'+fs.readFileSync('worker/api.js','utf8').replace(/^(?:import[^\n]+\n)+/,'')+'\nconst assets='+JSON.stringify(assets)+';\n'+handler);
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
fs.copyFileSync('drizzle/0000_academy.sql','dist/drizzle/0000_academy.sql');
console.log('Built Worker with '+Object.keys(assets).length+' embedded assets');
