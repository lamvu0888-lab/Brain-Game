// Only published dialogue and game prompts are included, never player text.
const greetings={
 leo:['I’m Leo! Want to play soccer with me?', 'My teammate is back! Shall we play another game?'],
 hana:['Hi! I’m Hana. Want to play hide-and-seek?', 'You found me again! Ready for another adventure?'],
 mia:['I’m Mia! Can your pet play tag with us?', 'My two favorite runners! Want to play again?'],
 oliver:['I’m Oliver. Will you help me build a bridge?', 'Welcome back, builder! Let’s visit the lake.'],
 bella:['I’m Bella. Want to make some music together?', 'There you are! Let’s play a new tune.']
};
const welcomes={
 farm:'Welcome to Happy Farm! Let’s see what’s growing.',
 beach:'Welcome to Sunny Beach! Can you hear the waves?',
 city:'Welcome to Discovery City! What will we invent today?',
 mountain:'Welcome to Adventure Mountain! Let’s play in the snow.',
 dream:'Welcome to Dream Island! Follow the stars.'
};
const cast={
 leo:['am_puck',.96,1.145], hana:['af_bella',.98,1.08],
 mia:['af_sky',.96,1.075], oliver:['am_liam',.93,1.15],
 bella:['af_nova',.965,1.065], narrator:['af_heart',.97,1]
};
const lines=[];
function record(bank,id,script){
 const [voice,speed,pitch]=cast[id];
 for(const text of script)lines.push({bank,text,voice,speed,pitch,reading:text});
}
for(const [id,script] of Object.entries(greetings))record('friends',id,script);
record('friends','hana',['Pass it here, Leo!']);
record('friends','leo',['Here it comes, Hana!']);
record('friends','mia',['Oliver, can we build a little birdhouse?']);
record('friends','oliver',['Yes! Let’s give it a bright blue roof.']);
record('friends','bella',[
 'I learned a new song today!',
 'Listen closely. Can you play those notes back to me?',
 'That was beautiful! Let’s play another song.'
]);
record('friends','narrator',[
 'Pass to your teammate or tap the goal to shoot!',
 'Goal! What a team!',
 'Find three friends. Tap a hiding spot or ask your pet for a clue.',
 'You found me!',
 'Tag the friend with the golden star, then run away!',
 'Tag! Your turn to run!',
 'Bounce through the hoops. Tap a trampoline or follow the stars!',
 'You did it! Let’s play again!'
]);
record('trails','oliver',[
 'Let’s fix the bridge! Tap the yellow ruler to measure the gap.',
 'Six meters! Pick some wood, then bring it to the bridge.',
 'Great fit! Bring another piece.',
 'That piece is too long. Pick a shorter one.',
 'We did it! Let’s cross into Whispering Forest.',
 'One meter to go.', 'Two meters to go.', 'Three meters to go.',
 'Four meters to go.', 'Five meters to go.'
]);
record('trails','narrator',Object.values(welcomes));
record('trails','narrator',[
 'Pick three apples, then press them into juice!',
 'Fill your bucket, then build a sandcastle!',
 'Find three parts to launch a rocket!',
 'Roll three snowballs to make a snowman!',
 'Find the three crystals and wake the rainbow!'
]);
console.log(JSON.stringify({greetings,welcomes,lines}));
