(function(root){
"use strict";
const G=typeof module!=="undefined"?require("./game.js"):root.ArcGame;
const C=typeof module!=="undefined"?require("./campaign.js"):root.TetraCampaign;
const M=typeof module!=="undefined"?require("./comms.js"):root.TetraComms;
const KEY="arc-academy-progression-v1", COST=3, TIERS={B:.65,A:.30,S:.05};
const starters=G.starterIds, cards=new Map(G.academy.map(c=>[c.id,c]));
const pool=G.academy.filter(c=>!starters.includes(c.id)&&!c.exclusive);
const integer=v=>Number.isSafeInteger(v)&&v>=0?v:0;
function normalizeRecords(raw){
 const out={};
 if(raw&&typeof raw==="object")for(const c of G.academy){
  const entry=raw[c.id];if(!entry||typeof entry!=="object")continue;
  const duels=integer(entry.duels),wins=Math.min(duels,integer(entry.wins)),captures=integer(entry.captures),lost=integer(entry.lost),favoriteWins=Math.min(wins,integer(entry.favoriteWins));
  if(duels||wins||captures||lost)out[c.id]={duels,wins,captures,lost,favoriteWins};
 }
 return out;
}
function normalize(raw){
 raw=raw&&typeof raw==="object"?raw:{};
 const campaign=C.normalize(raw.campaign);
 const owned=[...new Set([...starters,...(Array.isArray(raw.owned)?raw.owned.filter(id=>cards.has(id)&&(!cards.get(id).exclusive||C.finished(campaign))):[]),...(C.finished(campaign)?["a28"]:[])])];
 const squad=Array.isArray(raw.squad)?raw.squad.slice():[];
 const valid=squad.length===6&&new Set(squad).size===6&&squad.every(id=>owned.includes(id))&&squad.filter(id=>cards.get(id)?.tier==="S").length<=1;
 const lp=raw.lastPull,lastPull=lp&&cards.has(lp.id)&&owned.includes(lp.id)&&integer(lp.number)>0?{id:lp.id,number:integer(lp.number),duplicate:lp.duplicate===true,guaranteed:lp.guaranteed===true}:null;
 const records=normalizeRecords(raw.records),bond=M.normalizeState(raw,owned,records);
 return {recovery:{dec20:raw.recovery?.dec20===true},owned,squad:valid?squad:starters.slice(),tickets:integer(raw.tickets),wins:integer(raw.wins),pulls:integer(raw.pulls),records,lastPull,campaign,homeOperator:owned.includes(raw.homeOperator)?raw.homeOperator:"a0",...bond};
}
function load(storage){try{return normalize(JSON.parse(storage.getItem(KEY)));}catch{return normalize(null);}}
function save(storage,profile){try{storage.setItem(KEY,JSON.stringify(normalize(profile)));return true;}catch{return false;}}
function awardWin(profile){return {...profile,tickets:profile.tickets+1,wins:profile.wins+1};}
// Only accepted moves and fully resolved tactical clashes count. A rescued
// card is not included in captured, so it never inflates the losses column.
function trackMove(records,board,captured,owner,attacker,deployed=true){
 const next={...records},entry=id=>(next[id]={duels:0,wins:0,captures:0,lost:0,...next[id]});
 if(owner==="player"&&attacker?.faction==="academy"&&cards.has(attacker.id)){
  if(deployed)entry(attacker.id).duels=1;
  if(captured.length)entry(attacker.id).captures+=captured.length;
 }
 if(owner==="enemy")for(const i of captured){const card=board[i]?.card;if(card?.faction==="academy"&&cards.has(card.id))entry(card.id).lost++;}
 return next;
}
function completeDuel(profile,match,win){
 profile=normalize(profile); // Grandfather thresholds before applying a new match.
 const records=normalizeRecords(profile.records);
 for(const c of G.academy){const stats=match[c.id];if(!stats?.duels)continue;
  const old=records[c.id]||{duels:0,wins:0,captures:0,lost:0};
  records[c.id]={duels:old.duels+1,wins:old.wins+(win?1:0),captures:old.captures+integer(stats.captures),lost:old.lost+integer(stats.lost),favoriteWins:integer(old.favoriteWins)+(win&&c.id===profile.homeOperator?1:0)};
 }
 const next={...profile,records};
 return win?awardWin(next):next;
}
function recruit(profile,rand=Math.random){
 if(profile.tickets<COST||pool.every(c=>profile.owned.includes(c.id)))return null;
 const missingS=pool.filter(c=>c.tier==="S"&&!profile.owned.includes(c.id));
 const guaranteed=(profile.pulls+1)%10===0&&missingS.length>0;
 const roll=rand(),tier=roll<TIERS.B?"B":roll<TIERS.B+TIERS.A?"A":"S";
 const candidates=guaranteed?missingS:pool.filter(c=>c.tier===tier);
 const card=candidates[Math.min(candidates.length-1,Math.floor(rand()*candidates.length))];
 if(!card)return null;
 const duplicate=profile.owned.includes(card.id);
 return {card,duplicate,guaranteed,profile:{...profile,tickets:profile.tickets-COST+(duplicate?1:0),pulls:profile.pulls+1,lastPull:{id:card.id,number:profile.pulls+1,duplicate,guaranteed},owned:duplicate?profile.owned.slice():[...profile.owned,card.id]}};
}
function swap(profile,index,id){
 if(!Number.isInteger(index)||index<0||index>=6||!profile.owned.includes(id))return {error:"Select an available recruit."};
 if(profile.squad.includes(id))return {error:"That character is already on your squad."};
 const squad=profile.squad.slice();squad[index]=id;
 if(squad.filter(id=>cards.get(id)?.tier==="S").length>1)return {error:"Only one S-tier ace per squad. Replace your current ace first."};
 return {profile:{...profile,squad}};
}
const api={KEY,COST,TIERS,C,M,canRecruit:profile=>pool.some(c=>!profile.owned.includes(c.id)),missingS:profile=>pool.some(c=>c.tier==="S"&&!profile.owned.includes(c.id)),normalize,load,save,awardWin,trackMove,completeDuel,recruit,swap};
if(typeof module!=="undefined")module.exports=api;else root.ArcProgress=api;
})(this);
