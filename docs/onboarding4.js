import {pets,petImage,adoptPet} from './pet-catalog.js';
import {escapeText as esc} from './icons.js';

export const explorers=[
  {id:'scout',name:'Trail scout'}, {id:'ranger',name:'Forest ranger'}, {id:'cartographer',name:'Map maker'}
];
export const houses=[
  {id:'cottage',name:'Clover cottage'}, {id:'treehouse',name:'Fern treehouse'}, {id:'lighthouse',name:'Seashell lighthouse'}
];
const image=id=>'./assets/arrival4/'+id+'.webp';
const defaults={puppy:'Maple',kitten:'Clover',fox:'Pip',panda:'Bamboo',rabbit:'Coco',dino:'Pebble'};
const captions=['Welcome to Adventure Island','Choose your explorer','Adopt your companion','Find your first home','Take your first walk'];
const prompts=['What should we call you?','Who will you be on the island?','Choose a friend and give them a name.','Pick a home for you and your companion.','Tap your front door to lead the way home.'];

export function renderOnboarding(root,p,api){
  const initial=p.arrival||{};
  const available=pets.filter(e=>e.starter||initial.revisit&&e.id===p.pet);
  const draft=p.arrival={
    revisit:initial.revisit===true,
    step:Number.isInteger(initial.step)?Math.min(4,Math.max(0,initial.step)):0,
    name:String(initial.name??(p.name==='Explorer'?'':p.name)).slice(0,32),
    explorer:explorers.some(e=>e.id===initial.explorer)?initial.explorer:'scout',
    pet:available.some(e=>e.id===initial.pet)?initial.pet:'puppy',
    petName:String(initial.petName??defaults.puppy).slice(0,24),
    house:houses.some(e=>e.id===initial.house)?initial.house:'cottage',
    walked:initial.walked===true
  };
  let mounted=true;
  const save=()=>api.save?.();
  const q=selector=>root.querySelector(selector);
  const voice=line=>{if(p.voice)api.say?.(line)};
  const message=()=>draft.step===4&&draft.walked?'You found your home! Your next adventure is waiting in the village.':prompts[draft.step];
  function next(){
    if(draft.step===0) {
      if(!draft.name.trim()){q('#arrival-name').setCustomValidity('Enter a name or nickname.');q('#arrival-name').reportValidity();return;}
      draft.name=draft.name.trim();
    }
    if(draft.step===2) {
      if(!draft.petName.trim()){q('#arrival-pet-name').setCustomValidity('Give your companion a name.');q('#arrival-pet-name').reportValidity();return;}
      draft.petName=draft.petName.trim();
    }
    draft.step++;save();draw(true);voice(captions[draft.step]+'. '+message());
  }
  function choiceCards(values,kind,active,src){
    return '<div class="arrival-choices '+(kind==='pet'?'arrival-pets':'')+'">'+values.map(v=>`<button type="button" class="arrival-choice" data-choose-${kind}="${v.id}" aria-pressed="${v.id===active}"><img src="${src(v.id)}" alt=""><span>${esc(v.name)}</span></button>`).join('')+'</div>';
  }
  function draw(focus=false){
    const step=draft.step;
    const pet=pets.find(e=>e.id===draft.pet);
    const house=houses.find(e=>e.id===draft.house);
    const content=step===0?`<form data-arrival-form><label for="arrival-name">${prompts[0]}</label><input id="arrival-name" autocomplete="off" maxlength="32" placeholder="Your name or nickname" required value="${esc(draft.name)}"><button class="arrival-forward" data-arrival-next>Enable Sound &amp; Play</button><button type="submit" data-arrival-quiet>Continue without sound</button></form>`:
      step===1?choiceCards(explorers,'explorer',draft.explorer,image):
      step===2?choiceCards(available,'pet',draft.pet,petImage)+`<p class="arrival-personality" aria-live="polite">${esc(pet.personality)}</p><label for="arrival-pet-name">Your companion’s name</label><input id="arrival-pet-name" autocomplete="off" maxlength="24" required value="${esc(draft.petName)}">`:
      step===3?choiceCards(houses,'house',draft.house,image):
      `<div class="arrival-yard ${draft.walked?'at-home':''}" style="background-image:url('${image(draft.house)}')"><button type="button" data-arrival-walk aria-label="Walk to ${esc(house.name)}">${draft.walked?'Home sweet home':'Front door'}</button><img class="arrival-walker" src="${image(draft.explorer+'-walk')}" alt=""><img class="arrival-follower" src="${petImage(draft.pet)}" alt=""></div>`;
    const nextButton=step>0&&step<4?`<button type="button" class="arrival-forward" data-arrival-next>${['','Meet the pets','Choose a home','Move in'][step]}</button>`:
      step===4?`<button type="button" class="arrival-forward" data-arrival-finish ${draft.walked?'':'disabled'}>Explore my village</button>`:'';
    root.innerHTML=`<section class="arrival4 step-${step}"><div class="arrival-welcomeart" aria-hidden="true"></div><div class="arrival-banner"><span>Adventure Island</span><button type="button" data-arrival-listen aria-label="Hear these instructions">Listen</button></div>
      <div class="arrival-panel"><div class="arrival-progress" aria-label="Step ${step+1} of 5">${captions.map((_,i)=>'<i class="'+(i<=step?'filled':'')+'"></i>').join('')}</div>
      <h1 tabindex="-1">${step===4&&draft.walked?'Welcome home, '+esc(draft.name)+'!':captions[step]}</h1>
      ${step>0?`<p class="arrival-lead">${esc(message())}</p>`:''}${content}
      <div class="arrival-actions">${step>0?`<button class="arrival-back" type="button" data-arrival-back>Back</button>`:''}${nextButton}</div></div></section>`;
    if(focus)q('h1').focus({preventScroll:true});
    q('[data-arrival-listen]').onclick=()=>voice(captions[step]+'. '+message());
    const input=q(step===0?'#arrival-name':'#arrival-pet-name');
    if(input)input.oninput=()=>{input.setCustomValidity('');draft[step===0?'name':'petName']=input.value;save()};
    if(step===2)input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();next()}};
    const form=q('[data-arrival-form]');
    if(form)form.onsubmit=e=>{e.preventDefault();api.chooseSound?.(!e.submitter?.hasAttribute("data-arrival-quiet"));next()};
    else if(q('[data-arrival-next]'))q('[data-arrival-next]').onclick=next;
    if(q('[data-arrival-back]'))q('[data-arrival-back]').onclick=()=>{draft.step--;draft.walked=false;save();draw(true);voice(message())};
    for(const [attr,key] of [['explorer','explorer'],['pet','pet'],['house','house']]){
      root.querySelectorAll('[data-choose-'+attr+']').forEach(b=>b.onclick=()=>{
        const v=b.getAttribute('data-choose-'+attr);
        if(key==='pet'&&(!draft.petName.trim()||draft.petName===defaults[draft.pet]||draft.petName===pets.find(e=>e.id===draft.pet)?.defaultName))draft.petName=defaults[v]||pets.find(e=>e.id===v).defaultName;
        draft[key]=v;save();draw();q('[data-choose-'+attr+'="'+v+'"]').focus({preventScroll:true});
        api.sound?.('tap');if(key==='pet')voice(pets.find(e=>e.id===v).personality);
      });
    }
    if(q('[data-arrival-walk]'))q('[data-arrival-walk]').onclick=()=>{
      if(draft.walked)return;
      draft.walked=true;save();q('.arrival-yard').classList.add('at-home');q('[data-arrival-walk]').textContent='Home sweet home';
      q('h1').textContent='Welcome home, '+draft.name+'!';q('.arrival-lead').textContent=message();q('[data-arrival-finish]').disabled=false;
      api.sound?.('build');voice(message());
    };
    if(q('[data-arrival-finish]'))q('[data-arrival-finish]').onclick=()=>{
      if(!draft.walked||!mounted)return;
      if(draft.revisit)adoptPet(p,draft.pet,draft.petName);
      Object.assign(p,{name:draft.name,explorer:draft.explorer,house:draft.house,pet:draft.pet,petName:draft.petName,onboardingComplete:true,arrival:null});
      save();api.complete?.('village');
    };
  }
  draw();voice(captions[draft.step]+'. '+message());
  return ()=>{mounted=false;};
}
