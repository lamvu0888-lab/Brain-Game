export const $=id=>document.getElementById(id);
const icons={
 close:'M6 6l12 12M18 6 6 18',pause:'M8 5v14M16 5v14',
 build:'M3 20 13 10m-3-5 4-3 7 7-3 4zM2 19l3 3M8 12l4 4',
 view:'M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 0-8 0 4 4 0 0 0 8 0',
 map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17m6-14v17',
 hint:'M9 17h6v-1c0-3 4-3 4-8a7 7 0 0 0-14 0c0 4 4 5 4 8zM10 21h4',
 audio:'M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5'
};
export function icon(id,key=id){$(id).innerHTML='<svg viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>'}
for(const i in icons)if($(i))icon(i);
export const sheet=$('sheet'),box=$('contents');
$('close').onclick=()=>sheet.close();
export function button(label,fn,parent=box,style=''){
 const b=document.createElement('button');b.textContent=label;b.className=style;b.onclick=fn;parent.append(b);return b;
}
export function link(label,url){
 const l=document.createElement('a');l.textContent=label;l.href=url;box.append(l)
}
export function text(s){const p=document.createElement('p');p.textContent=s;box.append(p)}
export function field(label,value,options){
 const line=document.createElement('label');line.textContent=label;
 const el=document.createElement(options?'select':'input');
 if(options)for(const o of options)el.add(new Option(o,o));
 else el.maxLength=20;
 el.value=value;line.append(el);box.append(line);return el;
}
export function modal(title){
 box.replaceChildren();sheet.querySelector('h2').textContent=title;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;
}
let message;
export function notify(s,ms=3000){
 clearTimeout(message);$('notice').hidden=false;$('notice').textContent=s;message=setTimeout(()=>$('notice').hidden=true,ms);
}
export function choices(id,list){
 const tray=$(id);tray.replaceChildren();for(const v of list)button(v.label,v.run,tray,v.active?'active':'');
}
