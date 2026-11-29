// Original, resolution-independent game pieces for the island workshops.
const svg=(body,box='0 0 100 100',cls='')=>`<svg class="math-ink ${cls}" viewBox="${box}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const ellipse=(x,y,rx,ry,color)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
const dot=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const line=(points,color,w=3)=>`<path d="${points}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const path=(d,fill)=>`<path d="${d}" fill="${fill}"/>`;
const eyes=(happy=false)=>happy?line('M33 46q4 -5 8 0m17 0q4 -5 8 0','#302e3c',3):
 [37,62].map(x=>ellipse(x,45,4.4,5.6,'#302e3c')+dot(x-1.5,43,1.5,'white')).join('');
const cheeks=ellipse(29,53,5,2.8,'#efa395')+ellipse(71,53,5,2.8,'#efa395');
export function critter(index=0, isPenguin=false, happy=false) {
  const dark='#293a4b',cream='#fff0d2';
  if(isPenguin) {
    const scarves=['#f06d52','#58bcae','#d89937','#b482cc','#6396cf','#eb899b'];
    return svg(ellipse(50,91,33,5,'#a7cad0')+
      path('M25 44q-15 9 -17 31 13 -3 22 -14M73 44q16 10 19 29 -12 2 -20 -13',dark)+
      path('M20 76q1 -27 5 -44 1 -23 25 -25 24 1 26 24l7 46c0 19 -62 20 -63 -1',dark)+
      path('M27 42q-2 -10 8 -15 9 -4 15 7 7 -11 17 -7 10 5 7 16l2 27q0 17 -26 17T24 67Z','#fff8df')+
      eyes(happy)+cheeks+path('M43 51q7 -6 14 0l-7 7Z','#efab43')+
      path('M24 59q24 12 52 0l-2 9q-25 11 -48 -1Z',scarves[index%6])+path('M62 65l8 -2 5 17 -10 2Z',scarves[index%6])+
      path('M27 84q13 -1 16 5 -4 6 -21 2Z M60 86q10 -5 17 3l2 4q-14 3 -20 -2Z','#eaa14a'));
  }
  const types=['fox','bunny','bear','tabby','panda','otter'];
  const type=types[index%6], coat=['#e5894e','#eedfc9','#b78a63','#c69bb3','#f1eada','#b78561'][index%6];
  const tunic=['#488c8d','#d884a0','#5285a0','#dc9a3e','#83a765','#ac83bb'][index%6];
  let ears;
  if(type==='bunny') ears=ellipse(33,21,8,20,coat)+ellipse(66,21,8,20,coat)+ellipse(33,17,3,12,'#e2aea5')+ellipse(66,17,3,12,'#e2aea5');
  else if(type==='fox'||type==='tabby') ears=path('M19 38L17 8q13 3 27 18M58 25Q72 9 84 7l-2 33',coat)+path('M24 31l-3 -16 15 12M67 27l12 -12 -2 17','#a76c68');
  else ears=dot(24,25,12,type==='panda'?dark:coat)+dot(76,25,12,type==='panda'?dark:coat)+dot(24,25,6,'#ad7e70')+dot(76,25,6,'#ad7e70');
  return svg(ellipse(50,92,32,5,'#a1947d')+ears+
    path('M19 40q0 -20 31 -21 32 0 32 25 0 21 -32 24 -31 -3 -31 -28',coat)+
    (type==='panda'?ellipse(37,45,9,9,dark)+ellipse(62,45,9,9,dark):'')+
    (type==='fox'?path('M18 45q19 2 32 13 14 -12 32 -13 -3 16 -32 23 -28 -7 -32 -23',cream):ellipse(50,55,16,10,cream))+
    eyes(happy)+cheeks+path('M45 52q5 -4 10 0l-5 5Z',dark)+line(happy?'M44 58q6 7 13 0':'M46 58q4 3 8 0',dark,1.7)+
    path('M32 65q18 7 35 -1 13 10 13 25 -28 9 -59 0 3 -15 11 -24',tunic)+
    path('M34 65l14 7 -9 7Z M65 65l-14 7 9 7Z',cream)+
    dot(50,80,1.8,'#f8d277')+dot(50,87,1.8,'#f8d277')+
    ellipse(24,83,7,6,coat)+ellipse(75,83,7,6,coat));
}
export function piece(name){
  const shapes={
    cookie:ellipse(50,57,40,33,'#a96a39')+ellipse(50,51,40,33,'#df9f54')+ellipse(48,46,34,26,'#f2bd73')+
      [[31,34,5],[61,27,5],[68,48,7],[46,56,5],[27,56,4],[56,69,3]].map(([x,y,r])=>dot(x,y,r,'#714334')+dot(x-1,y-1,r*.33,'#9d6544')).join(''),
    fish:path('M12 52q24 -44 57 -9l20 -16 -1 39 -18 -8q-32 36 -58 -6','#5e9eaa')+path('M16 53q24 14 48 -2 -13 23 -35 14Z','#d3eddf')+path('M40 35l7 -14 9 17 M44 62l10 10 3 -14','#4a8b9c')+dot(28,45,4,'#294859')+dot(27,44,1.5,'white')+line('M36 34q14 15 1 27','#397b89',2),
    apple:path('M51 32c-17 -14 -38 -3 -37 18 0 17 17 42 31 36 8 -3 10 3 18 0 17 -7 29 -27 25 -44 -4 -17 -26 -19 -37 -10','#d95845')+path('M54 32q-1 -15 0 -23l5 0 -2 23','#825038')+path('M54 25q-25 2 -31 -14 21 -8 31 14','#4f9d61')+line('M26 48q2 -8 8 -10','#ffb196',5),
    basket:path('M10 45h80L78 84H24Z','#bf7945')+line('M24 46Q48 -8 75 46','#946239',7)+line('M12 44h77M18 54h64M21 66h59M25 77h51','#e2ab63',5)+line('M33 49l5 32M50 50v31M66 49l-3 32','#a96b42',2),
    crate:path('M9 37l43 -18 40 16v43L49 94 9 77Z','#cf8b4c')+path('M49 53l43 -18v43L49 94Z','#a86941')+path('M10 37l42 -17 39 16 -42 18Z','#e4b675')+path('M28 30l41 17 7 -4 -41 -17Z','#fff0bc')+line('M18 50l22 11m-22 -2 22 10M59 61l22 -9','#ae7048',3),
    bulb:path('M47 74q-5 -20 0 -46l6 0 -1 44Z','#51885a')+ellipse(40,58,13,6,'#8fb96a')+ellipse(57,50,11,5,'#67a360')+[0,72,144,216,288].map(n=>`<ellipse cx="50" cy="18" rx="8" ry="13" fill="#f3a685" transform="rotate(${n} 50 31)"/>`).join('')+dot(50,31,8,'#edc24f'),
    pear:path('M43 23q4 -9 12 0c0 21 24 23 26 44 0 23 -58 24 -58 0 1 -19 19 -24 20 -44','#aaba54')+path('M49 23q-1 -10 7 -16l4 3 -8 15','#835d42')+path('M53 18q6 -17 24 -10 -7 14 -24 10','#5d9863')+ellipse(36,61,4,9,'#d8dc8d'),
    bread:path('M10 69q-3 -23 29 -44 28 -20 45 -9 18 14 -8 43 -32 35 -61 24Z','#c28748')+path('M12 68q-1 -23 31 -43 27 -16 40 -6 11 13 -12 37 -36 31 -56 24Z','#e6b46e')+line('M34 40l12 9m5 -22 13 9m-39 19 11 8','#f9d79b',5),
    plank:path('M8 45l63 -25 21 29 -64 29Z','#b67c49')+path('M8 41l63 -25 20 29 -64 28Z','#e2ac65')+line('M20 46l36 -14m-26 26 46 -17','#b78552',2),
    fuel:path('M33 16h34v8h8v60H25V24h8Z','#52879e')+path('M30 33h40v44H30Z','#a6d8d4')+path('M53 39l-15 20h12l-4 13 18 -23H53Z','#f6b84f'),
    rocket:path('M41 72l-18 13 3 -23 16 -18M57 72l18 13 -3 -23 -16 -18','#c85945')+path('M50 7q29 24 11 66H40Q23 36 50 7','#f2e9ce')+path('M41 18l9 -11 10 12Z','#e77a63')+dot(50,40,9,'#50869c')+dot(48,38,4,'#9ad4df')+path('M42 74l8 19 9 -19Z','#efb446'),
  };
  return svg(shapes[name]||shapes.crate);
}
export function backdrop(type) {
  const sky=type==='rocket'?'#34446e':type==='penguin'?'#cae8ea':'#b4dbcc';
  if(type==='rocket') return svg(`<rect width="720" height="230" fill="${sky}"/>`+Array.from({length:40},(_,i)=>dot((i*83+23)%720,(i*79)%200,1+i%3*.4,'#f6e5b7')).join('')+dot(644,54,36,'#e3ae80')+line('M594 74q55 4 100 -37','#bfa3a5',7)+path('M0 188q122 -65 233 2t240 1 247 -8v50H0Z','#716583'),'0 0 720 230');
  const cloud=(x,y)=>`<g transform="translate(${x} ${y})" opacity=".68">${path('M0 14q2 -10 13 -9 6 -21 27 -7 14 -5 20 9 12 -1 15 7Z','#fff6dd')}</g>`;
  const trees=Array.from({length:14},(_,i)=>`<g transform="translate(${i*57-10} ${115+Math.sin(i)*13})"><path d="M0 0v65" stroke="#927c52" stroke-width="6"/><path d="M-21 28l18 -52 22 52Z" fill="${i%2?'#6f9b6a':'#83aa77'}"/></g>`).join('');
  return svg(`<rect width="720" height="230" fill="${sky}"/>`+dot(617,50,25,'#fff1b4')+cloud(88,40)+cloud(370,31)+path('M0 140Q122 42 260 118T510 99 720 88V230H0Z','#8fbc9c')+trees+path('M0 172q149 -45 338 -2t382 -13v73H0Z','#99bb77')+path('M0 197q120 -25 280 6t440 -14v41H0Z','#bed18b'),'0 0 720 230');
}
export function orchardTree() {
  return svg(path('M43 92l5 -41 -21 -14 2 -7 23 16 17 -21 6 5 -16 23 1 39Z','#906042')+path('M50 92l4 -41 3 39Z','#b37d53')+
    path('M16 48Q-4 33 14 18q4 -13 21 -12 13 -12 27 -2 20 -1 24 12 17 8 6 25 -9 13 -24 9 -16 9 -34 0 -10 7 -18 -2Z','#507e50')+
    [[19,28,14],[39,17,17],[60,18,16],[77,27,14],[50,31,19],[29,37,12]].map(([x,y,r],i)=>dot(x,y,r,i%2?'#86b665':'#73a75d')).join(''),'0 -6 100 106');
}
export function pizzaWheel(n,chosen) {
  let s=dot(106,110,98,'#a86036')+dot(106,105,98,'#edb265')+dot(106,105,89,'#d96d46')+dot(106,105,84,'#f6d884');
  for(let i=0;i<n;i++) {
    const a0=i*Math.PI*2/n-Math.PI/2, a1=(i+1)*Math.PI*2/n-Math.PI/2, mid=(a0+a1)/2;
    const xy=(r,a)=>[106+r*Math.cos(a),105+r*Math.sin(a)].map(v=>v.toFixed(1)).join(' ');
    s+=`<g class="mm-wedge" role="button" tabindex="0" aria-label="Slice ${i+1}" aria-pressed="${chosen.includes(i)}" data-act="slice" data-i="${i}"><path fill="transparent" stroke="#d09a52" stroke-width="1.4" d="M106 105L${xy(97,a0)}A97 97 0 0 1 ${xy(97,a1)}Z"/>`;
    if(chosen.includes(i)) {
      for(const r of [49,75]){let x=106+r*Math.cos(mid),y=105+r*Math.sin(mid);s+=dot(x,y,Math.min(11,r*.7/n*2),'#c7573d')+dot(x-2,y-2,1.8,'#ee9c6b');}
      s+=`<ellipse cx="${106+64*Math.cos(mid)}" cy="${105+64*Math.sin(mid)}" rx="2.5" ry="4.5" fill="#568958"/>`;
    }
    s+='</g>';
  }
  return `<svg viewBox="0 0 212 214" role="group" aria-label="Pizza with ${n} equal slices">${s}</svg>`;
}
export function clockFace(t) {
  const hand=(len,angle,width,color)=>`<line x1="55" y1="55" x2="55" y2="${55-len}" transform="rotate(${angle} 55 55)" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  const ticks=Array.from({length:60},(_,i)=>hand(42,i*6,i%5===0?2.4:0.8,'#52616a')).join('');
  const labels=Array.from({length:12},(_,i)=>`<text x="${55+33*Math.sin(i*Math.PI/6)}" y="${58-33*Math.cos(i*Math.PI/6)}" text-anchor="middle" font-size="7.2" font-weight="700" fill="#344755">${i||12}</text>`).join('');
  return svg(dot(55,55,51,'#a96c49')+dot(55,53,50,'#e4ac67')+dot(55,55,45,'#fff2cf')+ticks+dot(55,55,39,'#fff2cf')+labels+hand(25,t/2,4,'#36566c')+hand(34,(t%60)*6,2.6,'#bd624d')+dot(55,55,3.4,'#754a41'),'0 0 110 110');
}
