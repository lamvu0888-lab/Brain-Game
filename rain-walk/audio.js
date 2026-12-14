// Audio is synthesized locally and starts only on request.
export function ambience(){
  let ac, master, hiss, timer, enabled=false;
  function noise(hz,width,gain,life,pan=0){
    const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),g=ac.createGain();
    const lr=ac.createStereoPanner(),t=ac.currentTime;
    src.buffer=hiss;src.loop=!life;
    filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=width;
    lr.pan.value=pan;
    src.connect(filter).connect(g).connect(lr).connect(master);
    g.gain.value=gain;
    if(life){
      g.gain.setValueAtTime(.00001,t);
      g.gain.linearRampToValueAtTime(gain,t+.017);
      g.gain.exponentialRampToValueAtTime(.00001,t+life);
    }
    src.start(t,life?Math.random()*2:0);
    if(life)src.stop(t+life+.03);
  }
  function plink(freq,delay,pan){
    const o=ac.createOscillator(),g=ac.createGain(),lr=ac.createStereoPanner();
    const t=ac.currentTime+delay;
    lr.pan.value=pan;
    o.frequency.setValueAtTime(freq*.69,t);o.frequency.exponentialRampToValueAtTime(freq,t+.032);
    g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(.013,t+.007);
    g.gain.exponentialRampToValueAtTime(.00001,t+.156);
    o.connect(g).connect(lr).connect(master);o.start(t);o.stop(t+.17);
  }
  function rain(){
    if(!enabled)return;
    const pan=Math.random()*1.6-.8;
    noise(1700+1200*Math.random(),2,.021,.12,pan);
    if(Math.random()<.32)plink(670+Math.random()*1000,.016,pan);
    timer=setTimeout(rain,120+Math.random()**2*1700);
  }
  async function toggle(){
    if(!ac){
      ac=new AudioContext();
      master=ac.createGain();master.gain.value=.001;master.connect(ac.destination);
      hiss=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate);
      const data=hiss.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
      noise(160,.85,.108,0,-.32);
      noise(570,.81,.044,0,.4);
      noise(4300,.9,.008,0,-.38);
    }
    enabled=!enabled;
    if(enabled)await ac.resume();
    master.gain.setTargetAtTime(enabled?.55:0,ac.currentTime,.09);
    clearTimeout(timer);
    if(enabled)rain();
    return enabled;
  }
  document.addEventListener('visibilitychange',()=>{
    if(!enabled)return;
    if(document.hidden)ac.suspend();else ac.resume();
  });
  return {toggle,step(side){
    if(!enabled)return;
    noise(138,.8,.49,.195,.18*side);
    noise(990+Math.random()*450,.73,.071,.17,.25*side);
    noise(3900,1.3,.03,.224,.21*side);
  }};
}
