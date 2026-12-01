
const qs=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav=qa('.nav a'); const select=qs('.mobile-menu');
const showAge=(section,n)=>{qa('[data-age-panel]',section).forEach(c=>c.hidden=n!==3&&+c.dataset.agePanel!==n);qa('[data-age]',section).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.age===n)));qs('.activity-grid',section).classList.toggle('filtered',n!==3);};
function showCase(n){qa('[data-case-panel]').forEach(c=>c.hidden=+c.dataset.casePanel!==n);qa('[data-case]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.case===n)));}
showCase(0);
let reading=false;function setReading(v){reading=v;document.body.classList.toggle('reading-mode',v);qa('.reading-toggle').forEach(b=>{b.innerHTML=v?'Immersive view <span>↗</span>':'Academic reading <span>↗</span>';b.setAttribute('aria-pressed',String(v))});qa('.learning').forEach(c=>showAge(c,3));qa('[data-case-panel]').forEach(c=>{c.hidden=false;qs('details',c).open=true});if(!v)showCase(0);}
qa('.reading-toggle').forEach(b=>b.addEventListener('click',()=>{setReading(!reading);if(reading)qs('#framework').scrollIntoView({behavior:prefersReduced?'auto':'smooth'});else qs('#home').scrollIntoView({behavior:prefersReduced?'auto':'smooth'})}));
select.addEventListener('change',()=>{if(reading&&select.value==='journey')setReading(false);location.hash=select.value});
qa('[data-age]').forEach(b=>b.addEventListener('click',()=>showAge(b.closest('.learning'),+b.dataset.age)));
qa('[data-case]').forEach(b=>b.addEventListener('click',()=>showCase(+b.dataset.case)));
qa('[data-open-case]').forEach(b=>b.addEventListener('click',()=>{if(!reading)showCase(+b.dataset.openCase)}));
qa('[data-choice]').forEach(b=>b.addEventListener('click',()=>{const card=b.closest('.case-card');qa('[data-choice]',card).forEach(c=>c.setAttribute('aria-pressed',String(c===b)));qs('.feedback',card).textContent=b.dataset.feedback;qs('details',card).open=true;}));
qa('[data-lens]').forEach(b=>b.addEventListener('click',()=>{qa('[data-lens]').forEach(c=>c.setAttribute('aria-pressed',String(c===b)));qs('#lens-description').textContent=b.dataset.desc;}));
qa('.flip').forEach(b=>b.addEventListener('click',()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(v));qs('strong',b).textContent=v?b.dataset.back:b.dataset.front;qs('.eyebrow',b).textContent=v?'CRITICAL LENS':'VISIBLE OUTCOME';qs('small',b).textContent=v?'Return to visible outcome ↻':'Reveal critical lens ↻'}));
const search=qs('#ref-search');search.addEventListener('input',()=>{let v=search.value.trim().toLowerCase(),n=0;qa('.reference').forEach(r=>{r.hidden=!r.dataset.ref.includes(v);if(!r.hidden)n++});qs('#ref-count').textContent=`Showing ${n} of ${qa('.reference').length} references`});
const dialog=qs('.image-dialog');qa('.image-open').forEach(b=>b.addEventListener('click',()=>{const im=qs('img',b);qs('img',dialog).src=im.src;qs('img',dialog).alt=im.alt;qs('.dialog-title',dialog).textContent=im.alt;qs('.dialog-credit',dialog).innerHTML=b.closest('figure').querySelector('figcaption').innerHTML;dialog.showModal()}));qs('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const topButton=qs('.top-button');topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:prefersReduced?'auto':'smooth'}));
function scrollUpdate(){const h=document.documentElement.scrollHeight-innerHeight;qs('.progress i').style.width=(h>0?100*scrollY/h:0)+'%';topButton.classList.toggle('show',scrollY>600);let active='home';qa('main>section').forEach(s=>{if(s.getBoundingClientRect().height>0&&s.getBoundingClientRect().top<innerHeight*.35)active=s.id});nav.forEach(a=>{let on=a.hash==='#'+active;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});if([...select.options].some(o=>o.value===active))select.value=active;}
addEventListener('scroll',scrollUpdate,{passive:true});addEventListener('resize',scrollUpdate);scrollUpdate();
qa('.nav a').forEach(a=>a.addEventListener('click',()=>{if(reading&&a.hash==='#journey')setReading(false)}));

// Cinematic scene transitions, without changing content or navigation.
(()=>{
 const scenes=[...document.querySelectorAll('main>section')];
 scenes.forEach(s=>{
  if(s.id!=='home'){const wash=document.createElement('div');wash.className='scene-wash';wash.setAttribute('aria-hidden','true');wash.innerHTML='<i></i><i></i>';s.prepend(wash);}
  const edge=document.createElement('div');edge.className='scene-edge';edge.setAttribute('aria-hidden','true');edge.innerHTML='<svg viewBox="0 0 1440 66" preserveAspectRatio="none" focusable="false"><path d="M0 28 C230 58 335 4 565 29 S920 56 1110 21 S1320 7 1440 28 V66 H0Z" fill="currentColor" opacity=".55"/><path d="M0 43 C245 12 364 61 610 43 S920 14 1120 42 S1330 46 1440 35 V66 H0Z" fill="currentColor"/></svg>';s.append(edge);
 });
 const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting&&!document.body.classList.contains('reading-mode')){e.target.classList.add('scene-enter');io.unobserve(e.target)}})},{threshold:.22});
 document.querySelectorAll('.chapter-head,.research-stat').forEach(el=>io.observe(el));
 let scheduled=false;function paintProgress(){scheduled=false;let current=scenes[0];scenes.forEach(s=>{if(s.offsetHeight&&s.getBoundingClientRect().top<innerHeight*.35)current=s});document.documentElement.style.setProperty('--scene-progress',getComputedStyle(current).getPropertyValue('--accent').trim()||'#438c7a')}
 addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(paintProgress)}},{passive:true});paintProgress();
 document.querySelectorAll('[data-age],[data-case]').forEach(b=>b.addEventListener('click',()=>{const parent=b.closest('.learning')||document.querySelector('.cases');parent?.querySelectorAll('.activity-card:not([hidden]),.case-card:not([hidden])').forEach(c=>{c.classList.remove('scene-switch');void c.offsetWidth;c.classList.add('scene-switch')})}));
})();


