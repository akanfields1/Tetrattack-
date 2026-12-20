(function(root){
"use strict";
// The commemorative photo is part of the fourth exchange. The fifth closes
// the thread. All operators featured here are adults (25–32).
const scripts={
 a0:["Fifty roads together","Sunset detour",
 "Fifty wins. Thought you'd get sick of my coffee and motorcycles by now. ☕|Not a chance.|We make a good team.|Tch. That's a dangerous thing to say to me.|Yeah. The best, actually.",
 "I took Trouble out to the coast. Parked her up and finally got some sand between my toes.|A well-earned break.|Did you take the scenic route?|Always. The long road is the good one.|Three unnecessary detours. Worth every mile.",
 "Found a teal swimsuit without a single tactical pocket. Who even designs these things?|Sounds like a vacation to me.|You'd find a way to add pockets.|Ha. The novelty is growing on me.|Already planning the modifications. 😂",
 "Sun's about to go down. I wanted you to see this little corner of the world with me. Ready?|Absolutely. 🖤|Take your time.|Here. My favorite view today.|Thanks, partner. Sending it over.",
 "Next time, two helmets. We'll take the coast road and stop when we feel like it.|It's a date.|I'd like that.|Good. I'll save you the spare helmet. ❤️|Then the long way it is."
 ],
 a4:["Fifty quiet victories","Rose-colored evening",
 "Commander, I counted our victories. Fifty. I had not realized how long we have stood together.|Every one mattered.|You've been incredible.|They did. Thank you for noticing.|You have my gratitude.",
 "I am home at last. The kettle is on, the roses are opening, and there is no alarm on my schedule.|That sounds peaceful.|Save me a cup.|It is remarkably pleasant.|I have already set out two.",
 "I chose my crimson silk lounge set instead of my uniform. A rare indulgence.|You deserve it.|Red suits you.|That is kind of you to say.|...I had hoped you thought so. 🌹",
 "The evening light is rather lovely. May I send you a photograph from my quiet little retreat?|I'd love to see it.|If you feel comfortable.|Very well. One photograph, especially for you.|I do. Here it is.",
 "Thank you for being the person I can be quiet with. There is no need for grand words tonight.|Just stay a while.|Good night, Kira.|I will. ❤️|Rest well, my dear."
 ],
 a6:["The silent spring","Mountain retreat",
 "Fifty victories. I remember the first, and how different the world felt that day.|You've helped me grow.|I'm glad we shared them.|As have you, me.|So am I.",
 "Today I found a mountain spa. Steam drifts over the water like snow clouds, only warmer.|Enjoy that silence.|I'd love to see it.|It feels like the whole mountain is breathing.|It is a place I think you would love.",
 "A blue swimsuit, jasmine tea, no gloves. It is pleasant to let the world slow down.|Sounds perfect.|No battle plans allowed.|For once, I agree completely.|Not a single plan. I promise.",
 "The water reflects the mountains. I took a photograph for you, a small piece of this peace. ❄️|Thank you, Yuki.|That would be lovely.|Here, for our fiftieth victory.|I'm happy to share it.",
 "When you need a quiet place, remember this one. We can return together someday.|I'd like that very much.|Enjoy your evening.|Then we have something to look forward to. 💙|Until the next snowfall."
 ],
 a9:["An unexpected variable","Off-duty hypothesis",
 "Our joint record now contains fifty victories. Statistical significance: rather persuasive.|Best partnership ever.|Good work, analyst.|An unusually imprecise conclusion. Correct, nonetheless.|Thank you. Remarkable teamwork.",
 "I am conducting a strictly recreational experiment: evening at home, satin pajamas, science fiction and no battle simulations.|Revolutionary methodology.|How's the book?|The preliminary results are promising.|The protagonist is less competent than advertised.",
 "I calculated that the pleasure of an unscheduled evening increases if shared. Quite inconvenient for a solitary researcher.|Then share it with me.|More data needed?|That's exactly what I was hoping you'd say.|An excellent suggestion, Commander.",
 "The book's on the table. The lighting is acceptable. I have attached an image to illustrate the experiment. 📎|I'm interested in your findings.|Let's see the evidence.|Consider this a private appendix.|Evidence follows.",
 "Conclusion: fifty wins with you is not enough data. I propose a long-running study.|Approved. 💜|Looking forward to the next chapter.|Good. I shall update the methodology.|I'll reserve you the spare reading chair."
 ],
 a5:["Fifty-game beach party","Golden beach day",
 "FIFTY WIN CLUB!! 🏆 I nearly sprinted laps around the headquarters when I saw our record!|We did it, Sora!|You earned those wins.|HIGH FIVE THROUGH THE PHONE!|Aww! You're making me smile like an idiot.",
 "I escaped to the beach. There's volleyball, snacks, and a guy selling coconut ice cream out of a little cart.|Save me some!|Did you win volleyball too?|I'll share. MAYBE. 😂|Naturally! Different battlefield, same Sora.",
 "Found a yellow sporty swimsuit that matches my cap. Accidentally coordinated my entire vacation.|Gold Rush on the beach!|Sounds like your favorite colors.|YES! My brand is unstoppable.|Yellow means speed, obviously.",
 "Okay! The sunlight is perfect and I took a picture to celebrate. Incoming beach postcard! 🌞|Send it!|I hope you're having fun.|Bam! Our fiftieth-win souvenir.|The BEST time. Sending it now!",
 "I'm saving you a spot by the umbrella next time. Winner gets to pick where we eat.|Deal, cutie.|I'll bring the snacks.|Yesss! Date day unlocked! ❤️|BEST TEAMMATE EVER!"
 ],
 a2:["Operation Duck Float","Picnic for two",
 "Commander!! Fifty wins! I made fifty little star stickers but ran out of space on my notebook 😭|That's adorable.|One for every win!|HEHE. I put one on my phone for you.|And a duck sticker for the bonus round! 🦆",
 "I'm having a beach picnic today. Strawberry lemonade, cookies, and the world's most magnificent duck float.|A worthy celebration.|Please tell me it has a hat.|I knew you'd appreciate the vision.|IT DOES! Tiny sailor hat!",
 "My pink gingham swimsuit matches the picnic blanket! Clearly this is a tactical masterpiece.|Perfect coordination.|The ducks approve.|Fashion strategy UNLOCKED!|The council of ducks unanimously agrees.",
 "I took a picture before a seagull started eyeing my cookies. Sending you the cute version! 💗|Yesss!|Guard those cookies.|Here!! You get the first look!|Don't worry, cookies secured. Picture incoming.",
 "Next time we should make a picnic together. I'll bake, you protect the ducks.|It's a date!|I'll be on duck duty.|YES! My favorite co-op mission! ❤️|Official duck security captain!"
 ],
 a3:["Rooftop high score","Neon pool",
 "Fifty wins. Admit it, Commander: you like having the best player on your side. 😉|Can't argue with that.|We make a good duo.|Ha. Excellent taste, boss.|We do. Don't let it go to your head.",
 "I'm at a rooftop pool. Purple neon, a city full of lights, zero idiots asking for briefings.|Sounds like your style.|Save me a spot.|You know me too well.|Second chair's already yours.",
 "Found swimwear in the exact color of my arcade cabinet. I have ridiculous priorities and no regrets.|Looks like a new high score.|You have great taste.|Naturally. I intend to beat it.|Now you're talking.",
 "Took a poolside photo. Consider it my personal fifty-win trophy, sent directly to you. 😏|Show me, Vesper.|I'm honored.|Incoming. Try not to blush.|Ha. Here, just for you.",
 "Next time the loser of our arcade game buys the poolside drinks. You in?|You're on.|Only if we play doubles.|Excellent. Kiss the high score goodbye. 💜|Fine, partner. We'll terrorize the leaderboard."
 ],
 a8:["Rest day champion","Poolside training",
 "Fifty wins, champ! If you were in the gym right now I'd make you ring the victory bell.|Ring it for both of us.|You're a beast, Emi.|DING DING! That one's for us.|Ha! Now that's the energy.",
 "Rest day today. Rooftop pool, cold lemonade, and absolutely no punching bags.|Even champions need rest.|How's the shoulder?|Yeah, okay. I'll admit it.|Better. Thanks for checking up on me!",
 "My orange athletic swimsuit survived four lengths and a spectacular cannonball. Quality gear!|Of course you raced.|Please don't challenge the lifeguard.|Personal record, baby!|No promises. Kidding! 😂",
 "Got a victory pose by the pool, towel over my shoulder and everything. Sending my favorite teammate the evidence.|Let's see the champ.|That's a great souvenir.|HERE IT COMES!|Thought you'd like it.",
 "Let's celebrate with ramen tomorrow. No training, just you and me and enough noodles for a heavyweight.|Deal. ❤️|I'll pick the place.|That's what I'm talking about!|Sounds like a championship dinner."
 ],
 a11:["No briefing tonight","Midnight reading",
 "Fifty wins. Hm. Not bad, partner.|I'll take that as high praise.|Couldn't have done it without you.|You should. I don't say it often.|...Same.",
 "I'm home. Jazz on, mystery novel open, no annoying tactical chatter.|Enjoy the peace.|Is the mystery any good?|I intend to.|I guessed the culprit three chapters ago.",
 "Put on my silk robe. Better than a uniform with eight useless buckles.|Strong argument.|Sounds comfortable.|Thought you'd understand.|It is. Not much else to say.",
 "Took a photo earlier. Don't ask why. I just felt like sharing it with you.|I'd love to see it.|You don't owe me an explanation.|Good. Here.|I know. That's why I wanted to send it.",
 "Stay safe. Maybe we can finish this lousy novel together next time.|I'd love that.|Night, Aya.|...Good. 💜|Night. Sleep well."
 ],
 a13:["Fifty captured moments","Shoreline photograph",
 "I found a photograph from our first victory. Compare it to today: fifty. We look so much more certain of each other.|We've come a long way.|I'm glad you kept it.|That's an understatement.|I keep the important ones.",
 "I've come down to the shore, camera in hand. The blue of the sea is worth a dozen gallery visits.|Find anything interesting?|I wish I could see it.|A reflection of a gull that looks like a little cloud.|I can remedy that.",
 "My periwinkle swimsuit seems to match the tide. Not planned, just a happy coincidence.|A photographic miracle.|Beautiful color for you.|Nature does occasionally cooperate. 😊|Thank you. I hoped you'd like it.",
 "I usually photograph the world around me, but this time I turned the camera back. One image for you.|I'd love to see it.|That's a lovely thought.|Here. Keep this moment safe.|I think you'll understand why I took it.",
 "Someday I'd like to make a little album of the places we've been. Fifty is just the beginning.|Let's fill it together.|That's a beautiful idea.|I'll keep space for you on every page. 💙|Then I have a new project."
 ],
 a14:["Finish line vacation","Circuit seaside",
 "FIFTY! Tell the record books to move over, because we're just warming up! 🔥|Unstoppable duo.|What a run, Reina.|DAMN RIGHT!|I'm proud of us, genuinely.",
 "Just finished go-karting at the resort. Somehow they banned me from the fast lane for being too competitive.|I wonder why.|Did you beat everyone?|Shocking, isn't it? 😂|Obviously. Then they made me take a break.",
 "Now I'm in black and orange swimwear, actually sitting still by the beach. Miracle of the century.|Enjoy the victory lap.|You look like a champion even on vacation.|Heh. I can take a lap slowly.|And I'm taking that compliment.",
 "Got a picture for you. No helmet, no engine, just sunshine and my favorite colors.|I want to see.|Send me the victory photo!|Incoming, partner!|Hell yes. Here you go.",
 "Next trip, I'm racing you to the water. Loser buys spicy tacos.|You're on.|Can we call it a date?|Better stretch first!|Absolutely. Best date ever. 🧡"
 ],
 a23:["Fifty clear skies","Sea breeze",
 "Tower, this is Kestrel: fifty successful joint sorties and requesting permission to celebrate! ✈️|Permission granted.|Nice flying, pilot.|Roger that, Commander!|Thanks! Couldn't ask for a better wingmate.",
 "I'm on a boat for once. Same sky, much calmer engine noise. The horizon looks endless.|Enjoy the smooth ride.|Any plans for the day?|Will do! Zero turbulence.|Sunshine, swimming, snacks. Simple flight plan.",
 "Navy and gold swimsuit, sunglasses, no flight suit. I almost forgot what a proper day off felt like.|Well earned.|You have fantastic vacation gear.|Heh, I like this configuration.|Got to stay aerodynamic, obviously.",
 "Found the best spot on deck for a photo. Radioing it straight to your phone. 📷|Copy, receiving.|I'd love to see it.|Transmission incoming!|One postcard, just for you.",
 "Next time I want my co-pilot on board. We'll chase sunrise instead of targets.|Count me in.|That's a date, pilot.|That's my wingmate! 💛|Confirmed. I'll save your seat."
 ],
 a24:["A rose for fifty","Evening recital",
 "Fifty joint victories. A performance worthy of an encore, wouldn't you agree, darling?|A standing ovation.|You were magnificent.|Then I shall take a bow.|How charming. And so were you.",
 "Tonight I have turned the lights low, chosen a burgundy satin lounge dress and arranged roses on the vanity.|Sounds exquisite.|Enjoy being off duty.|A small luxury, but a necessary one.|I shall. There is nothing to prove tonight.",
 "Some people celebrate with fireworks. I prefer music, perfume, and a few uninterrupted hours.|That's very you.|May I keep you company?|I am nothing if not consistent. 🌹|Your company would improve the evening.",
 "I took a photograph in the lovely light. A little private memento of a remarkable partnership.|I'd adore that.|How thoughtful.|Then, darling, this is for you.|It is my pleasure.",
 "Promise me we'll dance the next time we have leave. No formal occasion necessary.|I promise.|Save me the first dance.|And the second. ❤️|I would never give it to anyone else."
 ],
 a25:["A captain's holiday","Blue horizon",
 "Fifty wins together. That's a sturdy logbook, Commander. I would sail through rough weather with you any day.|Same here, Captain.|To fifty more.|Good. You're steady at the wheel.|I'll drink to that.",
 "I've taken a yacht out on calm water. Wind's gentle, charts are stowed, and there's not a dark cloud in sight.|Sounds like paradise.|Finally a quiet voyage.|It's a fine one.|Even the captain needs a quiet crossing.",
 "Nautical swimsuit and anchor earrings today. Old habits die hard, apparently.|A fitting uniform.|You wear the sea well.|Ha. At least this one doesn't require polishing buttons.|A lovely thing to say.",
 "I'm sending you a photo from the deck. You should see how blue the water is out here. ⚓|Send away.|I'd love a postcard.|Here, from yours truly.|A private postcard, then.",
 "There's room for two on the next voyage. No mission orders, just a good wind and good company.|I'd sail with you.|That sounds perfect.|Then consider yourself invited. 💙|I'll keep the berth free."
 ],
 a29:["Fifty small things","Lakeside quiet",
 "Hey. I just saw the tally. Fifty wins together. Pretty wild, considering how we met. 🙂|I'm glad you stayed.|You're my favorite teammate.|Me too. More than I say out loud.|Careful, you'll make me actually smile.",
 "I found a spot by the lake. Coffee, a book, and exactly zero emergencies. The mint trees look unreal.|That sounds peaceful.|Wish I was there.|It's the nicest kind of quiet.|Yeah. I kept thinking the same thing.",
 "Coral and mint swimsuit today. Even off duty I apparently can't escape my own color palette.|It suits you.|Iconic, honestly.|Heh. I'll take it.|Don't give BETAny more material. 😂",
 "There was this one moment with the perfect light. I took a picture for you. Not a big deal, just... felt right.|I'd love to see it, Allie.|Thanks for thinking of me.|Okay. Here, my favorite human.|Sometimes I like little reminders.",
 "Next time let's bring two mugs and do nothing in particular. Maybe chess if you're feeling brave.|It's a date. 🥰|I challenge you to chess.|Good. I'll bring your coffee too.|All right, but I'm not going easy on you."
 ],
 a30:["ACHIEVEMENT: US","Neon pool notification",
 "PING!! 50 WINS. FIFTY!!! 😳💕 I made an achievement graphic and it has like fourteen unnecessary hearts.|Best achievement ever.|Only fourteen?|RIGHT?! We need confetti NOW.|Okay fine, fifteen. You're ridiculous. 💗",
 "Guess where I am. Rooftop pool. Pink lights. My phone at 82 percent. LITERAL PARADISE.|Sounds like your natural habitat.|Go enjoy it, BETA.|I HAVE ASCENDED!|I am! But you're part of the fun, obviously.",
 "Black and hot pink swimsuit. Skull clip stays on because branding is important even during aquatic activities. 💀|On brand as always.|Fashion icon behavior.|EXACTLY!! You get me.|AHHH. Ego boost detected!",
 "Okay I have a photo. One VERY IMPORTANT attachment for my favorite user. Ready ready ready?!|SEND IT 💕|Whenever you're ready!|HEHEHE. Exclusive notification: INCOMING!|You're so patient. Here it is! 💗",
 "Now promise next time you'll come with me and we'll spam each other with poolside photos in real life too. 😂|Date accepted.|You're impossible, and I love it.|YESSSS. Screenshotting this! ❤️|Hehe. And you're my favorite impossible person."
 ],
 a15:["A rare evening off","Black and gold repose",
 "Fifty victories. Few partnerships have demonstrated such consistency. You have earned my trust, Commander.|You have mine, Raven.|I'm proud of us.|That means more than you realize.|As you should be.",
 "I have taken the evening to myself. Vintage record on the turntable, chessboard nearby, a silk robe instead of armor.|A worthy reward.|What are you listening to?|Indeed. A rare and satisfying one.|An old jazz record. You would appreciate it.",
 "Black and gold, naturally. Even my off-duty wardrobe appears to follow protocol.|Some standards are worth keeping.|Always elegant.|I am pleased we agree.|A generous compliment. Thank you.",
 "I took a photograph in the lamplight. It is not for the Academy's archives. Only for you.|I'm honored.|I'd love to see it.|Then I shall send it.|Here. Consider it a personal keepsake.",
 "Next time, a chess game with no time limit. I find myself looking forward to your company.|I accept.|I'll bring the coffee.|Excellent. You may even choose the first move. 🖤|Then we have an evening to arrange."
 ],
 a16:["A well-earned interlude","Terrace in bloom",
 "Fifty victories, my commander. A magnificent record. I shall remember the first duel and the final turning of the fiftieth.|You've made them possible.|To our partnership.|I accept the praise with pleasure.|A toast to that. 🥂",
 "I'm at a terrace pool overlooking the sea. There is an opera playing somewhere below, and a breeze that feels like silk.|What a lovely retreat.|Enjoy the music.|Precisely what the occasion demands.|I intend to.",
 "Red and white bathing attire, with my favorite light robe. A little holiday elegance never hurt anyone.|That sounds gorgeous.|Very Seraph.|You flatter me with excellent taste.|A fair description. 😊",
 "The view is lovely, but I had a portrait taken for you before sunset. May I send it?|I'd be delighted.|Yes, if you'd like to.|Wonderful. Here it is.|I would. With my compliments.",
 "For victory fifty-one, we shall plan another evening of music and pleasure in each other's company.|It's a date.|Save me a seat.|I shall. Right beside me. ❤️|Always, my dear."
 ],
 a17:["Fifty electric nights","Boardwalk encore",
 "Fifty wins with me. That's a whole stadium tour, Commander! ⚡|You're the headliner.|What a show!|HELL YEAH. You get front-row seats!|No boring encores with us!",
 "I'm on the boardwalk tonight. Neon signs, salt air, music pouring out of every doorway.|Your dream vacation.|Find a good band?|Pretty much. I might never leave.|Yep. I nearly stole their guitar solo. 😂",
 "Electric blue and black swimwear, sunglasses on my head and a guitar case in tow. Obviously.|Sounds like a rockstar.|That's Nova alright.|Ha! I knew you'd get the vibe.|The brand is strong.",
 "The light from the boardwalk made a ridiculous photo. Sending a fifty-win souvenir before my phone dies.|Send it, rockstar.|Let's see the encore.|One VIP attachment coming up!|Here we go!",
 "Next time, boardwalk at midnight. You and I, wrong turns and the loudest music we can find.|I'm in!|It's a date.|YES! Best tour partner! 💙|I'll put it on the setlist."
 ],
 a26:["The mountain's promise","A tranquil summit",
 "Fifty battles won side by side. I am proud of every step you have taken with me, Commander.|You've inspired me.|It's been an honor.|And you, me.|The honor has been mine.",
 "I climbed to a mountain hot spring today. The wind is crisp and the water is beautifully warm.|Sounds like a reward in itself.|I hope you rest well.|Indeed. The summit is worth the climb.|I shall. Thank you.",
 "White and blue bathing attire, a woven cover-up and not a single piece of ceremonial armor. It is freeing.|Rest is strength too.|You deserve that freedom.|A very wise observation.|I appreciate hearing that.",
 "I asked for a photograph at the spring so you could share in this small triumph. I am sending it to you.|I'd love it.|Thank you for thinking of me.|May it bring you peace. 🤍|Always. Here it is.",
 "Let our next summit be one we reach for joy instead of duty. Together, if you would like.|I would.|Let's do it.|Then it is a promise. 💙|I will lead the way."
 ],
 a27:["Fifty golden sunrises","Sunrise sanctuary",
 "The dawn has arrived, and so has our fiftieth shared victory. What a beautiful milestone, my dear.|You make it brighter.|To our next sunrise.|Oh, you warm my heart.|May we greet it together.",
 "I'm on a resort balcony, watching the first light touch the sea. No meetings. No war reports. Just gold and blue.|That sounds heavenly.|A well-earned moment.|It is. I wish you could see it.|I've never been more grateful for quiet.",
 "My golden beachwear catches the morning light almost as well as my favorite earrings. I feel rather radiant.|You always are.|Gold is your color.|What a sweet thing to say.|It is a little indulgence of mine. ☀️",
 "I took a photograph here in the sunrise. A glimpse of this morning, especially for you.|I'd be honored.|Send it, Solstice.|Then keep this light with you.|Here it is, darling.",
 "Let's promise ourselves a sunrise together when our next leave comes. No splendid plans necessary.|I promise.|I'd love that.|You make me very happy. 💛|Then our next dawn is already special."
 ],
 a28:["Beyond duty","Evening above the city",
 "Fifty victories at one another's side. I have read countless campaign reports, but this one made me smile. Well done, Commander.|We earned it together.|I'm proud of you too.|We certainly did, my dear.|And that is a rare gift.",
 "My office is closed. I am sitting above the city with coffee and no agenda for the rest of the evening.|A rare sight.|Good. You needed a break.|Even I have my limits. 😊|You know me too well.",
 "Dark wine satin and a silk robe tonight. A rather more comfortable uniform than imperial armor.|An elegant choice.|Enjoy every minute.|Thank you, darling. I rather like it myself.|For once, I intend to.",
 "I have sent you a photograph of this quiet evening. A private reward, not an official commendation, for my favorite partner.|I'll treasure it.|That's very thoughtful.|You have earned far more than a photograph. Here.|I wanted you to have something from me.",
 "One day there will be time to enjoy the city together, without an urgent summons. Let us make that day soon.|I'd love to, Astra.|Consider it a promise.|Then I shall put you in my very exclusive calendar. ❤️|A promise worth keeping, my dear."
 ]
};
const threads={};
for(const [id,[title,photoTitle,...lines]] of Object.entries(scripts)){
 threads[id]={title,photoTitle,level:5,bonus:true,veteran:true,reward:0,stages:lines.map((line,i)=>{
  const [prompt,a,b,r0,r1]=line.split("|");
  if(!prompt||!a||!b||!r0||!r1)throw Error("Invalid veteran conversation "+id+" stage "+i);
  return {prompt,choices:[a,b],replies:[r0,r1],photoAfter:i===3};
 })};
}
if(typeof module!=="undefined")module.exports=threads;else root.TetraCommsVeteran=threads;
})(this);
