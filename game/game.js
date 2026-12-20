(function(root){
"use strict";
const W=4,H=3,dirs={n:[0,-1],e:[1,0],s:[0,1],w:[-1,0]};
const academy=[
{name:"Mika",power:8,arrows:["e"],role:0,tier:"B",intro:"Eyes up. I'll handle the right flank."},
{name:"Liora",power:8,arrows:["w"],role:0,tier:"B",intro:"Precision is a habit, not a talent."},
{name:"Pippa",power:4,arrows:["n","e","s","w"],role:5,tier:"B",intro:"Four directions? Four chances to help!"},
{name:"Vesper",power:8,arrows:["n","e"],role:1,tier:"A",intro:"Try to keep up, Commander."},
{name:"Kira",power:7,arrows:["s"],role:1,tier:"B",intro:"I'll protect our rear. No excuses."},
{name:"Sora",power:5,arrows:["n","e","s"],role:4,tier:"B",intro:"Ready whenever you are!"},
{name:"Yuki",power:6,arrows:["n","w"],role:2,tier:"B",intro:"A calm mind makes the best weapon."},
{name:"Nami",power:5,arrows:["e","s","w"],role:4,tier:"B",intro:"Comms checked. Music on. Let's go!"},
{name:"Emi",power:7,arrows:["e","s"],role:2,tier:"A",intro:"Point me toward the trouble."},
{name:"Rin",power:6,arrows:["n","s"],role:3,tier:"B",intro:"I'll calculate the best line of attack."},
{name:"Momo",power:4,arrows:["n","e","s","w"],role:5,tier:"B",intro:"Don't worry, I've got everyone covered!"},
{name:"Aya",power:7,arrows:["e","w"],role:3,tier:"A",intro:"Let's make this quick."},
{name:"Juno",power:5,arrows:["n","s","w"],role:4,tier:"B",atlas:"regular",art:0,intro:"Put me wherever I'm needed."},
{name:"Iris",power:7,arrows:["n","w"],role:2,tier:"A",atlas:"regular",art:1,intro:"I noticed something they missed."},
{name:"Reina",power:8,arrows:["s","w"],role:0,tier:"A",atlas:"regular",art:2,intro:"Give me a challenge, not an order."},
{name:"Raven",power:9,arrows:["n","e","w"],role:0,tier:"S",atlas:"elite",art:0,intro:"Commander. I'll make them regret coming."},
{name:"Seraph",power:9,arrows:["n","s","e"],role:1,tier:"S",atlas:"elite",art:1,intro:"This battlefield is already ours."},
{name:"Nova",power:9,arrows:["e","s","w"],role:2,tier:"S",atlas:"elite",art:2,intro:"You didn't recruit a soldier. You recruited a storm."},
{name:"Diesel",power:6,arrows:["e","s"],role:2,tier:"B",atlas:"specialists",atlasCols:4,art:0,intro:"If it breaks, I fix it. If it fights, I break it."},
{name:"Tundra",power:7,arrows:["n"],role:1,tier:"B",atlas:"specialists",atlasCols:4,art:1,intro:"Cold hands. Clear head. Steady aim."},
{name:"Clover",power:4,arrows:["n","e","s","w"],role:5,tier:"B",atlas:"specialists",atlasCols:4,art:2,intro:"Everyone comes home. That's my only rule."},
{name:"Mirage",power:5,arrows:["n","e","w"],role:4,tier:"B",atlas:"specialists",atlasCols:4,art:3,intro:"By the time they see me, it's already too late."},
{name:"Pixel",power:6,arrows:["e","w"],role:3,tier:"B",atlas:"wildcards",art:0,intro:"System online. Let's make some trouble."},
{name:"Kestrel",power:8,arrows:["n","s"],role:0,tier:"A",atlas:"wildcards",art:1,intro:"Clear the runway. I'm going in."},
{name:"Dahlia",power:7,arrows:["s","w"],role:2,tier:"A",atlas:"wildcards",art:2,intro:"A duel should be elegant. Even when it's brutal."},
{name:"Tempest",power:7,arrows:["n","e"],role:2,tier:"A",atlas:"commanders",art:0,intro:"Rough seas? Good. I was getting bored."},
{name:"Valkyrie",power:9,arrows:["n","s","w"],role:1,tier:"S",atlas:"commanders",art:1,intro:"Raise your banner, Commander. I'll lead the charge."},
{name:"Solstice",power:9,arrows:["n","e","s"],role:0,tier:"S",atlas:"commanders",art:2,intro:"You have my allegiance. Let them face the sunrise."},
{name:"Astra",power:10,arrows:["n","e"],role:0,tier:"S",atlas:"campaign",art:0,exclusive:true,intro:"You earned my command. Let us finish this together."},
{name:"Allie GO!",power:8,arrows:["n","s","w"],role:2,tier:"A",atlas:"crossover",art:0,noCostumes:true,intro:"Stay close. We'll get through this."},
{name:"BETAny",power:8,arrows:["n","e","s"],role:0,tier:"A",atlas:"crossover",art:1,noCostumes:true,intro:"Hey, Commander. Watch THIS. 💗"}
].map((c,i)=>({...c,id:"a"+i,art:c.art??i,faction:"academy"}));
// Four reusable passives; B-tier and Vanguard have none. A captured
// operator loses her passive until reclaimed. Only Aegis has a per-duel charge.
const passiveKinds={a3:"assault",a8:"assault",a11:"flanker",a13:"flanker",a14:"guard",a15:"aegis",a16:"aegis",a17:"assault",a23:"flanker",a24:"guard",a25:"guard",a26:"aegis",a27:"flanker",a28:"assault",a29:"guard",a30:"flanker"};
function passiveFor(card){
 if(!card||card.faction!=="academy"||!["A","S"].includes(card.tier))return null;
 const kind=passiveKinds[card.id],s=card.tier==="S";
 if(kind==="assault"){const bonus=s?2:1;return {kind,name:"Assault",symbol:"⚔",bonus,short:"+"+bonus+" attack",description:"Adds +"+bonus+" power to each attack when deployed."};}
 if(kind==="flanker"){const bonus=s?3:2;return {kind,name:card.id==="a30"?"Exploit":"Flanker",symbol:"↗",bonus,short:"+"+bonus+" extra flank power",description:"Adds +"+bonus+" power when attacking an exposed side, on top of the normal +2 flank bonus."};}
 if(kind==="guard")return {kind,name:card.id==="a29"?"Guardian":"Guard",symbol:"⛨",bonus:1,short:"+1 defense",description:"Adds +1 defending power from any side while controlled by Academy."};
 if(kind==="aegis")return {kind,name:"Aegis",symbol:"✦",bonus:0,short:"blocks one capture",description:"Blocks the first guaranteed normal capture against her each duel. Equal-power tactical clashes bypass Aegis."};
 return null;
}
const starterIds=["a0","a4","a6","a9","a5","a2"];
const vanguard=[
{name:"Sentinel",power:8,arrows:["w"],role:0},{name:"Warden",power:7,arrows:["n"],role:1},
{name:"Striker",power:6,arrows:["e","s"],role:2},{name:"Phalanx",power:6,arrows:["n","s"],role:3},
{name:"Scout",power:5,arrows:["n","e","w"],role:4},{name:"Drone",power:4,arrows:["n","e","s","w"],role:5}
].map((c,i)=>({...c,id:"v"+i,art:i,faction:"vanguard"}));
function shuffle(a,rand=Math.random){const b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b;}
function squadCards(squad=starterIds){
 const cards=(Array.isArray(squad)?squad:[]).map(id=>academy.find(c=>c.id===id));
 const valid=cards.length===6&&cards.every(Boolean)&&new Set(squad).size===6&&cards.filter(c=>c.tier==="S").length<=1;
 return valid?cards:starterIds.map(id=>academy.find(c=>c.id===id));
}
// Scale quick duels by the squad's rank composition only, not its win record
// or hand position. Keep the baseline unchanged for all-B squads.
function quickDuelSettings(squad){
 const cards=squadCards(squad),a=cards.filter(c=>c.tier==="A").length,s=cards.filter(c=>c.tier==="S").length,points=a+3*s;
 const deck=vanguard.map(c=>({...c,arrows:c.arrows.slice()}));
 if(points>=2)deck[4].power++;
 if(points>=4)deck[3].power++;
 if(points>=6)deck[1].power++;
 const aiNoise=Math.max(3.8,6.5-points*.34),label=points===0?"Standard":points<4?"Seasoned":"Elite";
 return {deck,aiNoise,label,points,a,s};
}
function deal(rand=Math.random,squad=starterIds,enemyDeck=vanguard,aiNoise=6.5){
 return {board:Array(W*H).fill(null),player:shuffle(squadCards(squad),rand),rand,enemy:shuffle(enemyDeck,rand),aiNoise,turn:"player",moves:0,pending:[],overdriveUsed:false,interceptUsed:false,takeoverUsed:false,pivotUsed:false,lastAcademyPlaced:null,lastAcademyCaptured:null,bossUsed:false};
}
// Tactical Pivot: change this hand card's arrows for this duel only.
// A four-way card gains nothing from turning. A temporarily frozen arrow
// rotates with the rest, but remains frozen until the normal thaw.
const pivotDirections=["n","e","s","w"];
const PIVOT_TIME=6000,PIVOT_RINGS=Object.freeze([
 Object.freeze({radius:104,tolerance:11,width:27}),
 Object.freeze({radius:72,tolerance:12,width:27}),
 Object.freeze({radius:40,tolerance:14,width:27})
]);
function pivotEligible(state,id=null){
 if(!state||state.turn!=="player"||state.pivotUsed||state.pending?.length||state.moves>=W*H)return false;
 return state.player.some(c=>(id===null||c.id===id)&&(c.frozenArrows||c.arrows).length>0&&(c.frozenArrows||c.arrows).length<4);
}
function rotateCard(card,direction){
 if(!card||![-1,1].includes(direction))return null;
 const rotate=d=>pivotDirections[(pivotDirections.indexOf(d)+direction+4)%4];
 return {...card,arrows:card.arrows.map(rotate),...(card.frozenArrows?{frozenArrows:card.frozenArrows.map(rotate),frozenDirection:rotate(card.frozenDirection)}:{})};
}
function resolvePivot(state,id,direction=null){
 if(typeof id!=="string"||!pivotEligible(state,id)||direction!==null&&![-1,1].includes(direction))return null;
 const card=state.player.find(c=>c.id===id),next=direction===null?card:rotateCard(card,direction);
 return {state:{...state,pivotUsed:true,player:state.player.map(c=>c.id===id?next:c)},card:next,success:direction!==null,direction};
}
const pivotNormalize=angle=>((angle%360)+360)%360;
const pivotDelta=(from,to)=>((to-from+540)%360+360)%360-180;
function pivotStartAngles(rand=Math.random){return PIVOT_RINGS.map(()=>55+rand()*250);}
function pivotRingAt(radius){let best=-1,distance=Infinity;PIVOT_RINGS.forEach((r,i)=>{const d=Math.abs(radius-r.radius);if(d<=r.width/2&&d<distance){distance=d;best=i;}});return best;}
function pivotRotate(index,angle,delta){
 const ring=PIVOT_RINGS[index];if(!ring||!Number.isFinite(angle)||!Number.isFinite(delta))return null;
 const next=pivotNormalize(angle+delta),locked=Math.abs(pivotDelta(next,0))<=ring.tolerance;
 return {angle:locked?0:next,locked};
}
function neighbor(cell,d){const [dx,dy]=dirs[d];const x=cell%W+dx,y=Math.floor(cell/W)+dy;return x<0||x>=W||y<0||y>=H?-1:y*W+x;}
const opposite={n:"s",e:"w",s:"n",w:"e"};
// A card's arrows attack outward and defend the same edge. A flank receives
// +2 power only for this capture check; the card's base power never changes.
function attacks(board,card,cell,owner,boost=0){
 const captured=[],contested=[],armored=[],shielded=[],passiveEvents=[];
 const attacking=owner==="player"?passiveFor(card):null;
 for(const d of card.arrows){
  const i=neighbor(cell,d),target=board[i];if(i<0||!target||target.owner===owner)continue;
  const flanking=!target.card.arrows.includes(opposite[d]),attackBonus=attacking?.kind==="assault"||attacking?.kind==="flanker"&&flanking?attacking.bonus:0;
  const defending=target.owner==="player"?passiveFor(target.card):null,defenseBonus=defending?.kind==="guard"?defending.bonus:0;
  const normalAttack=card.power+(flanking?2:0)+boost,attack=normalAttack+attackBonus,defense=target.card.power+defenseBonus;
  if(attackBonus&&Math.sign(normalAttack-defense)!==Math.sign(attack-defense))passiveEvents.push({kind:attacking.kind,card,cell,bonus:attackBonus});
  if(defenseBonus&&Math.sign(attack-target.card.power)!==Math.sign(attack-defense))passiveEvents.push({kind:"guard",card:target.card,cell:i,bonus:defenseBonus});
  if(attack>defense){
   if(owner==="player"&&target.card.armor&&target.owner==="enemy")armored.push(i);
   else if(defending?.kind==="aegis"&&!target.card.passiveSpent){shielded.push(i);passiveEvents.push({kind:"aegis",card:target.card,cell:i,bonus:0});}
   else captured.push(i);
  }else if(attack===defense)contested.push({cell:i,owner,attacker:card,defender:target.card,defenderOwner:target.owner,power:attack,defense,flanking,boost,attackBonus,defenseBonus});
 }
 return {captured,contested,armored,shielded,passiveEvents};
}
function armorTargets(board,card,cell,owner){return attacks(board,card,cell,owner).armored;}
function captureTargets(board,card,cell,owner){return attacks(board,card,cell,owner).captured;}
function contestTargets(board,card,cell,owner){return attacks(board,card,cell,owner).contested;}
function overdriveTarget(board,card,cell,owner="player"){
 if(board[cell])return false;
 const normal=attacks(board,card,cell,owner),boosted=attacks(board,card,cell,owner,2);
 return boosted.captured.length>normal.captured.length||boosted.captured.length+boosted.contested.length>normal.captured.length+normal.contested.length||boosted.armored.length>normal.armored.length;
}
// The dial uses degrees clockwise from the twelve-o'clock mark.
function overdriveResult(angle){const a=((angle%360)+360)%360;return a>=78&&a<=108?2:a>=43&&a<=143?1:0;}
// Match-result presentation history. Only a real capture by Vanguard
// counts; rescued/intercepted cards are not treated as captured.
function lastLost(before,board,indices){let last=before.lastAcademyCaptured??null;for(const i of indices){const b=board[i];if(b?.owner==="enemy"&&b.card.faction==="academy"&&before.board[i]?.owner==="player")last=b.card;}return last;}
function resultCharacter(state){const sc=scores(state.board),outcome=sc.player>sc.enemy?"Victory":sc.player<sc.enemy?"Defeat":"Draw";
 const fallback=state.lastAcademyPlaced||state.board.filter(Boolean).find(b=>b.card.faction==="academy")?.card||null;
 return {outcome,card:outcome==="Defeat"?(state.lastAcademyCaptured||fallback):fallback,mood:outcome==="Victory"?"happy":outcome==="Defeat"?"angry":"determined"};
}
// All boss effects are pure: AI candidate simulations never spend the ability.
function activeBoss(board,special){return board.find(b=>b?.owner==="enemy"&&b.card.special===special)?.card;}
function unfrozen(card){if(!card.frozenArrows)return card;const {frozenArrows,frozenDirection,...rest}=card;return {...rest,arrows:frozenArrows};}
function move(state,cardId,cell,overdrive=null){
 if(!Number.isInteger(cell)||cell<0||cell>=W*H||state.board[cell]||state.moves>=W*H||state.pending?.length)return null;
 const owner=state.turn,hand=state[owner],index=hand.findIndex(c=>c.id===cardId);if(index<0)return null;
 const card=hand[index],board=state.board.slice();
 if(overdrive!==null&&(owner!=="player"||state.overdriveUsed||![0,1,2].includes(overdrive)||!overdriveTarget(board,card,cell,owner)))return null;
 let bossEvent=null,attackCard=card,bossUsed=!!state.bossUsed;
 if(owner==="enemy"&&!bossUsed&&card.special==="ambush"){
  const extra=Object.keys(dirs).filter(d=>!card.arrows.includes(d)).map(d=>{
   const test=attacks(board,{...card,arrows:[d]},cell,owner);
   return {d,score:test.captured.length*2+test.contested.length};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score)[0];
  if(extra){attackCard={...card,arrows:[...card.arrows,extra.d]};bossUsed=true;bossEvent={id:"ambush",boss:card,target:neighbor(cell,extra.d),direction:extra.d};}
 }
 const {captured,contested,armored,shielded,passiveEvents}=attacks(board,attackCard,cell,owner,overdrive??0);
 board[cell]={card:unfrozen(card),owner};
 for(const i of captured)board[i]={...board[i],owner};
 // Spend on the resulting board only, never in AI simulations or preview.
 for(const i of shielded)board[i]={...board[i],card:{...board[i].card,passiveSpent:true}};
 if(armored.length){for(const i of armored)board[i]={...board[i],card:{...board[i].card,armor:false}};bossUsed=true;bossEvent={id:"armor",boss:state.board[armored[0]].card,target:armored[0]};}
 let player=owner==="player"?hand.filter((_,i)=>i!==index).map(unfrozen):state.player;
 if(owner==="enemy"&&!bossUsed&&card.special==="freeze"&&player.length){
  const target=player.slice().sort((a,b)=>b.power-a.power||b.arrows.length-a.arrows.length)[0],direction=target.arrows[0];
  if(direction){player=player.map(c=>c.id===target.id?{...c,arrows:c.arrows.filter(d=>d!==direction),frozenArrows:c.arrows.slice(),frozenDirection:direction}:c);bossUsed=true;bossEvent={id:"freeze",boss:card,targetCard:target,direction};}
 }
 if(owner==="enemy"&&!bossUsed){
  const boss=activeBoss(board,"reinforce");
  if(boss){
   const target=board.map((b,i)=>({b,i})).filter(({b,i})=>b?.owner==="player"&&b.card.faction==="vanguard"&&!contested.some(x=>x.cell===i)).sort((a,b)=>b.b.card.power-a.b.card.power||a.i-b.i)[0];
   if(target){board[target.i]={...target.b,owner:"enemy"};captured.push(target.i);bossUsed=true;bossEvent={id:"reinforce",boss,target:target.i,targetCard:target.b.card};}
  }
  const eclipse=activeBoss(board,"counter");
  if(!bossUsed&&eclipse&&captured.length){
   const target=captured.filter(i=>state.board[i]?.owner==="player").sort((a,b)=>state.board[b].card.power-state.board[a].card.power||a-b)[0];
   if(target!==undefined){bossUsed=true;bossEvent={id:"counter",boss:eclipse,target,targetCard:state.board[target].card};}
  }
 }
 if(owner==="enemy"&&(card.special==="freeze"||card.special==="ambush"))bossUsed=true;
 const next={...state,board,player,enemy:owner==="enemy"?hand.filter((_,i)=>i!==index):state.enemy,turn:owner==="player"?"enemy":"player",moves:state.moves+1,pending:contested,overdriveUsed:state.overdriveUsed||overdrive!==null,lastAcademyPlaced:owner==="player"&&card.faction==="academy"?unfrozen(card):state.lastAcademyPlaced,lastAcademyCaptured:lastLost(state,board,captured),bossUsed};
 return {state:next,captured,contested,card,cell,owner,overdrive,bossEvent,armored,shielded,passiveEvents};
}
const RPS_CHOICES=Object.freeze(["rock","paper","scissors"]);
const RPS_BEATS=Object.freeze({rock:"scissors",paper:"rock",scissors:"paper"});
function rpsChoice(rand=Math.random){return RPS_CHOICES[Math.floor(rand()*RPS_CHOICES.length)];}
function rpsWinner(player,enemy){
 if(!RPS_CHOICES.includes(player)||!RPS_CHOICES.includes(enemy))return null;
 if(player===enemy)return "tie";
 return RPS_BEATS[player]===enemy?"player":"enemy";
}
function resolveClash(state,winner){const clash=state.pending?.[0];if(!clash||!(winner==="player"||winner==="enemy"))return null;const board=state.board.slice(),target=board[clash.cell];if(!target||target.owner!==clash.defenderOwner)return null;const flipped=winner===clash.owner;if(flipped)board[clash.cell]={...target,owner:clash.owner};const captured=flipped?[clash.cell]:[];return {state:{...state,board,pending:state.pending.slice(1),lastAcademyCaptured:lastLost(state,board,captured)},clash,winner,captured};}
function scores(board){return board.reduce((s,c)=>{if(c)s[c.owner]++;return s},{player:0,enemy:0});}
// A one-shot defensive reaction before a guaranteed rival capture leaves
// Vanguard at least three points ahead. Protect the most powerful threatened card.
function interceptTarget(before,m){
 if(before.turn!=="enemy"||before.interceptUsed||before.pending.length||!m||m.owner!=="enemy"||m.state.moves!==before.moves+1||!m.captured.length)return null;
 const projected=scores(m.state.board);if(projected.enemy-projected.player<3)return null;
 return m.captured.filter(i=>before.board[i]?.owner==="player").sort((a,b)=>before.board[b].card.power-before.board[a].card.power||a-b)[0]??null;
}
function resolveIntercept(before,m,success,boss=false){
 const target=boss&&m?.bossEvent?.id==="counter"?m.bossEvent.target:interceptTarget(before,m);if(target===null||typeof success!=="boolean")return null;
 const board=m.state.board.slice(),protectedCard=before.board[target].card;
 if(success)board[target]=before.board[target];
 const captured=success?m.captured.filter(i=>i!==target):m.captured.slice();return {...m,state:{...m.state,board,interceptUsed:boss?before.interceptUsed:true,lastAcademyCaptured:lastLost(before,board,captured)},captured,intercept:{target,card:protectedCard,success,boss}};
}
// One player-only comeback action, independent of normal card placement.
function takeoverEligible(state){
 if(!state||state.turn!=="player"||state.takeoverUsed||state.pending?.length||state.moves>=W*H)return false;
 const sc=scores(state.board);return sc.enemy-sc.player>=2;
}
const TAKEOVER_STAGES=Object.freeze([
 Object.freeze({duration:1700,tolerance:11}),
 Object.freeze({duration:1450,tolerance:10}),
 Object.freeze({duration:1250,tolerance:9})
]);
const TAKEOVER_TARGET=52,TAKEOVER_START=98,TAKEOVER_END=12;
function takeoverTiming(stage,elapsed,slow=false){
 const config=TAKEOVER_STAGES[stage];if(!config||!Number.isFinite(elapsed)||elapsed<0)return null;
 const duration=config.duration*(slow?1.35:1);
 const radius=TAKEOVER_START-(TAKEOVER_START-TAKEOVER_END)*Math.min(1,elapsed/duration);
 return {radius,hit:Math.abs(radius-TAKEOVER_TARGET)<=config.tolerance,late:radius<TAKEOVER_TARGET-config.tolerance,tolerance:config.tolerance};
}
function resolveTakeover(state,cell,success){
 if(!takeoverEligible(state)||!Number.isInteger(cell)||cell<0||cell>=W*H||state.board[cell]?.owner!=="enemy"||typeof success!=="boolean")return null;
 const board=state.board.slice(),card=board[cell].card;
 if(success)board[cell]={...board[cell],owner:"player"};
 return {state:{...state,board,takeoverUsed:true},cell,card,captured:success?[cell]:[],success,takeover:true};
}
function possibilities(s){if(s.pending?.length)return [];const moves=[];for(const c of s[s.turn])for(let i=0;i<W*H;i++)if(!s.board[i])moves.push(move(s,c.id,i));return moves;}
// The rival uses only the visible board and its own cards. It prefers
// immediate captures, but leaves room for imperfect, human-like choices.
function chooseEnemy(s,rand=Math.random){if(s.turn!=="enemy")return null;const options=possibilities(s);let best=null,bestScore=-Infinity;for(const opt of options){const open=Object.keys(dirs).filter(d=>{const n=neighbor(opt.cell,d);return n>=0&&!s.board[n]}).length;const unused=opt.card.arrows.filter(d=>{const n=neighbor(opt.cell,d);return n>=0&&!s.board[n]}).length;const score=opt.captured.length*2.5+(opt.bossEvent?0.4:0)+opt.contested.length*1.25+opt.shielded.length*.5+.15*unused-.07*open*(9-opt.card.power)+rand()*(s.aiNoise??6.5);if(score>bestScore){bestScore=score;best=opt;}}return best;}
const api={W,H,academy,vanguard,starterIds,passiveFor,deal,quickDuelSettings,pivotEligible,rotateCard,resolvePivot,PIVOT_TIME,PIVOT_RINGS,pivotStartAngles,pivotRingAt,pivotRotate,pivotDelta,neighbor,armorTargets,captureTargets,contestTargets,overdriveTarget,overdriveResult,move,RPS_CHOICES,rpsChoice,rpsWinner,resolveClash,scores,interceptTarget,resolveIntercept,takeoverEligible,TAKEOVER_STAGES,TAKEOVER_TARGET,takeoverTiming,resolveTakeover,resultCharacter,possibilities,chooseEnemy};if(typeof module!=="undefined")module.exports=api;else root.ArcGame=api;
})(this);
