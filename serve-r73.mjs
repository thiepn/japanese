// Built-in Node local static server; no dependencies or Internet required.
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = dirname(fileURLToPath(import.meta.url));
const host = '127.0.0.1', port = 42837;
const root = await realpath(resolve(base,'dist')).catch(()=>null);
if(!root) {console.error('Missing dist directory. Extract the R73 offline-build archive so dist is beside this launcher.');process.exit(1);}
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.woff':'font/woff','.ico':'image/x-icon','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav'};
const server=createServer(async (req,res)=>{
  try {
    if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{'Allow':'GET, HEAD'});res.end();return;}
    const url=new URL(req.url||'/',`http://${host}:${port}`);
    const path=decodeURIComponent(url.pathname);
    const file=resolve(root,'.'+(path==='/'?'/index.html':path));
    if(!file.startsWith(root+sep)){res.writeHead(403);res.end();return;}
    const absolute=await realpath(file).catch(()=>null);
    if(!absolute||!absolute.startsWith(root+sep)){res.writeHead(404);res.end('Not found');return;}
    const info=await stat(absolute);
    if(!info.isFile()){res.writeHead(404);res.end('Not found');return;}
    res.writeHead(200,{'Content-Type':mime[extname(absolute).toLowerCase()]||'application/octet-stream','Content-Length':info.size,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    if(req.method==='HEAD'){res.end();return;}
    createReadStream(absolute).on('error',()=>res.destroy()).pipe(res);
  } catch {if(!res.headersSent)res.writeHead(400);res.end();}
});
server.on('error',err=>{console.error(err.code==='EADDRINUSE'?'Port 42837 is already in use. Close the existing local server or open its page.':err.message);process.exitCode=1;});
server.listen(port,host,()=>console.log(`THIEPN Japanese R73: http://${host}:${port}/\nKeep this terminal open. Press Ctrl+C to stop.`));
