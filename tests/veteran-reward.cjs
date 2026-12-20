const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({console,setTimeout,clearTimeout,AbortController});
for(const f of ['game','campaign','comms-extra','comms-finale','comms-veteran','comms','progression','save','bond','dossiers','gallery'])
 vm.runInContext(fs.readFileSync('game/'+f+'.js','utf8'),ctx);
const G=ctx.ArcGame,P=ctx.ArcProgress,M=ctx.TetraComms,B=ctx.TetraBond,C=ctx.TetraCampaign,D=ctx.TetraDossiers,A=ctx.TetraGallery,CS=ctx.TetraSave,plain=x=>JSON.parse(JSON.stringify(x));
const vet=M.veteranIndex,bonus=M.bonusIndex,id='a0';
const eligibility=G.academy.filter(c=>G.starterIds.includes(c.id)||c.tier==='A'||c.tier==='S').map(c=>c.id).sort();
assert.equal(eligibility.length,22);
assert.deepEqual(Array.from(Object.keys(M.threads).filter(id=>M.threads[id][vet]).sort()),Array.from(eligibility));
for(const id of eligibility){
 const t=M.threads[id][vet];
 assert.equal(t.stages.length,5);assert.equal(t.stages.filter(s=>s.photoAfter).length,1);
 for(const stage of t.stages){assert(stage.prompt);assert(stage.choices.every(Boolean));assert(stage.replies.every(Boolean));}
 const asset='game'+M.photoPath(id,vet);assert(fs.existsSync(asset));assert(fs.statSync(asset).size>10000);
 assert.notEqual(M.photoPath(id,vet),M.photoPath(id));
}
(async()=>{
 const base=P.normalize({bondModel:3,records:{a0:{duels:56,wins:49}},commsReceipts:{a0:{0:true,1:true,2:true,3:true,4:true,5:true}}});
 assert(M.hasPhoto(base,id));assert(!M.unlocked(base,id,vet));assert.equal(M.choose(base,id,vet,0),null);
 const fifty=P.completeDuel(base,{a0:{duels:1}},true);
 assert.equal(M.winsFor(fifty.records,id),50);assert(M.unlocked(fifty,id,vet));assert(!M.hasPhoto(fifty,id,vet));
 // Fifty wins by itself never unlocks the photo, even after max bond.
 const noSelfie=P.normalize({...fifty,commsReceipts:{a0:{0:true,1:true,2:true,3:true,4:true}},comms:{}});
 assert(!M.unlocked(noSelfie,id,vet));assert(!M.hasPhoto(noSelfie,id,vet));
 let p=noSelfie;for(let i=0;i<4;i++)p=M.choose(p,id,bonus,0).profile;
 assert(M.isComplete(p,id,bonus));assert(M.unlocked(p,id,vet));
 // The fourth exchange reveals the photo, and the fifth completes the chat.
 const xp=B.xpFor(p,id);
 for(let i=0;i<3;i++)p=M.choose(p,id,vet,i%2).profile;
 assert(!M.hasPhoto(p,id,vet));assert(!M.isComplete(p,id,vet));assert.equal(M.pathFor(p,id,vet).length,3);
 p=M.choose(p,id,vet,1).profile;
 assert(M.hasPhoto(p,id,vet));assert(!M.isComplete(p,id,vet));
 assert(A.collect(p,G,D,B,C,M).some(a=>a.id===id+':selfie'));
 assert(A.collect(p,G,D,B,C,M).some(a=>a.id===id+':veteran'&&a.src===M.photoPath(id,vet)));
 p=M.choose(p,id,vet,0).profile;
 assert(M.isComplete(p,id,vet));assert.equal(B.xpFor(p,id),xp);assert.equal(M.choose(p,id,vet,0),null);
 const persisted=P.normalize(plain(p));assert(M.isComplete(persisted,id,vet));assert(M.hasPhoto(persisted,id,vet));
 const forged={...base,comms:{a0:{6:[2,0,0,0,0,0]}},commsReceipts:{a0:{...base.commsReceipts.a0,6:true}}};
 assert(!M.hasPhoto(P.normalize(forged),id,vet));assert(!M.isComplete(P.normalize(forged),id,vet));
 console.log('PASS: 22 veteran operators, unlock gates, 50 personal wins, distinct art and profile serialization');
})().catch(e=>{console.error(e);process.exitCode=1});
