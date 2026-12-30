(()=>{
 const form=document.querySelector('form'),msg=form.querySelector('output'),field=form.querySelector('input'),btn=form.querySelector('button');
 const enc=new TextEncoder(),dec=new TextDecoder(),hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
 const hash=async b=>hex(await crypto.subtle.digest('SHA-256',b));
 const stream=async (b,mode)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(mode)).arrayBuffer());
 const info={"salt":"9ffc9d0cf70cbd76dbb652fe63211530","files":{"d1":["5af777f9c8e554473a17bb478f12b6dd0d85d390273fed1da9d3687e5e7ade26"],"d2":["b845982dda5fe78a319b5641a82dcf0ae079f3ee3d64b9177e54b788bed3bc8d"],"d3":["906d814a47b72fe61484de2832994fdd1230b626e86152f14b10953eb698b254"],"d4":["9a08991d4e2dbb7c1d4a9d24790e0436f82654045dc811073834f4e58d3b7755"],"d5":["52263a505154baa2ff5d318d23e517cba65047724694d582db42072708184e4e"],"d6":["bc0b0096801daa36a19226fe1daf82e7197ba48d64a8889e8ea7023513f9b9d6"],"d7":["a612a551c47d15d4829c80815d1a41e6bd67de27e4829f5cefef03bc64d34bb0"],"d8":["85e95ca35f8d3f5a53a1622d0ec688a670f9b6615ad7136bbe8a9bd3ea361ad1","114636aeef3f9ce5094dd55823584e3268b6a1403acf850d00c27347f7fa33cf","2f4acff103dc4fdada72ad57e760bd13fa7caaa7e9d397ff59b386e011baf806","d7f3ea57b0d96da60eb203ac34b22d31347b6eaab2e874198be2664d8146e5a1","eccb90fe353df23c35c5d0d8e57f5aeadea238467535d727fd718a7d969d5bc5","b3f099af9c412e4891cd27767b7f20ed7f0ff73adb47d6e78caca19490128177","f96ad0c9136d7d05eb3599a6f5dc417b33f8625a4648d8ba6d5cc244262604cb"],"d9":["d93f2ba140022855187b8250a4d481bb28a2fd79ae0c1deddf50953d8cc2e320"],"d10":["36e9d13616ea022295815b28d02701a8fabb0b352a39c5761869d67c7505b8bc"],"d11":["c07816f11b6486e7730cd36f08c6eb22f9202f5199c5b5828bce75dc31607685"],"d12":["9c166ed6581e769306a7f8b5d2947d688281bbe9c08628e80d483accf5f87d87"],"d13":["03c49c65aea9a202d8e1dad62867259378348dac30d7eef8e49e57395945a1a7"],"d14":["01bc9cfaded844ad3eea2d9a3eea0e77faf72d30850bfdb7c93e5d6ba44b28ba","1dcd4f66f7ed41ad8a901c11e2256008767b96e75bc638322204ba3d62e63820","27e64879336f0640472b9d38f8b4129f70ed3f9bddc9653011a8ccbbe6ab8846","60bee3de9c9560671d795d76d5eb983ff2461c55ee66d264bc96703f24f1f736","22ab62d7d457396c744eb94a3892565f170fd6d42e3212557c65ccea48f3727f","1898ad891d5ace93404c30a5855196c6e82bda7f9e356dd38d6b2164a1dd7968"],"d15":["fa42fa801a9fcb86f74e4ceb243e0afe54cb367897b1d91f1d6559ca06bb0e8d"],"d16":["bff34056823ec7b45f6dcdbf46e3d040bf8955f5094beb52d1103b82c38c350d"],"d17":["e4ffa2473b5dec829d68c063332967bf4beb627cc172495c10be473cc12e32dc"],"d18":["fde3090417b564f13860086a39ebeab09276f59981fcb78d56ecb25d7071c2c5"],"d19":["5b67a722a7ca6b95a0c109120bb9f39c4002797087d7244602b03392af199c4b"],"d20":["38cae011da30e48f655a7d12a79785e2a01b278671a0694329d6f6e5c4696613"],"d21":["1a96668967bbe08946343e73866f40e867a2492ab9e1dc873678a172be9bd604"],"d22":["777f67316c234d9654c805a1bd6d1ebadd382bfeb331f2012e2ea530117a483d"],"d23":["ddd27af2a112224c21b83023df273969dccbf794d28e2b56fbf1f6b9df215f31"],"d24":["adce0782f74f6277c1376ada523081468e35bda1eec2b9320e868506c8bcccbc"],"d25":["7778984d59832163455a8a8f5dee93faba2608d3c312cb0dd5d0d571925d5645"],"d26":["786ff7928bba2acf7e430be5223c34dfef5f98a1b4c6edbdb1cf05fbd7b779a7"],"d27":["5c935bd5e28e2773bb6cfe6bf1c273ebcf389cf608084bd8b3c1eed70723afaa"],"d28":["68240545e91e8f26dfc0324857b3991196141a7bca8b08d018aa34c8ca6d8431"],"d29":["b6f5c0b7e12907b76f1f75133b0ccbe01ad9dbe7d2849322a7a006cfb440b123"],"d30":["34aa43922271a7e725ffab76cff7fb694bfb1dcdb88204499c7d72a4640197e8"],"d31":["747a682475cf677eed6f109007dbd25f108128aae757bc32823293258c55d3cb"],"d32":["6f7329346964325fe5c53b90efe90c506023a20b660b587fea5302a6919d0d62"],"d33":["08ad1769fe5e5d9e6c7205813d27cb0c62e06c9b12bc9f3fd104450aa7e661ef"],"d34":["8afcc03bf6d5ade622bd4267cc4bef5387055865d64c46f1358979c8266e2a0b"],"d35":["53b29bd0a929e277eb4506d00dd788f41c969fa4938d6f20d3bb7187cd42b4ac"],"d36":["7592c1df8fe270ab9cbf436b1c7d19c8ec7906ffb10d1519505b1d3cf9103e19"],"main":["5f5ff1a7bca21d294fd9d373434c4688b507ef800da745d9aa80dce4c9d45d99","838f65f1f3a389709b42577935ff62acc80c16cc5a4fae394db53d55eea4634b","ff3efab77ba20b3abd85a3b54ccd19942cf222b2f978b367522d02437571d5d2","2907b3fb2250b8627091be46dec4f1dc38ffe9e6505eb04da9d381585cd90937","0636ae6382168d3d2fb535d669b2d9a1b93839c877b4fd2f5b253ee786560447","4e51a7634f50eb7dad4a82c5892fdbb32736d6957c3b56735b02c7ef5ab575d6","f6e3e40c5bd6cc0553c7c1db5d973fadf08962651c4ab52922699cb1d8e5e590","d0fbacae3836e2db4ebbecf20e2baabbc45f505486c198129fb780a04f7dcca5","48f4699275f7d90f8a57c31f56615f36d291a2af676d8ed22874ca994e7c87dd","271015db9564691396fa5478b6d1a2b75ac25bff93d257a8aeb06b51d6ed56db"]}};
