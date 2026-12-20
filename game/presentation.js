(function(root){
"use strict";
// Presentation is separate from combat and progression; the saved roster IDs
// and probabilities remain untouched.
const fields=[
 {id:"city",name:"Ruined City",asset:"battlefield.webp",color:"#334655"},
 {id:"snow",name:"Frostline Outpost",asset:"field-snow.webp",color:"#30495b"},
 {id:"neon",name:"Neon District",asset:"field-neon.webp",color:"#182542"},
 {id:"desert",name:"Dune Stronghold",asset:"field-desert.webp",color:"#514838"},
 {id:"harbor",name:"Blackwater Port",asset:"field-harbor.webp",color:"#243a45"}
];
function chooseField(previous,rand=Math.random){
 const choices=fields.filter(f=>f.id!==previous);
 return choices[Math.min(choices.length-1,Math.max(0,Math.floor(rand()*choices.length)))];
}
// Each row: deploy, attack, captured, recover, victory, defeat, draw.
// Every Academy character has her own personality and vocabulary.
const lines={
 a0:["Right flank, covered.","Target secured.","Tch. My mistake.","Back on your six.","Clean operation.","I'll make it right.","Next time, decisive."],
 a1:["Precision first.","Precisely as planned.","A miscalculation.","Correcting course.","Flawless execution.","I'll review the errors.","An acceptable stalemate."],
 a2:["Pippa reporting!","Gotcha!","Hey! That's not fair!","Yay! I'm back!","We did it, team!","Aw… one more try?","Tie? Rematch time!"],
 a3:["Watch and learn.","Too easy.","You got lucky.","Miss me?","Naturally.","Don't get used to it.","You're hard to impress."],
 a4:["Rear guard ready.","That's our territory.","They caught me off guard.","Guard is back up.","Everyone accounted for.","I failed my orders.","We held our ground."],
 a5:["Here I go!","That's one for us!","Whoa, not good!","Let's try that again!","We make a great team!","We're not done yet!","That was so close!"],
 a6:["Steady breathing.","No wasted movement.","I lost my focus.","Mind clear again.","Stillness wins.","I must improve.","The balance remains."],
 a7:["Comms loud and clear!","Boom! Signal acquired.","Connection lost!","Back on frequency!","Victory playlist ON!","Ugh, bad reception.","Static. Try again."],
 a8:["Let's make some noise.","That's a knockout!","They hit back hard.","Round two, then!","Now THAT was a fight!","I owe them a rematch.","Still standing!"],
 a9:["Calculations complete.","As predicted.","Unexpected variable.","Recalculating… done.","Model validated.","Data requires revision.","The odds were even."],
 a10:["I've got your back!","All clear over here!","Eep! Help?","Thank goodness!","Group hug!","We can do better!","At least we're together."],
 a11:["No wasted time.","Handled.","Annoying.","Finally.","Finished already?","This isn't over.","A waste of time."],
 a12:["Count me in.","Position secured.","Sorry, Commander.","Ready to help again.","We earned this.","I'll be ready next time.","We gave it our best."],
 a13:["Watching their pattern.","They missed the opening.","I misread the field.","Now I see the path.","Observation pays off.","I need a new approach.","Interesting symmetry."],
 a14:["Show me the challenge.","Too slow for me.","Oh, it's personal now.","I'm just warming up.","Who wants another round?","I demand a rematch.","That's not a verdict."],
 a15:["Stand aside.","Their line is broken.","A temporary setback.","I return to command.","As expected, Commander.","They will regret this.","No victor? Unacceptable."],
 a16:["The field is ours.","Judgment delivered.","Even I can stumble.","I stand again.","A worthy triumph.","I shall rise again.","The scales are even."],
 a17:["Storm coming through!","Lightning strikes twice!","Okay, that stung.","Thunder's back!","That was electric!","You've not seen my best.","Storm's not over!"],
 a18:["Systems greased.","Another one scrapped.","That's gonna need fixing.","Repairs complete!","Built to win, baby!","Back to the workshop.","Needs a few tweaks."],
 a19:["Cold front incoming.","Frozen in place.","Frostbitten. Hmph.","Thawing out.","A flawless whiteout.","Ice can crack.","A very cold draw."],
 a20:["Med kit ready.","Area safe, team!","Medic needs a medic!","Thanks for the assist.","Everyone's coming home.","No one gets left behind.","All hands safe, at least."],
 a21:["You won't see me coming.","Vanished, just like that.","They found me.","Back in the shadows.","A mirage made real.","The desert remembers.","Neither side sees clearly."],
 a22:["Firewall online.","Access granted!","Oh no, I'm compromised.","System restored!","GG. No bugs.","Critical error. Rebooting.","Server says draw."],
 a23:["Cleared for takeoff.","Direct hit, nice!","Mayday! Taking cover.","Back in formation.","Mission accomplished.","Grounded. For now.","Still in the air."],
 a24:["En garde.","A graceful finish.","How inelegant.","The dance resumes.","A beautiful victory.","My pride demands another.","An unfinished dance."],
 a25:["All hands, stations.","Their line has sunk.","Taking on water.","Back at the helm.","Smooth sailing!","We'll weather this.","Even tides. For now."],
 a26:["Banner raised.","The charge succeeds.","My wings falter.","I rise once more.","Let our banners fly!","Even glory has its cost.","We shall meet again."],
 a27:["The sun has risen.","Radiance prevails.","An eclipse, nothing more.","Dawn returns.","Bathe in the sunrise.","Tomorrow brings another dawn.","The horizon awaits."],
 a28:["Commander Astra, reporting.","Submit to our strength.","An unexpected challenge.","You have my thanks, Commander.","A victory worthy of us.","We shall return stronger.","Even the stars can stand still."],
 a29:["I'm here. Let's make it count.","There's our opening.","Oh, that's annoying.","Knew you'd find a way.","See? We make a pretty good team.","We'll figure it out. Together.","Well. At least we're in good company."],
 a30:["MAIN CHARACTER HAS ARRIVED. 💗","Oops! Your firewall's trash.","HEY! THAT WAS MY CARD!","Awww, you missed me!","GG. Screenshot that, babe!","NO. Don't you DARE reload that replay.","A DRAW?! Okay. Rematch."]
};
const kinds={deploy:0,attack:1,captured:2,recover:3,victory:4,defeat:5,draw:6};
function lineFor(card,kind){return card?.faction==="academy"?lines[card.id]?.[kinds[kind]]||null:null;}
function combatLine(board,indices,owner,attacker,protectedCard=null,deployed=true){
 const girls=(indices||[]).map(i=>board[i]).filter(b=>b?.owner===owner&&b.card.faction==="academy");
 const last=girls[ girls.length-1 ]?.card;
 if(last)return {card:last,kind:owner==="player"?"recover":"captured"};
 if(protectedCard?.faction==="academy")return {card:protectedCard,kind:"recover"};
 if(owner==="player"&&attacker?.faction==="academy"){
  if(indices?.length)return {card:attacker,kind:"attack"};
  if(deployed)return {card:attacker,kind:"deploy"};
 }
 return null;
}
// HQ-only reactions: three everyday lines, plus two more personal lines at Bond 4.
// No timers, save writes, progression or combat effects live in this table.
const homeLines={
 a0:["Coffee's ready. Don't let it go cold.","I tuned the bike this morning. Sounds beautiful.","Need me? I've got your next flank covered.","You look tired. Come sit with me a minute.","I saved the passenger seat for you."],
 a1:["I reorganized our mission notes. Again.","Careful, Commander. I never lose at puzzles.","The tea is steeping. Exactly three minutes.","I know your habits a little too well by now.","Quiet moments with you are rather nice."],
 a2:["Ta-da! Emergency snack delivery!","My new sticker collection is classified!","Smile! Today is going to be a good day.","I made these cookies just for you!","You always make the base feel happier."],
 a3:["Checking on your favorite mercenary?","I found a good arcade. Think you can beat me?","Try not to look so impressed.","You came all this way for me? Cute.","Save me a seat on your next night drive."],
 a4:["Your equipment is inspected and ready.","Please remember to take a proper break.","I brought tea for the entire squad.","Let me look after you for once, Commander.","I found a poem that reminded me of you."],
 a5:["Hey, hey! Got time for an adventure?","Let's get noodles after our next duel!","I bet the team could use a baseball game.","You're my favorite person to go on adventures with.","You and me, Commander. Best team ever!"],
 a6:["The snow is beautiful from here.","A quiet breath can change a whole day.","Would you care for some jasmine tea?","You make the silence feel comfortable.","Stay a little longer. There's no rush."],
 a7:["Testing, testing. Your commander channel is live!","I have a new mix! Want the first listen?","Volume up, worries down!","I made a playlist for just the two of us.","You're my favorite frequency."],
 a8:["What's up, champ? Ready to spar?","New personal record. Obviously.","Ramen after training? I'm starving.","You're the one person I don't mind losing to.","Let's celebrate together next time we win."],
 a9:["I've calculated our next three moves.","Your coffee is exactly how you like it.","Statistically, we should take a break.","I may have put our time together on my calendar.","Some things can't be reduced to numbers."],
 a10:["Did you eat? I brought snacks!","The base cat is getting suspiciously round.","Everyone's back safe. That's what counts.","I saved the best pastry for you.","I'd happily spend my whole break right here."],
 a11:["You need something?","All quiet. Good.","I finished that mystery novel. Don't tell anyone.","I can make time for you.","Sit with me. No need to talk if you don't want to."],
 a12:["I repaired the loose hinge in the briefing room.","The garden's finally coming along.","Need an extra toolkit? Always packed one.","I packed lunch for two today.","I like how easy it is to be ourselves together."],
 a13:["Look closely. There's more than meets the eye.","I found a lovely photograph of the old city.","The light in here is particularly good today.","I took a photo I think only you'd appreciate.","You've become my favorite subject."],
 a14:["Tell me there's a challenge waiting.","Who wants to race? Anyone?","I beat my own time. Again.","You're the only one I want cheering for me.","Just you and me on the next victory lap."],
 a15:["I've reviewed the latest reports.","A clean operation begins with preparation.","The record player is working again.","You don't need to be on duty around me.","You've earned a quiet moment beside me."],
 a16:["A little grace never hurt a soldier.","The opera has a new performance this week.","Precision and elegance, Commander.","I've reserved a seat beside mine.","I do enjoy your company more than I admit."],
 a17:["Hey! Wanna hear this new guitar riff?","The storm outside looks spectacular.","Another night drive sounds perfect.","You're coming with me next time, right?","Things are never boring when you're here."],
 a18:["I improved the coffee machine. Don't ask how.","The workshop is open, but watch your step.","Give me a wrench and five minutes.","I fixed something special for you today.","You bring the coffee; I'll make room for you."],
 a19:["Cold morning. Good.","I checked all the winter gear.","Hot chocolate is practical, actually.","I made you a scarf. Don't make it a big deal.","You can stay. It's warmer like this."],
 a20:["Hydrate. That's an order from your medic.","I've stocked the emergency kits.","Take a breath. You're doing well.","I worry about you more than I probably should.","Come have tea with me when you're off duty."],
 a21:["Pick a card. Any card.","I know a shortcut through the dunes.","Now you see me. Now you don't.","I have a little surprise saved for you.","Let's watch the sunset together next time."],
 a22:["Boot sequence complete! Hi, boss!","I found a bug. It was a feature.","Achievement unlocked: Commander spotted!","I made us a little private game. You're player two.","Best party member confirmed. That's you!"],
 a23:["Clear skies and open runways!","My simulator score is unbeatable.","Next mission? Let's fly!","I saved the window seat for you.","Race you to the sunrise, Commander."],
 a24:["Care to practice your footwork?","I've been working on a new duel technique.","Elegance is never accidental.","May I have the next dance?","Our partnership grows more graceful every day."],
 a25:["The tide is turning. Good weather ahead.","I've charted our next crossing.","There's some excellent dark chocolate in the mess.","Come watch the water with me later.","I'm quite content to sail with you."],
 a26:["Our banners are ready, Commander.","The squad's spirits are high.","Every good warrior deserves rest.","Come walk with me when the sun sets.","Your presence gives me courage, too."],
 a27:["A beautiful day to begin again.","There is strength in a little patience.","The sun is warming up the courtyard.","I saved the finest view for the two of us.","You are dearer to me than you know."],
 a28:["All units accounted for. Excellent.","I trust your judgment, Commander.","Even strategy benefits from a little stillness.","You can set your burdens down with me.","There's nowhere I'd rather spend this evening."],
 a29:["Hey. How's your day going?","I've got coffee if you need it.","No rush. We'll figure out the plan.","Come sit. You don't have to be impressive.","Just us for a minute, okay?"],
 a30:["PING! Favorite problem reporting! 💗","Don't tell Allie I got the high score again.","You summoned me? Obviously the correct decision.","Aww, you missed me! I knew it. 💕","I demand more Commander attention. Pretty please?"]
};
function homeReactionFor(card,level=1,index=0,currentMood="happy"){
 const mood=currentMood==="happy"?"determined":"happy";
 const pool=homeLines[card?.id];if(!pool)return {text:card?.intro||"",mood};
 const count=level>=4?pool.length:3;
 const n=((Math.floor(Number.isFinite(index)?index:0)%count)+count)%count;
 return {text:pool[n],mood};
}
function campaignBanner(campaign,C){
 const next=C.next(campaign),chapter=C.chapters[next.chapter],field=fields.find(f=>f.id===chapter.field)||fields[0];
 return {asset:field.asset,name:field.name,mission:next.name,finished:C.finished(campaign)};
}
const api={fields,chooseField,lines,kinds,lineFor,combatLine,homeLines,homeReactionFor,campaignBanner};
if(typeof module!=="undefined")module.exports=api;else root.TetraPresentation=api;
})(this);
