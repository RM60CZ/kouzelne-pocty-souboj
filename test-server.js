// Zkušební server jen pro vyzkoušení souboje v počítači (node test-server.js, pak http://localhost:5173).
// Napodobuje Firebase Realtime Database: GET/PUT na /db/<cesta>.json, data jen v paměti.
// Na internetu se nepoužívá, tam hra mluví přímo s Firebase (DB_URL v index.html).
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=__dirname,DATA={};
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const sv=v=>v&&typeof v==='object'?(v['.sv']==='timestamp'?Date.now():Object.fromEntries(Object.entries(v).map(([k,x])=>[k,sv(x)]))):v;
const at=(parts)=>parts.reduce((o,k)=>o&&typeof o==='object'?o[k]:undefined,DATA);
function put(parts,val){let o=DATA;for(const k of parts.slice(0,-1)){if(!o[k]||typeof o[k]!=='object')o[k]={};o=o[k]}o[parts[parts.length-1]]=val}
http.createServer((q,r)=>{
  const u=decodeURIComponent(q.url.split('?')[0]);
  if(u.startsWith('/db/')){
    const parts=u.slice(4).replace(/\.json$/,'').split('/').filter(Boolean);
    let b='';q.on('data',c=>b+=c);q.on('end',()=>{
      r.setHeader('Content-Type','application/json');
      if(q.method==='GET'){const v=at(parts);return r.end(JSON.stringify(v===undefined?null:v))}
      if(q.method==='PUT'||(q.method==='POST'&&/x-http-method-override=PUT/.test(q.url))){
        // stejná pravidla jako firebase-rules.json: hráč, souboj, výsledek a konec jdou zapsat jen jednou; kód přepsat, jen když je ukončený nebo starší než den
        const old=at(parts);
        if(parts[0]!=='souboje'||!/^\d{4}$/.test(parts[1]||'')){r.writeHead(401);return r.end('{"error":"Permission denied"}')}
        const room=at(parts.slice(0,2));
        if(parts.length===2&&old&&old.t>Date.now()-86400000&&!old.konec){r.writeHead(401);return r.end('{"error":"Permission denied"}')}
        if(parts.length>2&&room&&room.konec&&parts[parts.length-1]!=='pryc'){r.writeHead(401);return r.end('{"error":"Permission denied"}')}
        if(parts.length>2&&!room){r.writeHead(401);return r.end('{"error":"Permission denied"}')}
        const once=parts.includes('hraci')||parts.includes('vysledky')||parts[2]==='konec'||(parts[2]==='kola'&&parts.length===4)||(parts[2]==='kola'&&parts[4]==='zrus');
        // zrušení kola: jen u existujícího kola, jen jednou
        if(parts[2]==='kola'&&parts[4]==='zrus'&&(parts.length!==5||!at(parts.slice(0,4)))){r.writeHead(401);return r.end('{"error":"Permission denied"}')}
        if(once&&old!==undefined){r.writeHead(401);return r.end('{"error":"Permission denied"}')}
        if(parts[2]==='kola'&&parts[4]==='vysledky'&&!(room.hraci||{})[parts[5]]){r.writeHead(401);return r.end('{"error":"Permission denied"}')}
        const v=sv(JSON.parse(b||'null'));
        // chat: zprávu smí zapsat jen hráč pod tímto kódem, nejvýš 200 znaků, každá jen jednou
        if(parts[2]==='chat'&&(parts.length!==4||old!==undefined||!v||!(room.hraci||{})[v.pid]||typeof v.m!=='string'||!v.m.length||v.m.length>200)){r.writeHead(401);return r.end('{"error":"Permission denied"}')}
        put(parts,v);return r.end(JSON.stringify(v))}
      r.writeHead(405);r.end('{}')});
    return}
  let f=path.join(ROOT,u.endsWith('/')?u+'index.html':u);
  if(!f.startsWith(ROOT)){r.writeHead(403);return r.end()}
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end('404')}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})
}).listen(5173,()=>console.log('Souboj test: http://localhost:5173'));