;

(()=>{
const head=document.querySelector('header'), slider=document.querySelector('.nav-slider'), nav=document.querySelector('.nav'), toggle=document.querySelector('.motion-control');
const colors={home:['#246b60','#e1eee7'],journey:['#8c5a36','#f1e3d1'],framework:['#266e62','#dbede4'],safety:['#245d86','#d4e9f8'],health:['#86456d','#f5deea'],nutrition:['#436c3a','#e0edcb'],lab:['#69518c','#e9e0f7'],reflection:['#93633e','#f2e2cf'],evidence:['#326a62','#dbece5'],images:['#326a62','#e5eee2']};
const mq=matchMedia('(prefers-reduced-motion: reduce)');let paused=mq.matches;let scheduled=false;
const photos=[...document.querySelectorAll('.hero-photo img,.wide-photo img,.journey-card img,.case-visual img')].filter(im=>!im.closest('figure')||!im.closest('figure').textContent.match(/infographic|poster|diagram/i));
photos.forEach(im=>im.classList.add('photo-glide'));
const setMotion=v=>{paused=v;document.body.classList.toggle('motion-paused',v);toggle.setAttribute('aria-pressed',String(v));toggle.setAttribute('aria-label',v?'Enable decorative motion':'Pause decorative motion');toggle.title=v?'Enable decorative motion':'Pause decorative motion';toggle.querySelector('span').textContent=v?'Enable motion':'Pause motion';};setMotion(paused);toggle.addEventListener('click',()=>{setMotion(!paused);update()});
const sceneObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('in-view',e.isIntersecting)),{rootMargin:'100px 0px'});document.querySelectorAll('.landscape-scene').forEach(x=>sceneObserver.observe(x));
const enter=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){if(!paused&&!document.body.classList.contains('reading-mode'))e.target.classList.add('photo-arrive');enter.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll('.wide-photo,.journey-card,.hero-photo,.case-visual').forEach(x=>enter.observe(x));
function update(){scheduled=false;head.classList.toggle('compact',scrollY>80);const active=nav.querySelector('a.active');if(active){const c=colors[active.hash.slice(1)]||colors.home;document.documentElement.style.setProperty('--nav-ink',c[0]);document.documentElement.style.setProperty('--nav-pale',c[1]);slider.style.width=active.offsetWidth+'px';slider.style.transform=`translateX(${active.offsetLeft}px)`;} const progress=document.querySelector('.progress');if(progress)progress.style.top=(head.getBoundingClientRect().bottom+3)+'px';if(!paused&&!document.body.classList.contains('reading-mode'))photos.forEach(im=>{let r=im.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){let offset=Math.max(-5,Math.min(5,(innerHeight/2-(r.top+r.height/2))/innerHeight*12));im.style.setProperty('--photo-y',offset.toFixed(2)+'px')}});}
function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);nav.addEventListener('click',()=>requestAnimationFrame(update));document.querySelectorAll('.reading-toggle').forEach(x=>x.addEventListener('click',queue));new ResizeObserver(queue).observe(head);queue();
})();

