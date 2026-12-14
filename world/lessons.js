import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {festivalOrder,equalShare,transfer,growth,tale,checks} from './rules.mjs';

// Coordinates are in metres, relative to the activity tabletop. All control
// paths, including direct taps and dragging, end at the same rule checks.
export function lesson(id,api) {
  const root=new T.Group(),s=api.state;
  const mats=new Map(),geos=new Map(),targets=new Map();
  let update=()=>{},select=()=>{},paint=()=>{},focus=null,picked=null,
      message='',hintText='',ghost=null,finished=false,answerPage=false;
  // Discard stale answer callbacks when a child quickly taps twice.
  let turn=0,served=null;
  const btn=(label,run)=>{
    const version=turn;
    return {label,run:()=>{if(!finished&&turn===version)run()}};
  };
  const group=(p,x,y,z,key)=>{
    const o=new T.Group();o.position.set(x,y,z);p.add(o);
    if(key){o.name=key;o.userData.action=key;targets.set(key,o)}
    return o;
  };
  function add(p,shape,color,x,y,z,w,h,d){
    if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.65}));
    if(!geos.has(shape)){
      const geo=shape==='ball'?new T.SphereGeometry(1,14,10):
        shape==='box'?new RoundedBoxGeometry(1,1,1,1,.085):
        shape==='ring'?new T.TorusGeometry(1,.051,6,36):
        new T.CylinderGeometry(1,+shape,1,28);
      geos.set(shape,geo);
    }
    const o=new T.Mesh(geos.get(shape),mats.get(color));o.position.set(x,y,z);
    o.scale.set(w,h,d);o.receiveShadow=true;p.add(o);return o;
  }
  const box=(p,c,x,y,z,w,h,d)=>add(p,'box',c,x,y,z,w,h,d);
  const ball=(p,c,x,y,z,w,h=w,d=w)=>add(p,'ball',c,x,y,z,w,h,d);
  const cyl=(p,c,x,y,z,r,h,k=1)=>add(p,k,c,x,y,z,r,h,r);
  const ring=(p,c,x,y,z,r)=>{const o=add(p,'ring',c,x,y,z,r,r,r);o.rotation.x=Math.PI/2;return o};
  function beam(p,c,x,y,z,u,v,w,r){
    const vec=new T.Vector3(u-x,v-y,w-z);
    const o=cyl(p,c,(x+u)/2,(y+v)/2,(z+w)/2,r,vec.length());
    o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vec.normalize());return o;
  }
  const blue=0x3794a5,cream=0xfff0ca,red=0xd94d39,gold=0xffb934,walnut=0x6a3525,green=0x6fba42;
  const save=()=>api.save();
  function ui(title,text,buttons=[],hint='',voice=text){
    message=voice;hintText=hint||voice;
    api.ui(title,text,buttons);
    if(voice)api.say(voice);
  }
  function refresh(){
    turn++;
    picked=focus=ghost=null;
    update=select=()=>{};
    targets.clear();root.clear();answerPage=false;paint();save();
  }
  function end(summary){
    if(finished)return;
    finished=true;s.done=true;api.complete(summary);api.say(summary);
  }
  function question(title,ask,choices,answer,hint,topic,next){
    answerPage=true;
    const buttons=choices.map((label,n)=>btn(String(label),()=>{
      const good=n===answer;
      api.attempt(good,topic);
      if(good){api.sound('collect');next()}
      else{api.sound('retry');ui(title,ask+' '+hint,buttons,hint,hint);message=ask}
    }));
    ui(title,ask,buttons,hint);
  }
  function halo(key,r,base=.028){
    const o=targets.get(key);if(!o)return;
    focus=ring(o,0xffde70,0,base,0,r);
    focus.material.emissive.setHex(0xb4831c);
  }
  // A complete cookie takes one draw call. Bake chip positions only once
  // per serving size and reuse the same coloured mesh for every transfer.
  function cookie(p,x,y,z,r=.125){
    const key='cookie'+r;
    if(geos.has(key))return add(p,key,'chipFinish',x,y,z,1,1,1);
    const o=new T.Group();
    cyl(o,0xb96a2d,0,.024,0,r,.044);
    cyl(o,0xf7bb60,0,.052,0,r*.93,.037,1.07);
    for(let i=0;i<6;i++){
      const a=i*2.4,rd=r*(i===5?.12:.61);
      ball(o,i%3?0x582f24:0x7c3a24,Math.cos(a)*rd,.071,Math.sin(a)*rd,r*.14,.011,r*.15);
    }
    const pieces=o.children.map(child=>{
      child.updateMatrix();
      const g=child.geometry.clone().applyMatrix4(child.matrix);
      const count=g.attributes.position.count;
      const colors=new T.BufferAttribute(new Float32Array(count*3),3);
      const tint=child.material.color;
      for(let i=0;i<count;i++)colors.setXYZ(i,tint.r,tint.g,tint.b);
      g.setAttribute('color',colors);
      return g;
    });
    geos.set(key,mergeGeometries(pieces));
    for(const piece of pieces)piece.dispose();
    if(!mats.has('chipFinish'))mats.set('chipFinish',new T.MeshStandardMaterial({vertexColors:true,roughness:.82}));
    return add(p,key,'chipFinish',x,y,z,1,1,1);
  }
  function bakery(){
    s.order??=festivalOrder(api.grade||2,Math.floor(Math.random()*10000),api.level);
    const {plates,size,total}=s.order;
    s.counts??=Array(plates).fill(0);s.stage??=0;
    const n=s.counts.reduce((a,b)=>a+b,0);
    const plateX=i=>(i-(plates-1)/2)*.92;
    if(s.stage===0){
      const bowl=group(root,.67,0,.05,'bowl');
      cyl(bowl,blue,0,.245,0,.62,.49,.5);
      ring(bowl,cream,0,.468,0,.624);
      cyl(bowl,0xffe8b0,0,.475,0,.58,.037);
      ring(bowl,0x207087,0,.17,0,.421);
      const spoon=group(bowl,0,.44,0);
      beam(spoon,walnut,.12,0,0,.64,.57,-.2,.043);
      ball(spoon,0xc0793e,.12,.017,0,.096,.055,.147);
      const chips=group(root,-.83,0,.08,'chips');
      cyl(chips,red,0,.156,0,.395,.31,.73);
      ring(chips,cream,0,.31,0,.395);
      for(let i=0;i<26;i++){
        const a=i*2.4,r=.061*Math.sqrt(i);
        cyl(chips,i%2?0x553023:0x723d27,r*Math.cos(a),.421-.22*r,r*Math.sin(a),.015,.115,4.4);
      }
      halo('chips',.421);
      ui('Chocolate chip day','Drag the chips into the big mixing bowl.',[],'Tap the red cup, then the blue bowl.');
      select=k=>{
        if(k==='chips'){picked='chips';chips.position.y=.14;ui('Ready to bake','Tap the big blue bowl to add your chips.')}
        else if(k==='bowl'&&picked==='chips'){api.sound('cook');s.stage=1;refresh()}
      };
      return;
    }
    const tray=group(root,0,0,-.61,'cookie');
    box(tray,0x53677c,0,.052,0,2.96,.104,.92);
    box(tray,0xffedc8,0,.109,0,2.78,.028,.806);
    for(const k of [-1,1])box(tray,0x394751,k*1.512,.101,0,.18,.063,.52);
    for(let i=0;i<total-n;i++){
      const columns=Math.ceil(total/2);
      cookie(tray,(i%columns-(columns-1)/2)*Math.min(.48,2.57/columns),.121,Math.floor(i/columns)*.344-.173,.147);
    }
    for(let i=0;i<plates;i++){
      const plate=group(root,plateX(i),0,.555,'plate:'+i);
      cyl(plate,cream,0,.05,0,.427,.091,.82);
      ring(plate,blue,0,.094,0,.409);
      ring(plate,0xf5bc4c,0,.096,0,.365);
      for(let j=0;j<s.counts[i];j++){
        const biscuit=cookie(plate,(j%2-.5)*.3,.1,(Math.floor(j/2)-.5)*.302,.136);
        if(i===served&&j===s.counts[i]-1){
          let t=0;
          update=(_,dt)=>{
            t=Math.min(1,t+dt*3.8);
            biscuit.position.y=.1+Math.sin(t*Math.PI)*.19;
            biscuit.rotation.y=.4*(1-t);
          };
        }
      }
    }
    if(s.stage===1){
      const order='Share '+total+' cookies equally on '+plates+' plates.';
      const text=order+' '+(total-n)+' left.';
      const hint='Drag from the tray to a plate, or tap the tray and then the plate. Give each plate one at a time.';
      const buttons=n?[btn('Start over',()=>{s.counts.fill(0);refresh()})]:[];
      ui('Festival bakery',text+(n?'':' Drag one to a plate.'),buttons,hint,n?'':order);
      message=n?hint:order;
      select=k=>{
        if(k==='cookie'){picked=k;tray.position.y=.105;api.sound('collect');api.ui('Cookie picked up','Tap a plate to share one cookie.',buttons);return}
        if(!k?.startsWith('plate:'))return;
        const i=Number(k.split(':')[1]);
        if(!picked){
          if(s.counts[i]===0){ui('Pick up a cookie','Tap the tray first, then tap a plate.',buttons,hint);return}
          picked=k;targets.get(k).position.y=.086;api.ui('Move a cookie','Choose a different plate.',buttons);return;
        }
        const next=transfer(s.order,s.counts,i,picked==='cookie'?-1:Number(picked.split(':')[1]));
        if(next===s.counts){
          api.sound('retry');picked=null;tray.position.y=0;
          api.ui('Check your groups','Try a plate with fewer cookies.',buttons);
          for(let j=0;j<plates;j++)targets.get('plate:'+j).position.y=0;
          return;
        }
        s.counts=next;served=i;api.sound('pizza-place');
        if(equalShare(next,s.order))s.stage=2;
        refresh();served=null;
      };
    } else {
      const division=s.stage===3,answer=division?size:total;
      const index=(total+size+(division?1:0))%3;
      const choices=[answer-1,answer+1];choices.splice(index,0,answer);
      question(division?'Equal sharing':'Equal groups',
        division?total+' cookies shared equally among '+plates+' friends. How many each?':
          plates+' plates with '+size+' cookies on each. How many cookies altogether?',
        choices,index,division?'Count just one plate.':'Count all the cookies on the plates.',
        division?'division':'multiplication',()=>{
          if(division)end(plates+' × '+size+' = '+total+' cookies. '+total+' ÷ '+plates+' = '+size+' each!');
          else{s.stage=3;refresh()}
        });
    }
  }
  function lab(){
    s.stage??=0;s.beans??=[false,false];s.day??=0;
    const day=s.day;
    let sprout=null;
    for(let j=0;j<2;j++){
      const pot=group(root,j===0?-.795:.795,0,-.35,'pot:'+j);
      const soil=day&&j===0?0x503526:0xa77045;
      cyl(pot,j===0?blue:red,0,.25,0,.44,.494,.71);
      cyl(pot,j===0?0x176576:0xb5422d,0,.453,0,.475,.119);
      ring(pot,cream,0,.509,0,.457);
      cyl(pot,soil,0,.518,0,.421,.056);
      for(let k=0;k<18;k++){
        const a=k*2.4,r=.384*Math.sqrt((k+1)/18);
        ball(pot,k%3?soil:0x926342,r*Math.cos(a),.545,r*Math.sin(a),.035,.018,.029);
      }
      if(s.beans[j]){
        ball(pot,0xf0c280,0,.559,0,.143,.072,.093);
        ball(pot,0x9c5c2a,0,.62,.023,.064,.014,.025);
      }
      const {stem,root:hasRoot,leaves}=growth(day,j===0);
      if(hasRoot)beam(pot,cream,.039,.60,.021,.147,.552,.096,.022);
      if(stem>0){
        sprout=group(pot,0,.55,0);
        const h=.86*stem;
        cyl(sprout,0x419642,0,h/2,0,.027,h,1.5);
        for(let i=0;i<leaves;i++){
          const branch=group(sprout,0,h*(i<2?.54:.89),0);
          branch.rotation.y=i*Math.PI+(i<2?.14:1.01);
          const leaf=ball(branch,i%2?green:0x5da13b,.198,.096,0,.244,.055,.122);
          leaf.rotation.z=.43;
          beam(branch,0xa8d85c,.02,.06,0,.385,.211,0,.012);
        }
        ball(sprout,0x9ecb48,0,h,.005,.057,.113,.052);
        sprout.scale.setScalar(.55);
      }
    }
    if(s.stage===0){
      const seeds=group(root,0,0,.706,'seed');
      box(seeds,0xe8b75f,0,.056,0,.96,.104,.551);
      box(seeds,cream,0,.116,0,.842,.018,.457);
      s.beans.forEach((v,i)=>{
        if(v)return;
        ball(seeds,0xb8622d,(i-.5)*.416,.226,0,.169,.091,.118);
        ball(seeds,0xf1c68a,(i-.5)*.416,.304,.01,.069,.024,.04);
      });
      ui('Bean lab · Simulation','Plant a bean in each pot. Both get the same soil, warmth, air and light.',[],
        'Tap the seed packet, then a pot. Repeat for the other pot.');
      select=k=>{
        if(k==='seed'){picked=k;seeds.position.y=.104;api.sound('collect');api.ui('Plant a seed','Tap an empty pot.',[])}
        if(k?.startsWith('pot:')&&picked==='seed'){
          const i=+k.slice(-1);
          if(s.beans[i]){api.ui('One in each','Try the empty pot.',[]);return}
          s.beans[i]=true;api.sound('build');
          if(s.beans.every(Boolean))s.stage=1;
          refresh();
        }
      };
    }else if(s.stage===1){
      ui('Predict','We will water only the blue pot. Which bean do you think will sprout first?',
        ['Blue','Red','Same time'].map((label,i)=>btn(label,()=>{s.prediction=i;s.stage=2;refresh()})),
        'A prediction is a careful guess. We will test it.');
    }else if(s.stage===2){
      const can=group(root,0,0,.615,'water');
      cyl(can,0x54b8c6,0,.212,0,.274,.421);
      ring(can,0x287e90,0,.413,0,.274);
      cyl(can,0x237b9b,0,.424,0,.21,.015);
      beam(can,0x459fb0,-.219,.16,0,-.57,.499,0,.056);
      ball(can,0xf4b73d,-.585,.51,0,.106,.083,.097);
      const handle=ring(can,0x409bac,.283,.243,0,.171);
      handle.scale.z*=3;
      handle.rotation.x=0;
      halo('water',.31);
      ui('Test your prediction','Drag the can to the blue pot. Leave the red pot dry.',[],
        'Tap the watering can, then the pot on the left.');
      select=k=>{
        if(k==='water'){picked=k;can.position.y=.125;api.ui('Watering can','Choose the blue pot.',[])}
        if(k==='pot:0'&&picked==='water'){
          api.sound('water');s.stage=3;s.day=1;refresh();
        }else if(k==='pot:1')ui('Keep one pot dry','Leave red dry so we can compare the two seeds.');
      };
    }else if(s.stage===3){
      const lines={1:'The bean in moist soil starts taking in water.',2:'A tiny root breaks through the seed coat in the blue pot.',4:'Now a green shoot rises above the soil.',5:'The new leaves open toward the light.',7:'One seedling has leaves. The other bean is still dry.'};
      const days=[1,2,4,5,7],next=days[days.indexOf(day)+1];
      ui('Simulated day '+day,lines[day],[btn(next?'Day '+next:'Compare',()=>{
        api.sound('experiment');if(next)s.day=next;else s.stage=4;refresh();
      })],'Only the blue pot gets water. Watch both pots as days pass.');
    }else if(s.stage===4){
      question('Observe','Which bean sprouted in our model?',['Blue','Red','Both'],0,
        'Look for the pot with a green stem.','observation',()=>{s.stage=5;refresh()});
    }else{
      question('Explain','What did we change that helped the blue seed sprout?',['More light','More heat','Added water'],2,
        'We gave both pots the same warmth, air and light.','germination',
        ()=>end((s.prediction===0?'Your prediction matched! ':'We learned from the test! ')+'Beans need moisture, air and suitable warmth to sprout.'));
    }
    let time=0;
    update=(t,dt)=>{
      time+=dt;if(sprout)sprout.scale.setScalar(.55+.45*Math.min(1,time*1.7));
    };
  }

  function library(){
    s.page??=0;s.check??=0;s.clue??=false;
    const n=s.page;
    // A three-dimensional pop-up book. Each page changes the animated scene
    // on the binding. Finding the gold scrap and freeing the sun advance it.
    const book=group(root,0,.056,.031);
    for(const side of [-1,1]){
      const leaf=group(book,side*.845,0,0);
      leaf.rotation.z=side*.045;
      box(leaf,0x843641,0,0,0,1.704,.123,2.024);
      for(let j=0;j<3;j++)box(leaf,j===1?0xf5cf8e:cream,0,.081+.039*j,0,1.612,.048,1.929);
      box(leaf,0x88bc5b,0,.184,0,1.504,.033,1.8);
      for(const z of [-.923,.923])box(leaf,gold,0,.175,z,1.543,.025,.019);
    }
    box(book,0x359fb8,0,.193,0,.79,.04,1.831);
    for(let i=0;i<8;i++)box(book,0x96e3e3,Math.sin(i*5)*.17,.222,i*.217-.744,.174,.012,.023);
    const bridge=group(book,0,.29,-.078);
    for(let i=-5;i<=5;i++)box(bridge,i%2?0xbc6839:0xdd8f47,i*.132,.053-i*i*.002,0,.122,.072,.57);
    for(let j of [-1,1]){
      for(let k of [-1,0,1])cyl(bridge,walnut,k*.62,.097,j*.257,.034,.31);
      box(bridge,0x964727,0,.211,j*.257,1.38,.05,.053);
    }
    const forest=group(book,1.07,.211,-.47,'tree');
    cyl(forest,walnut,0,.284,0,.084,.535,1.3);
    for(let k=0;k<4;k++)ball(forest,[0x42824f,0x58983f,0x6ab745,0x9ccc42][k],
       k===3?0:Math.sin(k*2.1)*.216,k===3?.95:.634,Math.cos(k*2.1)*.118,.315,.367,.281);
    const bakery=group(book,-1.123,.224,-.57);
    box(bakery,0xffe7ac,0,.216,0,.581,.492,.483);
    if(!geos.has('roof'))geos.set('roof',new T.ConeGeometry(1,1,4));
    const roof=add(bakery,'roof',red,0,.626,0,.481,.35,.48);
    roof.rotation.y=Math.PI/4;
    box(bakery,walnut,-.11,.162,.249,.16,.32,.051);
    box(bakery,blue,.14,.274,.248,.144,.145,.054);
    for(let k=0;k<5;k++)box(bakery,k%2?cream:red,(k-2)*.125,.419,.312,.13,.051,.21).rotation.x=.3;
    // Ribbons and garden flowers frame the miniature scene.
    for(let i=0;i<8;i++){
      const x=(i%2?1:-1)*(1.315+.041*(i%4));
      const z=.038+.207*Math.floor(i/2);
      const flower=group(book,x,.24,z);
      for(let k=0;k<4;k++){
        const a=k*Math.PI/2+i*1.84;
        ball(flower,i%3?0xff7782:cream,.048*Math.cos(a),.044,.046*Math.sin(a),.037,.028,.039);
      }
      ball(flower,gold,0,.075,0,.034);
    }
    const dog=group(book,n<3?-.89:.93,.25,.47,'moss');
    ball(dog,0xc2843d,0,.15,-.081,.158,.154,.256);
    ball(dog,0xf0ae54,0,.362,.065,.183,.169,.156);
    for(let j of [-1,1]){
      ball(dog,walnut,j*.165,.323,.067,.065,.129,.077);
      ball(dog,0x221b20,j*.074,.392,.207,.027,.034,.027);
      ball(dog,cream,j*.092,.055,.039,.061,.062,.083);
    }
    ball(dog,cream,0,.319,.182,.084,.07,.091);
    ball(dog,0x291e19,0,.346,.261,.041,.032,.03);
    const pin=group(book,n<1||n>3?-.19:.88,n<1||n>3?.474:.593,n<1||n>3?-.337:-.116,'sun');
    beam(pin,walnut,0,0,0,0,.717,0,.024);
    const spinner=group(pin,0,.626,.06);
    for(let k=0;k<8;k++){
      const arm=group(spinner,0,0,0);arm.rotation.z=k*Math.PI/4;
      const blade=ball(arm,k%2?0xffc320:0xffdf5c,.017,.159,0,.067,.157,.042);
      blade.rotation.z=.204;
    }
    ball(spinner,red,0,0,.061,.077,.077,.041);
    if(n>3)for(let j of [-1,1])ball(pin,red,.057*j,.046,.044,.084,.051,.044).rotation.z=j*.341;
    pin.visible=n!==1&&n!==2;
    if(n===1){
      const scrap=group(book,-.496,.255,.573,'scrap');
      box(scrap,gold,0,.05,0,.216,.051,.16).rotation.y=-.38;
      halo('scrap',.212);
    }
    update=t=>{
      spinner.rotation.z=n===3?.12*Math.sin(t):t*1.65;
      dog.rotation.z=Math.sin(t*2.2)*.068;
    };
    const next=()=>{api.sound('tap');s.page++;refresh()};
    if(n<tale.length){
      const must=n===1?'scrap':n===3?'sun':'';
      const clue=n===1?'Pick up the scrap':n===3?'Free the sun':'';
      if(must){
        select=k=>{
          if(k===must||(n===3&&k==='tree')){s.clue=true;next()}
          else api.say(n===1?'Look beside the river, near Moss.':'Look for gold among the green leaves.');
        };
      }
      ui('The Lost Sun · '+(n+1)+' / 6',tale[n],
        [ ...(n?[btn('Back',()=>{s.page--;refresh()})]:[]),
          btn(must?clue:n===5?'Story time quiz':'Next',must?()=>select(must):next) ],
        must?(n===1?'Tap the little golden scrap below the bridge.':'Tap the sun in the tree on the right.'):'Turn the page to see what happens next.');
    }else{
      const q=checks[s.check]||checks[0];
      question('Story clues · '+(s.check+1)+' / '+checks.length,q.ask,q.choices,q.answer,q.hint,q.topic,()=>{
        if(s.check===checks.length-1)end('You helped Hana and Moss find the festival sun!');
        else{s.check++;refresh()}
      });
    }
  }

  function pier(){
    s.size??=api.grade===1?2:api.grade>=3?4:3;
    const total=3*s.size;
    s.counts??=[0,0,0];
    const left=total-s.counts.reduce((a,b)=>a+b,0);
    const flock=[];
    for(let i=0;i<3;i++){
      const p=group(root,(i-1)*1.13,0,-.41,'bird:'+i);
      cyl(p,0x96dcfa,0,.068,0,.51,.134);
      cyl(p,0xf6fffc,0,.139,0,.475,.052);
      const bird=group(p,0,.16,0);flock.push(bird);
      const ink=0x203052;
      ball(bird,ink,0,.46,0,.323,.45,.302);
      ball(bird,cream,0,.432,.16,.267,.362,.173);
      ball(bird,ink,0,.886,0,.36,.336,.329);
      for(const side of [-1,1]){
        ball(bird,cream,side*.117,.888,.195,.192,.221,.137);
        ball(bird,ink,side*.127,.94,.323,.047,.06,.025);
        ball(bird,0xffffff,side*.122,.966,.349,.015);
        ball(bird,0xff9716,side*.15,.065,.111,.134,.071,.22);
        ball(bird,ink,side*.329,.474,0,.093,.28,.111,side*.4);
      }
      ball(bird,0xffa229,0,.806,.332,.104,.053,.102);
      for(let j=0;j<s.counts[i];j++)ball(p,gold,(j-(s.counts[i]-1)*.5)*.124,.201,.379,.058);
    }
    update=t=>flock.forEach((p,i)=>{p.rotation.z=Math.sin(t*2.9+i*1.25)*.074});
    if(!left){
      question('Penguin lunch',total+' fish shared equally among 3 penguins. How many did each eat?',
        [s.size+1,s.size,s.size-1],1,'Count the gold markers on one ice floe.','division',()=>end(total+' ÷ 3 = '+s.size+' fish each!'));
      return;
    }
    const fish=group(root,0,0,.665,'fish');
    ball(fish,0x479ebb,0,.203,0,.39,.17,.19);
    ball(fish,0xb8f4fa,0,.154,.071,.322,.114,.14);
    ball(fish,blue,.357,.213,0,.16,.199,.062);
    ball(fish,0x122b47,-.209,.316,.113,.042);
    halo('fish',.454);
    const title='Penguin pier',steps=[btn('Start over',()=>{s.counts=[0,0,0];refresh()})];
    ui(title,'Share '+total+' fish equally. '+left+' left. Drag a fish to a penguin.',steps,'Tap the fish, then a penguin. Feed each one in turn.',left===total?undefined:'');
    if(left!==total)message=hintText;
    select=k=>{
      if(k==='fish'){picked=k;fish.position.y=.25;api.ui(title,'Tap a hungry penguin.',steps);return}
      if(!k?.startsWith('bird:')||picked!=='fish')return;
      const next=transfer({plates:3,size:s.size,total},s.counts,+k.slice(5));
      if(next===s.counts){api.ui(title,'This one is full. Try a different penguin.',steps);return}
      s.counts=next;api.sound('collect');refresh();
    };
  }
  function market(){
    s.price??=api.grade===1?7:api.grade>=3?26:16;
    s.paid??=[];
    const total=s.paid.reduce((a,b)=>a+b,0);
    const till=group(root,0,0,-.47,'till');
    box(till,blue,0,.119,0,1.66,.238,.91);
    box(till,0x234463,0,.25,0,1.54,.048,.77);
    for(let j=0;j<s.paid.length;j++)cyl(till,gold,(j%5-2)*.275,.294+.037*Math.floor(j/5),0,.129,.045);
    const toy=group(root,-1.37,0,-.43);
    ball(toy,red,0,.379,0,.371);
    ring(toy,cream,0,.379,0,.372).rotation.z=.5;
    const buttons=[btn('Undo',()=>{s.paid.pop();refresh()})];
    if(total===s.price){
      const change=(s.price===7?10:s.price>25?30:20)-total;
      question('Count the change','The ball costs '+total+'¢. If you give '+(total+change)+'¢, what change do you get?',
        [change,change+2,change+1],0,'Count up from the price to the amount you gave.','change',()=>end((total+change)+'¢ minus '+total+'¢ leaves '+change+'¢. Good shopping!'));
      return;
    }
    for(const [i,n] of [1,5,10].entries()){
      const p=group(root,(i-1)*1.04,0,.6,'coin:'+n);
      const c=[0xca6e3a,0xaabac4,0xe0e4f2][i];
      for(let j=0;j<3;j++)cyl(p,c,0,.055+.072*j,0,.34,.07);
      ring(p,cream,0,.24,0,.31);
      // Raised digits on the face of each coin.
      const digits=String(n);
      for(let j=0;j<digits.length;j++){
        const x=n===1?-.063:n===10?(j===0?-.204:.087):0;
        for(const k of ({1:[2,5],5:[0,1,3,5,6],0:[0,1,2,4,5,6]})[digits[j]]){
          const flat=k%3===0;
          box(p,0x303347,x+(flat?0:k===2||k===5?.063:-.063),.25,flat?(k/3-1)*.131:k<3?-.065:.065,flat?.15:.03,.019,flat?.03:.15);
        }
      }
    }
    ui('Pawprint market','Ball price '+s.price+'¢. Paid '+total+'¢. Drag coins to the blue tray.',buttons,'Use 1¢, 5¢ and 10¢ coins. Tap a coin and then the tray.',total===0?undefined:'');
    if(total)message=hintText;
    select=k=>{
      if(k?.startsWith('coin:')){
        for(const [key,o] of targets)if(key.startsWith('coin:'))o.position.y=key===k?.159:0;
        picked=k;api.ui('Coin picked up','Tap the tray to pay '+k.slice(5)+'¢.',buttons);
      }else if(k==='till'&&picked){
        const n=+picked.slice(5);
        if(total+n>s.price){api.ui('Try a smaller coin','You need '+(s.price-total)+'¢ more.',buttons);return}
        s.paid.push(n);api.sound('collect');refresh();
      }
    };
  }

  paint={bakery,greenhouse:lab,library,market,pier}[id];
  if(!paint)throw new Error('Unknown tabletop activity');
  refresh();
  function movable(key){
    return !answerPage&&((id==='market'&&key?.startsWith('coin:'))||(id==='pier'&&key==='fish')||(id==='bakery'&&(key==='chips'||key==='cookie'||(key?.startsWith('plate:')&&s.counts[+key.slice(-1)]>0)))||
      (id==='greenhouse'&&(key==='seed'||key==='water')));
  }
  function restore(){
    if(!ghost)return;
    if(ghost.single)root.remove(ghost.o);else ghost.o.position.copy(ghost.home);
    ghost=null;
  }
  function drag(key,point){
    if(finished||!point||!movable(key)||!targets.has(key))return;
    if(!ghost){
      const single=id==='bakery'&&s.stage===1;
      const o=single?cookie(root,0,0,0,.152):targets.get(key);
      o.userData.action=key;
      ghost={o,key,single,home:o.position.clone()};
    }
    ghost.o.position.set(T.MathUtils.clamp(point.x,-1.75,1.75),.27,T.MathUtils.clamp(point.z,-.94,.94));
  }
  function drop(key,target,point){
    restore();if(finished||!movable(key))return;
    const choices=Array.from(targets.keys()).filter(k=>k!==key&&(k==='till'||k.startsWith('bird:')||k==='bowl'||k.startsWith('plate:')||k.startsWith('pot:')));
    if(!choices.includes(target)&&point){
      let best=.69;target=null;
      for(const k of choices){
        const p=targets.get(k).position,d=Math.hypot(p.x-point.x,p.z-point.z);
        if(d<best){target=k;best=d}
      }
    }
    if(!choices.includes(target))return;
    picked=key;select(target);
  }
  return {root,tap:key=>{restore();if(!finished&&!answerPage)select(key)},drag,drop,
    cancel:restore,tick(t,dt){update(t,dt);if(focus)focus.material.emissiveIntensity=1+.31*Math.sin(4*t)},
    hint(){api.say(hintText);return hintText},repeat(){if(message)api.say(message)},
    dispose(){for(const geo of geos.values())geo.dispose();for(const mat of mats.values())mat.dispose();root.clear()}
  };
}