const db='https://avto-journey-home-default-rtdb.europe-west1.firebasedatabase.app';
 const basePath='/avto-journey/';
 let authKey,access,expires=0,inflight,clientId;
 async function signIn(){
   if(access&&Date.now()<expires)return access;
   if(inflight)return inflight;
   inflight=(async()=>{
    if(!clientId){
      const config=await fetch(db+'/client.json',{cache:'no-store',signal:AbortSignal.timeout(20000)});
      if(!config.ok)throw Error('settings');clientId=await config.json();
      if(!/^AIza[\w-]{35}$/.test(clientId))throw Error('settings')
    }
    const identity=async tag=>hex(await crypto.subtle.sign('HMAC',authKey,enc.encode('avto-journey-home:'+tag)));
    if(!authKey.email)authKey={email:'personal-'+(await identity('user')).slice(0,24)+'@example.com',password:await identity('auth')};
    const res=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+encodeURIComponent(clientId),{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({...authKey,returnSecureToken:true}),signal:AbortSignal.timeout(30000)});
    if(!res.ok)throw Error(res.status===400?'auth':'server');
    const j=await res.json();if(!j.idToken)throw Error('auth');
    access=j.idToken;expires=Date.now()+Number(j.expiresIn||3600)*900;return access
   })();
   try{return await inflight}finally{inflight=null}
 }
 async function realtime(path,method='GET',data,guard){
   const headers={};if(guard)headers['if-match']=guard;
   if(method==='GET'&&path==='state/versions')headers['X-Firebase-ETag']='true';
   const r=await fetch(db+'/'+path+'.json?auth='+encodeURIComponent(await signIn()),{
    cache:'no-store',method,headers,signal:AbortSignal.timeout(90000),body:data===undefined?undefined:JSON.stringify(data)
   });
   if(r.status===401||r.status===403){access=null;throw Error('auth')}
   if(r.status===412)throw Error('changed');
   if(!r.ok)throw Error('server');
   return r
 }
 function from64(s){
   if(!s||typeof s!=='string')throw Error('missing');
   const b=atob(s),out=new Uint8Array(b.length);
   for(let i=0;i<b.length;i++)out[i]=b.charCodeAt(i);
   return out
 }
 function to64(bytes){
   let s='';for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384));return btoa(s)
 }
 const sizes=new Map();
 async function api(path,method='GET',body,revision){
   if(path==='about')return Response.json(info);
   if(path.startsWith('part/')||path.startsWith('api/data/')){
     const archive=path.startsWith('part/'),h=path.split('/').pop();
     if(!/^[0-9a-f]{64}$/.test(h))throw Error('invalid');
     const name=(archive&&!info.files.main.includes(h)?'archive/':'state/chunks/')+h;
     if(method==='PUT'){
       if(archive)throw Error('locked');
       const str=to64(body);sizes.set(h,str.length);
       await realtime(name,'PUT',str,'null_etag');return new Response(null,{status:204})
     }
     const cache=archive?await caches.open('avto-private-files-v1').catch(()=>null):null;
     const local=basePath+'sealed/'+h;
     if(cache){const prior=await cache.match(local);if(prior){const b=await prior.arrayBuffer();if(await hash(b)===h)return new Response(b)}}
     const bytes=from64(await (await realtime(name)).json());
     if(await hash(bytes)!==h)throw Error('corrupt');
     if(cache)try{await cache.put(local,new Response(bytes))}catch{}
     return new Response(bytes)
   }
   const doc=await realtime('state/versions'),etag=doc.headers.get('etag'),current=await doc.json();
   const n=current?.n||0,list=current?.history||[];
   if(method==='PUT'){
    const {prior,parts}=JSON.parse(body);
    if(prior!==n||!etag)throw Error('changed');
    const size=parts.reduce((total,h)=>total+sizes.get(h),0);
    if(!Number.isFinite(size)||!size)throw Error('size');
    const next={n:n+1,parts,date:new Date().toISOString(),size};
    const history=[next,...list];let total=history.reduce((s,x)=>s+x.size,0);
    while(history.length>12||total>610000000&&history.length>2)total-=history.pop().size;
    const saved=await realtime('state/versions','PUT',{n:n+1,history},etag);
    if((await saved.json()).n!==n+1)throw Error('changed');
    for(const h of parts)sizes.delete(h);
    for(const v of list)if(!history.includes(v))for(const h of v.parts)if(!history.some(x=>x.parts.includes(h)))await realtime('state/chunks/'+h,'DELETE').catch(()=>{});
    return Response.json({n:n+1})
   }
   if(path==='api/history')return Response.json(list.map(({n,date})=>({n,date})));
   if(!n)return new Response(null,{status:204});
   if(path==='api/state'&&String(n)===revision)return new Response(null,{status:304});
   const version=path==='api/state'?list[0]:list.find(x=>x.n===Number(path.split('/').pop()));
   if(!version)throw Error('history');return Response.json(version)
 }
 let key,meta;
 async function unpack(name,parts,base){
  const values=[];let count=0;
  for(let i=0;i<parts.length;i+=4){
   const group=await Promise.all(parts.slice(i,i+4).map(async h=>{
    const buf=await (await api(base+h)).arrayBuffer();
    if(await hash(buf)!==h)throw Error('corrupt');
    if(name==='main')msg.textContent='Открываю проект · '+(++count)+' из '+parts.length;
    return buf
   }));values.push(...group)
  }
  const bytes=new Uint8Array(await new Blob(values).arrayBuffer());
  const zip=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.subarray(0,12),additionalData:enc.encode(name)},key,bytes.subarray(12));
  return stream(zip,new DecompressionStream('gzip'))
 }
 async function request(url,opts={}){
   const prior=Number(opts.headers?.['If-Match']?.replaceAll('"','')||0);
   if(opts.method==='PUT'){
    const iv=crypto.getRandomValues(new Uint8Array(12)),zip=await stream(enc.encode(opts.body),new CompressionStream('gzip'));
    const b=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode('v'+(prior+1))},key,zip);
    const all=new Uint8Array(await new Blob([iv,b]).arrayBuffer()),parts=[];
    for(let i=0;i<all.length;i+=2097152){const chunk=all.subarray(i,i+2097152),h=await hash(chunk);await api('api/data/'+h,'PUT',chunk);parts.push(h)}
    return api('api/state','PUT',JSON.stringify({prior,parts}))
   }
   const res=await api('api/'+url,'GET',undefined,opts.headers?.['If-None-Match']?.replaceAll('"',''));
   if([204,304].includes(res.status)||url==='history')return res;
   const {parts,n}=await res.json();
   return new Response(await unpack('v'+n,parts,'api/data/'),{headers:{'X-Revision':String(n),'Content-Type':'application/json'}})
 }
 function attach(catalog){
   document.addEventListener('click',async e=>{
    const a=e.composedPath().find(n=>n.nodeName==='A'&&n.href);
    if(!a)return;const u=new URL(a.href,location.href);
    if(u.origin!==location.origin)return;
    const filePath=decodeURIComponent(u.pathname),path=filePath.startsWith(basePath)?filePath.slice(basePath.length-1):filePath,name=catalog[path];if(!name)return;
    e.preventDefault();e.stopImmediatePropagation();
    const note=document.createElement('div');note.textContent='Расшифровываю документ…';note.style='position:fixed;bottom:18px;left:5%;padding:16px;max-width:90%;z-index:2147483647;background:#104c3c;color:white;border-radius:16px';
    document.body.append(note);
    try{
     const data=await unpack(name,meta.files[name],'part/');
     const type=({png:'image/png',pdf:'application/pdf',txt:'text/plain;charset=utf-8'})[path.split('.').pop().toLowerCase()]||'application/octet-stream';
     const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([data],{type}));
     link.download=path.split('/').pop();document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000);note.remove()
    }catch{note.textContent='Файл не получен. Проверь соединение и открой проект заново.';setTimeout(()=>note.remove(),6000)}
   },true);
   addEventListener('load',()=>{
     const box=document.querySelector('#auto-backup-panel');
     if(!box)return;
     const lock=document.createElement('button');lock.textContent='Закрыть проект и запросить пароль';lock.className='btn2';lock.type='button';lock.onclick=async()=>{const sid=sessionStorage.getItem('avJourneySession');sessionStorage.removeItem('avJourneySession');if(sid)await remember(sid,{locked:true}).catch(()=>{});location.reload()};box.querySelector('summary').after(lock);
   },{once:true});
 }
