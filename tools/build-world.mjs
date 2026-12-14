import {build} from 'esbuild';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const license=await readFile(root+'node_modules/three/LICENSE','utf8');
await build({absWorkingDir:root,entryPoints:['world/main.js'],outfile:'docs/quest7.js',bundle:true,format:'esm',minify:true,target:['safari16','chrome110','firefox115'],banner:{js:'/* Three.js\n'+license+'*/'},plugins:[{name:'shared',setup(b){
 b.onResolve({filter:/^\.\.\/docs\//},({path})=>({path:path.replace('../docs/','./'),external:true}));
}}]});
