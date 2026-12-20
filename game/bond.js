(function(root){
"use strict";
// Lifetime battle records already contain the data needed for bond XP.
// This lets past tracked duels count without changing storage keys or inventing
// history for matches played before individual records were introduced.
const M=typeof module!=="undefined"?require("./comms.js"):root.TetraComms;
const tiers=[
 {level:1,name:"Recruited",xp:0,reward:"Character dossier"},
 {level:2,name:"Familiar",xp:M.thresholds[1],reward:"Personal greeting"},
 {level:3,name:"Trusted",xp:M.thresholds[2],reward:"New combat dialogue"},
 {level:4,name:"Close",xp:M.thresholds[3],reward:"Exclusive casual outfit"},
 {level:5,name:"Loyal",xp:M.thresholds[4],reward:"Glamour portrait & victory line"}
];
function xpFor(profile,card){
 const id=typeof card==="string"?card:card?.id;
 return Math.min(Number.MAX_SAFE_INTEGER,M.battleXP(profile?.records,id)+M.earnedXP(profile,id));
}
function tiersFor(card){
 const id=typeof card==="string"?card:card?.id;
 return id==="a29"||id==="a30"?tiers.map(t=>t.level===4?{...t,reward:"Personal comms thread"}:t.level===5?{...t,reward:"Victory line & bonus selfie chat"}:t):tiers;
}
function status(profile,card){
 const tiers=tiersFor(card);
 const xp=xpFor(profile,card),tier=tiers.reduce((best,t)=>xp>=t.xp||M.floorFor(profile,typeof card==="string"?card:card?.id)>=t.level?t:best,tiers[0]),next=tiers[tier.level]||null;
 return {...tier,totalXP:xp,displayXP:Math.min(xp,M.thresholds[4]),next,progress:next?Math.max(0,Math.min(1,(xp-tier.xp)/(next.xp-tier.xp))):1};
}
function levelUps(before,after,match){
 return Object.keys(match||{}).filter(id=>match[id]?.duels&&status(after,id).level>status(before,id).level);
}
// Greeting, trusted deployment / attack / capture / recovery, loyal victory.
const dialogue={
 a0:["Hey, Commander. Coffee's on me today.","Right where you need me.","That's our opening.","Could use a hand here.","Knew you'd come through.","Another clean win. Good work, partner."],
 a1:["I reserved a quiet table for us to plan.","Let's put our training to use.","Precisely what we rehearsed.","Recalculating. Stay with me.","That was an excellent correction.","A perfect team, if I may say so."],
 a2:["Commander! I saved you a pastry!","Here to brighten your day!","One for the dream team!","Oops! Don't count me out!","You always know what to do!","Victory selfie? Come on, say cheese!"],
 a3:["Miss me already? I won't blame you.","Try not to blink, Commander.","See? You picked well.","Don't look so worried.","Now we're having fun again.","Told you we make quite the pair."],
 a4:["Your gear's checked. I made extra tea.","I'll keep our flank safe.","We're clear on this side.","Sorry. I'll hold until we're back.","Thank you. I'll repay that.","Everyone safe. Especially you."],
 a5:["Hey! Ready for our next adventure?","Let's give them a good show!","That's the spirit!","Little help, teammate?","We're back in business!","We should celebrate properly this time!"],
 a6:["It's peaceful here. Stay a moment.","Steady as ever, Commander.","Patience paid off.","I need to regain my balance.","Thank you for waiting.","A beautiful ending to our work."],
 a7:["I made us a playlist. Want to listen?","Your favorite frequency, online!","Beat dropped! Target down.","Signal jammed. Hold on!","Back on our channel!","Our victory song is getting a remix!"],
 a8:["Hey, champ. Want to spar later?","Put me in, coach!","That one was for us!","Okay, that one hurt.","That's my favorite comeback!","We hit different together!"],
 a9:["Your coffee order is in my notes.","We've accounted for the variables.","Another successful projection.","Unexpected, but recoverable.","Correction accepted. Thank you.","Our results are statistically remarkable."],
 a10:["I brought snacks for both of us!","Don't worry. I'm right here!","We did that together!","Oopsie! I'm still trying!","You came back for me!","Let's celebrate with the whole squad!"],
 a11:["You're early. Good. Sit with me.","Let's make this efficient.","Taken care of.","Tch. Cover me.","Good timing.","Not bad. Let's get coffee."],
 a12:["I packed an extra lunch. It's yours.","I know where you need me.","Good teamwork.","I can still help from here.","Thanks for the assist.","We earned our time off today."],
 a13:["I found a photograph I think you'd like.","I see our advantage.","Just as we noticed.","Hmm. That's a new pattern.","I knew you'd find the opening.","A moment worth remembering."],
 a14:["Finally, someone worth challenging.","Let's break their line together.","Keep watching!","Don't you dare give up on me.","That's more like it!","You and me? Unbeatable."],
 a15:["You have my attention, Commander.","Stand with me. We advance.","Their formation is broken.","I will return to your side.","Excellent judgment.","My loyalty is yours. Our victory, too."],
 a16:["I saved you a seat at the opera.","We move with purpose.","A worthy display of skill.","I owe you a better performance.","Your faith is well placed.","An exquisite victory, Commander."],
 a17:["Our next night drive is on me.","Let's light up the field!","That's our kind of thunder!","Storm's still got charge!","Now that's a comeback!","Electrifying. We should celebrate!"],
 a18:["I tuned your gear. No charge, partner.","Let's put the new parts to work.","Scrapped. Beautiful.","Could use a wrench here.","Back in perfect condition!","High five. We built a winner."],
 a19:["I brought a spare scarf. Don't ask.","Cold head, warm hands.","Target frozen in place.","I'm not done. Stay warm.","Thanks. Steady again.","The cold feels a little warmer today."],
 a20:["I checked your kit. Don't skip lunch.","I'm here to keep us safe.","All clear, partner.","Medic needs backup!","Thank you for looking after me.","Everyone made it. That's all I wanted."],
 a21:["Guess what I found in the market?","Follow my lead, just this once.","A little trick for our enemies.","They caught a glimpse.","Back before they noticed.","The desert remembers our victory."],
 a22:["I made you a custom home screen!","Commander.exe, let's go!","Critical hit! GG!","Uh-oh. Rescue process?","Reconnected! Nice one!","Achievement unlocked: best team ever."],
 a23:["I saved you a window seat.","Next stop, their flank!","Perfect landing!","Temporary turbulence!","Back on course!","That was one hell of a flight!"],
 a24:["Shall we share a dance after this?","A duet, then, Commander.","Beautifully executed.","A misstep. Stay in rhythm.","Back in perfect time.","A flawless performance, my partner."],
 a25:["Come watch the tide with me.","All hands, follow our lead.","We've turned the tide.","Rough water. Hold steady.","Back on course, Captain.","Smooth sailing with you at the helm."],
 a26:["Walk with me. The view is remarkable.","Raise our banner together.","Our charge prevailed.","I'll rise again. Have faith.","Your courage strengthens mine.","Let them sing of our victory."],
 a27:["I saved you a seat for the sunrise.","Let us greet the field together.","Our light cuts through.","The dawn is not lost.","You brought back the light.","A golden morning. Share it with me."],
 a28:["Come sit with me, Commander. You’ve earned a moment.","Watch how we move as one.","The field knows our name.","A temporary reversal.","You have impeccable timing.","An exquisite victory, and all the better with you."],
 a29:["Hey. You look tired. Coffee?","Right here, beside you.","Clean move. Nicely done.","Okay. Deep breath. We'll fix it.","You came back. Thanks, love.","Come on. Let's get out of here. Just us."],
 a30:["PING 💗 Your favorite problem is online.","Hehe. Picked me again, huh?","ACCESS GRANTED, BABY!","HELLO?! Rescue your favorite disaster!","That's my Commander! Mwah.","We did it!! Now give me my victory attention. 💕"]
};
function greeting(profile,card){return status(profile,card).level>=2?dialogue[card?.id]?.[0]||null:null;}
const indices={deploy:1,attack:2,captured:3,recover:4};
function line(profile,card,kind,rand=Math.random){
 if(!card||card.faction!=="academy")return null;
 const level=status(profile,card).level,lines=dialogue[card.id];
 if(!lines)return null;
 if(level>=5&&kind==="victory")return lines[5];
 if(level>=3&&indices[kind]&&rand()<.5)return lines[indices[kind]];
 return null;
}
// Rows 0 and 1 of each sprite sheet are casual and formal-glamour art.
const groups=[
 ["a1",4,["a0","a1","a2","a3"]],
 ["a2",4,["a4","a5","a6","a7"]],
 ["a3",4,["a8","a9","a10","a11"]],
 ["regular",3,["a12","a13","a14"]],
 ["elite",3,["a15","a16","a17"]],
 ["specialists",4,["a18","a19","a20","a21"]],
 ["wildcards",3,["a22","a23","a24"]],
 ["commanders",3,["a25","a26","a27"]],
 ["astra",1,["a28"]]
];
const art={};for(const [sheet,cols,ids] of groups)ids.forEach((id,col)=>art[id]={sheet,cols,col,ratio:1});
function portrait(profile,card,pose){
 const threshold=pose==="bond-casual"?4:pose==="bond-glamour"?5:Infinity;
 const a=art[card?.id];if(!a||status(profile,card).level<threshold)return null;
 return {...a,row:pose==="bond-casual"?0:1};
}
const api={tiers,tiersFor,xpFor,status,levelUps,dialogue,greeting,line,art,portrait};
if(typeof module!=="undefined")module.exports=api;else root.TetraBond=api;
})(this);