async function remember(previous,value){
  // The encrypted ticket stays in this tab. The device store only holds a random wrapping key.
  const slot='avJourneySession';
  const db=await new Promise((ok,bad)=>{const q=indexedDB.open('av-journey-lock',1);q.onupgradeneeded=()=>q.result.createObjectStore('sessions');q.onsuccess=()=>ok(q.result);q.onerror=()=>bad(q.error)});
  try{
   const id=previous?JSON.parse(previous).id:crypto.randomUUID();
   const local=value&&!value.locked?crypto.getRandomValues(new Uint8Array(32)):null;
   const bytes=await new Promise((ok,bad)=>{
     const tx=db.transaction('sessions',value?'readwrite':'readonly'),s=tx.objectStore('sessions');
     if(local){s.clear();s.put(local,id)}
     if(value?.locked)s.delete(id);
     const get=s.get(id);tx.oncomplete=()=>ok(get.result);tx.onabort=()=>bad(tx.error)
   });
   if(!bytes)return;
   const wrapping=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt']);
   if(local){
    if(!value.authKey.email)return;
    const iv=crypto.getRandomValues(new Uint8Array(12)),raw=await crypto.subtle.exportKey('raw',value.key);
    const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},wrapping,enc.encode(JSON.stringify({data:to64(new Uint8Array(raw)),login:value.authKey})));
    sessionStorage.setItem(slot,JSON.stringify({id,iv:to64(iv),cipher:to64(new Uint8Array(cipher))}));return
   }
   const {iv,cipher}=JSON.parse(previous);
   const ticket=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:from64(iv)},wrapping,from64(cipher))));
   return {key:await crypto.subtle.importKey('raw',from64(ticket.data),'AES-GCM',false,['encrypt','decrypt']),authKey:ticket.login}
  }finally{db.close()}
 }
 async function start(pass){
  btn.disabled=true;
  try{
   meta=await (await api('about')).json();
   const old=sessionStorage.getItem('avJourneySession');
   if(!pass&&old){const prior=await remember(old);key=prior?.key;authKey=prior?.authKey;}
   else if(pass){
    authKey=await crypto.subtle.importKey('raw',enc.encode(pass),{name:'HMAC',hash:'SHA-256'},false,['sign']);const raw=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
    key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:Uint8Array.from(meta.salt.match(/../g),n=>parseInt(n,16)),iterations:600000,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},true,['encrypt','decrypt'])
   }
   if(!key||!authKey)return;msg.textContent='Проверяю доступ…';if(navigator.onLine)await signIn();
   const html=dec.decode(await unpack('main',meta.files.main,'part/')).replace('href="/app.webmanifest"','href="./app.webmanifest?v=roadA"').replace('<link rel="apple-touch-icon" href="/apple.png">','<link rel="icon" type="image/png" sizes="32x32" href="./road-a.png"><link rel="apple-touch-icon" sizes="180x180" href="./apple.png?v=roadA">').replace('href="/login"','href="./"').replace('window.autoFresh=localStorage.length===0','window.autoFresh=!Object.keys(localStorage).some(k=>/^(auto-|kia-|tayron-|sportage-)/.test(k))');
   if(pass){try{await remember(null,{key,authKey})}catch{sessionStorage.removeItem('avJourneySession')}}
   field.value='';window.avVault={request,attach};
   document.open();document.write(html);document.close()
  }catch(e){sessionStorage.removeItem('avJourneySession');msg.textContent=e.name==='OperationError'||e.message==='auth'?'Пароль не подошёл. Проверь его в папке проекта на компьютере.':'Не удалось открыть проект. Проверь интернет и открой страницу ещё раз.'}
  finally{btn.disabled=false}
 }
 form.onsubmit=e=>{e.preventDefault();start(field.value.trim())};
 navigator.serviceWorker?.register('./sw.js').catch(()=>{});
 if(sessionStorage.getItem('avJourneySession'))start()
})();
