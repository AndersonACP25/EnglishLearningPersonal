const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.woff2':'font/woff2','.woff':'font/woff','.webmanifest':'application/manifest+json','.ico':'image/x-icon','.gif':'image/gif'};
async function startOfflineServer(projectRoot){
  const root=path.resolve(projectRoot,'../build');
  await fs.access(path.join(root,'offline-manifest.json'));
  let offline=false;
  let fault=null;
  const held=new Set();
  function release(){for(const res of held)res.destroy();held.clear();}
  const sockets=new Set();
  const server=http.createServer(async(req,res)=>{
    if(offline){req.socket.destroy();return;}
    try{
      const url=new URL(req.url,'http://localhost');
      if(fault && url.pathname===fault.path){
        if(fault.mode==='hold'){held.add(res);res.on('close',()=>held.delete(res));return;}
        if(fault.mode==='fail'){res.writeHead(503,{'Cache-Control':'no-store'}).end('Test resource unavailable');return;}
      }
      const relative=decodeURIComponent(url.pathname).replace(/^\/+/, '');
      const candidate=path.resolve(root,relative);
      if(candidate!==root&&!candidate.startsWith(root+path.sep)){res.writeHead(403).end();return;}
      for(const file of [candidate,path.join(candidate,'index.html'),candidate+'.html']){
        try{
          const stat=await fs.stat(file);
          if(!stat.isFile())continue;
          const data=await fs.readFile(file);
          res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache','Content-Length':data.length});
          res.end(data);return;
        }catch{}
      }
      res.writeHead(404).end('Not found');
    }catch{res.writeHead(400).end('Bad request');}
  });
  server.on('connection',socket=>{sockets.add(socket);socket.on('close',()=>sockets.delete(socket));});
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  return {origin:'http://127.0.0.1:'+server.address().port,setOffline(value){offline=value;if(value)for(const socket of sockets)socket.destroy();},setFault(value){release();fault=value;},heldCount(){return held.size;},close(){release();for(const socket of sockets)socket.destroy();return new Promise(resolve=>server.close(resolve));}};
}
module.exports={startOfflineServer};
