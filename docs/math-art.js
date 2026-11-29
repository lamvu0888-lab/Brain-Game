// Original, resolution-independent game pieces for the island workshops.
const svg=(body,box='0 0 100 100',cls='')=>`<svg class="math-ink ${cls}" viewBox="${box}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const ellipse=(x,y,rx,ry,color)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
const dot=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const line=(points,color,w=3)=>`<path d="${points}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const path=(d,fill)=>`<path d="${d}" fill="${fill}"/>`;
const asset=(folder,name)=>'./assets/'+folder+'/'+name+'.webp';
const texture=(src,x=0,y=0,w=100,h=100)=>`<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" pointer-events="none"/>`;
// Recipe objects keep the original accessible game targets as their hit area.
const bakedPieces={cookie:'cookie',fish:'fish',apple:'apple',basket:'basket',crate:'crate',bread:'bun'};

export function critter(index=0,isPenguin=false,happy=false) {
  const visitors=['fox','rabbit','puppy','kitten','panda','dino'];
  const id=isPenguin?'penguin':visitors[index%visitors.length];
  return svg(texture(asset('pets4',id+(happy?'-happy':''))), '0 0 100 100',happy?'mm-customer-happy':'');
}
export function piece(name){
  if(Object.hasOwn(bakedPieces,name))return svg(texture(asset('supplies4',bakedPieces[name])));
  const shapes={
    bulb:path('M47 74q-5 -20 0 -46l6 0 -1 44Z','#51885a')+ellipse(40,58,13,6,'#8fb96a')+ellipse(57,50,11,5,'#67a360')+[0,72,144,216,288].map(n=>`<ellipse cx="50" cy="18" rx="8" ry="13" fill="#f3a685" transform="rotate(${n} 50 31)"/>`).join('')+dot(50,31,8,'#edc24f'),
    pear:path('M43 23q4 -9 12 0c0 21 24 23 26 44 0 23 -58 24 -58 0 1 -19 19 -24 20 -44','#aaba54')+path('M49 23q-1 -10 7 -16l4 3 -8 15','#835d42')+path('M53 18q6 -17 24 -10 -7 14 -24 10','#5d9863')+ellipse(36,61,4,9,'#d8dc8d'),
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
  let s=texture(asset('supplies4','pizza'),7,6,198,198);
  for(let i=0;i<n;i++) {
    const a0=i*Math.PI*2/n-Math.PI/2, a1=(i+1)*Math.PI*2/n-Math.PI/2, mid=(a0+a1)/2;
    const xy=(r,a)=>[106+r*Math.cos(a),105+r*Math.sin(a)].map(v=>v.toFixed(1)).join(' ');
    s+=`<g class="mm-wedge" role="button" tabindex="0" aria-label="Slice ${i+1}" aria-pressed="${chosen.includes(i)}" data-act="slice" data-i="${i}"><path fill="transparent" stroke="#76522c" stroke-opacity=".86" stroke-width="1.75" d="M106 105L${xy(97,a0)}A97 97 0 0 1 ${xy(97,a1)}Z"/>`;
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
