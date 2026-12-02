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
  const duration=80, rate=22050;
  // Original, slow felt-piano-like ambient piece. Warm midrange, soft attacks,
  // a small diffuse stereo echo, no bells, sharp transients or high melody.
  const chords=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59],
    [48,55,60,64],[40,47,52,55],[41,48,53,57],[43,50,55,60],
    [45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59],
    [41,48,53,57],[45,52,57,60],[43,50,55,59],[48,55,60,64]];
  const melody=[64,62,60,62,67,64,60,62,64,65,67,62,60,57,62,60];
  async function compose(){
    const offline=new OC(2,rate*duration,rate);
    const mix=offline.createGain(), warm=offline.createBiquadFilter(), master=offline.createGain();
    warm.type='lowpass';warm.frequency.value=1100;warm.Q.value=.35;
    mix.gain.value=.75;
    mix.connect(warm);warm.connect(master);master.connect(offline.destination);
    master.gain.setValueAtTime(.0001,0);
    master.gain.linearRampToValueAtTime(.8,1.3);
    master.gain.setValueAtTime(.8,duration-2.2);
    master.gain.linearRampToValueAtTime(.0001,duration-.02);
    // Quiet filtered echoes add space without high-frequency ringing.
    for(const [time,level,pan] of [[.23,.17,-.55],[.37,.13,.55],[.61,.08,-.25],[.83,.045,.3]]){
      const d=offline.createDelay(1),g=offline.createGain(),f=offline.createBiquadFilter();
      d.delayTime.value=time;g.gain.value=level;f.type='lowpass';f.frequency.value=750;f.Q.value=.3;
      warm.connect(d);d.connect(f);f.connect(g);
      if(offline.createStereoPanner){const p=offline.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(master);}
      else g.connect(master);
    }
    const hz=n=>440*Math.pow(2,(n-69)/12);
    function note(n,t,level,len=4){
      len=Math.min(len,duration-.1-t);if(len<.25)return;
      [[1,1],[2,.085],[3,.016]].forEach(([h,amount])=>{
        const o=offline.createOscillator(),g=offline.createGain();
        o.type='sine';o.frequency.value=hz(n)*h;
        const peak=level*amount;
        g.gain.setValueAtTime(.00001,t);
        g.gain.exponentialRampToValueAtTime(peak,t+.13);
        g.gain.exponentialRampToValueAtTime(Math.max(.00002,peak*.32),t+len*.45);
        g.gain.exponentialRampToValueAtTime(.00001,t+len);
        o.connect(g);g.connect(mix);o.start(t);o.stop(t+len+.005);
      });
    }
    // Soft sustained chords and a sparse, lower melody, with room to breathe.
    chords.forEach((c,i)=>{
      const t=i*5+.12;
      note(c[0],t,.14,5.6);
      note(c[1],t+.6,.065,5);
      note(c[2],t+1.1,.08,4.5);
      note(c[3],t+1.65,.05,4.6);
      if(i!==15)note(melody[i],t+2.45,.085,4.4);
    });
    const noise=offline.createBuffer(1,rate*duration,rate),samples=noise.getChannelData(0);
    let seed=872341,last=0;
    for(let i=0;i<samples.length;i++){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      const white=seed/4294967296*2-1;last=.993*last+.007*white;
      const t=i/rate,fade=Math.min(1,t/2,(duration-t)/2);
      samples[i]=last*fade*(.55+.15*Math.sin(t*.27));
    }
    const wind=offline.createBufferSource(),lp=offline.createBiquadFilter(),air=offline.createGain();
    wind.buffer=noise;lp.type='lowpass';lp.frequency.value=300;lp.Q.value=.25;air.gain.value=.1;
    wind.connect(lp);lp.connect(air);air.connect(mix);wind.start(0);
    return offline.startRendering();
  }
  function render(){
    player.dataset.playing=String(!!source);
    player.dataset.loading=String(loading);
    play.setAttribute('aria-pressed',String(!!source));
    play.setAttribute('aria-label',wants?'Pause background music':'Play background music');
    play.title=wants?'Pause music':'Play gentle background music';
    status.textContent=loading&&wants?'Preparing sound…':source?'Warm piano · Gentle ambience':'Sound off · Optional';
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
