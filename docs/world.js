import { mascot } from './community-art.js';

// Interactive paths are authored against the native 1536 × 1024 map painting.
// The same geometry locates the signs, sets travel destinations and constrains free walking.
export const landmarks = [
  { id: 'orchard', name: 'Apple Farm', x: 24.3, y: 24.8, ax: 27.5, ay: 25.5, color: '#a34c36', path: [[42,44],[38,38],[33,35],[30,31]] },
  { id: 'castle', name: 'Story Castle', x: 50.8, y: 24.4, ax: 50.3, ay: 29.8, color: '#845089', path: [[49.8,41.5],[50.2,39.3],[48.5,34.3]] },
  { id: 'greenhouse', name: 'Science Garden', x: 79.6, y: 25.8, ax: 76.8, ay: 26.5, color: '#4f8758', path: [[56,43],[59.2,41],[60.8,37],[65,33],[66.5,29.6]] },
  { id: 'bakery', name: 'Cookie Factory', x: 24.9, y: 51.9, ax: 29.1, ay: 53, color: '#b36b27', path: [[41,53.8],[38,56],[35.5,56.8]] },
  { id: 'workshop', name: 'Robot Workshop', x: 78.5, y: 52.1, ax: 72, ay: 54.3, color: '#397687', path: [[59.7,50.9],[63.1,51.2],[68.2,54.1]] },
  { id: 'harbor', name: 'Penguin Cove', x: 23.5, y: 77, ax: 34.8, ay: 75.2, color: '#356ca0', path: [[46.6,59],[43,61],[40.3,65.4],[39.4,69.2],[38,71.7]] },
  { id: 'market', name: 'Market Square', x: 72.8, y: 79.8, ax: 63.1, ay: 81.6, color: '#ae594e', path: [[50.9,60],[51.9,62.6],[56.8,66.7],[60.1,67],[63,69],[65.5,73.5],[67.5,77.1]] }
];

