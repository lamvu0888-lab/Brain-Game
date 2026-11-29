// Original vector scenery. Buildings use the same orthographic ground plane.
const house=(a,b,sign='')=>`<path d="M-24 -21 1 -33 26 -21 26 0 1 12 -24 0Z" fill="${a}" stroke="#594e4d" stroke-width="1.4"/><path d="m1 -11 25 -10v21L1 12Z" fill="#204758" opacity=".17"/><path d="m-30 -20 10 -21 26 -12 28 29 -32 16Z" fill="${b}" stroke="#594e4d" stroke-width="1.6"/><path d="m-30 -20 10 -21 22 33Z" fill="#ffe4af"/><path d="m-17 -29 4 2v6l-4 -2zM12 -10l8 -4v7l-8 4z" fill="#6ca8a5"/><path d="m-12 0 1 -11q3 -6 8 -1v16z" fill="#745454"/>${sign}`;
const cone=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="3" cy="0" rx="13" ry="5" fill="#3c654d" opacity=".23"/><path d="M-3 2v-17h6V2Z" fill="#8f6245"/><path d="m0 -47 -12 22h4l-9 15q19 10 35 0l-9 -15h3z" fill="#397f60"/><path d="M0 -47 1 -7q9 1 17 -3l-9 -15h3Z" fill="#256957"/><path d="m-3 -37 -7 12 6 -3z" fill="#7fbb72"/></g>`;
const petals=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 4v-9" stroke="#478453" stroke-width="2"/><circle cx="0" cy="-5" r="4" fill="${c}"/><circle cx="0" cy="-5" r="1.2" fill="#ffd469"/></g>`;
const building = {
 cottage:house('#ffe5ad','#dc7548','<path d="m13 -44 6 -3v-10l-6 2z" fill="#bd7957"/>'),
 apple:house('#ffe1a4','#dd894a','<g fill="#ed9672"><ellipse cx="3" cy="-33" rx="8" ry="4"/><path d="m-2 -33 4 -3m1 5 4 -4" stroke="#b06947"/></g>'),
 cookie:house('#edcd9b','#bb7253','<path d="m7 -36 6 -2v-29l-6 2z" fill="#af7163"/><path d="m14 -41 7 -4v-29l-7 4z" fill="#cf896b"/><circle cx="-13" cy="-23" r="7" fill="#eba34b" stroke="#ad653d"/><path d="m-15 -26 1 1m3 3 1 1m-5 1 2 1" stroke="#75452b" stroke-width="2"/>'),
 pizza:house('#ffd4ac','#d56b53','<path d="m-28 -13 28 13 5 -8 -28 -12Z" fill="#fff2d6"/><path d="m-23 -18 4 2 -4 8 -4 -2m12 -6 4 2 -4 8 -4 -2m12 -6 4 2 -4 8 -4 -2" fill="#ce6657"/>'),
 shop:house('#f3d99e','#719a8c','<path d="m-27 -14 29 13 5 -7 -29 -13Z" fill="#f6b867"/><path d="m-22 -19 4 2 -4 7 -4 -2m13 -5 4 2 -4 7 -4 -2" fill="#ef8460"/>'),
 plant:`<path d="m-26 -5 25 14 29 -14 -1 -24 -17 -12 -29 13 -7 9Z" fill="#a8dfc2" stroke="#488c79" stroke-width="2"/><path d="m-26 -17 21 12 31 -14m-31 14v13m-10 -38 17 13 25 -12m-13 7v25M-14 -21v23" fill="none" stroke="#e3f3d0" stroke-width="2"/><path d="m-18 -2q-8 -14 3 -12l3 11q0 -11 8 -9l-5 13" fill="#6b9e55"/>`,
 animal:house('#dec28c','#779e6a','<path d="m-33 -4 10 5m-10 -12v11m5 -8v11" stroke="#a77950" stroke-width="3"/>'),
 word:house('#f7d8ae','#826e99','<path d="m-24 -15 17 7 -1 10 -17 -8Z" fill="#ffe8a6"/><path d="m-21 -12 2 1v8l-2 -1m4 -6 3 1v8l-3 -1m5 -5 2 1v8l-2 -1" fill="#777a9e"/>'),
 robot:house('#b9d3cb','#607e93','<path d="m5 -40 9 -4 1 -10 -13 1Z" fill="#dbac73"/><path d="m6 -53 5 -11" stroke="#56727d" stroke-width="2"/><circle cx="11" cy="-64" r="3" fill="#f5b94b"/>'),
 penguin:`<path d="M-30 -3q9 -10 18 -6l13 -11 21 3 10 16 -24 12Z" fill="#9ed7df"/><path d="m-31 -4 17 -13 11 7 8 -12 15 5 10 14 -18 -2 -8 7 -19 -5Z" fill="#f1fcf4"/><path d="M-9 -2q-1 -22 8 -22 9 0 9 22Z" fill="#364d63"/><ellipse cx="0" cy="-7" rx="5" ry="8" fill="#f4eee0"/><path d="m2 -18 7 2 -6 3" fill="#e6a047"/>`,
 tree:`<ellipse cx="1" cy="1" rx="23" ry="8" fill="#4c7855" opacity=".25"/><path d="M-3 4v-26l-10 -8 2 -4 9 8 8 -11 3 4 -4 14V4Z" fill="#976943"/><path d="M-26 -27q-7 -13 5 -20 -3 -12 12 -15 9 -11 21 -1 16 -2 18 13 13 11 -1 23 -23 13 -55 0" fill="#679c57" stroke="#537c49" stroke-width="1.6"/><path d="M-21 -46q4 -12 15 -8m10 -5q9 -4 15 4" fill="none" stroke="#a0bc5c" stroke-width="5" stroke-linecap="round"/><g fill="#ef7855"><circle cx="-18" cy="-36" r="3"/><circle cx="-6" cy="-48" r="3"/><circle cx="11" cy="-32" r="3.5"/><circle cx="20" cy="-45" r="3"/></g>`,
 castle:`<path d="m-25 -12 21 -12 25 8 1 20 -27 10 -20 -10Z" fill="#bfbad0"/><g stroke="#796f83" stroke-width="1.4"><path d="M-27 1v-31h12V6Zm17 8v-32H3v33Zm23 -6v-37h12V-1Z" fill="#decfcf"/><path d="m-30 -29 10 -19 8 18Zm17 6 9 -21 11 21Zm23 -13 10 -22 10 22Z" fill="#6e8da7"/></g><path d="M20 -57v-11l10 4 -10 3" fill="#e7a24f" stroke="#756b65"/>`
};

