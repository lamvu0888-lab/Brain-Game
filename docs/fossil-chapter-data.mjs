export const fossilIntro = ["fossil-intro","The museum's fossil exhibit is empty! Help your pet collect three clues. Pick any room to begin."];
export const fossilFinish = ["fossil-finish","You restored the exhibit! The leaf imprint tells us about past life, the lower layer gives us an age clue, and the bones help us learn how the animal was built."];

export const fossilClues = [
 {
   id:'traces',title:'The fossil drawer',icon:'shell',exhibit:'Leaf imprint',short:'Find clues left by life long ago.',
   narrative:'The curator left two examples on the workbench. Look closely before choosing what belongs in the fossil case.',
   lesson:['fossil-traces','This ancient shell left its shape in rock. This ancient animal left a footprint. Fossils can preserve remains of living things, or traces they left behind.'],
   question:'Which belongs in the fossil case?',expert:'Which specimen is evidence of life long ago?',
   options:[['fresh','A fresh leaf from the path'],['rock','A leaf shape preserved in rock']],correct:'rock',
   hints:['Look for the clue from long ago.','One leaf is fresh. The other left a shape in rock.'],
   explanation:'The leaf impression preserves the shape of part of a living thing from long ago. An ancient footprint is different: it preserves a trace of what an animal did.',
   transfer:{question:'A new find: which fossil shows what an animal did?',options:[['tooth','A preserved tooth'],['tracks','A trail of ancient tracks in rock']],correct:'tracks',why:'Tracks show where the animal walked. The tooth was part of its body.'}
 },
 {
   id:'layers',title:'The age of the rocks',icon:'strata',exhibit:'Rock-layer map',short:'Find which layer formed first.',
   narrative:'Two fossil records lost their date labels. The rock layers have not been disturbed. Can you work out which layer formed first?',
   lesson:['fossil-layers','Imagine stacking sheets of paper, one at a time. The bottom sheet went down first. Rock layers that have not been disturbed usually work the same way: lower layers are older.'],
   question:'Which layer formed first?',expert:'Which layer of this undisturbed stack is oldest?',
   options:[['low','The lower layer'],['top','The top layer']],correct:'low',
   hints:['Imagine putting sheets of paper down one at a time.','The first sheet ends up under the ones added later.'],
   explanation:'The lower layer was laid down first. In an undisturbed stack of sedimentary rocks, the layers above it formed later.',
   transfer:{question:'A trail of prints lies above a buried shell in undisturbed layers. Which find is usually older?',options:[['trackLayer','The tracks in the upper layer'],['shellLayer','The shell in the lower layer']],correct:'shellLayer',why:'The shell is in the lower layer, which is usually older when the layers have not been disturbed.'}
 },
 {
   id:'assembly',title:'The skeleton workbench',icon:'bone',exhibit:'Restored skeleton',short:'Match bones to the right place.',
   narrative:'A fish skeleton waits in its display frame. One piece has an opening for an eye. Help fit it into the right space.',
   lesson:['fossil-assembly','A fossil skull may have an opening for an eye. Backbones form the spine. The tail belongs at the far end. Shape and position help us fit the pieces together.'],
   question:'Where should the bone with an eye opening go?',expert:'Which part of the exhibit should receive the specimen with an eye socket?',
   options:[['tail','At the tail'],['skull','At the head'],['spine','Along the back']],correct:'skull',
   hints:['Think about where you can find an animal’s eyes.','The opening for an eye tells us this piece is part of the skull.'],
   explanation:'The eye opening fits a skull, so this bone belongs at the front of the skeleton. The row of separate backbones forms the spine.',
   transfer:{question:'A curved row of connected backbones turns up in a new tray. Where should it go?',options:[['back','Along the back'],['front','At the front of the face']],correct:'back',why:'Backbones link together along the back to form the spine.'}
 }
];

export const museumRecordings = Object.freeze(Object.fromEntries(
 [fossilIntro,...fossilClues.map(c=>c.lesson),fossilFinish].map(([id,caption])=>[caption,id])
));

export function cleanFossilDraft(raw) {
 const ids=fossilClues.map(c=>c.id);
 const clues=Object.fromEntries(fossilClues.map(c=>{
   const old=raw?.clues?.[c.id];
   return [c.id,{solved:old?.solved===true,transfer:old?.solved===true&&old?.transfer===true}];
 }));
 const view=raw?.view;
 return {view:view==='exhibit'&&ids.every(id=>clues[id].solved)?view:ids.includes(view)?view:'lobby',clues};
}