const cmap = {teal:['#39aaa8','#226966'],coral:['#eb886a','#b55749'],plum:['#b88cca','#805988']};
export function explorerSVG(outfit='teal', hat='') {
  const [coat,dark] = cmap[outfit] || cmap.teal;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 116" aria-hidden="true">
  <ellipse cx="46" cy="109" rx="23" ry="5" fill="#293324" opacity=".22"/>
  <g class="bq-person" stroke="#42372e" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
  <g class="bq-pack"><path fill="#a7683c" d="M27 62Q10 63 14 82L21 88 35 83 33 65Z"/><path fill="#d59659" d="M17 66Q14 59 24 59L31 63 29 70 17 72Z"/><path d="m17 79 10-2" stroke="#d7aa76"/></g>
  <g class="bq-leg first"><path fill="#6d6760" d="M32 79 44 81 41 99 32 100Z"/><path fill="#855131" d="M31 97Q36 98 42 96L44 104Q43 109 27 107 23 103 31 97Z"/><path fill="none" stroke="#e2ba88" d="m31 102 5-1"/></g>
  <g class="bq-leg second"><path fill="#7e7770" d="m45 82 13-3 1 18-10 5Z"/><path fill="#8e5732" d="M49 98q8-1 10-3l6 6q2 7-15 8l-4-4Z"/><path fill="none" stroke="#e2ba88" d="m54 102 5-1"/></g>
  <path fill="${dark}" d="M29 60q12-10 27-5 9 7 7 28-17 7-36 0Z"/><path fill="${coat}" d="M34 58q10-8 20-2l5 24q-12 5-28 1Z"/>
  <path fill="#f6c567" d="m34 56 11 1 13-2-5 8-10 4-12-3Z"/><path fill="#eaa94e" d="m43 63-6 13 10-4 4-11Z"/>
  <path fill="#a4693e" d="m34 59 4-2 21 22-3 3Z"/><rect x="44" y="66" width="6" height="5" rx="1" fill="#ffe3a8"/>
  <g class="bq-arm"><path fill="${coat}" d="M30 60q-10 1-10 16l8 4 8-13Z"/><path fill="#bc805a" d="M21 74q-6 6-3 9 6 6 12-5Z"/></g>
  <path fill="${coat}" d="M56 59q7-2 11 11l-6 5-8-9Z"/><path fill="#c98e66" d="m61 72 6-4q8 6 4 10-7 5-10-6Z"/>
  <g class="bq-head"><path fill="#4e3630" d="M21 35q-4-17 13-23 27-10 34 11 5 14-1 22l-12 9-28-5-8-7Z"/>
  <path fill="#d49b73" d="M24 33q7-9 19-10 14-2 23 5l1 12c4-3 9 0 6 5q-2 5-7 4-6 13-20 13-19-1-21-13-8 1-9-6-1-6 6-6Z"/>
  <path fill="#4e3630" d="M22 36q0-17 16-19 19-8 28 8l-3 5-6-4q-4 7-12 8l2-7q-8 6-16 6l-5 9Z"/>
  <g class="bq-eyes" fill="#382e2c"><ellipse cx="39" cy="42" rx="3.1" ry="4.5"/><ellipse cx="59" cy="40" rx="3.1" ry="4.5"/></g>
  <g fill="white" stroke="none"><circle cx="40" cy="40" r="1.1"/><circle cx="60" cy="38" r="1.1"/></g>
  <path d="m35 35 7-1m13-2 7 1" fill="none" stroke="#5a3a2c"/><path d="m49 43 2 3-3 1" fill="none" stroke="#b07550" stroke-width="1.6"/><path d="M43 51q6 5 12-2" fill="#a45d4c"/>
  <path fill="${hat==='gold'?'#f1be57':'#db9354'}" d="M18 28q1-18 20-22 19-3 29 13l-1 5q-12-4-22 1-13 7-26 3Z"/>
  <path fill="#f4bf80" d="M43 24q15-10 27-6l6 5q-2 5-16 2-6-2-17-1Z"/>
  <path d="M28 16q6-6 13-6" stroke="#fbd398" stroke-width="3" fill="none"/></g></g></svg>`;
}
export function foxSVG(scarf = "teal") {
  const [scarfLight,scarfDark]=cmap[scarf]||cmap.teal;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 90" aria-hidden="true">
  <ellipse cx="49" cy="81" rx="31" ry="5" fill="#2a372a" opacity=".2"/>
  <g class="bq-fox-body" stroke="#653f2c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
  <g class="bq-tail"><path d="M63 74q30 6 30-34-11 10-19 6-14-1-17 17Z" fill="#d97a36"/><path d="M76 46q8 1 17-6 1 13-4 22l-2-8-7 5 1-7-8 2Z" fill="#fff0ca"/></g>
  <path fill="#e68b40" d="M31 52q10-10 25-6 19 8 14 27-3 8-15 8H34q-10-8-3-29Z"/>
  <path fill="#fff1c8" d="m32 58 21-5-2 10 6 1-8 8-9 4-5-6-5 1Z"/>
  <path fill="#865137" d="M31 73q6 2 9-1l1 8q-3 6-15 2Z M54 75q8 1 12-2l2 7q-2 5-16 3Z"/>
  <g class="bq-fox-head"><path fill="#eb9448" d="M12 42 14 10q2-4 6 0l14 12q7-3 16 0L67 9q4-1 3 5l-2 29-8 11-18 8-15-3-14-10-6 1Z"/>
  <path fill="#754a37" d="m18 16 2 14 7-4Z M57 26l9-10-2 15Z"/>
  <path fill="#fff2d5" d="m13 39 14 1 14 7 12-7 15-3-5 11-14 11-9 5-7-5-16-6Z"/>
  <g class="bq-eyes" fill="#48342b"><ellipse cx="30" cy="38" rx="2.6" ry="3.6"/><ellipse cx="54" cy="36" rx="2.6" ry="3.6"/></g>
  <path fill="#413631" d="M35 46q5-4 11-1 1 5-5 8-5-2-6-7Z"/><path d="M41 52q2 5 7 2" fill="none"/>
  <path fill="${scarfLight}" d="M26 58q13 7 29-1l-3 8-13 2-12-3Z"/><path d="m41 65 9 9 1-10" fill="${scarfDark}"/></g></g></svg>`;
}

