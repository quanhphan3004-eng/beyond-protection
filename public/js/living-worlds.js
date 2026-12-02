// Living Worlds: original decorative SVG scenery. No academic copy or photos modified.
(() => {
  const themes = {
    home: ['#afc9dd','#f7ddae','#92b2ae','#66978c','mountain'],
    journey: ['#edc99b','#fff0c1','#c5b18e','#93ab8c','dawn'],
    framework: ['#b8d8d4','#e7f1ce','#91bfb0','#6ca599','rain'],
    safety: ['#9ccce4','#fff0bd','#6aaecb','#428fb6','ocean'],
    health: ['#e7b6d2','#ffedc1','#bd9db9','#ad7fa7','garden'],
    nutrition: ['#c8dca2','#fff0a9','#a5c47b','#7ba56b','orchard'],
    lab: ['#c5b4e6','#f5d7f3','#a39ac9','#8274b5','twilight'],
    reflection: ['#e6af8f','#fff0b3','#c2a28d','#a68c9c','sunset'],
    evidence: ['#afcfca','#f7ebc9','#92b6ae','#7ba598','valley'],
    images: ['#c1cee3','#f8e0bd','#a3b6c8','#95adab','garden']
  };
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const rng=(i,k=0)=>((Math.sin((i+1)*127.1+(k+1)*311.7)*43758.5453)%1+1)%1;
  const style=(i,d)=>'style="--duration:'+d+'s;--delay:'+(-rng(i,7)*d).toFixed(2)+'s"';
  const group=(cls,inner)=>'<g class="'+cls+'">'+inner+'</g>';
  const place=(x,y,inner,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+inner+'</g>';
  const cloud=(x,y,s,alpha)=>place(x,y,'<g class="world-cloud" '+style(x,24+x%11)+' opacity="'+alpha+'"><path d="M-150 17C-160-12-118-28-79-23C-76-54-21-68 19-39C55-70 110-43 113-19C157-25 186-6 171 17C160 32-124 40-150 17Z" fill="#fffefa"/></g>',s);
  const birds=(x,y,s,i)=>place(x,y,'<g class="world-bird-travel" '+style(i,19+i*3)+'><g class="world-wing"><path d="M-25 4Q-12-10 0 3Q12-10 25 4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></g>'+place(-45,16,'<g class="world-wing" style="animation-delay:-.5s"><path d="M-17 3Q-8-8 0 2Q8-8 17 3" fill="none" stroke="currentColor" stroke-width="2"/></g>')+place(35,-20,'<g class="world-wing" style="animation-delay:-.2s"><path d="M-14 3Q-7-7 0 2Q7-7 14 3" fill="none" stroke="currentColor" stroke-width="2"/></g>')+'</g>',s);
  const petal=(i,c)=>place(i%2?1300+rng(i,1)*115:25+rng(i,1)*115,60+rng(i,2)*670,'<g class="world-petal" '+style(i,9+rng(i,3)*9)+'><path d="M0-11Q14-9 7 5Q-2 17-7 5Q-12-3 0-11Z" fill="'+c+'"/><path d="M0-8Q-1 2 0 8" stroke="#fff9ed" stroke-opacity=".65" fill="none"/></g>',.55+rng(i,4)*.55);
  const butterfly=(x,y,c,i)=>place(x,y,'<g class="world-butterfly" '+style(i,12+i*2)+'><g class="world-flap"><path d="M0 2C-33-31-46-2-18 12C-40 36-7 31 0 12C7 31 40 36 18 12C46-2 33-31 0 2Z" fill="'+c+'" stroke="#fff7e9" stroke-width="1.2"/><path d="M-2 0L2 16" stroke="#74667d" stroke-width="2"/></g></g>',.65);
  const grass=(i,c)=>place(i%2?1380+rng(i,1)*85:-20+rng(i,1)*100,805,'<g class="world-grass" '+style(i,4+rng(i,3)*4)+'><path d="M0 0Q-28-90-44-118Q-5-95 0 0M0 0Q-8-105 12-145Q29-82 0 0M0 0Q20-65 53-83Q20-14 0 0" fill="'+c+'"/></g>',.7+rng(i,2)*.9);
  const flower=(i,c)=>place(i%2?1320+rng(i,1)*125:10+rng(i,1)*125,800,'<g class="world-grass" '+style(i,4+rng(i,3)*3)+'><path d="M0 0Q-12-70 3-122" stroke="#729c79" stroke-width="4" fill="none"/><path d="M0-38Q-41-65-38-39Q-15-24 0-38M0-70Q30-98 36-77Q15-57 0-70" fill="#8db58a"/><g transform="translate(3 -123)">'+seq(5,j=>'<ellipse cx="0" cy="-12" rx="9" ry="15" fill="'+c+'" transform="rotate('+j*72+')"/>')+'<circle r="7" fill="#f4ca76"/></g></g>',.6+rng(i,2)*.8);
  const glow=(i,c)=>place(i%2?1290+rng(i,1)*140:15+rng(i,1)*140,45+rng(i,2)*720,'<g class="world-firefly" '+style(i,5+rng(i,3)*7)+'><circle r="13" fill="'+c+'" opacity=".17"/><circle r="4" fill="'+c+'"/><circle r="1.5" fill="#fffef6"/></g>',.55+rng(i,4)*.8);
  const waves=(c)=>seq(4,i=>'<g class="world-wave" '+style(i,7+i*2)+'><path d="M-220 '+(480+i*82)+'Q-40 '+(425+i*82)+' 140 '+(480+i*82)+'T500 '+(480+i*82)+'T860 '+(480+i*82)+'T1220 '+(480+i*82)+'T1580 '+(480+i*82)+'T1940 '+(480+i*82)+'V940H-220Z" fill="'+c+'" opacity="'+(.17+i*.075)+'"/><path d="M-220 '+(478+i*82)+'Q-40 '+(423+i*82)+' 140 '+(478+i*82)+'T500 '+(478+i*82)+'T860 '+(478+i*82)+'T1220 '+(478+i*82)+'T1580 '+(478+i*82)+'T1940 '+(478+i*82)+'" stroke="#fffff7" stroke-opacity=".69" stroke-width="'+(2+i)+'" fill="none"/></g>');
  const hills=(far,near)=>group('world-depth-far','<path d="M-70 530L125 340 240 420 440 250 635 460 785 325 960 470 1180 278 1500 450V900H-70Z" fill="'+far+'" opacity=".43"/><path d="M-60 625Q140 410 330 550T710 535T1090 490T1510 510V900H-60Z" fill="'+far+'" opacity=".52"/>')+group('world-depth-near','<path d="M-100 635Q110 512 275 650T630 665T1000 585T1540 595V930H-100Z" fill="'+near+'" opacity=".47"/><path d="M-100 747Q160 655 350 760T700 740T1100 705T1540 722V930H-100Z" fill="'+near+'" opacity=".52"/>');
  const tree=(x,y,s,c,i)=>place(x,y,'<g class="world-grass" '+style(i,6+i)+'><path d="M0 0Q-7-72 0-182M0-68L-52-129M0-91L51-146" stroke="#9b8367" stroke-width="10" stroke-linecap="round" fill="none"/><g fill="'+c+'"><ellipse cx="-37" cy="-149" rx="48" ry="58"/><ellipse cx="18" cy="-177" rx="53" ry="66"/><ellipse cx="60" cy="-138" rx="48" ry="52"/><ellipse cx="4" cy="-111" rx="52" ry="40"/></g>'+seq(6,j=>'<circle cx="'+(-40+rng(j,i)*106)+'" cy="'+(-195+rng(j,i+4)*89)+'" r="7" fill="#e9bc75" opacity=".82"/>')+'</g>',s);
  const scenes = [];
  document.querySelectorAll('main>section').forEach(sec=>{
    const t=themes[sec.id]; if(!t)return;
    const [sky,light,far,near,kind]=t;
    const key='world-'+sec.id;
    const side=kind==='ocean'?'#4e819f':kind==='sunset'?'#967c7c':'#668c84';
    let art='';
    if(kind==='ocean'){
      art=group('world-depth-far','<path d="M0 440Q320 390 720 445T1440 440V900H0Z" fill="'+far+'" opacity=".28"/>')+waves(near)
        +seq(18,i=>place(i%2?1285+rng(i,1)*145:20+rng(i,1)*145,490+rng(i,2)*295,'<path class="world-shimmer" '+style(i,3+rng(i,3)*5)+' d="M-12 0H12" stroke="#fff9dc" stroke-width="2.5" stroke-linecap="round"/>'))
        +birds(180,135,.85,1)+birds(1200,245,.66,2);
    } else {
      art=hills(far,near);
      if(kind==='garden'){
        art+=seq(10,i=>flower(i,['#d995bb','#edb8cd','#b89fd1'][i%3]))+seq(16,i=>petal(i,['#e4a5c5','#f0c2d5','#c8a9d9'][i%3]))+butterfly(75,300,'#c98fbc',1)+butterfly(1350,390,'#d2a0cd',2);
      }else if(kind==='orchard'){
        art+=tree(20,820,1.55,'#94b779',1)+tree(1420,820,1.6,'#8db172',2)+seq(13,i=>petal(i,['#8eaf6d','#bfd38c','#d9c47c'][i%3]))+butterfly(1330,240,'#e4bb68',1);
      }else if(kind==='rain'){
        art+=seq(24,i=>place(i%2?1290+rng(i,1)*150:15+rng(i,1)*150,80+rng(i,2)*720,'<path class="world-rain" '+style(i,1.8+rng(i,3)*1.2)+' d="M0 0l-13 40" stroke="#76b0bc" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>'))+seq(8,i=>flower(i,'#efd38d'));
      }else if(kind==='twilight'){
        art+=seq(20,i=>glow(i,i%2?'#fff0b4':'#f2c8ee'));
      }else{
        art+=birds(130,150,.85,1)+birds(1220,220,.65,2)+seq(8,i=>grass(i,near));
        if(kind==='sunset')art+=seq(12,i=>glow(i,'#ffe6a6'));
        if(kind==='valley')art+=seq(9,i=>petal(i,'#9bc2af'));
      }
    }
    const moon=kind==='twilight';
    const sunY=kind==='sunset'?340:140;
    const frame=document.createElement('div');
    frame.className='living-world';frame.dataset.world=kind;frame.setAttribute('aria-hidden','true');
    frame.innerHTML='<div class="world-atmosphere"></div><svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" focusable="false" xmlns="http://www.w3.org/2000/svg" style="color:'+side+'"><defs><radialGradient id="'+key+'-halo"><stop stop-color="'+light+'" stop-opacity=".92"/><stop offset=".42" stop-color="'+light+'" stop-opacity=".38"/><stop offset="1" stop-color="'+light+'" stop-opacity="0"/></radialGradient><linearGradient id="'+key+'-ray" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff6d5" stop-opacity=".5"/><stop offset="1" stop-color="#fff6d5" stop-opacity="0"/></linearGradient></defs>'
    +group('world-depth-sky','<circle class="world-halo" cx="1200" cy="'+sunY+'" r="310" fill="url(#'+key+'-halo)"/><circle cx="1200" cy="'+sunY+'" r="'+(moon?40:61)+'" fill="'+light+'" opacity=".78"/>'+ (moon?'<circle cx="1217" cy="'+(sunY-14)+'" r="39" fill="'+sky+'" opacity=".92"/>':'<g class="world-rays" fill="url(#'+key+'-ray)"><path d="M1160 90 680 780 900 780 1200 90ZM1210 90 1000 800 1160 800 1230 90ZM1250 90 1310 780 1440 780 1270 90Z"/></g>')+cloud(160,115,1.1,.55)+cloud(1130,260,.85,.5))
    +art+'</svg><div class="world-mist"></div>';
    sec.prepend(frame);scenes.push({sec,frame});
  });
  let queued=false;
  const calm=()=>reduce.matches||document.body.classList.contains('reading-mode')||document.body.classList.contains('motion-paused')||document.hidden;
  function update(){
    queued=false;
    const head=document.querySelector('header')?.getBoundingClientRect().bottom||0;
    const height=Math.max(240,innerHeight-head);
    scenes.forEach(({sec,frame})=>{
      const r=sec.getBoundingClientRect();
      const visible=r.bottom>head&&r.top<innerHeight;
      frame.classList.toggle('world-visible',visible);
      if(!visible)return;
      const h=Math.min(height,r.height);
      const y=clamp(head-r.top,0,Math.max(0,r.height-h));
      const p=clamp((head-r.top)/Math.max(1,r.height),-.2,1);
      frame.style.setProperty('--world-height',h+'px');
      frame.style.setProperty('--world-y',y+'px');
      if(!calm()){
        frame.style.setProperty('--world-far',(-p*25)+'px');
        frame.style.setProperty('--world-near',(-p*72)+'px');
        frame.style.setProperty('--world-sky',(-p*12)+'px');
      }
    });
  }
  const queue=()=>{if(!queued){queued=true;requestAnimationFrame(update)}};
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);
  document.addEventListener('visibilitychange',queue);reduce.addEventListener?.('change',queue);
  new ResizeObserver(queue).observe(document.querySelector('main'));
  new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['class']});
  document.querySelectorAll('#lab [data-choice]').forEach(b=>b.addEventListener('click',()=>{
    const lab=document.querySelector('#lab .living-world');
    if(lab)lab.dataset.response=b.dataset.choice==='2'?'considered':'review';
  }));
  document.querySelectorAll('#lab [data-case]').forEach(b=>b.addEventListener('click',()=>{
    const lab=document.querySelector('#lab .living-world');if(lab)delete lab.dataset.response;
  }));
  queue();
})();
