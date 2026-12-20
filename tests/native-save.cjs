const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const clone=x=>JSON.parse(JSON.stringify(x));
let disk={revision:0,profile:null},writes=0,fail=false;
const bridge={request(method,body){
 if(fail)return JSON.stringify({status:500});
 if(method==='GET')return JSON.stringify({status:200,...disk});
 const req=JSON.parse(body);
 if(JSON.stringify(req.profile)===JSON.stringify(disk.profile))return JSON.stringify({status:200,...disk});
 if(req.revision!==disk.revision)return JSON.stringify({status:409,...disk});
 disk={revision:disk.revision+1,profile:clone(req.profile)};writes++;return JSON.stringify({status:200,...disk});
}};
function runtime(){
 const ctx=vm.createContext({console,setTimeout,clearTimeout,AbortController,TetrattackNative:bridge});ctx.window=ctx;
 for(const f of ['game','campaign','comms-extra','comms-finale','comms-veteran','comms','progression','save','bond','dossiers','gallery','native-save'])vm.runInContext(fs.readFileSync('game/'+f+'.js','utf8'),ctx);
 return ctx;
}
(async()=>{
 let ctx=runtime(),P=ctx.ArcProgress,G=ctx.ArcGame,M=ctx.TetraComms,B=ctx.TetraBond;
 assert.equal(G.academy.length,31);assert.equal(new Set(G.academy.map(c=>c.id)).size,31);assert.equal(new Set(G.academy.map(c=>c.name)).size,31);
 assert.equal(G.starterIds.length,6);assert.equal(new Set(G.starterIds).size,6);
 for(const c of G.academy){
  assert(M.threads[c.id]);for(const pose of ['determined','happy','angry'])assert(fs.existsSync('game/assets/portraits/'+c.id+'-'+pose+'.webp'));
  assert(fs.existsSync('game'+M.photoPath(c.id)));
 }
 let store=ctx.TetraSave.createStore(P,null,ctx.TetraOffline.fetcher);
 let status=await store.init();assert(status.loaded&&status.cloud);assert.equal(status.profile.owned.length,6);assert.equal(status.profile.tickets,0);
 // No user-specific recovery compensation, and no WebView storage needed.
 let p=P.normalize({owned:['a29','a30'],tickets:3,homeOperator:'a30',records:{a0:{duels:80,wins:60}}});
 let pull=P.recruit(p,()=>.85);assert(pull);p=pull.profile;
 for(let i=0;i<M.roundCounts[0];i++)p=M.choose(p,'a0',0,0).profile;
 status=await store.commit(p);assert(status.cloud);assert(M.isComplete(status.profile,'a0',0));
 const saved=clone(status.profile);
 ctx=runtime();store=ctx.TetraSave.createStore(ctx.ArcProgress,null,ctx.TetraOffline.fetcher);status=await store.init();
 assert.deepEqual(clone(status.profile),saved);assert.equal(status.profile.homeOperator,'a30');assert.equal(status.profile.tickets,p.tickets);
 const backup=store.backup();disk={revision:0,profile:null};
 store=ctx.TetraSave.createStore(ctx.ArcProgress,null,ctx.TetraOffline.fetcher);
 await store.init();status=await store.restore(backup);assert(status.cloud);assert.equal(status.profile.tickets,p.tickets);assert(M.isComplete(status.profile,'a0',0));
 const before=clone(disk);fail=true;const failed=await store.commit(P.awardWin(status.profile));assert(!failed.cloud);assert.deepEqual(disk,before);
 fail=false;status=await store.retry();assert(status.cloud);assert.equal(status.profile.tickets,p.tickets+1);
 assert(writes>=3);
 const html=fs.readFileSync('game/index.html','utf8'),css=fs.readFileSync('game/style.css','utf8');
 for(const m of [...html.matchAll(/(?:src|href)="([^"?#]+)(?:[?#][^"]*)?"/g),...css.matchAll(/url\("([^"]+)"\)/g)]){
   const path=m[1];if(path.startsWith('https:')||path.startsWith('#'))continue;
   assert(fs.existsSync('game/'+path.replace(/^\//,'')),'Missing asset: '+path);
 }
 console.log('PASS: 31 unique operators and all poses/photos, offline native revision bridge, fresh save, pulls, comms, recovery import and failed-write retry');
})().catch(e=>{console.error(e);process.exitCode=1});
