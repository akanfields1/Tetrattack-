(function(root){
"use strict";
// Five battlefields, five missions each. Stars are independent and cumulative.
const chapters=[
 {name:"Broken Skyline",field:"city",operator:"a0",outfit:"Midnight Rider",boss:"Iron Marshal",bossPower:8,bossArrows:["n","w"],missions:["Breach","Crossfire","Blockade","Last Stand","Iron Marshal"]},
 {name:"Frostline Offensive",field:"snow",operator:"a4",outfit:"Crimson Gala",boss:"Frost Warden",bossPower:9,bossArrows:["n","s"],missions:["Whiteout","Ice Wall","Frozen Front","Cold Steel","Frost Warden"]},
 {name:"Neon Rebellion",field:"neon",operator:"a6",outfit:"Azure Holiday",boss:"Phantom Zero",bossPower:9,bossArrows:["e","w"],missions:["Ghost Signal","Night Shift","Power Cut","Gridlock","Phantom Zero"]},
 {name:"Dune Dominion",field:"desert",operator:"a9",outfit:"Velvet Illusion",boss:"Sand Tyrant",bossPower:9,bossArrows:["n","e","s"],missions:["Heatwave","Sandtrap","Dust Storm","Mirage","Sand Tyrant"]},
 {name:"Blackwater Siege",field:"harbor",operator:"a5",outfit:"Gold Rush",boss:"Admiral Eclipse",bossPower:10,bossArrows:["e","s"],missions:["Breakwater","High Tide","Iron Fleet","Final Approach","Admiral Eclipse"]}
];
const intel=[
 {id:"armor",name:"Reactive Armor",description:"Blocks the first guaranteed normal capture against Iron Marshal. Tactical clashes and Hostile Takeover bypass the shield.",trigger:"The Marshal's reactive armor absorbs a capture.",intro:["Mika|Vanguard has breached the capital. This is our home. We're taking it back.","Kira|Six operators, no reinforcements. We'll make every deployment count."],outro:["Mika|The skyline is ours again. Their command signal came from the northern outpost.","Kira|We have a lead. I'll get the squad ready for the cold."]},
 {id:"freeze",name:"Cryo Lock",description:"On deployment, freezes one attack direction of your strongest available operator until your next placement.",trigger:"A cryogenic pulse freezes an attack direction.",intro:["Yuki|The signal leads to Frostline. Their machines are intercepting Academy communications.","Rin|Recover that relay and we can trace their controller."],outro:["Yuki|Relay secured. Those soldiers aren't taking orders from human commanders.","Rin|The source is in the Neon District. Something is coordinating the entire army."]},
 {id:"ambush",name:"Ghost Strike",description:"When deployed, Phantom Zero can attack in one extra direction if it finds an exposed Academy target. The extra arrow is only for that attack.",trigger:"Phantom Zero strikes from an unexpected direction.",intro:["Rin|Every Vanguard unit shares a single command network. It's adapting to our tactics.","Sora|Then let's make it adapt to losing!"],outro:["Rin|The network calls itself VANGUARD. An autonomous AI, no human command.","Sora|I've got coordinates for the central infrastructure. Next stop, the dunes."]},
 {id:"reinforce",name:"Reinforcements",description:"Once while Sand Tyrant is deployed and enemy-controlled, an enemy deployment can reclaim one captured Vanguard soldier anywhere on the board.",trigger:"The Sand Tyrant restores a captured Vanguard soldier.",intro:["Kira|These installations are pumping power into the AI's entire army.","Mika|Break the command infrastructure. No more endless reinforcements."],outro:["Kira|The power grid is down. But there's a prison transport at Blackwater Port.","Mika|That transmission was Astra. She's alive. We're going in."]},
 {id:"counter",name:"Counterattack",description:"Once while Admiral Eclipse is deployed and enemy-controlled, a guaranteed enemy capture triggers a special reaction test. Wait for green to protect the threatened card. This does not spend your regular Intercept.",trigger:"Admiral Eclipse has initiated a counterattack. Prepare to intercept.",intro:["Sora|Astra's being held at Blackwater. Vanguard's final command ship is anchored here.","Mika|Finish the AI, free our commander, and bring everyone home."],outro:["Astra|Vanguard's control network is gone. You led the Academy through the impossible.","Astra|I owe you my freedom. From this moment forward, my command is yours."]},
];
const missionList=chapters.flatMap((ch,ci)=>ch.missions.map((name,i)=>({id:"m"+(ci*5+i),chapter:ci,index:i,name,boss:i===4})));
const bitCount=n=>(n&1?1:0)+(n&2?1:0)+(n&4?1:0);
const mask=(raw,id)=>Number.isInteger(raw?.missions?.[id])&&raw.missions[id]>=0&&raw.missions[id]<=7?raw.missions[id]:0;
const cleared=(c,id)=>!!(mask(c,id)&1);
const totalStars=c=>missionList.reduce((n,m)=>n+bitCount(mask(c,m.id)),0);
const chapterStars=(c,ci)=>missionList.filter(m=>m.chapter===ci).reduce((n,m)=>n+bitCount(mask(c,m.id)),0);
const chapterCleared=(c,ci)=>cleared(c,"m"+(ci*5+4));
const finished=c=>chapterCleared(c,4);
const outfitFor=id=>{const i=chapters.findIndex(c=>c.operator===id);return i>=0?{chapter:i,name:chapters[i].outfit}:id==="a28"?{chapter:null,name:"Imperial Starlight"}:null;};
const outfitUnlocked=(c,id)=>{const info=outfitFor(id);return !!info&&(info.chapter===null?totalStars(c)===75:chapterCleared(c,info.chapter));};
const eligible=(c,id)=>{const idx=missionList.findIndex(m=>m.id===id);return idx===0||idx>0&&cleared(c,missionList[idx-1].id);};
function normalize(raw){
 const c={missions:{},equipped:{}};let open=true;
 for(const m of missionList){if(!open)break;const val=mask(raw,m.id);if(val)c.missions[m.id]=val;open=!!(val&1);}
 for(const id of [...chapters.map(ch=>ch.operator),"a28"])if(outfitUnlocked(c,id))c.equipped[id]=raw?.equipped?.[id]===1?1:0;
 return c;
}
function merge(remote,local){const missions={};for(const m of missionList){const n=mask(remote,m.id)|mask(local,m.id);if(n)missions[m.id]=n;}return normalize({missions,equipped:{...remote?.equipped,...local?.equipped}});}
function outfitEquipped(profile,id){return profile?.campaign?.equipped?.[id]===1&&outfitUnlocked(profile.campaign,id);}
function equip(profile,id,on){if(!profile.owned.includes(id)||!outfitUnlocked(profile.campaign,id))return null;return {...profile,campaign:normalize({...profile.campaign,equipped:{...profile.campaign.equipped,[id]:on?1:0}})};}
function complete(profile,missionId,score,skill){
 const before=normalize(profile.campaign),m=missionList.find(m=>m.id===missionId);
 if(!m||!eligible(before,missionId))return {profile,stars:0,first:false,extra:0,unlocks:[]};
 const win=score.player>score.enemy,earned=(win?1:0)|(score.player>=8?2:0)|(skill?4:0);
 const old=mask(before,missionId),first=win&&!(old&1),extra=first?(m.boss?4:1):0;
 const campaign=normalize({...before,missions:{...before.missions,[missionId]:old|earned}});
 const unlocks=[];const chapter=chapters[m.chapter];
 if(first&&m.boss)unlocks.push(chapter.outfit+" outfit");
 if(chapterStars(before,m.chapter)!==15&&chapterStars(campaign,m.chapter)===15)unlocks.push("Chapter illustration");
 if(!finished(before)&&finished(campaign))unlocks.push("Commander Astra");
 if(totalStars(before)!==75&&totalStars(campaign)===75)unlocks.push("Imperial Starlight outfit");
 const owned=finished(campaign)?[...new Set([...profile.owned,"a28"])]:profile.owned;
 return {profile:{...profile,campaign,owned,tickets:profile.tickets+extra},stars:mask(campaign,missionId),earned,first,extra,unlocks};
}
function next(c){return missionList.find(m=>!cleared(c,m.id))||missionList[24];}
function army(G,m){
 const ch=chapters[m.chapter],deck=G.vanguard.map(x=>({...x,arrows:x.arrows.slice()}));
 // Chapter 1 is a gentle on-ramp; later missions improve positioning
 // and modestly strengthen a few units, rather than inflate all power.
 if(m.chapter===0&&m.index<2){deck[0].power=7;deck[1].power=6;}
 if(m.chapter>=2&&m.index>=2)deck[4].power=6;
 if(m.chapter>=3)deck[3].power=7;
 if(m.chapter===4&&m.index>=2)deck[2].power=7;
 if(m.boss)deck[0]={id:"boss"+m.chapter,name:ch.boss,power:ch.bossPower,arrows:ch.bossArrows.slice(),role:0,faction:"vanguard",atlas:"boss",boss:true,special:intel[m.chapter].id,armor:intel[m.chapter].id==="armor",portrait:"/assets/campaign/boss-"+m.chapter+".webp?v=37"};
 return deck;
}
const aiNoise=m=>m?Math.max(4.9,8.3-m.chapter*.65-m.index*.28):6.5;
const api={chapters,intel,missionList,mask,bitCount,cleared,totalStars,chapterStars,chapterCleared,finished,outfitFor,outfitUnlocked,eligible,normalize,merge,outfitEquipped,equip,complete,next,army,aiNoise};
if(typeof module!=="undefined")module.exports=api;else root.TetraCampaign=api;
})(this);