function prop(id) {
 if(building[id])return building[id];
 if(id==='pine')return cone(0,0,.82);
 if(id==='flowers')return petals(-9,-1,'#e68d76')+petals(1,-5,'#eeb159')+petals(10,0,'#ad9bcb');
 if(id==='path')return '<path d="m-18 -4 9 -5 12 5 -10 5zm15 5 8 -5 11 5 -8 5z" fill="#c6bd92" stroke="#a7976b"/>';
 if(id==='bench')return '<path d="m-13 -4 11 -6 19 6 -12 7z" fill="#c88a51"/><path d="m-12 -3v9m15 -5v8m11 -13v8" stroke="#926547" stroke-width="3"/><path d="m-1 -13 18 6v-5l-18 -7z" fill="#d89e67"/>';
 return '';
}

export function mascot(pet='fox',scarf='teal',stage=0) {
 const band={teal:'#3d9b95',coral:'#e57b5f',plum:'#986ca6'}[scarf]||'#3d9b95';
 let face = pet==='dino' ? `<path d="M42 102q-12 2 -20 -13 2 19 23 23Z" fill="#54956e"/><path d="m49 66 -8 -11 9 -1 -5 -12 10 1 -1 -11 11 5" fill="#e9ab56"/><path d="M45 78q-8 -27 8 -42 19 -15 37 3l8 11q13 0 15 11 0 14 -25 17l-2 14 -39 4Z" fill="#8ac08a" stroke="#446b5b" stroke-width="2.5"/><path d="M83 64q13 3 20 -2" stroke="#496e5c" stroke-width="2" fill="none"/><circle cx="105" cy="54" r="2" fill="#456860"/><path d="M46 80q-13 19 -6 32 19 8 45 -2 4 -14 -4 -31" fill="#7cb480"/><path d="M56 88q10 -8 16 3l4 19 -23 1Z" fill="#f0dba1"/><g fill="#374f53"><ellipse cx="79" cy="48" rx="3" ry="4"/><circle cx="80" cy="47" r="1" fill="#fff"/></g>` :
 `<path d="M45 106q-31 1 -33 -26 7 -16 30 -20 -12 16 7 25" fill="#d5804d" stroke="#7e594a" stroke-width="2.5"/><path d="M12 81q5 -16 30 -21 -7 10 -5 15l-8 -1 -4 5 -3 -2Z" fill="#fff0c9"/><path d="M46 70q-10 18 -7 38 18 11 46 -1 4 -15 -10 -38" fill="#de8d54" stroke="#936348" stroke-width="2.2"/><path d="M50 87q9 -11 18 -2l8 22q-14 6 -26 1Z" fill="#f9ddb0"/><path d="M35 38q-2 -12 0 -29 15 6 23 18 10 -3 19 0 8 -12 23 -16 1 15 -5 31 7 17 -2 28L67 83 42 71q-15 -14 -7 -33Z" fill="#e59a5b" stroke="#79594c" stroke-width="2.4"/><path d="m39 17 4 21 9 -8Zm53 5 -10 10 7 5Z" fill="#ab6757"/><path d="M34 53q18 -3 31 12 15 -14 32 -12l-4 15 -26 14 -23 -11Z" fill="#fff0cc"/><g fill="#3f4645"><ellipse cx="50" cy="49" rx="3.2" ry="4"/><ellipse cx="80" cy="49" rx="3.2" ry="4"/><path d="M59 62q6 -4 13 0 -2 7 -6 7 -4 -1 -7 -7Z"/></g><path d="M66 69v4q4 3 8 -1" stroke="#815a4d" fill="none" stroke-width="1.6"/>`;
 return `<svg class="cq-critter" viewBox="0 0 130 125" role="img" aria-label="${pet==='dino'?'Dinosaur':'Fox'} companion"><ellipse cx="65" cy="114" rx="38" ry="6" fill="#527057" opacity=".23"/><g class="cq-breathe">${face}<path d="m43 79 38 1 -14 14 -8 -8 -14 2Z" fill="${band}" stroke="#527475" stroke-width="1.4"/>${stage>=1?'<circle cx="66" cy="84" r="3.1" fill="#f4cc6a"/>':''}${stage>=2?'<path d="M44 29q6 -17 28 -15 12 1 15 13l9 3q3 4 -13 4 -21 -6 -43 0 -7 -4 4 -5Z" fill="#709375" stroke="#4c705d" stroke-width="2"/><path d="m55 23 23 -2 4 5 -30 1Z" fill="#dda15d"/>':''}</g></svg>`;
}

