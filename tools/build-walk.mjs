import {build} from 'esbuild';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createRequire} from 'node:module';
const root=fileURLToPath(new URL('../',import.meta.url)),require=createRequire(import.meta.url);
const source=path.join(root,'rain-walk');
const template=await readFile(path.join(source,'walk.html'),'utf8');
const license=await readFile(path.join(path.dirname(require.resolve('three')),'../LICENSE'),'utf8');
const result=await build({
  entryPoints:[path.join(source,'main.js')],bundle:true,format:'iife',
  target:['safari16','chrome109','firefox115'],minify:true,write:false,legalComments:'inline',
  banner:{js:'/* Three.js\n'+license+'*/'}
});
const page=template.replace('/*WALK_BUILD*/',()=>result.outputFiles[0].text.replace(/[ \t]+$/gm,''));
const standalone=process.argv[2];
if(standalone)await writeFile(standalone,page);
else await writeFile(path.join(root,'docs/after-rain.html'),page.replace('<html lang="en">','<html lang="en" data-village="true">'));
