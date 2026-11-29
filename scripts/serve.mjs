import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url)),mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.ttf':'font/ttf'};
const server=http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost'),p=path.resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));if(!p.startsWith(root)||!mime[path.extname(p)]||path.relative(root,p).split(path.sep).some(x=>x.startsWith('.'))){res.writeHead(404);res.end();return;}const b=await readFile(p);res.writeHead(200,{'Content-Type':mime[path.extname(p)],'X-Content-Type-Options':'nosniff'});res.end(b);}catch{res.writeHead(404);res.end('Bulunamadı');}});
server.listen(8080,'127.0.0.1',()=>console.log('EFSS.UI: http://localhost:8080'));
