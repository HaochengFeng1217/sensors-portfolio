import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createReadStream, statSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { attachBridge } from './bridge.mjs';
import { createControllerControl } from './controller-control.mjs';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{
  try {
    const url=new URL(req.url,'http://localhost');
    if (controllerControl(req,res,url.pathname)) return;
    const requested=decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname);
    const file=path.resolve(root,`.${requested}`);
    if(!file.startsWith(root)||!statSync(file).isFile())throw new Error('not found');
    res.writeHead(200, {'Content-Type':types[path.extname(file)]??'application/octet-stream','Cache-Control':'no-cache'});
    createReadStream(file).pipe(res);
  } catch {res.writeHead(404);res.end('Not found');}
});
let hardwarePresent = false;
attachBridge(server, { onHardwarePresence: present => { hardwarePresent = present; } });
const controllerControl = createControllerControl(server, {
  logDir: process.env.MOTION_POOL_CAPTURE_DIR || path.resolve(root, '../../measurements'),
  hasHardwareController: () => hardwarePresent
});
let port=Number(process.env.MOTION_POOL_PORT??8765);
server.on('error',error=>{if(error.code==='EADDRINUSE'&&port<65535){port++;server.listen(port,'127.0.0.1');}else{console.error(error);process.exitCode=1;}});
server.on('listening',()=>{
  const url=`http://127.0.0.1:${server.address().port}/`;
  console.log(`Motion Pool is running at ${url}\nClose this window to stop the local server.`);
  if(process.argv.includes('--open')) {
    const p=process.platform==='win32'?spawn('cmd',['/c','start','',url],{detached:true,stdio:'ignore'}):spawn(process.platform==='darwin'?'open':'xdg-open',[url],{detached:true,stdio:'ignore'});
    p.on('error',()=>console.log(`Open ${url} in the browser.`));p.unref();
  }
});
server.listen(port,'127.0.0.1');
