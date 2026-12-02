// A Moment of Calm: original synthesised soundscape; no external track or autoplay.
(() => {
  const player=document.querySelector('.calm-player');
  if(!player)return;
  const play=player.querySelector('.calm-play'),settings=player.querySelector('.calm-settings'),
    panel=player.querySelector('.calm-panel'),volume=player.querySelector('#calm-volume'),
    value=player.querySelector('#calm-volume-value'),status=player.querySelector('.calm-status');
  const AC=window.AudioContext||window.webkitAudioContext, OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  if(!AC||!OC){play.disabled=true;status.textContent='Audio unavailable';return;}
  let ctx,gain,source,buffer,loading=false,wants=false,offset=0,started=0;
  const duration=64, rate=22050;
  // 16 bars, original slow arpeggio and sparse melody; no existing composition used.
  const chords=[[48,55,60,64,67],[45,52,57,60,64],[41,48,53,57,60],[43,50,55,59,62],
    [48,55,60,64,67],[40,47,55,59,64],[41,48,53,57,60],[43,50,55,60,62],
    [45,52,57,60,64],[41,48,53,57,64],[48,55,60,64,67],[43,50,55,59,62],
    [41,48,53,57,60],[45,52,57,60,64],[43,50,55,60,62],[48,55,60,64,67]];
  const melody=[76,72,69,74,79,76,72,74,76,77,79,74,72,69,74,72];
  async function compose(){
    const offline=new OC(1,rate*duration,rate);
    const mix=offline.createGain();mix.gain.value=.68;mix.connect(offline.destination);
    const hz=n=>440*Math.pow(2,(n-69)/12);
    // Rounded attack and a natural falling harmonic envelope, like a soft felt piano.
    function note(n,t,level,len=2.4){
      if(t+len>duration-.1)len=duration-.1-t;
      if(len<=.12)return;
      [[1,1],[2,.18],[3,.07]].forEach(([h,a])=>{
        const o=offline.createOscillator(),g=offline.createGain();
        o.type='sine';o.frequency.value=hz(n)*h*(h===3?1.0008:1);
        const peak=level*a;g.gain.setValueAtTime(.00001,t);
        g.gain.exponentialRampToValueAtTime(peak,t+.025);
        g.gain.exponentialRampToValueAtTime(Math.max(.00002,peak*.19),t+len*.45);
        g.gain.exponentialRampToValueAtTime(.00001,t+len);
        o.connect(g);g.connect(mix);o.start(t);o.stop(t+len+.005);
      });
    }
    // Airy sustained undertone; fades at both ends for seamless repeat.
    chords.forEach((c,i)=>{
      const t=i*4+.1;
      note(c[0],t,.18,3.8);
      note(c[2],t+.65,.13,2.8);
      note(c[3],t+1.3,.105,2.5);
      note(c[4],t+2.0,.11,2.5);
      note(melody[i],t+2.55,.11,2.3);
      if(i%4===1)note(c[3]+12,t+3.1,.065,1.8);
    });
    const noise=offline.createBuffer(1,rate*duration,rate),samples=noise.getChannelData(0);
    let seed=872341,last=0;
    for(let i=0;i<samples.length;i++){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      const white=seed/4294967296*2-1;last=.985*last+.015*white;
      const t=i/rate,fade=Math.min(1,t/2,(duration-t)/2);
      samples[i]=last*fade*(.5+.22*Math.sin(t*.47)+.15*Math.sin(t*.19));
    }
    const wind=offline.createBufferSource(),lp=offline.createBiquadFilter(),air=offline.createGain();
    wind.buffer=noise;lp.type='lowpass';lp.frequency.value=650;air.gain.value=.34;
    wind.connect(lp);lp.connect(air);air.connect(mix);wind.start(0);
    return offline.startRendering();
  }
  function render(){
    player.dataset.playing=String(!!source);
    player.dataset.loading=String(loading);
    play.setAttribute('aria-pressed',String(!!source));
    play.setAttribute('aria-label',wants?'Pause background music':'Play background music');
    status.textContent=loading&&wants?'Preparing sound…':source?'Piano · Nature ambience':'Sound off · Optional';
  }
  function stop(){
    wants=false;
    if(source){
      offset=(offset+ctx.currentTime-started)%duration;
      const old=source;source=null;
      try{old.stop();old.disconnect();}catch{}
    }
    render();
  }
  async function start(){
    if(document.body.classList.contains('reading-mode')||document.hidden)return;
    wants=true;
    try{
      if(!ctx){ctx=new AC();gain=ctx.createGain();gain.gain.value=Number(volume.value)/100;gain.connect(ctx.destination);}
      await ctx.resume();
      if(!wants)return;
      if(!buffer){
        if(loading)return;
        loading=true;render();
        buffer=await compose();loading=false;
      }
      if(!wants||document.hidden||document.body.classList.contains('reading-mode')){stop();return;}
      if(source)return;
      source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;
      source.connect(gain);started=ctx.currentTime;source.start(0,offset);
      render();
    }catch(err){loading=false;stop();status.textContent='Sound unavailable · Try again';}
  }
  play.addEventListener('click',()=>wants?stop():start());
  volume.addEventListener('input',()=>{
    value.value=volume.value+'%';value.textContent=volume.value+'%';
    if(gain)gain.gain.setTargetAtTime(Number(volume.value)/100,ctx.currentTime,.04);
  });
  function openPanel(open){panel.hidden=!open;settings.setAttribute('aria-expanded',String(open));}
  settings.addEventListener('click',()=>openPanel(panel.hidden));
  document.addEventListener('pointerdown',e=>{if(!player.contains(e.target))openPanel(false)});
  player.addEventListener('keydown',e=>{if(e.key==='Escape'){openPanel(false);settings.focus();}});
  new MutationObserver(()=>{if(document.body.classList.contains('reading-mode')){stop();openPanel(false);}}).observe(document.body,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
  render();
})();
