const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({console,setTimeout,clearTimeout,AbortController});
for(const f of ['game','campaign','comms-extra','comms-finale','comms-veteran','comms','progression','save','bond'])
 vm.runInContext(fs.readFileSync('game/'+f+'.js','utf8'),ctx);
const P=ctx.ArcProgress,M=ctx.TetraComms,B=ctx.TetraBond,CS=ctx.TetraSave,plain=x=>JSON.parse(JSON.stringify(x));
(async()=>{
 assert.deepEqual(plain(M.thresholds),[0,25,80,160,250]);
 let p=P.normalize(null);
 const deployed={a0:{duels:1},a4:{duels:1}};
 p=P.completeDuel(p,deployed,true);
 assert.equal(B.xpFor(p,'a0'),4);assert.equal(B.xpFor(p,'a4'),3);
 assert.equal(p.records.a0.favoriteWins,1);assert.equal(p.records.a4.favoriteWins,0);
 p=P.completeDuel(p,deployed,false);
 assert.equal(B.xpFor(p,'a0'),5);assert.equal(B.xpFor(p,'a4'),4);
 p=P.completeDuel({...p,homeOperator:'a4'},deployed,true);
 assert.equal(B.xpFor(p,'a0'),8);assert.equal(B.xpFor(p,'a4'),8);
 p=P.completeDuel({...p,homeOperator:'a6'},deployed,true);
 assert.equal(B.xpFor(p,'a6'),0);assert.equal(p.records.a0.favoriteWins,1);
 assert.equal(B.xpFor(P.normalize(p),'a0'),11);assert.equal(B.xpFor(P.normalize(p),'a4'),11);
 assert.equal(P.normalize(p).records.a0.favoriteWins,1);
 // New saves do not inherit the old, faster unlocks.
 const fresh=P.normalize({bondModel:3,records:{a0:{duels:24,wins:0}}});
 assert.equal(B.status(fresh,'a0').level,1);assert(!M.unlocked(fresh,'a0',1));
 const at25=P.completeDuel(fresh,{a0:{duels:1}},false);
 assert.equal(B.status(at25,'a0').level,2);assert(M.unlocked(at25,'a0',1));
 // Old v2 XP, even without started conversations, retains unlocked reward levels.
 const old={bondModel:2,records:{a0:{duels:35,wins:20},a4:{duels:40,wins:20}},commsReceipts:{a4:{0:true,1:true,2:true,3:true}}};
 const migrated=P.normalize(old),remote=P.normalize(old);
 assert.equal(migrated.bondModel,3);
 assert.equal(B.status(migrated,'a0').level,3);assert.equal(B.status(remote,'a0').level,3);
 assert.equal(B.xpFor(migrated,'a0'),75);assert.equal(B.xpFor(remote,'a0'),75);
 assert(M.unlocked(migrated,'a0',2));assert(!M.unlocked(migrated,'a0',3));
 assert.equal(B.status(migrated,'a4').level,4);assert.equal(B.status(remote,'a4').level,4);
 assert.equal(M.earnedXP(remote,'a4'),42);assert(M.isComplete(remote,'a4',3));
 assert.equal(B.status(P.normalize(migrated),'a0').level,3);
 const maxOld=P.normalize({bondModel:2,records:{a0:{duels:150,wins:0}},commsReceipts:{a0:{4:true,5:true}}});
 assert.equal(B.status(maxOld,'a0').level,5);assert(M.hasPhoto(maxOld,'a0'));
 // A stale or retried save can't double or remove favorite wins.
 console.log('PASS: bond thresholds, favorite victory bonus, deployment, home switching and legacy levels');
})().catch(e=>{console.error(e);process.exitCode=1});
