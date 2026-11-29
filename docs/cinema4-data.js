// Each still depicts one chapter. Hotspots use percentage coordinates in the uncropped frame.
const scene = (name, text, alt, x, y, object, discovery, speaker = 'narrator') =>
  ({name, text, alt, hotspot:{x,y,object,discovery}, speaker});
const choice = (page,prompt,right,others,why) => ({kind:'choice',page,prompt,right,options:[right,...others],why});
const picture = (page,prompt,others,why) => ({kind:'picture',page,prompt,right:page,options:[page,...others],why});
const number = (page,prompt,right,why) => ({kind:'number',page,prompt,right,why});
const events = (page,prompt,steps,why) => ({kind:'order',page,prompt,steps,why});
const short = (page,prompt,answers,why) => ({kind:'short',page,prompt,answers,why});
export const cinemaBooks = {
 birthdaybook:{
  title:'The Invitation with No Address',theme:'Following directions & friendship',atmosphere:'sun',
  images:['studio','market','greenhouse','birthday'],
  invite:'Someone left an invitation in the art studio. Follow its clues to find the party.',
  glossary:{invitation:'A message asking someone to join an event.',landmark:'A place or object that helps you find your way.',fragrant:'Having a pleasant smell.'},
  pages:[
   scene('The folded card','A folded card slid from the paint box. You opened it carefully. The invitation had no address. Instead, someone had drawn three pictures on the back. The first showed a striped awning and a round loaf.','An art desk beside an open window overlooking the waterfront.',85,53,'Paint jars','The card was tucked away with the art supplies.'),
   scene('The first landmark','At the market, a baker pointed to the second picture. “Those are vines,” she said. You thanked her and tucked the invitation into your pocket. A landmark could be a picture instead of a street name.','Baskets of fruit and bread line the shelves of the village market.',24,64,'Market shelf','The market was the first landmark in the drawing.','shopkeeper'),
   scene('A fragrant clue','Beyond the greenhouse door, fragrant plants crowded the windows. The last picture showed a flower with pink petals. You looked through the glass. Across the path stood a tree covered in pink blossoms.','A sunlit greenhouse with a row of plant pots beside the window.',70,60,'Plant pots','The pink flower on the card helped you choose the next path.'),
   scene('An extra chair','Under the tree, your friends were setting the table. One chair was still empty. “We drew the map for you!” they called. You slid the card beside the cake. Next year, you decided, you would draw the invitations.','A birthday cake and chairs under a blossoming tree in the square.',48,56,'Birthday cake','The friends saved a chair for the explorer who followed the map.','child')
  ],
  questions:[
   picture(0,'Where did you find the invitation?',[1,3],'The folded card slid from a paint box in the art studio.'),
   choice(0,'Why did you need the pictures?','The card had no address.',['The card was torn.','The baker had lost the cake.'],'The pictures showed how to find the party.'),
   short(2,'What word describes the pleasant smell of the plants?',['fragrant'],'Fragrant describes a pleasant smell.'),
   events(3,'Follow the invitation in order.',['Find the paint box.','Visit the greenhouse.','Join the party.'],'The pictures led from the art desk to the greenhouse and then to the party.'),
   choice(3,'Why was one chair empty?','The friends had saved a place for you.',['The baker took a chair away.','Nobody liked cake.'],'Your friends expected you to follow their pictures.')
  ]
 },
 gardenbook:{
  title:'The Secret of the Forgotten Garden', theme:'Plants & responsibility', asset:'garden', atmosphere:'sun',
  invite:'Follow a blue ribbon through a garden gate with Mira and Clover.',
  glossary:{mysterious:'Something mysterious makes you curious because you do not understand it yet.',enormous:'Very, very large.',wilting:'Drooping because a plant needs something, such as water.',patient:'Able to keep caring or working even when a change takes time.'},
  pages:[
   scene('The ribbon on the gate','Clover stopped so suddenly that Mira nearly tripped over his tail. A blue ribbon fluttered on an enormous gate. Who had tied it there? Mira lifted the mysterious latch. Beyond it lay a garden she had never seen.','Mira and her golden puppy discover a weathered gate with a blue ribbon.',79,37,'Blue ribbon','It is tied to the latch. Someone once visited this garden.'),
   scene('The thirsty beds','Six flower beds stood in the sun. Their leaves were wilting. Mira pressed a finger into the ground. Even under the crust, the soil was dry. At the far wall she heard a little drip. The old tap still worked!','Mira touches cracked soil beside drooping plants while Clover watches.',59,73,'Dry soil','The soil below the surface is dry, too. The roots need water.'),
   scene('The bucket plan','“Four small buckets for each bed,” Mira decided. She made six marks in the dust. Each time she finished a bed, she rubbed out one mark. By the time the last mark vanished, she had carried twenty-four buckets.','Mira fills a blue bucket at a spout next to the raised flower beds.',76,76,'Blue bucket','Mira uses six groups of four small buckets for these garden beds.','child'),
   scene('A place to return','The next morning, the beds were still quiet. The following afternoon, a leaf stood tall. Mira kept checking the soil. Weeks later, marigolds shone like little suns. Clover slept by the gate. Being patient, Mira decided, could look a lot like coming back.','Mira and Clover rest in a blooming garden while a butterfly visits.',69,23,'Butterfly','When the flowers opened, the butterfly found nectar to sip.')
  ],
  questions:[
   picture(0,'Where did Mira first discover the garden?',[1,3],'The ribbon led her to the enormous wooden gate.'),
   choice(1,'Why did Mira decide the beds needed water?','The soil was dry beneath the crust.',['A butterfly flew away.','Clover was sleepy.'],'The dry soil and drooping leaves gave Mira two clues.'),
   choice(0,'What did enormous tell you about the gate?','It was very large.',['It made a drippy sound.','It was difficult to find.'],'Enormous describes the size of something.'),
   number(2,'Six beds each received four small buckets. How many buckets did Mira carry altogether?',24,'Six groups of four make 24 buckets.'),
   events(3,'Tell the garden story in order.',['Find the ribbon.','Water the beds.','See the marigolds bloom.'],'The ribbon led to the garden, and the flowers bloomed after weeks of care.'),
   short(3,'Mira was willing to wait and keep caring. Finish with her word: “Being ____.”',['patient'],'Patient means giving a change time while you keep caring.')
  ]
 },
 reefbook:{
  title:'A Shell by the Jetty',theme:'Ocean habitats & care',asset:'reef',atmosphere:'tide',
  invite:'Visit a tide pool with Anika and discover who needs a new shell.',
  glossary:{jetty:'A structure that reaches out from the shore into the water.',shelter:'A place or covering that keeps a living thing safe.',tide:'The regular rise and fall of the sea.',habitat:'The place where a living thing gets what it needs.'},
  pages:[
   scene('A window in the rocks','At low tide, Anika and Granddad walked beside the jetty. Water left behind in the rocks made a pool like a little window. Anika crouched so she could see through the ripples without touching the creatures below.','Anika and Granddad explore a tide pool beside a wooden jetty.',45,78,'Tide pool','Seawater can stay in hollows in the rock when the tide goes out.'),
   scene('A moving stripe','A striped shell seemed to walk by itself. Then two tiny claws poked out. “A hermit crab!” whispered Granddad. “Its soft back needs shelter. When it grows, it must find a bigger empty shell.” An amber shell lay nearby.','A hermit crab in a striped shell beside a larger empty shell.',43,74,'Hermit crab','A hermit crab carries an empty snail shell to protect the soft back of its body.','elder'),
   scene('Something that did not belong','Above the pool, a loose ribbon flapped from the jetty. Its end nearly brushed the water. Granddad untied it while Anika held the long tail. They tucked it into his pocket. They left the amber shell exactly where it was.','Anika and Granddad gather a loose blue ribbon above the pool.',46,46,'Loose ribbon','They take away the loose ribbon, which can become litter, and leave the natural shells.'),
   scene('The new front door','The crab felt inside the amber shell. In a flash it slipped out of the striped shell and into its new one. Anika grinned. Her best find was a home she had left behind. As the tide rose, they climbed back up the beach.','Anika watches a hermit crab try a larger amber shell.',60,73,'Amber shell','An empty shell can become shelter for another animal.')
  ],
  questions:[
   picture(1,'Which scene shows the animal that needed shelter?',[0,2],'The little hermit crab carried a striped shell.'),
   choice(1,'Why did the crab need a larger shell?','Its body was growing.',['The tide had changed color.','Its claws were made of ribbon.'],'The growing crab needed more room for its soft body.'),
   short(2,'What loose object did Granddad put in his pocket?',['ribbon','blue ribbon'],'They removed the loose ribbon from the jetty.'),
   events(3,'Put the discoveries in order.',['Spot a striped shell.','Pocket the loose ribbon.','See the crab change shells.'],'Anika saw the crab, helped tidy the jetty, and then saw its move.'),
   choice(3,'Why did Anika feel pleased about leaving the amber shell?','Another living thing could use it.',['She planned to sell the shell.','Granddad had no more pockets.'],'Leaving the shell in its habitat gave the crab a new shelter.')
  ]
 },
 marsbook:{
  title:'A Bridge for Mars',theme:'Space & invention',asset:'mars',atmosphere:'stars',
  invite:'Look through a telescope and test a rover at a mountain observatory.',
  glossary:{observatory:'A place built for looking at the sky.',planet:'A large, rounded world that orbits a star.',model:'Something that represents another object or idea.',obstacle:'Something that blocks a path.'},
  pages:[
   scene('Up the mountain','When the first star appeared, Jin helped Aunt Lin carry a telescope onto the observatory deck. He hoped to see Mars. The mountain air was chilly enough to turn his fingers pink, but he would not go inside yet.','Jin and Aunt Lin carry a telescope onto the mountain observatory deck.',37,68,'Telescope','A telescope gathers light from faraway things and helps us see them better.'),
   scene('The rust-colored light','“There!” Aunt Lin said. Through the telescope, Mars looked like a tiny rusty disk. “That planet looks still from here,” she whispered, “but rovers have rolled over its rocks.” Jin wondered what happened when a wheel met an obstacle.','Jin looks through a telescope while Aunt Lin watches.',71,46,'Eyepiece','Mars looks red because much of its dusty surface contains rusty iron minerals.','elder'),
   scene('One stubborn wheel','Inside, they set a model rover on a tray of sand. A pebble stopped its front wheel. Pushing harder only dug a hole. Jin bent a strip of cardboard over the pebble. This time the rover climbed the little bridge and rolled down the other side.','Jin makes a cardboard ramp for a small rover stopped at a pebble.',69,74,'Cardboard bridge','The cardboard makes a gentle slope over the obstacle.'),
   scene('A different question','Under a blanket on the deck, Jin looked up again. That distant dot was a whole world. “How do engineers test a path before they send a rover?” he asked. Aunt Lin smiled. Tomorrow they would build a rockier tray.','Jin and Aunt Lin sit under a blanket looking at the bright dot of Mars.',76,24,'Mars','A model lets engineers try an idea here on Earth before using it on another world.','child')
  ],
  questions:[
   picture(0,'Where did Jin go to look at Mars?',[2,3],'He and Aunt Lin carried their telescope to the observatory.'),
   choice(1,'What did Mars look like through the telescope?','A small rusty disk.',['A striped silver shell.','A bright green triangle.'],'The rusty disk was the planet Mars.'),
   short(2,'What blocked the model rover’s front wheel?',['pebble','rock','small rock','stone','small stone'],'A pebble on the sand tray blocked the wheel.'),
   events(2,'Arrange Jin’s test in order.',['A wheel gets stuck.','Bend the cardboard.','Drive over the bridge.'],'Jin observed the obstacle, made a ramp and tested it.'),
   choice(3,'Why will Jin make a rockier tray tomorrow?','To test his idea under harder conditions.',['To bring Mars closer.','To keep the telescope warm.'],'A more challenging model can show what still needs work.')
  ]
 },
 bakerybook:{
  title:'The Fourth Picnic Basket',theme:'Equal sharing & kindness',asset:'bakery',atmosphere:'sun',
  invite:'A rain shower brings surprise guests to a seaside bakery.',
  glossary:{batch:'A group of things made together.',equal:'The same in amount or size.',portion:'One share of a larger amount.',shelter:'A place that protects you from the weather.'},
  pages:[
   scene('Three baskets','Rain tapped the bakery windows. Three families waited under the picnic shelter. Kit set three baskets on the counter. Gran lifted a cloth from a fresh batch of twelve cookies. Each had a tiny star pressed into its middle.','Kit sets three baskets on a bakery counter beside Gran.',44,69,'Picnic basket','Every basket is for one family. At first there are three families.'),
   scene('A fair share','Kit put one cookie into each basket, then went around again. After four trips there were no cookies on the tray. “Four cookies for each family,” Kit said. Each portion was equal. Gran began to tie the handles with string.','Star-stamped cookies and wicker baskets in warm bakery light.',49,59,'Star cookie','Twelve cookies shared equally among three families gives each family four.','child'),
   scene('A yellow raincoat','The doorbell jingled. A fourth family stood dripping on the step. Kit frowned at the empty tray. Then came an idea. One cookie came out of each filled basket. Those three cookies went into a fourth basket, just as Gran found another piece of string.','A family in yellow raincoats arrives as Kit rearranges the baskets.',39,45,'Yellow raincoats','A fourth family arrived after the first three baskets had been filled.'),
   scene('Under one roof','At the shelter, nobody needed to count twice. Each of the four families had three cookies. A little girl held hers up against the gray sky. “The stars came out early!” she cried. Kit listened to the rain and decided it was a lovely picnic after all.','The families share cookies under a blue shelter at the seaside.',45,14,'Picnic shelter','A shelter can keep a picnic dry even when the sky is gray.','child')
  ],
  questions:[
   picture(2,'Which scene changed Kit’s plan?',[0,1],'A fourth family arrived at the bakery door.'),
   number(1,'Before the doorbell rang, how many cookies were in each of the three baskets?',4,'Twelve shared among three groups is four in each.'),
   choice(2,'How did Kit fill the fourth basket?','Move one cookie from each filled basket.',['Bake twelve more cookies.','Take all the cookies from one family.'],'The three filled baskets gave one cookie each.'),
   number(3,'When there were four families, how many cookies did each family receive?',3,'Twelve shared equally among four families makes three per family.'),
   events(3,'Put Kit’s plan in order.',['Fill three baskets.','Hear the doorbell.','Share among four families.'],'The doorbell brought surprise guests after the first portions were ready.'),
   choice(3,'Why did the little girl say the stars came out early?','The cookies had stars pressed into them.',['The picnic lasted until midnight.','The rain washed stars down.'],'She was comparing the star on her cookie to a star in the sky.')
  ]
 }
};
export const cinemaCatalog = Object.fromEntries(Object.entries(cinemaBooks).map(([id,b])=>[id,{
 title:b.title,subject:'english',skill:'Story comprehension',place:'castle',type:'language',invite:b.invite
}]));
export function chapterImage(id,page=0) {
 const b=cinemaBooks[id];
 if(!b || !Number.isInteger(page) || !b.pages[page])throw new RangeError('Unknown story chapter');
 if(b.images)return './assets/island5/'+b.images[page]+'.webp';
 return './assets/cinema4/'+b.asset+'-'+(page+1)+'.webp';
}
export const readingModes=['Read to Me','Read Along','Read by Myself'];

