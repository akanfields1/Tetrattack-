(function(root){
"use strict";
const scripts={
 "a0": [
  "After the ride",
  "Parked Trouble. No briefing tomorrow, no alarms. Weirdly nice. You still awake?|Yeah, what's up?|Enjoy the quiet. ☕|Good. Thought I'd check in.|I can talk and enjoy the quiet, apparently.",
  "Finally ditched the riding gear. Even found a shirt that isn't covered in motor oil.|A rare achievement!|Sounds like a nice change.|Ha. Don't get used to it.|Thought you'd approve. Here's proof.",
  "Okay, that came out better than expected. I almost deleted it.|Definitely a keeper. 🖤|Glad you sent it.|Tch. You're making me grin again.|Yeah. Felt like sharing a little piece of my evening.",
  "I like having somebody to send these stupid little moments to. Night, partner.|Sweet dreams, Mika.|Thanks for the photo.|See you at coffee. ❤️|Anytime. Keep it somewhere nice."
 ],
 "a1": [
  "An unscheduled photograph",
  "I have deliberately abandoned my timetable this evening. An extraordinary event.|I'm honored.|How's the freedom treating you?|Surprisingly well, thank you.|I confess I find it quite pleasant.",
  "I chose something rather less practical than my usual attire. The lighting by the piano is lovely, too.|Enjoy the evening. 😊|Sounds beautiful.|Then allow me a little vanity.|I took a photograph to commemorate it.",
  "I cannot tell whether I am pleased with the composition or simply pleased to share it with you.|Both, perhaps.|It's a lovely photo.|An unusually elegant solution.|Thank you. I had rather hoped you would think so.",
  "I shall leave the next hour entirely unscheduled. I rather like these quiet exceptions.|Enjoy every minute.|Good night, Liora.|A splendid suggestion.|Good night. Until our next exception. 💜"
 ],
 "a2": [
  "Private duck delivery",
  "COMMANDER! I have taken a picture and a bakery cat tried to photobomb it. 😭|Of course she did.|Show me the evidence!|She's a professional menace!!|Okay but she got cropped out LOL.",
  "Got dressed up for a little café trip. Felt really cute and wanted to share the moment!|You deserve to feel cute!|That's a fun little tradition.|AAAA thank you!!|Here comes the evidence! 💗",
  "Okayyyy I'm blushing now. I picked that dress because it's the exact color of strawberry frosting!|Perfect choice!|Very on brand. 🧁|YAY!! You understand the vision!|Pippa aesthetic confirmed.",
  "I'm saving a little duck sticker for the next time we see each other. 🦆|I'll treasure it.|Thanks for the smile.|YOU BETTER!! 💕|Anytime, Commander. Sleep well!!"
 ],
 "a3": [
  "Off the leaderboard",
  "Hey, boss. I just won a game of trying not to check my messages. Lost immediately. 😏|Tragic.|Happy to ruin your score.|A humiliating defeat, honestly.|You're good at that.",
  "Found a new purple outfit. Neon lighting is doing me an unreasonable number of favors.|Sounds like your style.|I'd love to see.|Obviously. I'm a woman of excellent taste.|Say no more. Exclusive preview.",
  "Okay, now pretend to act normal. I'm not giving you any more ammunition for teasing me.|Impossible. You look great.|That's a genuinely good shot.|Oh, honey. I knew you had taste.|Thanks. That one was for you.",
  "Stay out of trouble tonight. Or at least save some for me.|Deal. 😉|Night, Vesper.|That's my favorite kind of promise.|Night, boss. Sleep well. 💜"
 ],
 "a4": [
  "The quiet hour",
  "Commander, I have finished my duties unusually early. The evening is mine.|I'm glad to hear it.|You earned a break.|Thank you. I intend to enjoy it.|I appreciate the reminder.",
  "I bought a little red dress for myself. I almost never take photographs, but the roses made a lovely setting.|That sounds lovely.|A good reason to take one. 🌹|I'm glad you think so.|Then I'll share the one I kept.",
  "I felt rather beautiful tonight. It is unusual for me to admit that aloud.|You deserve to feel that way.|I'm glad you shared it.|Thank you. Truly.|Your kindness means a great deal.",
  "I will put the kettle on and read for a while. Think of this as a little goodnight note.|Good night, Kira. ❤️|Enjoy your tea.|Sleep peacefully.|I will. Thank you for the company."
 ],
 "a5": [
  "Victory photo",
  "HEY! I made it home from the longest walk ever. Got cleaned up and officially declaring tonight a success!!|Nice work!|What's the celebration?|WOO! It had some killer views.|A giant snack, obviously.",
  "I tried on this new yellow outfit and took approximately seventeen photos. One survived the selection process. 😂|Let's see the winner!|A prestigious competition.|HAHA yes!!|Gold medal photo incoming!",
  "I was trying to look cool and ended up laughing. Pretty standard Sora situation.|That's the best version of you.|Great shot!|Awww! That's really sweet!!|HECK YES! I'll take it.",
  "Next adventure we gotta get a picture together, okay? Only the good kind of chaos.|Deal!|Sounds fun. 😊|YESSS! Good night, teammate!|Okay!! Rest up, Commander. 🧡"
 ],
 "a6": [
  "A quiet picture",
  "Snow has started again. I'm sitting by the window, watching the flakes drift past the streetlight.|That sounds beautiful.|Enjoy every moment. ❄️|It is. Very peaceful.|I will. Thank you.",
  "I wore the soft blue sweater tonight. I thought the soft light made a rather lovely portrait.|I'm sure it does.|A moment worth keeping.|How kind of you.|I wanted to share that little moment.",
  "I am not used to taking pictures of myself. It feels a little vulnerable, but in a good way.|Thank you for trusting me.|It's a beautiful picture, Yuki.|I feel very at ease with you.|Thank you. I'm smiling now.",
  "May your evening be gentle as well. I'll save a little warmth for our next conversation.|Good night. 🤍|Thank you, Yuki.|Sleep peacefully, dear friend.|It is always a pleasure to share the quiet."
 ],
 "a7": [
  "Exclusive track cover",
  "OMG i had my little studio lights on and everything looked like a music video 💿|That's extremely you.|What were you listening to?|RIGHT?? my entire brand!!|A very cheesy synth track. DON'T judge.",
  "Put on my turquoise outfit and took a pic like i was making an album cover. Wanna know who got the first preview??|Lucky me? 😄|Exclusive release!!|YESSS. limited edition!!!|PREMIERE TIME",
  "ok the lighting is doing its JOB. This might be my new favorite photo.|I can see why!|I'd give the album five stars.|AAAAA my ego is thriving!!|BEST REVIEW EVER. 🎧",
  "Goodnight! Sending one more song in my head because the phone can't contain my enthusiasm.|I'll be listening.|Night, Nami!|YAY 💗 sweet dreams!|Night!! Keep rocking!!"
 ],
 "a8": [
  "Between rounds",
  "Yo. Finally got out of the gym. Cat's stolen another sock. Apparently I'm raising a criminal.|The undefeated champion.|Consider it tribute. 😂|HA. She's got a belt coming.|Tch. She thinks so too.",
  "Threw on something decent for once and caught the light just right. Thought I'd send you a little off-duty shot.|Hell yeah, champ.|That sounds cool.|Don't let it go to your head.|Alright, evidence incoming.",
  "Okay. Not awful for somebody who usually looks like she lost a fight with a punching bag.|You look incredible.|You nailed it.|PFFFT. Okay, that's pretty sweet.|Thanks, hotshot. Not bad, huh?",
  "Gonna get ramen and let the cat continue her criminal career. Night, champ.|Save some ramen.|Good night, Emi.|Only if you're quick. ❤️|Night. Get some rest!"
 ],
 "a9": [
  "An informal data point",
  "One of my colleagues told me I should take more photographs that do not document test results.|A sound recommendation.|A new research area.|It may have been good advice.|An unexpected but promising avenue.",
  "I conducted a small experiment involving a blue outfit, a lamp, and a phone camera.|What were the results?|That's a clever experiment.|Adequate, I think. You'll be the judge.|Here is the resulting evidence.",
  "My own assessment is surprisingly favorable. This does not require peer review.|Nevertheless, excellent result.|I think you can trust your judgment.|An encouraging independent finding.|Yes. I'm inclined to agree.",
  "For the record, I enjoy sending you things that have no strategic purpose whatsoever.|That's the best kind of data.|Good night, Rin.|Noted with considerable pleasure. 💙|Good night. Sleep efficiently."
 ],
 "a10": [
  "Cozy cuteness",
  "HIII! I found the softest sweater in the WORLD and immediately wanted to spend the whole evening in it!|Sounds amazing!|Waffles-approved? 🐈|YES! Maximum cozy!!|She's attempting to sit on it already.",
  "I tried taking a little cute picture before the cat covered me in fur. I think I actually got one!!|That's a miracle. 😂|I'd love to see!|RIGHT? once in a lifetime!|OKAY here goes!! 💕",
  "Aaaa I felt really pretty and comfy. That's my favorite combination!|You look lovely!|Cozy looks good on you.|WAAAA thank you!!|YAY! I'm very happy!!",
  "I'm going to make cocoa and curl up with Waffles now. Sending you the biggest cozy vibes!|Enjoy your cocoa.|Sweet dreams, Momo.|You too!! 💗|Night night! Waffles says meow!"
 ],
 "a11": [
  "Late-night message",
  "Hey. Just got back from the jazz place. Decent music tonight.|Sounds nice.|Good to hear from you.|Yeah. It was.|...Same.",
  "Bought a black dress. Actually wore it instead of leaving it in the closet. Got a picture.|Good for you.|Let me see?|Thought you'd get a kick out of it.|Here. Don't make a production of it.",
  "Not bad, right?|Not bad at all. 🖤|Great photo, Aya.|Heh. Knew you'd say that.|...Thanks. Means something.",
  "Coffee's getting cold. I'm going to call it a night.|Sleep well.|Night, Aya.|You too.|Night. Talk soon."
 ],
 "a12": [
  "Evening in bloom",
  "My plants are finally settled after a full day of rearranging pots. I might be more tired than they are. 🌿|They appreciate it.|Time for a break.|Ha! I certainly hope so.|That's exactly what I'm doing.",
  "I wore a new green sundress and took a little picture on my balcony while the light was pretty.|That sounds lovely.|I'm glad you did something for yourself.|It was a nice little treat.|I thought I'd share it with you.",
  "I like having a photo of a happy ordinary evening. No big reason for it.|The little things matter.|You look wonderful.|That's what I think too.|Aw. Thank you. 🌼",
  "I hope you find something small that makes you happy tonight too.|Thanks, Juno. ❤️|Enjoy your evening.|Take care of yourself.|I will. Good night, Commander."
 ],
 "a13": [
  "A photograph for you",
  "Interesting light through my apartment window this evening. I decided to try something different with the camera.|What did you photograph?|You always find the best light.|Myself, for once.|This was a particularly nice moment.",
  "I rarely appear in my own photographs. I chose the lavender blouse and let the light do the rest.|Sounds beautiful.|A fascinating change of subject.|Thank you. Here's the result.|A rare entry in my collection.",
  "I decided not to overthink the composition. I just wanted to capture a moment I felt good in.|It's a lovely moment.|I'm glad you kept it.|I'm pleased you see it that way.|Me too. I wanted someone I trust to have it.",
  "Perhaps next time we'll find something interesting to photograph together.|I'd like that.|Good night, Iris.|I'll keep an eye out. 💜|Good night. Thank you for being here."
 ],
 "a14": [
  "Personal best",
  "Hey! Finally beat my racing time. I'm celebrating by putting on actual nice clothes. Shocking, I know.|Congratulations!|A personal best indeed.|HA! Thank you, thank you.|Obviously.",
  "Found a jacket that makes me look like I should be standing next to a ridiculously expensive race car.|Excellent taste.|Document the achievement!|Damn right. 😏|Already done. Incoming!",
  "Alright, one shot. No scorecard. Just me feeling good for a change.|You're winning anyway.|Great shot, Reina.|TCH. Smooth.|Thanks. I actually really like that one.",
  "Don't get too comfortable. I'll still beat you at the arcade next time.|Challenge accepted.|Night, Reina.|HELL YEAH! ❤️|Night, partner. Rest up!"
 ],
 "a15": [
  "No ranks tonight",
  "The record player is rather pleasant this evening. For once I have no obligations until morning.|Enjoy your freedom.|What are you listening to?|I intend to.|A little jazz. Something unhurried.",
  "I selected a black dress tonight without having a formal occasion to attend. It pleased me to do so.|A lovely choice.|You deserve an evening for yourself.|Thank you. I agree.|I thought I'd share the moment with you.",
  "A private photograph. I am rather fond of it, though I rarely indulge in such things.|It's beautiful, Raven.|Thank you for the trust.|An exceptionally kind response.|I chose to send it. I'm glad I did.",
  "Whatever tomorrow brings, tonight is a moment of peace. Rest well, Commander.|Rest well too. 🖤|Good night, Raven.|Until we meet again.|Good night. Know that you have my regard."
 ],
 "a16": [
  "A little indulgence",
  "Darling, I find myself at home after an exquisite evening. The orchestra was magnificent.|Tell me about it.|I'm glad you enjoyed it.|The violinist deserved a much longer applause.|It was precisely what I needed.",
  "The dress I wore was silk, a very fine shade of crimson. I took a photograph before leaving the house.|Sounds stunning.|A lovely souvenir.|How gallant of you.|Allow me to share it. 🌹",
  "One must occasionally admire one's own reflection. I rather like this picture.|As you should.|A wonderful photo, Seraph.|Precisely. Confidence suits us all.|You have impeccable taste, dear.",
  "I shall enjoy the last of the evening with a little music. Until our next conversation.|Good night. ❤️|Enjoy the music.|Sleep splendidly.|With pleasure. Rest well."
 ],
 "a17": [
  "Neon afterglow",
  "COMMANDER! I found a new jacket and it basically looks like a lightning bolt in a nightclub. ⚡|That sounds perfect for you.|I'm not remotely surprised.|RIGHT?! Best purchase ever.|I have a reputation to maintain.",
  "I managed to take a picture without tripping over the guitar cable. A genuine achievement.|Proof or it didn't happen. 😂|You're unstoppable.|HAHA okay!|Obviously! Check this out.",
  "I think the neon made this look cooler than I actually am. Which is a pretty high bar.|Looks like it captured you perfectly.|That's one great photo.|PFFFT you're too good at compliments.|HELL YEAH. Energy levels restored.",
  "Tomorrow we conquer the field. Tonight I'm gonna crank the music and chill.|Rock on, Nova.|Good night!|YEAHH 💜 night, boss!|Sleep well, superstar!"
 ],
 "a18": [
  "No grease required",
  "Hey, partner. You'll never believe it. I finished a project and left the garage before midnight.|Historic event.|I'm impressed. 🔧|Yeah, mark the calendar.|Damn right you should be.",
  "Actually put on a clean jacket and got a decent mirror picture. Unheard of around here.|The workshop miracle.|I'd love to see it.|HA! That's what I'm calling it.|Alright, proof incoming.",
  "Okay, look at that. Almost respectable. I felt pretty damn good, actually.|You look fantastic.|A very successful project.|Quit making me blush. 😄|Ha! Good to know.",
  "Gonna eat something that doesn't come out of a vending machine. Night, partner.|Enjoy a real meal.|Night, Diesel.|I intend to. ❤️|Later! Don't work too hard."
 ],
 "a19": [
  "Warm evening",
  "Snow outside. Cocoa inside. A satisfactory evening.|Very satisfactory.|Stay warm. ❄️|Already doing so.|I will.",
  "Found a soft blue sweater. Took a picture. Not usually my thing.|That sounds nice.|A rare Tundra photo?|...It felt right.|Yes. Here.",
  "I look happy in that one. Strange to notice it.|I'm glad you do.|It's a lovely photo.|...Thanks.|Good. I wanted to share it.",
  "Cocoa's getting cold. I'll talk to you tomorrow.|Good night, Tundra. 🤍|Enjoy your cocoa.|Sleep well.|I will. Good night."
 ],
 "a20": [
  "Prescribed downtime",
  "Commander, I have officially prescribed myself an evening off. I intend to comply! 🌼|Good doctor's orders.|Well deserved!|Exactly!!|Thank you. I'm actually quite excited.",
  "I put flowers in my hair and took a little photo in the window. Felt really pretty for once.|I'm happy for you.|That sounds lovely.|Aw. Thank you!|Here, I thought I'd send it to you.",
  "Sometimes caring for yourself just means noticing something that makes you smile.|Absolutely.|It's a beautiful photo, Clover.|I'm glad you agree.|Oh! Thank you. 😊",
  "Take your own little break tonight, okay? That's an order from your very off-duty medic.|I'll do my best.|Good night, Clover.|Excellent compliance! 💚|Good night. Take care of yourself."
 ],
 "a21": [
  "A little real magic",
  "The lanterns outside the market are casting beautiful shadows tonight. I nearly mistook one for a trick.|Even masters get fooled.|Sounds magical.|Ha. A lovely reminder.|It truly is.",
  "I found a silk outfit in a rather lovely burgundy. The mirror caught the lantern light just right.|Quite the illusion.|A beautiful setting.|For once, no trick at all.|Let me share what I saw.",
  "That photograph was entirely genuine. No tricks, no disappearing cards. Just me enjoying the evening.|You look lovely.|The best kind of magic.|You're a charming audience.|Exactly what I hoped you'd understand.",
  "I shall leave you with that little souvenir. May the stars be kind tonight.|Good night, Mirage. 🌙|Thanks for the photo.|Good night, dear.|My pleasure. Until next time."
 ],
 "a22": [
  "Rare drop",
  "HIIII. today i unlocked a new outfit irl. stat bonuses: +5 confidence +900 unbearable smugness|Legendary item!|That build sounds broken 😂|EXACTLY!! S TIER fashion|patch notes pending!!",
  "my rgb lights were doing magic so i took an absolutely CRACKED selfie. want the rare drop?|Loot acquired!|Show me the stats!|one of one. limited release!!|preview loading...",
  "okay i actually love that picture. no filters, just excellent lighting and my beautiful hair.|Absolutely iconic.|The drop lives up to the hype.|AYYYYY my ego is MAX LEVEL|W review!! 💗",
  "ok gonna play a tiny pixel game and pass out. remember: hydration + rest = meta.|GG. Good night!|Night, Pixel!|GGWP!! sweet dreams.|night!! go recharge those batteries!"
 ],
 "a23": [
  "Cleared for landing",
  "Hey co-pilot! Back on the ground for once. Had some really incredible skies today. ✈️|Welcome back!|Sounds like a great flight.|Thanks! Still buzzing!!|It really was.",
  "Tried on this new aviator jacket at home and snapped a little mirror pic. Not bad for a person with permanent headset hair.|Aviator chic!|Let's see the landing!|HAHA EXACTLY!!|Proof of safe arrival, incoming.",
  "I think I look pretty happy there. Maybe landing's my favorite part of the flight now.|That's a great smile.|You look wonderful, Kestrel.|Aw!! Thanks, co-pilot!|You made me smile even more!",
  "No early takeoff tomorrow. I'm gonna have breakfast at a NORMAL time.|Enjoy sleeping in!|Good night, Kestrel.|YES. luxury mode activated!|Night! Smooth skies. 🧡"
 ],
 "a24": [
  "A portrait in roses",
  "Good evening. I found a particularly lovely perfume today. Roses and a touch of cedar.|A fine combination.|That sounds lovely.|Indeed. Quite a memorable scent.|I thought so too.",
  "I paired it with a dress I hadn't worn for some time. I felt inspired to take a portrait.|A very elegant occasion.|I'd enjoy seeing it.|Then allow me.|I am quite pleased with this one. 🌹",
  "It is nice to be able to appreciate beauty simply for oneself, without an audience to impress.|Very true.|You look exquisite.|Precisely. A rather freeing feeling.|A most gracious compliment, thank you.",
  "May your evening be as lovely as mine. I shall enjoy a few quiet minutes before sleep.|Good night, Dahlia. ❤️|Rest well.|Sleep peacefully.|Thank you, dear. Until tomorrow."
 ],
 "a25": [
  "Harbor lights",
  "The harbor lights are reflected beautifully on the water tonight. An excellent evening ashore.|I can picture it.|Sounds peaceful. ⚓|Aye, quite a sight.|It certainly is.",
  "I traded my uniform for a blue evening dress. Quite a change of course. Took a photograph to remember it.|A worthy change of course.|I'd love to see the view.|Ha! I thought you'd appreciate that.|I'll share my little souvenir.",
  "I liked that picture. I looked like someone on a well-earned holiday rather than a commander.|You earned it.|A wonderful photo, Tempest.|Aye. I believe I did.|Thank you, Commander.",
  "The tide is turning and so is my need for sleep. Good night from shore.|Smooth sailing.|Good night, Tempest.|And to you. 💙|Rest well, Captain."
 ],
 "a26": [
  "A treasured moment",
  "The mountains look extraordinary in the evening light. I wish I could bottle it.|A lovely image.|Enjoy that view.|Indeed. A wonderful reward for the climb.|I shall.",
  "I chose a blue dress and the pendant I cherish. I felt rather confident and took a small portrait.|Sounds beautiful.|A special little moment.|Thank you. I think so too.|I would like you to have it.",
  "Not a token of rank or duty. Simply a photograph of a woman enjoying a peaceful evening.|That's what makes it special.|You look lovely, Valkyrie.|You honor me with your understanding.|A kind and genuine compliment.",
  "We have shared many victories. I treasure the ordinary moments as much as the grand ones.|So do I.|Good night, Valkyrie.|Then we agree on something precious. 💙|Sleep peacefully. Until tomorrow."
 ],
 "a27": [
  "A golden picture",
  "The sun left a golden glow in my apartment this evening. It was rather too lovely to ignore.|That sounds marvelous.|I imagine you enjoyed it.|Very much so.|I did, dear.",
  "I wore a little gold dress that reminded me of the light. I felt beautiful and decided to take a picture.|I'm glad you did.|A perfect combination.|How kind.|I thought I would share a bit of sunshine with you.",
  "I rather like that simple little moment. One can find happiness in quite unexpected places.|And you look radiant.|Thank you for sharing it.|You are very sweet, dear. 💛|It was my pleasure.",
  "The day is closing now. I hope tomorrow will bring you something beautiful as well.|Good night, Solstice.|Thank you. Rest well.|Sleep well, dear.|I shall. Until the next sunrise."
 ],
 "a28": [
  "Entirely my own",
  "Good evening. I chose to stay in tonight. No meetings, no reports, no one telling me what my time is worth.|Enjoy every minute.|You deserve that freedom.|I intend to do precisely that.|Thank you. It is rather precious.",
  "I found a burgundy dress I adored, and for no reason other than my own enjoyment I put it on. I took a photograph by the warm lamplight.|A lovely way to spend the evening.|I'm glad you chose it for yourself.|Indeed. Why wait for an occasion?|I wanted you to see the moment.",
  "I look confident there, don't I? The confidence feels different now. It belongs to me.|It certainly suits you.|I'm happy for you, Astra.|How very sweet of you. ❤️|Your kindness is one of the things I treasure.",
  "I shall have my coffee and enjoy my own company for a while. Thank you for being part of my evening.|Good night, Astra.|Enjoy your freedom.|Rest well, my dear Commander.|With pleasure. Good night."
 ],
 "a29":[
 "Just between us",
 "Hey. Off duty at last. Hair's a mess, jacket's on the floor, and I'm trying to remember how to relax.|About time. 🙂|Hope you get some rest.|Yeah, I think I've earned it.|That's the plan.",
 "I put my comfy coral top on and took a picture. Almost deleted it. Thought you might like it, though.|I'd love to see it.|Only if you're comfortable.|I'm glad. Here you go. 🩵|I am. I want to share it with you.",
 "Okay. That's me, minus the armor and the difficult expression. Feels nice to let you see that.|You're beautiful, Allie.|I love seeing you happy.|...Now you've got me blushing. Nice work.|Thanks. That's a very sweet thing to say.",
 "I'll be making coffee in the morning. If you happen to be awake, I'll save you a mug.|Count me in. ❤️|Sleep well, Allie.|It's a date. Goodnight, love.|Goodnight. Thanks for keeping me company."
 ],
 "a30":[
 "PRIVATE: 1 attachment 💗",
 "Psssst. Commanderrrr. I finally took the combat jacket off. My giant hoodie has RETURNED.|Best news all night.|Hey, enjoy your downtime.|YES. A historic occasion. 😂|I absolutely will.",
 "Okay I took a selfie because the lighting was insanely good. This one's just for you. 👀|Send it! 💕|Only if you feel like sharing.|HEHE. Incoming, cutie!|I do. Here, little surprise!",
 "Look at me acting casual when I spent ten minutes getting my hair to look accidentally messy.|You look amazing, BETAny.|That's a really cute photo.|AHAHA my ego just leveled up! 💗|Stoppp. You're making me grin.",
 "Alright. Time to go to sleep before I send you thirty more messages. Consider yourself very special. ❤️|Goodnight, favorite chaos gremlin.|Sweet dreams, BETAny.|MWAH. Goodnight, my favorite user!|Night night. Talk tomorrow!"
 ]
};
const threads={};
for(const [id,[title,...lines]] of Object.entries(scripts)){
 threads[id]={title,level:5,bonus:true,reward:0,stages:lines.map((line,i)=>{const [prompt,a,b,r0,r1]=line.split("|");return {prompt,choices:[a,b],replies:[r0,r1],photoAfter:i===1};})};
}
if(typeof module!=="undefined")module.exports=threads;else root.TetraCommsFinale=threads;
})(this);