;

(()=>{
 const $=(sel,root=document)=>root.querySelector(sel), $$=(sel,root=document)=>[...root.querySelectorAll(sel)];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const NS='http://www.w3.org/2000/svg';
 function svgEl(tag,attrs){let e=document.createElementNS(NS,tag);for(let [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;}
 // Place cloud wisps on the actual scenery, not over the prose cards.
 $$('.landscape-scene svg').forEach((svg,i)=>{
   const mist=svgEl('g',{'class':'moving-mist','opacity':'.67'});
   const fill=i===4?'#fff3f5':'#fffdf6';
   for(const [x,y,w,h] of [[1000,83,140,23],[1085,72,95,25],[1180,88,100,18]])mist.append(svgEl('ellipse',{cx:x,cy:y,rx:w,ry:h,fill:fill}));
   const last=svg.lastElementChild;svg.insertBefore(mist,last);
   if(svg.closest('.scene-garden')){
     // Larger delicate blossoms near the margins, above the fade zone.
     [[45,355,.83],[1392,328,1],[1352,390,.66]].forEach(([x,y,scale],j)=>{
       const outer=svgEl('g',{transform:`translate(${x} ${y}) scale(${scale})`,opacity:'.78'});
       const plant=svgEl('g',{'class':'edge-breeze',style:`animation-delay:${-j*1.1}s`});
       plant.append(svgEl('path',{d:'M0 160 Q-13 92 0 15',fill:'none',stroke:'#80a38a','stroke-width':'5','stroke-linecap':'round'}));
       plant.append(svgEl('path',{d:'M-4 105 Q-49 62 -52 87 Q-30 109 -4 105M-2 78 Q45 40 45 68 Q25 85 -2 78',fill:'#95b49c'}));
       for(let a=0;a<5;a++){const r=a*Math.PI*2/5;plant.append(svgEl('ellipse',{cx:Math.sin(r)*19,cy:15+Math.cos(r)*19,rx:16,ry:21,fill:j%2?'#e0a4c2':'#e8b9cc',transform:`rotate(${a*72} ${Math.sin(r)*19} ${15+Math.cos(r)*19})`}));}
       plant.append(svgEl('circle',{cx:0,cy:15,r:10,fill:'#f3d59d'}));outer.append(plant);svg.insertBefore(outer,last);
     });
   }
 });
 const sources={}; $$('#images figure').forEach(f=>{let b=$('.image-open',f), im=$('img',f);if(b&&im)sources[b.dataset.img]={src:im.src,alt:im.alt,caption:f.querySelector('figcaption').innerHTML,credit:f.querySelector('figcaption a')?.textContent.replace(' ↗','').split(' · ')[0]||''}});
 const carousels=[];
 function makeFrame(frame,ids,original){
   const originalImg=$('img',frame); if(!originalImg||ids.some(id=>!sources[id]))return null;
   frame.classList.add('slide-frame'); originalImg.classList.remove('photo-glide'); originalImg.classList.add('slide-layer','is-active'); originalImg.removeAttribute('style');
   const slides=ids.map((id,i)=>{
      let im=i===0?originalImg:document.createElement('img'); im.src=sources[id].src;im.alt=sources[id].alt;im.classList.add('slide-layer');im.classList.toggle('is-active',i===0);im.setAttribute('aria-hidden',String(i!==0));if(i>0)frame.append(im);return im;
   });
   return {frame,ids,slides,show(n){slides.forEach((im,i)=>{let was=im.classList.contains('is-active');im.classList.toggle('is-leaving',was&&i!==n);im.classList.toggle('is-active',i===n);im.setAttribute('aria-hidden',String(i!==n));});}};
 }
 function controls(host,count,show){
   const el=document.createElement('div');el.className='slideshow-tools';el.setAttribute('role','group');el.setAttribute('aria-label','Photo slideshow');
   const prev=document.createElement('button');prev.className='slide-arrow';prev.type='button';prev.textContent='‹';prev.setAttribute('aria-label','Previous photograph');el.append(prev);
   const dots=[];for(let i=0;i<count;i++){let b=document.createElement('button');b.type='button';b.className='slide-dot';b.setAttribute('aria-label',`Show photograph ${i+1}`);b.addEventListener('click',()=>select(i));dots.push(b);el.append(b);}
   const next=document.createElement('button');next.className='slide-arrow';next.type='button';next.textContent='›';next.setAttribute('aria-label','Next photograph');el.append(next);
   const status=document.createElement('span');status.className='slide-status';el.append(status);host.append(el);
   let n=0,last=performance.now(),hover=false,focused=false,visible=false;
   function select(i){n=(i+count)%count;last=performance.now();show(n);dots.forEach((b,k)=>{b.classList.toggle('is-active',k===n);b.setAttribute('aria-pressed',String(k===n))});status.textContent=`${n+1} / ${count}`;}
   prev.onclick=()=>select(n-1);next.onclick=()=>select(n+1);
   // Pause while interacting, to keep images easy to inspect and credit.
   host.addEventListener('mouseenter',()=>hover=true);host.addEventListener('mouseleave',()=>{hover=false;last=performance.now()});host.addEventListener('focusin',()=>focused=true);host.addEventListener('focusout',e=>{if(!host.contains(e.relatedTarget)){focused=false;last=performance.now()}});
   new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=performance.now()},{threshold:.15}).observe(host);
   select(0);carousels.push(()=>{if(visible&&!hover&&!focused&&!document.hidden&&!reduced.matches&&!document.body.classList.contains('motion-paused')&&!document.body.classList.contains('reading-mode')&&performance.now()-last>=5000)select(n+1)});
 }
 const hero=$('.hero-collage');
 if(hero){const a=makeFrame($('.hero-photo.one',hero),['9223','9218','9210']);const b=makeFrame($('.hero-photo.two',hero),['9221','9210','9223']);if(a&&b)controls(hero,3,n=>{a.show(n);b.show(n);$('.hero-credit',hero).textContent='Photography: '+sources[a.ids[n]].credit+' · '+sources[b.ids[n]].credit;});}
 function chapterGallery(selector,ids){const fig=$(selector);if(!fig)return;const frame=$('.image-open',fig);const cap=$('figcaption',fig);const f=makeFrame(frame,ids);if(!f)return;
   controls(fig,ids.length,n=>{f.show(n);cap.innerHTML=sources[ids[n]].caption;frame.setAttribute('aria-label','Enlarge '+sources[ids[n]].alt);frame.dataset.img=ids[n]});
   // Original handler reads the first image. Override with the currently visible source, keeping the same modal and credit.
   frame.addEventListener('click',e=>{e.stopImmediatePropagation();const d=$('.image-dialog'), im=$('.slide-layer.is-active',frame);$('img',d).src=im.src;$('img',d).alt=im.alt;$('.dialog-title',d).textContent=im.alt;$('.dialog-credit',d).innerHTML=cap.innerHTML;d.showModal();},true);
 }
 chapterGallery('#safety .wide-photo',['9221','9210']);chapterGallery('#nutrition .wide-photo',['9223','9218']);
 setInterval(()=>carousels.forEach(t=>t()),250);
})();