const rememberedDetail={
 birthdaybook:short(0,"Where was the card hidden?",["paint box","box of paints"],"The card slipped out of the paint box."),
 gardenbook:short(0,'What color ribbon marked the garden gate?',['blue','blue ribbon','the ribbon was blue'],'A blue ribbon fluttered on the gate where Mira stopped.'),
 reefbook:short(1,'What animal was inside the striped shell?',['hermit crab','crab','a little hermit crab'],'A hermit crab carried the striped shell.'),
 marsbook:short(0,'What instrument did Jin carry to the observatory deck?',['telescope','a telescope','his telescope'],'Jin and Aunt Lin used a telescope to study Mars.'),
 bakerybook:short(2,'Which sound let Kit know more people had arrived?',['doorbell','bell','the doorbell rang','the doorbell ringing','a ringing doorbell'],'The doorbell jingled just before the fourth family arrived.')
};
const wordBanks={
 birthdaybook:{fragrant:["fragrant","dull","sturdy"],"paint box":["paint box","market shelf","cake stand"]},
 gardenbook:{patient:['patient','hasty','sleepy'],blue:['blue','red','silver']},
 reefbook:{ribbon:['ribbon','shell','leaf'],'hermit crab':['hermit crab','snail','shrimp']},
 marsbook:{pebble:['pebble','telescope','light'],telescope:['telescope','camera','lamp']},
 bakerybook:{doorbell:['doorbell','rain','waves']}
};
export function readingQuestions(id,grade=2,level=2){
 const base=cinemaBooks[id].questions;
 return level>=4 || (grade>=4 && level>=3)?[rememberedDetail[id],...base.slice(1)]:base;
}
export function supportWords(id,item,grade=2,level=2){
 return (level<=1 || grade===1&&level<=3)&&item.kind==='short' ? wordBanks[id][item.answers[0]] || [] : [];
}

// Center and radii of the soft depth mask around a foreground subject, in frame percentages.
export const foregroundRegions={
 birthdaybook:[[78,55,18,22],[26,55,17,23],[65,68,18,19],[47,57,19,20]],
 gardenbook:[[28,66,14,26],[15,51,13,22],[23,76,13,12],[24,74,18,17]],
 reefbook:[[39,50,19,27],[45,72,15,13],[44,67,21,28],[60,72,19,18]],
 marsbook:[[42,52,20,32],[54,52,19,29],[36,72,25,17],[46,74,27,25]],
 bakerybook:[[35,48,21,26],[11,37,18,22],[39,44,27,28],[45,66,25,28]]
};