const center = [49.3,50.6];
const branches = landmarks.map(p => [center,...p.path,[p.ax,p.ay]]);
const norm = (a,b) => Math.hypot((a[0]-b[0])*1.5, a[1]-b[1]);
const nearest = (point) => {
  let best;
  branches.forEach((points, branch) => {
    points.slice(1).forEach((b,i) => {
      const a=points[i], vx=(b[0]-a[0])*1.5, vy=b[1]-a[1];
      const t=Math.max(0,Math.min(1,(((point[0]-a[0])*1.5)*vx+(point[1]-a[1])*vy)/(vx*vx+vy*vy)));
      const xy=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],d=norm(point,xy);
      if (!best || d<best.distance) best={branch,seg:i,t,xy,distance:d};
    });
  });
  return best;
};
function itinerary(start,end) {
  const a=nearest(start), b=nearest(end);
  const inward=branches[a.branch].slice(0,a.seg+1).reverse();
  const outward=branches[b.branch].slice(1,b.seg+1);
  if (a.branch!==b.branch) return [...inward,...outward,b.xy];
  if (a.seg === b.seg) return [b.xy];
  if (a.seg < b.seg) return [...branches[a.branch].slice(a.seg+1,b.seg+1),b.xy];
  return [...branches[a.branch].slice(b.seg+1,a.seg+1).reverse(),b.xy];
}

