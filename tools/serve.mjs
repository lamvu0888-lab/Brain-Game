import http from 'node:http';
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../docs/',import.meta.url));
const ext = {'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff':'font/woff','.woff2':'font/woff2','.txt':'text/plain','.wav':'audio/wav','.mp3':'audio/mpeg'};
export async function serveAdventure(req,res) {
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if (pathname==='/' || pathname==='/Brain-Game') { res.writeHead(302,{Location:'/Brain-Game/'}).end(); return; }
    if (!pathname.startsWith('/Brain-Game/')) { res.writeHead(404).end(); return; }
    const name = path.resolve(root, pathname.slice('/Brain-Game/'.length) || 'index.html');
    if(!name.startsWith(root)) { res.writeHead(403).end(); return; }
    const data = await readFile(name);
    res.writeHead(200,{'Content-Type':ext[path.extname(name)] || 'application/octet-stream','Cache-Control':'no-cache'}).end(data);
  } catch { res.writeHead(404).end(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port=Number(process.env.PORT || 4173);
  const server=http.createServer(serveAdventure);
  server.listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+'/Brain-Game/'));
}