export function island(p) {
 const invert=Object.fromEntries(Object.entries(p.homeLots).map(([id,i])=>[i,id]));
 const coord=i=>[253+((i%4)-Math.floor(i/4))*47,84+((i%4)+Math.floor(i/4))*24];
 const order=Array.from({length:16},(_,i)=>i).sort((a,b)=>coord(a)[1]-coord(b)[1]);
 const plots=order.map(i=>{
   const [x,y]=coord(i), id=invert[i]||p.decorations[i],name=blueprintsName(id);
   return `<g class="cq-plot" role="button" tabindex="0" data-lot="${i}" aria-label="Plot ${i+1}, ${name}" transform="translate(${x} ${y})"><path class="cq-grass" d="m0 -20 41 20 -41 20 -41 -20Z" fill="${['#a8c67a','#a4c479','#afca80','#acd183'][(i+Math.floor(i/4))%4]}" stroke="#91b570" stroke-width="1"/>${id?`<g class="cq-building">${prop(id)}</g>`:'<path d="m-4 0 3 -4 2 5 5 -3M-16 6l2 -3 1 3" fill="none" stroke="#80a961" stroke-width="1.8"/>'}</g>`;
 }).join('');
 const coast='M47 140 61 128 60 111 96 99 109 88 145 86 159 64 184 65 204 45 240 46 254 34 278 43 295 40 319 56 338 55 359 73 394 78 398 94 427 101 428 115 454 128 448 153 430 167 422 187 390 196 377 214 350 219 327 237 297 238 280 255 254 251 227 254 205 241 181 238 154 223 132 221 113 203 90 199 77 179 59 170Z';
 return `<svg class="cq-island" viewBox="0 0 500 297" aria-label="Your island and its sixteen building plots">
 <defs><linearGradient id="cqSea" x2=".7" y2="1"><stop stop-color="#d0eee4"/><stop offset="1" stop-color="#89caca"/></linearGradient><pattern id="cqWaves" width="63" height="32" patternUnits="userSpaceOnUse"><path d="M4 18q5 2 11 -1m3 1 4 -.5m14 -12q4 1 8 0" fill="none" stroke="#e5f8e8" opacity=".63" stroke-width="2" stroke-linecap="round"/></pattern></defs>
 <rect width="500" height="297" fill="url(#cqSea)"/><rect width="500" height="297" fill="url(#cqWaves)"/>
 <ellipse cx="254" cy="173" rx="212" ry="91" fill="#6eb4b2" opacity=".38"/>
 <path d="${coast}" transform="translate(0 14)" fill="#609a91" stroke="#e3f5d4" stroke-width="9"/><path d="${coast}" transform="translate(0 9)" fill="#b38b68"/>
 <path d="${coast}" fill="#b4d18a" stroke="#dacb95" stroke-width="5" stroke-linejoin="round"/>
 <g>${cone(114,105,.8)}${cone(139,92,.67)}${cone(332,79,.60)}${cone(358,86,.89)}${cone(378,100,.6)}</g>
 <path d="m249 63 183 91 -180 92 -178 -92Z" fill="#dfce9f"/>
 ${plots}${cone(83,177,.67)}${petals(103,186,'#f4a88b')}${petals(115,190,'#db9396')}
 <g fill="none" stroke="#e5f5d7" stroke-linecap="round"><path d="m58 176 8 6m41 23 18 8m242 16 13 -6m38 -33 12 -9"/></g>
 <g transform="translate(436 232)"><path d="m-15 -3 29 1 -9 6 -12 -1Z" fill="#ae744c"/><path d="M1 -3v-24l-15 20Z" fill="#fff0c7"/><path d="m4 -22 9 16 -9 1Z" fill="#db947a"/></g>
 </svg>`;
}

const names={cottage:'Cottage',apple:'Orchard bakery',cookie:'Cookie factory',penguin:'Penguin sanctuary',pizza:'Pizza kitchen',shop:'Market stall',plant:'Botanical garden',animal:'Wildlife lodge',word:'Library',story:'Story castle',robot:'Robot workshop',tree:'Apple tree',pine:'Pine',flowers:'Flowers',path:'Path',bench:'Bench'};
export function blueprintsName(id) {return names[id]||'Empty meadow';}
export function stamp(id) {return `<svg class="cq-stamp" viewBox="-38 -73 76 92" aria-hidden="true">${prop(id)}</svg>`;}
