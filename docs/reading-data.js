export function shuffled(list, seed) {
  const values = [...list];
  let state = Number(seed) >>> 0;
  for (let i = values.length - 1; i > 0; i--) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    const j = Math.floor((state / 4294967296) * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

export const words = [
  [['sun','The star that lights our day.','The sun warms the meadow.'],['cup','A small container for drinking.','Water fills the cup.'],['leaf','A flat part of a plant that collects light.','A green leaf grows on the branch.']],
  [['apple','A round fruit that grows on a tree.','Pip picked an apple in the orchard.'],['shell','A hard covering that protects some animals.','The snail pulled into its shell.'],['brush','A tool with bristles.','Mia painted the sign with a brush.']],
  [['anchor','A heavy object that holds a boat in place.','The anchor kept the boat near the dock.'],['planet','A large world that travels around a star.','Our planet takes a year to go around the Sun.'],['bridge','A crossing built over a gap.','We crossed the stream on a bridge.']],
  [['compass','A tool with a needle that points north.','Her compass helped her find the trail.'],['lantern','A light you can carry.','The lantern lit the forest path.'],['feather','A light covering that grows on a bird.','One feather floated down.']],
  [['telescope','A tool for looking at faraway things.','The telescope showed a bright crater on the Moon.'],['satellite','An object that orbits another object in space.','The Moon is Earth’s natural satellite.'],['sprout','A young shoot beginning to grow.','A sprout pushed through the soil.']]
];
export const sentences = [
  ['The fox can run.','A bird sings.','My shell is blue.'],
  ['The little owl hoots.','A green frog jumps.','Pip carries the red lantern.'],
  ['The tiny moth unfolds its wings.','A hungry rabbit nibbles the clover.','The golden acorn rolls downhill.'],
  ['The bright lighthouse guides boats through fog.','The watchful heron waits beside the pond.','Clouds drift across the quiet harbor.'],
  ['Because the wind shifted, our boat turned.','When night falls, the forest grows quiet.','After we crossed, the bridge swung gently.']
];

export function wordFor(grade,seed){const list=words[Math.max(0,Math.min(4,grade-1))];return list[(seed>>>0)%list.length]}
export function sentenceFor(grade,seed){const list=sentences[Math.max(0,Math.min(4,grade-1))];return list[(seed>>>0)%list.length]}

const question = (prompt,answer,others,why)=>({prompt,answer,choices:[answer,...others],why});
export const bookTitles = {dragon:'The Bell Beyond the Bridge',mia:'Mia and the Little Dragon',pool:'A Window in the Rocks'};
export function chapters(book, route) {
  if(book==='mia') return [
    'Mia found a tiny dragon under a tree. Its wing was hurt, and it looked frightened.',
    'Mia brought the dragon water and made a soft bed. She asked a grown-up for help.',
    'Days later, the dragon was stronger. It flew home, and Mia felt proud of her kindness.'
  ];
  if(book==='pool') return [
    'Low tide uncovers a window in the rocks. You kneel beside it with June, the island ranger. Even though the sea has moved away, a little seawater stays trapped here. This is a tide pool.',
    route==='shell'?'You follow a striped shell. It inches along on one broad foot. A sea snail is scraping tiny algae off a rock. The shell protects its soft body.':'You follow a waving claw. A small shore crab slips sideways under a ledge. The dark crack hides it from a hungry gull circling above.',
    'June points to a pale line higher on the rock. Water covered this line earlier. You draw the shape of the pool in your notebook and leave each creature where it lives.',
    'Later, you watch from higher ground. A wave pours over the rim. The shallow pool joins the sea again. Your drawing caught a place that changes twice in one visit.'
  ];
  return [
    'At the edge of the forest, a silver bell rings once. You find a small dragon curled beneath an oak. “My flock follows our bell,” she whispers. “But the bridge is broken.” A red feather is caught on a branch.',
    route==='ridge'?'You follow the ridge, a long strip of high ground. From above, you spot three wooden boards on the riverbank. Down the hill you go, with the little dragon close behind.':'You follow the brook, a small stream. Beneath the willow, three boards rest on a patch of dry ground. The little dragon steadies them while you carry them to the gap.',
    'Two boards reach only halfway. Together you slide the third board across the last gap. On the far bank, a lantern glows beside a tall bell tower. The dragon holds out the red feather.',
    'You lift the feather and ring the silver bell. A red-winged dragon circles once, spots the bright feather, and lands gently beside her little one. The forest grows quiet again. This time, the little dragon is home.'
  ];
}
export function questions(book,route) {
  if(book==='mia')return [
    question('Where did Mia find the dragon?','Under a tree',['Inside a boat','On a roof'],'The dragon was under a tree.'),
    question('Why did the dragon look frightened?','Its wing was hurt',['It lost a map','It was cold'],'A hurt wing kept the dragon from flying.'),
    question('What did Mia bring?','Water',['A kite','A lamp'],'Mia brought water and made a soft bed.'),
    question('What does frightened mean?','Scared',['Sleepy','Hungry'],'Frightened means scared.'),
    question('What is the main idea?','Kindness can help someone recover',['All dragons live in trees','Hurrying helps everyone'],'Mia gave the dragon what it needed to recover.')
  ];
  if(book==='pool')return [
    question('Why was there still water in the rocks?','The rock rim held it',['Rain filled a bucket','The ranger poured it'],'The rim traps seawater when the tide falls.'),
    route==='shell'?question('How did the snail move?','On a broad foot',['On six legs','On two fins'],'Its broad foot slid along the rock.'):question('Why did the crab hide?','A gull was overhead',['The pool was frozen','June fed it'],'A dark crack sheltered it from the gull.'),
    question('What did the pale line tell you?','Water had been higher',['The rock was painted','A fish made it'],'The line marked an earlier water level.'),
    question('What happened after you drew the pool?','A wave came over the rim',['The pool dried forever','June moved the animals'],'Later, a wave rejoined the pool to the sea.'),
    question('Why did you leave the creatures there?','The pool is their habitat',['They belong in a book','The tide never changes'],'The pool is a living habitat.')
  ];
  return [
    question('What were you trying to do?','Reunite a dragon with her flock',['Collect every lantern','Build a tower'],'The little dragon wanted to reach her family.'),
    route==='ridge'?question('Which clue did the high ridge reveal?','Boards on the riverbank',['A hidden bell','A boat in a cave'],'From the ridge you spotted three boards.'):question('What was the brook?','A small stream',['A tall tree','A stone wall'],'You followed the small stream to find boards.'),
    question('What did the third board do?','Closed the gap in the bridge',['Made the hill taller','Covered the lantern'],'The last board completed the crossing.'),
    question('What came just before the red dragon landed?','You rang the bell and raised the feather',['You found the boards','The bridge broke'],'The bell attracted the flock and the feather marked the spot.'),
    question('Why was the feather useful?','It helped the family spot you',['It could make the bridge float','It made the bell louder'],'The bright red feather was easy to spot from the air.')
  ];
}
export function robotBoard(grade,seed,level=2) {
  const size=grade<3?4:5, len=size*size;
  let col=0,row=size-1;const open=[row*size];
  // Shuffle required right and up steps to carve a walkable route first.
  const path=shuffled([...Array(size-1).fill('E'),...Array(size-1).fill('N')],seed);
  for(const dir of path){if(dir==='E')col++;else row--;open.push(row*size+col)}
  const extra=shuffled(Array.from({length:len},(_,i)=>i).filter(i=>!open.includes(i)),seed^172);
  const rocks=extra.slice(0,Math.min(extra.length,Math.max(1,grade+Math.floor(level/2)-1)));
  return {size,start:(size-1)*size,goal:size-1,rocks,path};
}
export const directions = {N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]};
export function move(board,pos,dir){
  if(!directions[dir])return null;
  const [dx,dy]=directions[dir],x=pos%board.size+dx,y=Math.floor(pos/board.size)+dy,q=y*board.size+x;
  return x<0||x>=board.size||y<0||y>=board.size||board.rocks.includes(q)?null:q;
}

const wordCases = [
  [
    ['big','A big rock blocks the tiny path.','large','huge','small','tiny','rock'],
    ['hot','The lantern feels hot after burning for hours.','heated','scorching','cold','chilly','lantern']
  ],[
    ['quiet','The owl tiptoes through the quiet library while the baby dragon sleeps.','silent','hushed','loud','noisy','dragon'],
    ['tiny','A tiny crab can hide inside the smallest crack in the tide pool.','small','little','huge','enormous','crab']
  ],[
    ['swift','The swift rover reaches the bridge before the other carts.','quick','speedy','slow','sluggish','rover'],
    ['bright','The bright lantern lights up even the darkest part of the path.','radiant','brilliant','dim','dull','lantern']
  ],[
    ['sturdy','The sturdy bridge holds all the heavy market carts without bending.','strong','solid','flimsy','fragile','bridge'],
    ['scarce','Fresh apples are scarce after the early frost. Most baskets are empty.','rare','uncommon','plentiful','abundant','apple']
  ],[
    ['tranquil','The shore is tranquil. Even the water around the shells is calm.','peaceful','serene','turbulent','chaotic','shell'],
    ['vivid','The feather’s vivid color stands out against the gray stones.','intense','vibrant','muted','faded','feather']
  ]
];
export function caseFor(grade,seed) {
  const shelf=wordCases[Math.max(0,Math.min(4,Math.floor(grade)-1))];
  const [word,scene,s1,s2,a1,a2,icon]=shelf[(seed>>>0)%shelf.length];
  return {word,scene,icon,tiles:shuffled([{text:s1,type:'same'},{text:s2,type:'same'},{text:a1,type:'opposite'},{text:a2,type:'opposite'}],seed^130)};
}