export function renderWorld(root,{play,say,profile={},select}) {
  const petName=profile.petName||'Pip';
  const petArt=profile.pet==='dino'?mascot('dino',profile.petScarf,profile.stars>=30?1:0):foxSVG(profile.petScarf);
  const map=document.createElement('section');
  map.className='bq-atlas';
  map.setAttribute('aria-label','Explore the island');
  map.innerHTML=`<div class="bq-atlas-frame"><div class="bq-seascape">
    <img class="bq-island-painting" src="./assets/island.webp" alt="An island with a castle, gardens, bakery, orchard, market, robot shed and penguin dock." fetchpriority="high" draggable="false">
    <div class="bq-weather" aria-hidden="true"><span class="bq-canopy"></span><span class="bq-cloud-shade"></span><span class="bq-falls"></span><i class="smoke s1"></i><i class="smoke s2"></i><i class="smoke s3"></i><b class="ripple r1"></b><b class="ripple r2"></b><b class="ripple r3"></b><em class="bq-bird"></em><em class="bq-bird bird2"></em></div>
    <div class="bq-explorer" aria-hidden="true"><div>${explorerSVG(profile.outfit,profile.hat)}</div></div>
    <button class="bq-finn" aria-label="Talk to your companion" type="button"><span>${petArt}</span></button>
    <button type="button" class="bq-chest" aria-label="Open the map chest" aria-expanded="false">
      <svg viewBox="0 0 64 58" aria-hidden="true"><ellipse cx="32" cy="53" rx="26" ry="4" fill="#374831" opacity=".22"/>
      <g stroke="#6a462a" stroke-width="2.4" stroke-linejoin="round"><path fill="#b66b37" d="m6 30 45 2 7-7-1 23-8 5-42-5Z"/>
      <path fill="#f1b65e" d="m12 32 6 1 1 16-6-1zM41 33l6 1v17l-6-1z"/>
      <g class="bq-chest-lid"><path fill="#de9b50" d="M6 29q-2-16 12-18l29 2q10-1 11 13l-7 8Z"/><path fill="#aa6738" d="m50 33 1-11q0-6-4-9 10 0 11 13Z"/><path fill="#ffd47f" d="M10 30q-1-14 8-19l7 1q-10 6-8 19ZM39 32q1-13 7-19l5 1q-7 7-6 19Z"/><path fill="#ffe0a0" d="m27 28 8 1-1 10-7-1Z"/></g></g></svg>
    </button>
    <div class="bq-waymarker" aria-hidden="true"></div>
    ${landmarks.map(p=>`<button type="button" class="bq-map-stop" data-place="${p.id}" aria-label="Visit ${p.name}" style="--pin:${p.color};left:${p.x}%;top:${p.y}%"><span><i></i>${p.name}</span></button>`).join('')}
    </div></div>
    <div class="bq-map-legend"><span class="bq-map-avatar">${petArt}</span><div><strong></strong><p class="bq-map-line" aria-live="polite">Tap a path to walk. Pick a place to explore!</p></div><button type="button" class="bq-rehear" aria-label="Hear directions"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zm13-1q4 4 0 8m3-11q7 7 0 14"/></svg></button></div>`;
  map.querySelector('.bq-map-legend strong').textContent=petName;
  map.querySelector('.bq-finn').setAttribute('aria-label','Talk to '+petName);
  if(profile.reducedMotion)map.classList.add('calm');
  root.replaceChildren(map);
  const stage=map.querySelector('.bq-seascape'),hero=map.querySelector('.bq-explorer'),fox=map.querySelector('.bq-finn'),mark=map.querySelector('.bq-waymarker'),line=map.querySelector('.bq-map-line');
  let p=[...center], f=[45,54], frame=0,dialogTimer=0, dialogue=0, destroyed=false;
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches || !!profile.reducedMotion || document.documentElement.classList.contains('reduce-motion');
  const place=(el,xy)=>{el.style.left=xy[0]+'%';el.style.top=xy[1]+'%';};
  place(hero,p); place(fox,f);
  const greeting=['The bakery smells like cookies. Shall we help with an order?', 'Those penguins at the dock have empty plates. We can share their lunch!', 'See the purple towers? A story is waiting inside.'];
  function tell(text) {
    line.textContent=text; say?.(text); fox.classList.add('talking');
    clearTimeout(dialogTimer);dialogTimer=setTimeout(()=>fox.classList.remove('talking'),1850);
  }
  function walk(end,arrive) {
    cancelAnimationFrame(frame);
    const points=[p,...itinerary(p,end)].filter((v,i,a)=>!i || norm(v,a[i-1])>0.005);
    const lengths=points.slice(1).map((v,i)=>norm(points[i],v));
    const total=lengths.reduce((s,v)=>s+v,0);
    const target=points[points.length-1];place(mark,target);mark.classList.remove('active');
    void mark.offsetWidth;mark.classList.add('active');
    const duration=reduced() ? 0 : Math.max(160,Math.min(940,total*24));
    const begin=performance.now();
    hero.classList.add('walking');fox.classList.add('walking');
    function travel(ts) {
      if(destroyed) return;
      const t=duration?Math.min(1,(ts-begin)/duration):1;
      const d=(t*t*(3-2*t))*total;
      let i=0, offset=0;
      while(i+1<lengths.length && offset+lengths[i]<d) offset+=lengths[i++];
      const a=points[i],b=points[i+1]||a,local=lengths[i]?Math.max(0,Math.min(1,(d-offset)/lengths[i])):1;
      const next=[a[0]+(b[0]-a[0])*local,a[1]+(b[1]-a[1])*local];
      if(Math.abs(next[0]-p[0])>.002) hero.style.setProperty('--face',next[0]<p[0]?-1:1);
      p=next;
      const following=[p[0]-3,p[1]+2];
      f=t===1?following:[f[0]+(following[0]-f[0])*.19,f[1]+(following[1]-f[1])*.19];
      place(hero,p);place(fox,f);
      if(t<1) frame=requestAnimationFrame(travel);
      else { hero.classList.remove('walking');fox.classList.remove('walking');arrive?.(); }
    }
    frame=requestAnimationFrame(travel);
  }
  function onTap(e) {
    const stop=e.target.closest('[data-place]');
    if(stop) {
      const dst=landmarks.find(x=>x.id===stop.dataset.place);
      map.querySelectorAll('.bq-map-stop').forEach(el=>el.classList.toggle('arriving',el===stop));
      line.textContent='Let’s visit '+dst.name+'!';
      walk([dst.ax,dst.ay],()=>select(dst.id));return;
    }
    if(e.target.closest('.bq-chest')) {
      const chest=map.querySelector('.bq-chest');
      if(chest.getAttribute('aria-expanded')==='false') {
        chest.setAttribute('aria-expanded','true');
        chest.setAttribute('aria-label','Read the clue in the map chest');
      }
      tell('A torn recipe! “Three plates, two cookies on each.” Can you picture the six cookies? The bakers know the rest of the recipe.');
      return;
    }
    if(e.target.closest('.bq-finn')) {tell(greeting[dialogue++%greeting.length]);return;}
    if(e.target.closest('.bq-rehear')) {tell(line.textContent);return;}
    if(!stage.contains(e.target))return;
    const rect=stage.getBoundingClientRect();
    const x=100*(e.clientX-rect.left)/rect.width,y=100*(e.clientY-rect.top)/rect.height;
    if(!Number.isFinite(x+y))return;
    map.querySelectorAll('.arriving').forEach(el=>el.classList.remove('arriving'));
    walk([x,y]);
  }
  map.addEventListener('click',onTap);
  return ()=>{destroyed=true;cancelAnimationFrame(frame);clearTimeout(dialogTimer);map.removeEventListener('click',onTap);};
}
