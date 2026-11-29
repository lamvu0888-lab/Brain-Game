// Import a scene when an explorer first visits it. Subsequent visits reuse the loaded module.
export const mathIds=['cookie','penguin','apple','array','boxes','pizza','shop','bridge','clock','rocket'];
const collections=[
 [mathIds,()=>import('./math.js'),'mathGames'],
 [['plant','animal','water','magnet','float','shadow','circuit','space','weather','fossil'],()=>import('./science.js'),'scienceGames'],
 [['word','story','nonfiction','hunt','sentence','robot','memory','pattern','shape','difference','vocab'],()=>import('./reading.js'),'readingGames'],
 [['treasure','mosaic','tower'],()=>import('./extra.js'),'extraGames'],
 [['birthdaybook','gardenbook','reefbook','marsbook','bakerybook'],()=>import('./cinema4.js'),'cinemaGames']
];
export const gameLoaders={
 supplies:async()=>(await import('./supplies4.js')).suppliesGame,
 check:async()=>(await import('./field-note.js')).fieldCheck
};
for(const [ids,load,collection] of collections){
 for(const id of ids)gameLoaders[id]=async()=>(await load())[collection][id];
}
