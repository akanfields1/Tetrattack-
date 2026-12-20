'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({console});
for(const f of ['game','campaign','presentation'])vm.runInContext(fs.readFileSync('game/'+f+'.js','utf8'),ctx);
const G=ctx.ArcGame,T=ctx.TetraPresentation,C=ctx.TetraCampaign;
for(const card of G.academy){
 const basic=Array.from({length:3},(_,i)=>T.homeReactionFor(card,1,i));
 const trusted=Array.from({length:5},(_,i)=>T.homeReactionFor(card,4,i));
 assert.equal(new Set(basic.map(x=>x.text)).size,3);
 assert.equal(new Set(trusted.map(x=>x.text)).size,5);
 assert.equal(T.homeReactionFor(card,1,3).text,basic[0].text);
 assert.equal(T.homeReactionFor(card,4,5).text,trusted[0].text);
 assert.deepEqual(basic.map(x=>x.text),trusted.slice(0,3).map(x=>x.text));
 assert(trusted.every(x=>x.text&&['happy','determined'].includes(x.mood)));
 let mood='happy';for(let i=0;i<14;i++){
  const next=T.homeReactionFor(card,4,i,mood);
  assert.notEqual(next.mood,mood);mood=next.mood;
 }
 for(const pose of ['happy','determined'])assert(fs.existsSync('game/assets/portraits/'+card.id+'-'+pose+'.webp'));
}
for(let ci=0;ci<5;ci++){
 const missions={};for(let i=0;i<ci*5;i++)missions['m'+i]=7;
 const campaign=C.normalize({missions}),banner=T.campaignBanner(campaign,C);
 assert.equal(banner.mission,C.chapters[ci].missions[0]);
 assert.equal(banner.asset,T.fields.find(f=>f.id===C.chapters[ci].field).asset);
 assert(fs.existsSync('game/assets/'+banner.asset));assert.equal(banner.finished,false);
}
const missions=Object.fromEntries(C.missionList.map(m=>[m.id,7]));
assert.equal(T.campaignBanner(C.normalize({missions}),C).finished,true);
const css=fs.readFileSync('game/style.css','utf8');
assert(css.includes('animation:hq-menu-sweep .58s ease-out 1 both'));
assert(css.includes('body.at-home .battle-ambience{display:none}'));
assert(css.includes('body.app-inactive .home-portrait{animation-play-state:paused!important}'));
const font=fs.readFileSync('game/fonts/teko-latin-bold.woff2');
assert.equal(font.subarray(0,4).toString(),'wOF2');assert(fs.readFileSync('game/fonts/OFL-Teko.txt','utf8').includes('SIL OPEN FONT LICENSE'));
assert(css.includes('--hud-font:Teko,'));
assert(css.includes('font-family:var(--reading-font)'));
assert(fs.readFileSync('game/index.html','utf8').includes('/fonts/teko-latin-bold.woff2'));
console.log('PASS: all 31 operators, distinct alternating expressions, bond greeting rotation, campaign artwork, finite animation, bundled Teko font.');