;

(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const svg=(body,view='0 0 1440 820')=>`<svg viewBox="${view}" preserveAspectRatio="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const star=(x,y,r,c,cls='glint',delay=0)=>`<g transform="translate(${x} ${y})"><path class="${cls}" style="animation-delay:${delay}s" d="M0 ${-r} Q${r*.17} ${-r*.17} ${r} 0 Q${r*.17} ${r*.17} 0 ${r} Q${-r*.17} ${r*.17} ${-r} 0 Q${-r*.17} ${-r*.17} 0 ${-r}Z" fill="${c}"/></g>`;
const leaf=(x,y,scale,c,cls='leaf-drift',delay=0)=>`<g transform="translate(${x} ${y}) scale(${scale})"><g class="${cls}" style="animation-delay:${delay}s"><path d="M0 0 Q-22 -29 8 -49 Q30 -20 0 0" fill="${c}"/><path d="M0 0 Q8 -23 8 -39" stroke="#527d62" stroke-width="1.6" fill="none"/></g></g>`;
const flower=(x,y,scale,c,cls='flower-sway',delay=0)=>`<g transform="translate(${x} ${y}) scale(${scale})"><g class="${cls}" style="animation-delay:${delay}s"><path d="M0 0 Q-13 -59 0 -115" stroke="#78a486" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-4 -44 Q-48 -88 -47 -55 Q-28 -36 -4 -44M-2 -75 Q35 -116 40 -85 Q26 -64 -2 -75" fill="#92b797"/>${Array.from({length:6},(_,i)=>`<ellipse cx="0" cy="-136" rx="13" ry="22" fill="${c}" transform="rotate(${i*60} 0 -115)"/>`).join('')}<circle cy="-115" r="11" fill="#f3cc79"/><circle cy="-115" r="4" fill="#e2a960"/></g></g>`;
const butterfly=(x,y,c,delay=0)=>`<g transform="translate(${x} ${y})"><g class="butterfly-flight" style="animation-delay:${delay}s"><g class="butterfly-wing"><path d="M0 0 C-48 -55 -64 -9 -20 11 C-55 36 -18 44 0 12 C18 44 55 36 20 11 C64 -9 48 -55 0 0Z" fill="${c}"/><path d="M-7 0 Q-28 -25 -32 -10M7 0 Q28 -25 32 -10" fill="none" stroke="#fff8ee" stroke-width="3" stroke-linecap="round"/></g><path d="M0 -4V18M0 -3Q-9 -16 -13 -12M0 -3Q9 -16 13 -12" stroke="#7c6679" stroke-width="2.5" stroke-linecap="round" fill="none"/></g></g>`;
const cloud=(x,y,c)=>`<g transform="translate(${x} ${y})"><g class="cloud-sail" fill="${c}"><ellipse rx="76" ry="27"/><ellipse cx="-42" cy="-15" rx="44" ry="30"/><ellipse cx="15" cy="-26" rx="53" ry="38"/><ellipse cx="57" cy="-5" rx="53" ry="29"/></g></g>`;
const sun=(x,y,c)=>`<g transform="translate(${x} ${y})"><g class="sun-halo"><circle r="106" fill="${c}" opacity=".13"/><circle r="82" fill="${c}" opacity=".21"/><circle r="55" fill="${c}" opacity=".82"/></g><g class="sun-ray" stroke="${c}" stroke-width="4" stroke-linecap="round">${Array.from({length:12},(_,i)=>`<path d="M0 -79V-99" transform="rotate(${i*30})"/>`).join('')}</g></g>`;
const edges=[35,82,133,1310,1360,1410];
const weather={
 home:()=>cloud(1260,130,'#fffdf5')+cloud(100,450,'#fff9ed88')+star(1330,240,14,'#e1bb66','glint',-1)+star(90,620,10,'#deb26d','glint',-2),
 journey:()=>sun(1300,145,'#efb64d')+edges.map((x,i)=>star(x,250+i%3*150,9+i%2*7,'#efb65b','glint',-i*.7)).join('')+cloud(70,175,'#fff8e5'),
 framework:()=>`<path d="M0 0H140V820H0ZM1300 0H1440V820H1300Z" fill="#b2dfd4" opacity=".23"/>`+edges.map((x,i)=>Array.from({length:5},(_,j)=>`<g transform="translate(${x+j*8} ${j*110+i*24})"><path class="rain-streak" style="animation-delay:${-((i*7+j*3)%14)/10}s;animation-duration:${1.3+j*.09}s" d="M0 0l-12 33" stroke="#71b4bd" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/></g>`).join('')).join('')+flower(43,810,.7,'#f6d68c')+flower(1390,800,.8,'#f4df9b'),
 safety:()=>`<g fill="#85c7ea" opacity=".45"><path d="M0 580Q65 545 130 590V820H0Z"/><path d="M1310 540Q1375 580 1440 525V820H1310Z"/></g>`+[0,1,2].map(i=>`<g class="sea-foam" style="animation-delay:${-i*1.1}s" fill="none" stroke-linecap="round"><path d="M-60 ${640+i*55} Q10 ${600+i*55} 75 ${640+i*55} T210 ${640+i*55}" stroke="#5faed7" stroke-width="9" opacity=".68"/><path d="M1240 ${530+i*65} Q1310 ${490+i*65} 1380 ${530+i*65} T1520 ${530+i*65}" stroke="#6ebde4" stroke-width="12" opacity=".72"/><path d="M1240 ${519+i*65} Q1310 ${479+i*65} 1380 ${519+i*65} T1520 ${519+i*65}" stroke="#fffefa" stroke-width="3"/></g>`).join('')+star(1360,315,13,'#f8cf6c','glint',-1),
 health:()=>edges.map((x,i)=>flower(x,815-i%3*28,.6+(i%3)*.23,['#d87aab','#eaa7c4','#c29cdb'][i%3],'flower-sway',-i*.65)).join('')+edges.map((x,i)=>`<g transform="translate(${x} ${150+i%3*90})"><ellipse class="petal-fall" style="animation-delay:${-i*1.2}s" rx="8" ry="14" fill="${i%2?'#d98fb8':'#eeb4d1'}"/></g>`).join('')+butterfly(1355,300,'#e3a3c9',-1.5),
 nutrition:()=>sun(1360,135,'#e8bc53')+edges.map((x,i)=>leaf(x,140+(i%3)*150,.8+(i%2)*.4,['#a1be6a','#79a76a','#ddc269'][i%3],'leaf-drift',-i*.9)).join('')+flower(44,812,.8,'#e9bc59')+flower(1405,815,.9,'#e8c36e')+butterfly(86,510,'#edc86a',-2),
 lab:()=>edges.map((x,i)=>star(x,125+i%3*200,13+i%2*6,['#a18acb','#e9bd79','#b792d4'][i%3],'glint',-i*.7)).join('')+`<g transform="translate(1340 135)"><circle r="46" fill="#c0addf" opacity=".6"/><path d="M15 -43 A46 46 0 1 0 36 30 A41 41 0 0 1 15 -43" fill="#f9ecce"/></g>`,
 reflection:()=>sun(1350,660,'#e9ae6a')+edges.map((x,i)=>`<g transform="translate(${x} ${280+i%3*160})"><g class="firefly" style="animation-delay:${-i*.8}s"><circle r="12" fill="#f3c16b" opacity=".20"/><circle r="4.5" fill="#d6a243"/></g></g>`).join('')+leaf(55,330,.7,'#c6a86b','leaf-drift',-3),
 evidence:()=>edges.map((x,i)=>`<g transform="translate(${x} ${155+i%3*190})"><g class="paper-drift" style="animation-delay:${-i*1.4}s"><path d="M-16 -20H9L17 -12V22H-16Z" fill="#f9f9ee" stroke="#87ae9a" stroke-width="1.6"/><path d="M9 -20V-12H17M-9 -6H10M-9 2H10M-9 10H4" stroke="#87ae9a" stroke-width="1.5" fill="none"/></g></g>`).join(''),
 images:()=>butterfly(82,245,'#d9a0c4',-2)+butterfly(1360,450,'#e4bc66',-1)+edges.map((x,i)=>flower(x,810,.65,'#b9a5d7','flower-sway',-i*.8)).join('')
};
const fields=[]; $$('main>section').forEach(sec=>{let f=document.createElement('div');f.className='weather-field';f.setAttribute('aria-hidden','true');f.dataset.weather=sec.id;f.innerHTML=svg((weather[sec.id]||weather.images)());sec.prepend(f);fields.push([sec,f]);});
let framePending=false;function positionWeather(){framePending=false;const head=$('header').getBoundingClientRect().bottom;const h=Math.max(350,innerHeight-head);fields.forEach(([sec,f])=>{const r=sec.getBoundingClientRect();const visible=r.bottom>head&&r.top<innerHeight;f.classList.toggle('weather-visible',visible);if(visible){const height=Math.min(h,r.height);f.style.setProperty('--weather-h',height+'px');f.style.setProperty('--weather-y',Math.max(0,Math.min(r.height-height,head-r.top))+'px')}})}
function queueWeather(){if(!framePending){framePending=true;requestAnimationFrame(positionWeather)}}addEventListener('scroll',queueWeather,{passive:true});addEventListener('resize',queueWeather);new ResizeObserver(queueWeather).observe(document.querySelector('main'));queueWeather();
// Custom original storybook illustrations, no text or clinical claims.
const child=(x,y,skin,hair,shirt,pose=0)=>`<g transform="translate(${x} ${y})"><ellipse cy="86" rx="46" ry="9" fill="#75938b" opacity=".11"/><path d="M-24 42L-26 76Q-31 86 -44 83L-44 76 -36 70 -36 36M21 42L26 75Q31 86 42 82L42 75 33 70 35 34" fill="#557d96" stroke="#557d96" stroke-width="8" stroke-linejoin="round"/><path d="M-32 5Q-52 16 -48 42Q-43 51 -37 44L-26 20M32 6Q50 ${pose?'-10':'20'} 50 ${pose?'-26':'37'}" fill="none" stroke="${skin}" stroke-width="13" stroke-linecap="round"/><path d="M-31 -8Q0 -22 31 -8L37 46Q0 58 -37 46Z" fill="${shirt}"/><path d="M-12 -11Q0 1 12 -11" fill="none" stroke="#fff8e9" stroke-width="4"/><circle cy="-44" r="37" fill="${skin}"/><circle cx="-35" cy="-43" r="7" fill="${skin}"/><circle cx="35" cy="-43" r="7" fill="${skin}"/><path d="M-36 -42Q-49 -88 -4 -91Q39 -94 39 -43Q26 -48 20 -66Q-5 -45 -36 -54Z" fill="${hair}"/><path d="M-28 -65Q-21 -82 -6 -80" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="4" stroke-linecap="round"/><circle cx="-12" cy="-45" r="3" fill="#3a4d4b"/><circle cx="13" cy="-45" r="3" fill="#3a4d4b"/><path d="M-7 -31Q1 -24 9 -31" fill="none" stroke="#9b645b" stroke-width="2.8" stroke-linecap="round"/><circle cx="-22" cy="-34" r="6" fill="#e8a9a0" opacity=".55"/><circle cx="23" cy="-34" r="6" fill="#e8a9a0" opacity=".55"/></g>`;
const heart=(x,y,c)=>`<g transform="translate(${x} ${y})"><path class="tiny-float" d="M0 28 C-9 18 -44 -5 -28 -23 Q-12 -36 0 -18 Q12 -36 28 -23 C44 -5 9 18 0 28Z" fill="${c}"/></g>`;
const art={
 framework:child(119,153,'#e8b58f','#75513b','#e8b9ce',1)+child(240,156,'#a96f50','#493d37','#91c0b2',0)+heart(180,52,'#d99ab8'),
 safety:child(112,142,'#d39972','#594136','#87b9d6',1)+`<g transform="translate(251 136)"><path d="M0 -67 Q35 -47 55 -49 V-5 Q52 30 0 62Q-52 30 -55 -5V-49 Q-25 -50 0 -67Z" fill="#a0cddd" stroke="#fffdf4" stroke-width="5"/><path d="M-20 -2L-4 14 27 -21" fill="none" stroke="#fffdf4" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`,
 health:child(100,161,'#a87556','#4a3935','#e4a7bd',1)+child(234,162,'#f2c39f','#8c6849','#9bc4af',1)+`<g transform="translate(169 203)"><rect x="-36" y="-26" width="72" height="54" rx="12" fill="#f8ede4" stroke="#d6b8bf" stroke-width="2"/><path d="M-15 -27V-36Q-15 -42 -8 -42H8Q15 -42 15 -36V-27" stroke="#b5798b" stroke-width="5" fill="none"/><path d="M-5 -14H5V-4H15V6H5V16H-5V6H-15V-4H-5Z" fill="#ca7e9e"/></g>`+heart(171,54,'#d58db0'),
 hygiene:child(104,156,'#e3ae87','#73513d','#95c3d8',1)+`<g transform="translate(245 148)"><path d="M-51 10Q0 36 51 10L42 42Q0 60 -42 42Z" fill="#a9d0dd"/><path d="M14 7V-31Q14 -53 -9 -53Q-30 -53 -30 -29V-20" stroke="#779eae" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M-30 -14V1" stroke="#91cdea" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 7"/><circle class="tiny-float" cx="-6" cy="-2" r="10" fill="#fffdf8" opacity=".85"/><circle class="tiny-float" cx="-44" cy="-45" r="11" fill="#d6eff4" stroke="#fff" stroke-width="2"/><circle class="tiny-float" cx="38" cy="-55" r="7" fill="#d6eff4"/></g>`,
 nutrition:child(104,153,'#edbe94','#91643f','#e9bf73',1)+`<g transform="translate(245 155)"><path d="M-58 13Q0 39 58 13L42 48Q0 64 -42 48Z" fill="#a5c38b"/><path d="M-40 9Q-52 -29 -27 -40Q-9 -37 -14 6M-10 7Q-4 -54 15 -45Q32 -37 12 7M22 8Q22 -26 42 -27Q61 -12 35 13" fill="#7aab79"/><circle cx="-21" cy="-6" r="14" fill="#df987e"/><circle cx="22" cy="-8" r="15" fill="#e8bd5b"/><path d="M20 -24Q36 -41 45 -31Q37 -19 20 -24" fill="#74a16a"/></g>`,
 food:child(115,155,'#ad7659','#463e38','#9fbf9b',1)+`<g transform="translate(242 166)"><rect x="-47" y="-24" width="94" height="58" rx="12" fill="#f1d6a7"/><path d="M-15 -22Q-44 -53 -31 -61Q-15 -71 0 -50Q15 -71 31 -61Q44 -53 15 -22Z" fill="#e9a789"/><path d="M0 -50Q2 -75 24 -79Q28 -61 0 -50" fill="#8fbb77"/><circle cx="-22" cy="7" r="8" fill="#e4a76c"/><circle cx="0" cy="9" r="8" fill="#d99583"/><circle cx="22" cy="7" r="8" fill="#b2c985"/></g>`
};
const artColor={framework:'#83b9aa',safety:'#91bfd7',health:'#d6a1c1',hygiene:'#a2c9db',nutrition:'#b5cb8b',food:'#dfc186'};
function sceneArt(key){const c=artColor[key];return `<svg viewBox="0 0 350 282" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><ellipse cx="175" cy="146" rx="139" ry="114" fill="#fffdf8" opacity=".5"/><path d="M0 245Q76 194 160 249Q252 208 350 248V282H0Z" fill="${c}" opacity=".28"/>${star(40,48,11,c,'tiny-float',-.7)}${star(310,65,10,'#e5c477','tiny-float',-1.9)}${star(285,245,7,c,'tiny-float',-2)}${flower(32,273,.45,'#e3aac3','tiny-sway',-.9)}${flower(320,273,.48,'#e8c777','tiny-sway',-1.1)}${art[key]}</svg>`}
const rails=[];$$('.single-evidence').forEach(g=>{const rail=$('.rail',g),p=$('.prose',g),fig=$('figure',rail);if(!rail||!p||!fig)return;let key=g.closest('section').id;if(key==='health'&&fig.querySelector('img').alt.includes('hygiene'))key='hygiene';if(key==='nutrition'&&fig.querySelector('img').alt.includes('Preparing'))key='food';if(!art[key])return;const d=document.createElement('div');d.className='rail-illustration';d.setAttribute('aria-hidden','true');d.innerHTML=sceneArt(key);rail.append(d);rails.push([g,p,fig,d]);});
function fitArt(){rails.forEach(([g,p,f,d])=>{const gap=p.offsetHeight-f.offsetHeight-14;const show=innerWidth>650&&!document.body.classList.contains('reading-mode')&&gap>130;d.hidden=!show;if(show)d.style.height=Math.min(gap,640)+'px';})}
const ro=new ResizeObserver(fitArt);rails.forEach(([g,p,f])=>{ro.observe(p);ro.observe(f)});addEventListener('resize',fitArt);document.querySelectorAll('.reading-toggle').forEach(b=>b.addEventListener('click',()=>requestAnimationFrame(fitArt)));fitArt();
})();
