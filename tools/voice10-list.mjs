// Fixed lines only. Never inject saved nicknames or profile data here.
import {species} from '../world/fishing.js';
import numberCues from './voice10-numbers.mjs';
import {tale,checks} from '../world/rules.mjs';
import {places} from '../world/nav.mjs';
import {recordings} from '../docs/audio-bank5.js';
import {pizzaRecordings} from '../docs/pizza-audio.mjs';
import {museumRecordings} from '../docs/fossil-chapter-data.mjs';
const script=[];
function cue(bank,text,voice='af_heart',speed=.95,reading=text){
  if(!script.some(line=>line.text===text))script.push({bank,text,voice,speed,reading});
}
for(const [i,text] of tale.entries()){
 const direction=[
   'On festival day, Hana hung a golden pinwheel above the bridge. “Our paper sun will welcome everyone!” she said.',
   'A gust of wind tugged it free! The sun tumbled away. Hana searched the bridge... but she saw only one shiny scrap.',
   'Her puppy, Moss, sniffed the scrap. It smelled of honey from the bakery! Hana had made the pinwheel there that morning.',
   'Moss dashed toward the trees! Hana spotted a glimmer, a tiny flash of gold, between the green branches.',
   'The pinwheel was caught in a low branch. Hana gently lifted it out. This time, she tied its stick to the rail with a sturdy red bow.',
   'The pinwheel spun in the breeze. As the first guests crossed the bridge, Hana gave Moss a special dog biscuit. They had saved the festival sun together!'
 ];
 cue('sun',text,'af_heart',[.93,.98,.92,.96,.92,.93][i],direction[i]);
}
for(const {ask,hint} of checks)cue('sun',ask);
const voices={bakery:'af_bella',greenhouse:'am_michael',library:'af_heart',home:'am_puck',market:'af_sarah',pier:'am_fenrir'};
for(const [id,p] of Object.entries(places))cue('village',p.line,voices[id],.96);
for(const [line,voice,speed] of [
 ['Hello, explorer! I am ready to play.','af_bella',.97],
 ['All aboard! Steer with the stick, or tap the water.','am_puck',.94],
 ['Look for the ripples. Tap the water to cast your line.','am_puck',.94],
 ['A bite! Reel it in!','am_puck',.97],
 ['What a beautiful fish! Let’s set it free.','af_bella',.94],
 ['Whee! Here we go!','af_bella',.98],
 ['Tap to swing higher!','af_bella',.96],
 ['Choose a block, then tap a square. Tap the same spot to build higher.','am_puck',.94],
 ['You did it! Let’s try another adventure.','af_bella',.95],
 ['Tap a path to walk with your puppy. Tap the map to find the playground and boats.','af_bella',.95],
 ['Tap the table to start. Use the map to go outside.','af_bella',.96],
 ['Tap a building, or tap the map to visit any place.','af_bella',.96],
 ['Welcome to Adventure Island. Can you hear me?','af_heart',.95]
])cue('village',line,voice,speed);
for(const {hint} of checks)cue('sun',hint);
for(const text of ['Look beside the river, near Moss.','Look for gold among the green leaves.','Tap the little golden scrap below the bridge.','Tap the sun in the tree on the right.','Turn the page to see what happens next.','You helped Hana and Moss find the festival sun!'])cue('sun',text);
for(const text of [
 'Drag the chips into the big mixing bowl.','Tap the red cup, then the blue bowl.','Tap the big blue bowl to add your chips.',
 'Drag from the tray to a plate, or tap the tray and then the plate. Give each plate one at a time.',
 'Tap the tray first, then tap a plate.','Count just one plate.','Count all the cookies on the plates.'
])cue('village',text,voices.bakery);
for(const text of [
 'Plant a bean in each pot. Both get the same soil, warmth, air and light.','Tap the seed packet, then a pot. Repeat for the other pot.',
 'We will water only the blue pot. Which bean do you think will sprout first?','A prediction is a careful guess. We will test it.',
 'Drag the can to the blue pot. Leave the red pot dry.','Tap the watering can, then the pot on the left.',
 'Leave red dry so we can compare the two seeds.','The bean in moist soil starts taking in water.',
 'A tiny root breaks through the seed coat in the blue pot.','Now a green shoot rises above the soil.',
 'The new leaves open toward the light.','One seedling has leaves. The other bean is still dry.',
 'Only the blue pot gets water. Watch both pots as days pass.','Which bean sprouted in our model?',
 'Look for the pot with a green stem.','What did we change that helped the blue seed sprout?',
 'We gave both pots the same warmth, air and light.',
 'Your prediction matched! Beans need moisture, air and suitable warmth to sprout.',
 'We learned from the test! Beans need moisture, air and suitable warmth to sprout.'
])cue('village',text,voices.greenhouse);
for(const text of ['Count the gold markers on one ice floe.','Tap the fish, then a penguin. Feed each one in turn.'])cue('village',text,voices.pier);
cue('village','Count up from the price to the amount you gave.',voices.market);
cue('village','Use 1¢, 5¢ and 10¢ coins. Tap a coin and then the tray.',voices.market,.95,'Use one cent, five cent, and ten cent coins. Tap a coin and then the tray.');
for(const [text,key] of Object.entries(recordings)){
 const story=key.split('-')[0];
 const voice=({birthdaybook:'af_bella',gardenbook:'af_heart',reefbook:'am_michael',marsbook:'af_heart',bakerybook:'af_bella',chapter:'af_heart'})[story];
 if(voice)cue('classic',text,voice,.95);
}
// Every possible festival order is a 2, 3 or 4 by 2, 3 or 4 rectangle.
// Preserve the exact display strings while spelling symbols out for the actor.
const words=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen'];
words[20]='twenty';words[26]='twenty-six';words[30]='thirty';
function math(text,role){
  const reading=text.replaceAll('×','times').replaceAll('÷','divided by').replaceAll('=','equals')
    .replaceAll('¢',' cents').replace(/\d+/g,n=>words[+n]);
  cue('math',text,voices[role],.95,reading);
}
for(const size of [3,2,4]){
 const total=3*size;
 math(`Share ${total} fish equally. ${total} left. Drag a fish to a penguin.`,'pier');
 math(`${total} fish shared equally among 3 penguins. How many did each eat?`,'pier');
 math(`${total} ÷ 3 = ${size} fish each!`,'pier');
}
for(const [price,payment] of [[16,20],[7,10],[26,30]]){
 math(`Ball price ${price}¢. Paid 0¢. Drag coins to the blue tray.`,'market');
 math(`The ball costs ${price}¢. If you give ${payment}¢, what change do you get?`,'market');
 math(`${payment}¢ minus ${price}¢ leaves ${payment-price}¢. Good shopping!`,'market');
}
for(const plates of [3,2,4]){
 for(const size of [3,2,4]){
  const total=plates*size;
  math(`${plates} plates with ${size} cookies on each. How many cookies altogether?`,'bakery');
  math(`${total} cookies shared equally among ${plates} friends. How many each?`,'bakery');
  math(`${plates} × ${size} = ${total} cookies. ${total} ÷ ${plates} = ${size} each!`,'bakery');
 }
}
for(const plates of [3,2,4]){
 for(const size of [3,2,4]){
  math(`Share ${plates*size} cookies equally on ${plates} plates.`,'bakery');
 }
}
for(const text of Object.keys(pizzaRecordings))cue('quests',text,voices.bakery);
for(const text of Object.keys(museumRecordings))cue('quests',text,voices.greenhouse);
for(const fish of species){
 const text=`${fish.name}. ${fish.cm} centimeters. ${fish.fact}`;
 const length=({15:'Fifteen',21:'Twenty-one',32:'Thirty-two'})[fish.cm]??fish.cm;
 cue('wildlife',text,'af_heart',.95,text.replace(String(fish.cm),String(length)));
}
console.log(JSON.stringify([...script,...numberCues]));
