const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const ctx=vm.createContext({console,setTimeout,clearTimeout,AbortController});
for(const f of ['game','campaign','comms-extra','comms-finale','comms-veteran','comms','progression','save']){
 const code=fs.readFileSync('game/'+f+'.js','utf8');vm.runInContext(code,ctx);
}
const P=ctx.ArcProgress,CS=ctx.TetraSave;
const copy=x=>JSON.parse(JSON.stringify(x));
function storage(){const items=new Map();return {getItem:k=>items.get(k)??null,setItem:(k,v)=>items.set(k,v),removeItem:k=>items.delete(k)};}
function server(initial){
 let profile=copy(initial),revision=1,mode='online',calls=0;
 const res=(code)=>({ok:code===200,status:code,json:async()=>({profile:copy(profile),revision})});
 const fetcher=async(url,opt)=>{
  assert.equal(url,'/api/save');calls++;
  if(mode==='offline')throw Error('Connection interrupted');
  if(opt.method==='GET')return res(200);
  const req=JSON.parse(opt.body);
  if(mode==='fail-once'){mode='online';throw Error('Transient fetch failure');}
  if(JSON.stringify(profile)===JSON.stringify(req.profile))return res(200);
  if(req.revision!==revision)return res(409);
  profile=copy(req.profile);revision++;
  if(mode==='lost-response'){mode='online';throw Error('Response dropped after save');}
  return res(200);
 };
 return {fetcher,mode:m=>mode=m,get:()=>({profile,revision,calls})};
}
(async()=>{
 const initial=P.normalize({tickets:3,wins:8,pulls:2,owned:['a29','a30'],homeOperator:'a29'});
 const cloud=server(initial),device=storage();
 let store=CS.createStore(P,device,cloud.fetcher);
 let status=await store.init();assert(status.cloud);assert.equal(status.profile.tickets,3);
 // A transient request failure automatically retries with the same transaction.
 cloud.mode('fail-once');status=await store.commit(P.awardWin(status.profile));assert(status.cloud);assert.equal(status.profile.tickets,4);
 assert.equal(cloud.get().profile.tickets,4);
 // A response lost after the server wrote cannot double-award a victory.
 cloud.mode('lost-response');status=await store.commit(P.awardWin(status.profile));assert(status.cloud);assert.equal(status.profile.tickets,5);assert.equal(cloud.get().profile.tickets,5);
 // Persistent outage: win still checkpoints immediately and survives reload.
 cloud.mode('offline');status=await store.commit(P.awardWin(status.profile));
 assert(!status.cloud);assert(status.local);assert(status.pending);assert.equal(status.profile.tickets,6);
 store=CS.createStore(P,device,cloud.fetcher);status=await store.init();
 assert(status.local&&status.pending);assert.equal(status.profile.tickets,6);
 // Recruit offline, preserve the exact draw, and never charge it twice.
 const draw=P.recruit(status.profile,()=>.7);assert(draw);
 status=await store.commit(draw.profile);assert(status.local&&status.pending);
 assert.equal(status.profile.tickets,draw.profile.tickets);assert.equal(status.profile.lastPull.id,draw.card.id);
 // One corrupt backup must not erase the other, including pending spends.
 device.setItem(P.KEY,'not json');
 store=CS.createStore(P,device,cloud.fetcher);status=await store.init();
 assert.equal(status.profile.tickets,draw.profile.tickets);assert.equal(status.profile.lastPull.id,draw.card.id);
 cloud.mode('online');status=await store.retry();assert(status.cloud);assert.equal(status.profile.tickets,draw.profile.tickets);assert.equal(cloud.get().profile.lastPull.id,draw.card.id);
 assert(status.profile.owned.includes('a29')&&status.profile.owned.includes('a30'));assert.equal(status.profile.homeOperator,'a29');
 store=CS.createStore(P,device,cloud.fetcher);status=await store.init();assert(status.cloud);assert.equal(status.profile.tickets,draw.profile.tickets);
 console.log('PASS: transient error, lost response, offline victory, reload, offline recruitment, corrupt backup, retry and exact cloud receipt');
 // Exit flush may save a dirty transaction despite the WebView losing its local journal.
 cloud.mode('offline');status=await store.commit(P.awardWin(status.profile));assert(status.pending);
 const expected=status.profile.tickets;cloud.mode('online');store.flushOnHide();await new Promise(r=>setTimeout(r,10));
 assert.equal(cloud.get().profile.tickets,expected);
 const blank=CS.createStore(P,storage(),cloud.fetcher);status=await blank.init();assert.equal(status.profile.tickets,expected);
 console.log('PASS: best-effort exit checkpoint, empty device restored from cloud');
 // Recovery text saved outside the WebView can recover a pending win even
 // if both local storage copies are lost when the embedded browser closes.
 cloud.mode('offline');status=await blank.commit(P.awardWin(status.profile));
 const backup=blank.backup(),expectedRecovered=status.profile.tickets;
 cloud.mode('online');const fresh=CS.createStore(P,storage(),cloud.fetcher);await fresh.init();
 const restored=await fresh.restore(backup);assert(restored.cloud);assert.equal(restored.profile.tickets,expectedRecovered);
 assert(restored.profile.owned.includes('a29'));
 const repeat=await fresh.restore(backup);assert.equal(repeat.profile.tickets,expectedRecovered);
 console.log('PASS: external recovery backup survives empty WebView and restores once');
})().catch(e=>{console.error(e);process.exitCode=1;});
