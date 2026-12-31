const fs = require('fs');
const path = require('path');
const assets = ['TEAM','DINNER','CELEBRATION'];
const names = ['team.webp','dinner.webp','celebration.mp3'];
fs.mkdirSync('dist/assets',{recursive:true});
fs.copyFileSync('index.html','dist/index.html');
fs.writeFileSync('dist/robots.txt','User-agent: *\nDisallow: /\n');
for (let i=0;i<assets.length;i++) {
  const key = assets[i] + '_';
  const chunks=Object.keys(process.env).filter(k=>k.startsWith(key)&&/^\d+$/.test(k.slice(key.length))).sort((a,b)=>Number(a.slice(key.length))-Number(b.slice(key.length)));
  if(!chunks.length) throw new Error('Missing required asset '+assets[i]);
  const bytes=Buffer.from(chunks.map(k=>process.env[k]).join(''),'base64');
  if(bytes.length<1000) throw new Error('Invalid asset '+assets[i]);
  fs.writeFileSync(path.join('dist/assets',names[i]),bytes);
}
console.log('New Year card ready');
