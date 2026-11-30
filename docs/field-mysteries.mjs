// Select post-investigation evidence questions without changing original mission seeds.
const banks={
 fossil:[
  [
   ['What clue helped you place the skull in the museum frame?',['The eye opening','The long row of backbones','The fin-shaped end'],0,'The skull has the eye opening. Backbones form the spine, and the fin-shaped piece goes at the tail.','Look at the front of your fossil.'],
   ['What was the safest tool to uncover the fossil?',['A heavy hammer','A soft brush','A bucket of water to wash the bones away'],1,'A soft brush gently removes loose material without easily damaging the bones.','Pick the tool that moves dirt without striking the bones.'],
   ['Which finding best supports the idea that this place was once underwater?',['A fresh leaf on the path','The color of the brush','A fish skeleton buried in rock'],2,'A buried fish fossil is evidence of past water nearby. Other fossils and rocks can add more clues.','Pick an old clue from an animal that lived in water.']
  ],[
   ['You find shell fossils in the same layer as the fish. How does that change your idea?',['A former watery habitat is more likely','The fish could fly','The exact age of the layer is now known'],0,'Different fossils from water-living animals support the same idea. They do not tell us the exact age by themselves.','Do both discoveries point to the same habitat?'],
   ['In two undisturbed rock layers, which fish fossil is usually older?',['The fossil in the top layer','The fossil in the lower layer','They must be the same age'],1,'In undisturbed layers, the sediment below usually built up first. Its fossils are usually older.','Imagine adding sheets of paper one at a time. Which sheet went down first?'],
   ['One bone looks different from the others. What should the museum do next?',['Paint it to match','Assume it is from the same fish','Record its location and compare it with other specimens'],2,'A location record and comparisons let others check the evidence. The unusual bone might be from another animal.','Pick the action that collects more evidence without changing the bone.']
  ]
 ],
 weather:[
  [
   ['After a sunny day, a puddle is smaller. Where did some water go?',['Into the air as invisible water vapor','Into the sunlight as a solid','It stopped being water'],0,'Some liquid water evaporated into water vapor. It is still water, just in a different state.','Remember what sunshine did to your model lake.'],
   ['Drops appear outside a cold cup. What formed those drops?',['Ice melted through the cup','Water vapor in the air cooled near the cup','The cup made new water'],1,'Water vapor in the air cooled near the cup and condensed into liquid drops.','Think about what happened when you cooled moist air in the lab.'],
   ['What can happen when tiny water drops in a cloud join and grow?',['They become sunlight','They must stay in the cloud','They can fall as rain'],2,'When droplets grow large enough, they can fall out of the cloud as rain.','Remember your final action with the cloud.']
  ],[
   ['Two equally damp, identical cloths are in still air with the same humidity. Which should dry faster?',['The warmer cloth','The cooler cloth','Temperature cannot change drying'],0,'When the other conditions stay the same, warmer water generally evaporates faster.','Which cloth has more heat to help water escape into the air?'],
   ['Why might a real cloud form at a different temperature from your model?',['Clouds all form at one fixed temperature','Air can contain different amounts of water vapor','Water in the air cannot cool'],1,'The temperature at which condensation starts depends on how moist the air is. Your model follows just one example.','Look at the note under the lab picture. What else affects condensation?'],
   ['How would you test whether shade slows evaporation?',['Use a deep full cup in shade and a shallow half-full cup in sun','Use one wet towel in shade today and a different towel tomorrow','Use equal water in matching dishes, one in shade, and measure both at the same times'],2,'Matching dishes, water and timing helps you test shade without changing other parts of the experiment.','Change only the shade. Keep the other parts of the test the same.']
  ]
 ]
};
export function fieldMystery(kind,grade,level,seed){
 const tier=grade>=3||level>=4?1:0, n=Math.abs(Math.trunc(Number(seed)||0));
 const bank=banks[kind][tier], slot=(Number.isFinite(n)?n:0)%bank.length;
 const [question,choices,answer,why,clue]=bank[slot];
 return {id:kind+'-'+tier+'-'+slot,question,choices:[...choices],answer,why,clue};
}
