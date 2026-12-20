(function(root){
"use strict";
const META="tetrattack-account-save-v1";
function safeStorage(){try{return root.localStorage;}catch{return null;}}
function createStore(P,storage,fetcher,notify=()=>{}){
 let rev=0,current=P.normalize(null),dirty=false,available=false,inflight=null,localOK=false,loaded=false;
 const stringify=p=>JSON.stringify(P.normalize(p));
 const equal=(a,b)=>stringify(a)===stringify(b);
 const newerFavoriteWins=(remote,local)=>Object.keys(local.records||{}).some(id=>(local.records[id].favoriteWins||0)>(remote.records?.[id]?.favoriteWins||0));
 const hasProgress=p=>p.wins>0||p.pulls>0||p.tickets>0||Object.keys(p.records).length>0||p.owned.length>6||P.C.totalStars(p.campaign)>0||Object.keys(p.comms||{}).length>0||Object.keys(p.commsReceipts||{}).length>0;
 function readDevice(){
  // Parse the two copies independently: a broken/quota-limited copy must not
  // prevent recovery of the other one.
  const read=key=>{try{const raw=storage?.getItem(key);return raw?JSON.parse(raw):null;}catch{return null;}};
  const meta=read(META),raw=read(P.KEY),legacy=P.normalize(raw);
  if(meta&&meta.profile&&Number.isSafeInteger(meta.revision)&&meta.revision>=0){
   const backup=P.normalize(meta.profile);
   // A dirty envelope is the authoritative pending transaction, including
   // ticket SPENDS. Only migrate a newer legacy copy if no dirty transaction.
   if(!meta.dirty&&raw&&!equal(legacy,backup)&&(legacy.wins>backup.wins||legacy.pulls>backup.pulls||legacy.owned.some(id=>!backup.owned.includes(id))||P.C.missionList.some(m=>(P.C.mask(legacy.campaign,m.id)&~P.C.mask(backup.campaign,m.id))!==0)||P.M.hasNewer(backup,legacy)||newerFavoriteWins(backup,legacy)))return {profile:merge(backup,legacy),revision:meta.revision,dirty:true,legacy:true,known:true};
   return {profile:backup,revision:meta.revision,dirty:!!meta.dirty,legacy:false,known:meta.revision>0||hasProgress(backup)};
  }
  return {profile:legacy,revision:0,dirty:hasProgress(legacy),legacy:!!raw,known:hasProgress(legacy)};
 }
 function writeDevice(){
  localOK=false;
  if(!storage)return false;
  const envelope=JSON.stringify({profile:current,revision:rev,dirty}),legacy=stringify(current);
  // The envelope is the journal; the other key is an independent recovery copy.
  function write(key,value){try{storage.setItem(key,value);return storage.getItem(key)===value;}catch{return false;}}
  const journalOK=write(META,envelope),backupOK=write(P.KEY,legacy);
  localOK=journalOK||backupOK;
  return localOK;
 }
 function merge(remote,local){
  remote=P.normalize(remote);local=P.normalize(local);
  const owned=[...new Set([...remote.owned,...local.owned])],records={};
  for(const id of owned){
   const a=remote.records[id]||{},b=local.records[id]||{};
   const r={duels:Math.max(a.duels||0,b.duels||0),wins:Math.max(a.wins||0,b.wins||0),captures:Math.max(a.captures||0,b.captures||0),lost:Math.max(a.lost||0,b.lost||0),favoriteWins:Math.max(a.favoriteWins||0,b.favoriteWins||0)};
   if(Object.values(r).some(Boolean))records[id]=r;
  }
  const localNew=local.wins>=remote.wins&&local.pulls>=remote.pulls&&(local.wins>remote.wins||local.pulls>remote.pulls);
  const remoteNew=remote.wins>=local.wins&&remote.pulls>=local.pulls&&(remote.wins>local.wins||remote.pulls>local.pulls);
  const tickets=localNew?local.tickets:remoteNew?remote.tickets:Math.max(remote.tickets,local.tickets);
  const lastPull=(local.lastPull?.number||0)>=(remote.lastPull?.number||0)?local.lastPull||remote.lastPull:remote.lastPull;
  return P.normalize({recovery:{dec20:remote.recovery?.dec20||local.recovery?.dec20},owned,squad:remoteNew?remote.squad:local.squad,wins:Math.max(remote.wins,local.wins),pulls:Math.max(remote.pulls,local.pulls),tickets,records,lastPull,homeOperator:local.homeOperator,campaign:P.C.merge(remote.campaign,local.campaign),...P.M.normalizeState(local,owned,records,remote)});
 }
 async function request(method,body){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),5000);
  try{
   const r=await fetcher("/api/save",{method,credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json"},...(body?{body:JSON.stringify(body)}:{}),signal:controller.signal});
   if(!r.ok&&r.status!==409)throw Error("Account save unavailable ("+r.status+")");
   const data=await r.json();
   if(!Number.isSafeInteger(data.revision)||data.revision<0||(data.revision>0&&!data.profile)||(method!=="GET"&&!data.profile&&r.status!==409))throw Error("Unreadable account save");
   return {...data,conflict:r.status===409};
  }finally{clearTimeout(timeout);}
 }
 function report(){
  const status={profile:current,cloud:available&&!dirty,local:localOK,pending:dirty,revision:rev,loaded};
  notify(status);return status;
 }
 // A response is not a verified save if the returned account state has
 // lost any progress from the outgoing snapshot. Preserve the journal.
 function contains(remote,local){
  if(!remote)return false;
  remote=P.normalize(remote);local=P.normalize(local);
  if(remote.wins<local.wins||remote.pulls<local.pulls||local.owned.some(id=>!remote.owned.includes(id))||P.M.hasNewer(remote,local))return false;
  if(remote.wins===local.wins&&remote.pulls===local.pulls&&(remote.tickets<local.tickets||remote.squad.join(",")!==local.squad.join(",")||remote.homeOperator!==local.homeOperator))return false;
  if(local.lastPull&&(!remote.lastPull||remote.lastPull.number<local.lastPull.number||remote.lastPull.number===local.lastPull.number&&remote.lastPull.id!==local.lastPull.id))return false;
  if(P.C.missionList.some(m=>(P.C.mask(local.campaign,m.id)&~P.C.mask(remote.campaign,m.id))!==0))return false;
  return Object.keys(local.records).every(id=>Object.keys(local.records[id]).every(k=>(remote.records[id]?.[k]||0)>=local.records[id][k]));
 }
 function accept(res){current=P.normalize(res.profile);rev=res.revision;dirty=false;available=true;loaded=true;writeDevice();return report();}
 async function writeRequest(){
  const body={profile:current,revision:rev};
  // POST and PUT share the same authenticated, revision-checked server
  // handler. Fall back to the other transport if one fails in a WebView.
  try{return await request("POST",body);}catch{
   try{return await request("PUT",body);}catch{
    // Both responses could have been lost after committing. Verify by GET.
    const remote=await request("GET");
    return {...remote,conflict:!equal(current,remote.profile)};
   }
  }
 }
 async function upload(){
  try{
   for(let attempt=0;attempt<3;attempt++){
    const res=await writeRequest();
    if(res.profile&&((!res.conflict&&contains(res.profile,current))||equal(current,res.profile)))return accept(res);
    if(!res.profile&&res.revision===0){rev=0;dirty=true;writeDevice();continue;}
    if(res.profile){current=merge(res.profile,current);rev=res.revision;dirty=true;writeDevice();}
   }
  }catch{}
  available=false;writeDevice();return report();
 }
 async function init(){
  const device=readDevice();current=device.profile;rev=device.revision;dirty=device.dirty;loaded=device.known;
  try{
   const remote=await request("GET");available=true;loaded=true;
   if(remote.profile){
    const server=P.normalize(remote.profile);
    if(equal(server,current)){current=server;rev=remote.revision;dirty=false;writeDevice();return report();}
    if(dirty&&(rev===remote.revision||device.legacy)){
     if(rev!==remote.revision)current=merge(server,current);rev=remote.revision;dirty=true;writeDevice();return await upload();
    }
    if(dirty||current.owned.some(id=>!server.owned.includes(id))||current.wins>server.wins||current.pulls>server.pulls||P.C.missionList.some(m=>(P.C.mask(current.campaign,m.id)&~P.C.mask(server.campaign,m.id))!==0)||P.M.hasNewer(server,current)||newerFavoriteWins(server,current)){current=merge(server,current);rev=remote.revision;dirty=true;writeDevice();return await upload();}
    current=server;rev=remote.revision;dirty=false;writeDevice();return report();
   }
   // First launch of the new version: import the existing device save.
   rev=0;dirty=true;writeDevice();return await upload();
  }catch{available=false;if(loaded)writeDevice();return report();}
 }
 function commit(profile){
  if(inflight)return inflight.then(()=>commit(profile));
  current=P.normalize(profile);loaded=true;dirty=true;writeDevice();report();
  inflight=upload().finally(()=>{inflight=null;});return inflight;
 }
 function retry(){if(inflight)return inflight;inflight=(dirty?upload():init()).finally(()=>{inflight=null;});return inflight;}
 function flushOnHide(){
  if(!dirty)return;
  writeDevice();
  // Mobile WebViews may discard their local storage on exit. A best-effort
  // keepalive checkpoint complements, but never replaces, confirmed saves.
  try{fetcher("/api/save",{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"content-type":"application/json"},body:JSON.stringify({profile:current,revision:rev}),keepalive:true}).catch(()=>{});}catch{}
 }
 function backup(){return JSON.stringify({format:"tetrattack-save-v1",profile:current});}
 function restore(code){
  if(typeof code!=="string"||code.length>60000)throw Error("Invalid recovery backup");
  const data=JSON.parse(code);
  if(data.format!=="tetrattack-save-v1"||!data.profile||!Array.isArray(data.profile.owned)||!Array.isArray(data.profile.squad))throw Error("Invalid recovery backup");
  return commit(merge(current,P.normalize(data.profile)));
 }
 return {init,commit,retry,flushOnHide,backup,restore,state:()=>({profile:current,revision:rev,dirty,available,localOK}),merge};
}
const api={createStore,safeStorage,META};
if(typeof module!=="undefined")module.exports=api;else root.TetraSave=api;
})(typeof window!=="undefined"?window:globalThis);
