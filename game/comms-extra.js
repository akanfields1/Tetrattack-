(function(root){
"use strict";
// Extra exchanges appear between the opening and the original invitation.
// Each operator has ten unique exchanges, distributed 0 / 1 / 2 / 3 / 4
// across bond levels. The two responses converge naturally to the next subject.
const data={
a0:`The bike's named Trouble. Original, I know.|Excellent name 😂|Does she live up to it?|Every damn morning.
Sometimes I miss being out on the road with no destination.|That sounds freeing.|What do you miss most?|Not having a radio telling me where to go.
I've got a little toolbox I carry everywhere, even on days off.|Always prepared.|What's your favorite tool?|Ten-millimeter socket. Keeps vanishing, though.
I spent twenty minutes deciding which jacket would look good tonight. Don't laugh.|I'm sure it'll look great.|Twenty whole minutes? 😏|Shut up. This is a big deal!
I actually cleaned the passenger seat. You owe me for that.|Very thoughtful.|I'll try not to leave crumbs.|Good. I have standards. Low ones, but standards.
You know, I'm usually a terrible host. I could get used to making an effort.|No need to impress me.|I'll bring something too.|See? That's why I like you.
My father taught me to fix engines. Said you listen before you touch anything.|Sounds like good advice.|Did you enjoy learning?|I liked having someone patient around.
I used to think getting close to someone meant losing my independence.|I understand that.|You can still be yourself.|Yeah. I think I'm finally learning that.
Imagine a Sunday with no alarms and no briefing. Coffee, the bike, maybe pancakes.|Sounds pretty perfect.|Can we start with coffee?|Obviously. Priorities, partner.
I don't know how to do the fancy romantic speeches. My idea of devotion is showing up.|Showing up matters.|I like the honest version of you.|Good. That's the only one I've got. 🖤`,
a1:`I keep crossword clues in a little notebook. Some are genuinely elegant.|That's charming.|Show me your favorite.|I'll bring the one that took me an entire afternoon.
I find the piano room rather comforting when the campus is noisy.|A good refuge.|What do you play there?|Usually something slower than my thoughts.
There is a peculiar freedom in not being judged for every mistake.|Absolutely.|You can relax around me.|That is becoming increasingly apparent.
I rehearsed a perfectly straightforward invitation. Then I deleted it four times.|That's incredibly sweet.|No script needed. 😊|Your assurances are disconcertingly effective.
Would you prefer a corner table or a window seat? Both are available.|Window, please.|You choose.|I'll reserve the more peaceful one.
I may attempt a joke at dinner. Please calibrate your expectations accordingly.|I'll prepare myself.|I believe in you.|A dangerous degree of confidence!
My happiest memories are not particularly impressive achievements. They're ordinary evenings.|Those are the good ones.|What kind of evenings?|Tea cooling beside a book, someone humming nearby.
I used to think composure was indispensable. Now I suspect vulnerability has its own precision.|I agree.|It's okay to be nervous.|I appreciate that more than I can express.
I would rather not make promises I cannot keep. But I can promise candor.|That's more than enough.|Honesty is important to me too.|Then we have a rather good starting point.
Somehow I look forward to your utterly unscheduled messages most of all.|I'll send more.|I like our little surprises.|I shall leave a little space in my day for them. ❤️`,
a2:`I put tiny stars on the cookie cutters so everyone knows they're MINE ⭐|Trademarked!|Very official business.|YES. Pippa Enterprises!!
I keep a little box of nice things people have said. Is that cheesy?|It's really sweet.|What else is in there?|A million notes and some duck stickers obviously!!
You're someone I don't feel like I need to be cheerful around 24/7.|You're allowed to have bad days.|I'm glad you can relax.|🥺 okay that's really nice.
HELP. I picked a cute outfit and then spilled milkshake on it.|It's the thought that counts.|Emergency laundry mission!|LOL OK I'll change!
Do you like silly photos together or are you all mysterious? 📸|Silly photos!|Maybe a few candid ones.|OMG I'm making an album eventually!!
I wrote a tiny list of things that make me happy and you somehow appeared twice.|Double points!|What else is on it?|Pastries, dancing, ducks, and you. Oops, three times.
When I was little I wanted to run a bakery with a giant pink door.|That's a good dream.|What would you call it?|Something embarrassingly cute. Pippa's Perfect Pastries!!
Sometimes I get scared people only like me when I'm being funny.|You don't have to perform.|I like the whole Pippa.|Okayyy hold on I'm getting misty 😭
I'd wanna do boring little things together too. Groceries! Laundry! All of it!|Even laundry sounds fun.|Let's start with a snack.|We'll make it an adventure!!
Whatever happens, promise we'll be honest if something doesn't feel right?|Absolutely.|That's important to me too.|YAY. Okay. Deep breaths, happy duck energy. 💗`,
a3:`My arcade name is N0V4. Very original. Obviously a genius.|Iconic.|How much money have you spent?|Classified information. 😏
Sometimes I drive without music. Weird, right?|Quiet can be nice.|What's on your mind then?|Mostly whatever I didn't say during the day.
I appreciate that you don't treat my attitude like a challenge to fix.|I like your personality.|You don't have to act tough.|Careful, boss. You're getting dangerously sincere.
Okay, outfit poll: cool jacket or cooler jacket?|Cooler jacket.|The first one wins.|Both are black, obviously. 😂
I don't want an impressive date. I want one where we can laugh at terrible food.|Now we're talking.|I know a few places.|Excellent. We'll rate the fries mercilessly.
I can take teasing right back, by the way. I'm not made of glass.|Good to know.|I'll keep it playful.|That's all I'm asking for.
Confession: I've always wanted somebody to remember my stupid little habits.|Like ordering fries?|Tell me another one.|I queue the same three songs when I'm nervous.
Being sincere is considerably harder than jumping a ramp.|You're doing fine.|It's okay to take your time.|Yeah. Thanks for not making a big production of it.
I want us to have our own thing. No performance, no audience.|Just us sounds good.|I'm all for privacy.|Good. The world can mind its business.
If we ever disagree, tell me. I'm loud, not fragile.|Deal.|I'll be upfront with you.|That's the kind of person I can really respect. ❤️`,
a4:`My grandmother collected tea tins. I inherited far too many.|That's a lovely collection.|Which one's your favorite?|The dented blue one. It still smells faintly of jasmine.
A quiet evening is becoming more important to me than a perfect report.|You deserve those evenings.|Reports can wait a little.|A sensible reminder, thank you.
I find it reassuring when people keep their word about little things.|Those things matter.|I try to do that.|I've noticed.
I pressed another rose for you. This time I won't pretend it's an accident.|I would love to keep it.|That's very thoughtful.|I'm pleased. I chose it carefully. 🌹
I rarely buy things just because they're pretty. Today I did.|Good for you.|What did you buy?|A small silver hairpin. It caught the light.
I hope our time together can be somewhere we both feel at ease.|I'd like that.|No expectations necessary.|Exactly. Thank you.
I once thought being dependable meant never asking anyone for help.|You can ask me.|It's a lot to carry.|I am learning there is strength in accepting it.
I remember little details about people I care for. Your tea, your habits, your silences.|I appreciate that.|I hope you feel noticed too.|I do. More than I used to.
My idea of a good future is rather simple. A calm home, good books, a familiar voice.|That sounds lovely.|Those are worthwhile things.|Yes. Nothing extravagant required.
If our feelings change, I hope we can speak honestly and kindly.|Always.|I want that too.|Then there is nothing to fear from being sincere. ❤️`,
a5:`I found a waterfall and immediately slipped in the mud. Very graceful!!|Olympic-level landing 😂|Were you okay?|Totally fine! My dignity is still out there.
Do you ever get the itch to just go somewhere new?|All the time.|Where would you go first?|Somewhere I haven't tried the food yet!
I like that we can have fun without winning at something.|That's the best kind of fun.|Even on a bad day.|YES. Just being there counts.
I bought matching snacks for our walk. No, I don't mean matching outfits. Yet. 😳|Snacks first!|Matching outfits? 👀|HEY I SAID YET!!
My favorite dates would probably involve a lot of walking and getting lost.|Adventure time.|I'll bring a map.|Good! Someone needs one.
I'm trying to slow down enough to actually notice nice moments.|You're doing great.|What have you noticed lately?|How happy I get when you show up.
I used to measure every day in miles and training reps.|And now?|You've earned days off too.|Now I count the fun stuff too.
I can be a little overwhelming. It's okay to tell me when you need quiet.|Thanks for saying that.|I like your energy.|I'll make room for both. 🧡
What would a perfect lazy Sunday look like? I'm picturing pancakes.|Pancakes are essential.|Absolutely no alarms.|YES. Big fluffy pancakes, tiny little nap.
I don't need some huge adventure to feel close to someone. Just little shared moments.|Those are the best ones.|Let's collect them.|Heck yes, a whole album of good days!!`,
a6:`I have begun using a brush with a much softer tip. The ink feels almost alive.|That sounds relaxing.|I'd love to see it.|Perhaps I'll write your name in my next practice.
Some days I need to walk until my thoughts become quiet.|I understand.|Where do you usually go?|The garden, when the wind is still.
There is something precious about being allowed to speak slowly.|Take all the time you need.|I like listening to you.|Thank you. I notice that kindness.
I folded a small paper lantern earlier. It ended up slightly crooked.|That makes it special.|Handmade is better anyway.|Hehe. Then I'll bring it with me.
I am surprisingly nervous about choosing what to wear. 😊|Wear whatever you like.|You'll look lovely either way.|You are generous. I'll choose something comfortable.
I don't need us to fill every moment with conversation.|Neither do I.|Quiet together is beautiful.|It can feel like a different kind of music.
My favorite memories are often just sound and light. The first snow. A door opening.|Those are lovely images.|Do you write them down?|Sometimes, in small poems I keep to myself.
I think closeness should feel like room to breathe, not a cage.|Beautifully put.|I agree completely.|Then I hope we can be gentle with each other.
A little home with a garden would make me very happy. Nothing grand.|That sounds peaceful.|What would you plant?|White flowers, mint, and perhaps a plum tree.
I would like to make room for joys we haven't discovered yet.|That sounds wonderful.|One day at a time.|Yes. There is no need to rush the seasons. 🤍`,
a7:`I almost named the squad playlist 'TACTICAL BANGERS volume 9000'.|Do it!!|Maybe remove a few zeroes.|NEVER. branding is EVERYTHING 🎧
I get kind of shy sending people songs that mean a lot to me.|Music can be personal.|I'm honored you shared them.|Aaaa okay I'll send the sentimental ones too.
Sometimes I just need someone to sit with me when the music stops.|I'll listen or sit quietly.|That makes sense.|Thanks. Really.
I practiced slow dancing alone and may have assaulted a chair.|RIP chair 😂|We'll take it slow.|HAHA okay good. poor chair.
What kind of song would you actually pick for a date?|Something we can dance to.|Something nice and quiet.|Ooh okay!! Let me build around that.
I'm trying to resist the urge to make a playlist for every single message.|I love that urge.|Start with one song. 😄|A responsible compromise. 🎶
My first pair of headphones was an ugly old hand-me-down. I LOVED them.|That's adorable.|What did you listen to?|Anything loud enough to make the world feel different.
Sometimes I turn everything up because silence feels scary.|You can sit with me.|It's okay to need a break.|...thx. that's actually really reassuring.
I want to share all the small tracks too. Rain, dumb jokes, your laugh.|A whole soundtrack.|That's very sweet.|YES. Not everything needs a bass drop!!!!
Could we have our own little listening tradition, even on boring days?|Absolutely.|Let's keep it spontaneous.|Deal. I'll save a track whenever I find a good one. 💗`,
a8:`The cat stole my hand wraps. She's a better thief than a boxer.|That's her title now.|Get her her own wraps!|Tch. She'd just steal mine again. 🐈
I hate admitting when I'm tired. It's a bad habit.|Rest is part of training.|You don't need to prove anything.|Yeah, coach. I'm working on it.
You're one of the few people I don't feel like I have to impress.|That's good news.|You're enough as you are.|Damn. That hit harder than a left hook.
I almost put on my gym clothes before remembering this is NOT training.|Comfort is good!|A stylish surprise then?|PFFFT okay. I'll find something decent.
I'm gonna insist we get dessert. I've earned the cheat meal.|Absolutely.|I'll split one with you.|Fine, but I'm defending my half.
I don't really know how to do the whole flirting thing without issuing a challenge.|You're doing fine.|Just be yourself.|Heh. That's a dangerous request.
My first coach told me that a good corner knows when to tell you to stop.|Smart coach.|I can see the wisdom in that.|Yeah. Took me a few years to learn it.
I like that we can disagree without turning it into a fight.|Me too.|It's about being on the same team.|Exactly. Save the punches for the ring.
Give me a lazy afternoon with ramen, a cat, terrible music and decent company.|That sounds amazing.|Cat gets the first seat.|Obviously. She's the reigning champ.
I'm not promising to be smooth. I'm promising to be honest.|That's what counts.|I prefer you that way.|Good. You're getting the real deal, hotshot. ❤️`,
a9:`I've devised six opening variations. Naturally, I will use the one you least expect.|A bold prediction.|I'm already plotting.|Excellent. This is why I enjoy our matches.
I used to treat breaks as inefficiencies. Recent evidence indicates otherwise.|Rest matters.|What's different now?|It's pleasant to spend time without an objective.
You never seem to mind when I over-explain things.|I like hearing your thoughts.|It's part of your charm.|Curious. I'll accept that as favorable feedback.
I've prepared three potential venues. The spreadsheet has been deleted. You're welcome.|Very romantic 😂|I'm proud of you.|An impressive exercise in restraint.
Is it normal to rehearse an informal greeting this many times?|Absolutely normal.|Just say hi. 😊|Hi. ...That was surprisingly effective.
I would prefer a date where neither party is being evaluated.|Agreed.|No experiments today.|Good. Data acquisition can wait.
When I was young, I liked puzzles because they had clear answers. People are considerably less predictable.|And more interesting.|That can be a good thing.|Yes. I'm finding the ambiguity rewarding.
Sometimes I would rather ask what you're thinking than make an inference.|Please ask.|That's a thoughtful approach.|Direct communication. Highly efficient, actually.
I find mundane activities remarkably pleasant with the right company.|Me too.|Coffee counts, right?|Coffee always counts.
I won't pretend to know the future. But our time together is something I value.|Same here.|Let's see where life goes.|A reasonable plan, with a rather wonderful premise. ❤️`,
a10:`Waffles sat on my yarn and now the scarf has cat hair in it. Luxury finish!!|Limited edition!|She helped!|YES!!! Official feline quality control.
I sometimes make little gifts when I can't find the words for what I'm feeling.|That's a lovely way to express yourself.|I appreciate your handmade things.|Awww. You noticed! 🥺
I like that I can tell you when I'm sad and not immediately cheer everybody up.|You can always be honest.|You deserve comfort too.|Thank yooou. Serious hugs energy.
I tried on three sweaters. They are all basically the same sweater. 🙈|Cozy is perfect.|Choose your favorite!|Okay!!! The softest one wins!
Important question: marshmallows in hot chocolate or no marshmallows?|Marshmallows!|Plain cocoa for me.|Both can be very cute in little mugs!
I'd love to spend time where neither of us has to be busy.|A cozy evening sounds nice.|We can take it slow.|YES. Warm blankets and zero schedules.
I remember learning how to knit. My first scarf looked like a worm.|A perfect little worm.|Did you keep it?|I DID. It's in a box with my favorite things.
Sometimes I worry I give too much because I want people to stay.|You don't have to earn affection.|You can take care of yourself too.|🥺 I'm trying to remember that.
A house with too many plants and at least one cat would make me so happy.|Waffles approves.|Plants and cozy blankets!|AND a really big sofa. VERY important.
If I make you something and it isn't your style, please just tell me.|Of course.|I'll always be honest.|Good!! I want us both to be ourselves. 💗`,
a11:`The author wrote a sequel. Evidently the receipt was a recurring problem.|That's hilarious.|Worth reading?|Yeah. Surprisingly.
I like the late shift because the world finally shuts up.|I get that.|Peaceful when it's quiet.|Exactly.
You don't ask dumb questions when I'm quiet. Appreciate it.|No explanation needed.|I'll listen when you're ready.|...Good.
Bought a new jacket. Don't make it a thing.|Nice choice.|No fuss. 😄|Thanks.
Jazz place has good fries now. Unexpected development.|Excellent news.|Clearly a sign.|Heh. Maybe.
I picked the quieter table. Figured you'd appreciate it.|Perfect.|Thanks for thinking of me.|Not a big deal. ...Okay, a little.
I wasn't always this quiet. Used to talk people's ears off.|What changed?|I like you either way.|Life happened. I'm finding my way back.
Don't need grand gestures. Just someone who's there when they say they'll be.|I can do that.|That's a fair expectation.|Good. I respect that.
I want ordinary days. Not every night has to be a movie scene.|Agreed.|Coffee and a book?|Sounds better than a movie anyway.
You're easy to be around. Took me a while to realize how rare that is.|Same here.|I'm glad you feel that way.|Yeah. Me too. 🖤`,
a12:`I named the first tomato Gerald. Possibly getting too attached to the produce.|Gerald deserves respect.|Save his seeds!|I might actually do that. 🍅
My favorite part of gardening is watching the tiny changes nobody notices.|That's lovely.|You must be very patient.|I've learned to appreciate slow progress.
I feel like I can be tired around you without apologizing.|You absolutely can.|Rest is important.|Thank you for understanding.
I picked flowers for the table. Some are a little lopsided.|They're better that way.|What colors?|Yellow and soft pink. They make me smile.
My picnic basket is probably twice as full as it needs to be.|That's never a problem.|I'll carry it.|Deal. I packed something sweet too.
I like the idea of being kind to each other in small ways, not just big occasions.|That matters to me too.|Little things add up.|They really do.
My childhood garden was tiny. We grew everything in mismatched pots.|That sounds charming.|What grew best?|Herbs. The mint took over the whole place.
Sometimes I need to let myself receive care, instead of always giving it.|You deserve that.|It goes both ways.|I'm slowly learning. 😊
Imagine a little patch of earth where we can grow things just for the joy of it.|That sounds wonderful.|I'll water the plants.|Then I'll make lemonade in summer.
I'd want to build something with patience. No shortcuts or pretending.|I like the sound of that.|Let's take things as they come.|That is all I could ask for. ❤️`,
a13:`The gallery has a tiny photograph in the corner. Everyone walks past it.|What's in it?|You have an eye for detail.|A single lit window in an empty street. I keep returning to it.
I sometimes take pictures just to remember what a day felt like.|That's a lovely idea.|Show me one sometime.|I'll pick one that hasn't been shared.
There are things I can photograph more easily than I can describe.|Photography can say a lot.|I'd like to understand those things.|Thank you. That means a great deal.
I nearly photographed the empty chair beside me because I was thinking of you.|That's really sweet.|I'd like to see the photo.|I'll send it. The light was particularly beautiful.
Would you mind if I took a candid portrait of you sometime?|I'd like that.|Let me get comfortable first.|Of course. The best portraits aren't forced.
I don't need a perfect evening. Sometimes a blurry photo tells a better story.|Absolutely.|The imperfections make it real.|Exactly. That's the part I treasure.
My first camera was scratched and nearly broken. It changed the way I saw everything.|What did you photograph?|I love that story.|Things people forgot to look at. Stairwells, old signs, rain.
Sometimes I worry that observing life is easier than participating in it.|You can take part at your pace.|I understand the feeling.|I'm trying to put the camera down a little more.
I want to remember our ordinary days too, not just the remarkable ones.|Those can be the best memories.|Let's make some.|I'd like that. A little private album.
Some moments don't need to be preserved in a photograph. Just experienced.|I agree.|Let's be present together.|Yes. No lens between us. ❤️`,
a14:`I bought a ridiculous new racing game. The AI is an insult to my talents.|I'll challenge you.|Maybe it's holding back 😂|PFFT. Then it should put up a better fight.
It's nice being around someone I don't constantly have to prove myself to.|No scores here.|You can just enjoy yourself.|...You're pretty good at this whole friendship thing.
I get competitive over stupid stuff. Even choosing the best vending machine snack.|That's an important competition.|What won?|Spicy chips. Obviously.
Okay. I tried out a date outfit. I did NOT consult a scoreboard.|A personal best!|I bet it looks great.|You're lucky I like you. 😳
If we're going out, I claim the window seat. But you can pick the food.|Fair deal.|We'll negotiate. 😉|HA! I respect a strong negotiator.
Just so we're clear, I like winning. But I don't need to win every conversation.|That's good to hear.|Same team, remember?|Yeah. Definitely same team.
I was raised around trophies. Took me a while to learn that not everything has a podium.|Life isn't a tournament.|You're worth more than your wins.|Okay, wow. Didn't expect that to hit.
Sometimes I need you to tell me to chill. Directly. No sugarcoating.|I can do that.|We can keep each other grounded.|Good. I'll do the same for you.
A day off with no competitions? I could probably survive. Maybe.|I believe in you.|Let's get something good to eat.|Fine. But I'm competing for the last mozzarella stick.
Being with someone shouldn't feel like an opponent to outsmart.|Exactly.|We can be honest with each other.|Then we're already ahead of the game. ❤️`,
a15:`I keep a small journal of old campaigns. The margins contain more poetry than strategy.|I'd like to read it.|That's an unexpected hobby.|Perhaps I'll show you a page.
I am accustomed to carrying responsibility without complaint.|You carry a lot.|You don't have to do it alone.|Your words are well chosen.
It is not often I find company that allows me to lay the armor aside.|You can relax here.|I value the person beneath it.|I am beginning to believe that.
I could give a speech in front of the whole squad. An invitation to you is somehow more difficult.|That's endearing.|You can keep it simple.|Then I shall trust simplicity.
I have selected a quiet venue. I wanted somewhere neither of us would feel observed.|Perfect.|I appreciate the thought.|Privacy is a rare and valuable thing.
I would like us to meet as equals, not as ranks or titles.|Absolutely.|Off duty, we're just people.|Then we understand each other.
My earliest lessons were about discipline. Nobody taught me how to rest.|Rest is deserved.|You can learn now.|Perhaps. Your example is a persuasive one.
I am not interested in affection that requires either of us to surrender our identity.|Neither am I.|We can be ourselves.|A noble foundation, I think.
I find myself considering what an ordinary life could look like after all these battles.|Peaceful mornings.|Time for ourselves.|That image has become increasingly dear to me.
If we choose a future together, it must always be a choice freely renewed.|I agree.|No obligations, just honesty.|Then I can offer my heart without hesitation. ❤️`,
a16:`The opera house has a magnificently ridiculous chandelier. I could admire it for hours.|It sounds beautiful.|Send me a picture.|With pleasure. The photograph barely does it justice.
I sometimes tire of being expected to perform perfectly.|You don't need to perform here.|Everyone needs a break.|You are refreshingly considerate.
My favorite evenings are the ones where someone remembers I have a sense of humor.|I've noticed it. 😄|Tell me a terrible joke.|Oh, darling, my terrible jokes are a closely guarded secret.
I almost selected a gown just to impress you. Then I decided to wear my favorite instead.|The right choice.|You'll look wonderful.|How sweet. It is a rather beautiful shade.
I would prefer somewhere we can actually hear each other speak.|A quiet table then.|That sounds ideal.|Excellent. No theatrical interruptions.
I wonder if you would recognize my laugh in a crowded room.|Probably immediately.|I'd love to hear more of it.|Then I shall try not to be too dignified tonight.
My first stage performance was a disaster. I forgot nearly everything.|You recovered!|How did it end?|With a bow and a determination to try again.
I like being admired, but I appreciate being understood infinitely more.|I want to know the real you.|Being understood matters.|That is quite a lovely compliment.
A future with ordinary flowers and a little music would suit me surprisingly well.|That's a beautiful image.|Maybe some terrible singing too.|Oh, absolutely. I shall provide the accompaniment.
I hope we can always tell each other what we want, without playing roles.|Yes, always.|No performances required.|Then let us begin with the truth. ❤️`,
a17:`I made a thunder sound effect for my alarm. Nearly launched myself out of bed. ⚡|Effective alarm!|Please change it 😂|NEVER. Okay maybe tomorrow.
Sometimes I get so wired that I forget to actually enjoy the downtime.|Slow down a little.|You deserve a break.|Yeah! Working on my chill settings.
You're someone I can talk to even when I have absolutely zero energy.|I'm here for the quiet too.|No need to entertain me.|Aw. That's really cool of you.
I spent an entire song trying to decide how to text you this invitation.|And here you are!|What song was it?|Something way more dramatic than the situation. 😅
Do you mind spontaneous changes of plan? I find good places by accident.|That sounds fun.|Let's keep a rough plan.|Perfect. Flexible mission parameters!
I'm trying to stop turning every nice feeling into a joke.|No pressure.|I like the genuine you.|...Okay. That was actually really nice.
I used to chase thrills whenever I felt stuck. It didn't always help.|I get that.|What helps now?|Good people. Fresh air. Taking a breath.
I like that you aren't trying to calm me down all the time.|Your energy is part of you.|I want you to feel comfortable.|I can be a hurricane AND a person. 💛
Let's have days where our big excitement is discovering a really good sandwich.|That's the dream.|I'm bringing snacks.|EXCELLENT. Thunderous applause for snacks!
I want to keep things honest even when feelings get messy.|Same here.|We'll talk through them.|Deal. No dodging the weather together. ❤️`,
a18:`I built a coffee cup holder with a suspension system. Completely unnecessary.|Engineering masterpiece.|Does it actually work?|Hell yeah. Spilled exactly zero drops.
I'm not great at asking for help. Even when the bolts are stuck.|I'll help when you need it.|Two pairs of hands are useful.|True. I should remember that.
I like having someone around who doesn't care if I have grease on my hands.|It's part of the look.|I care more about your company.|Ha. That's pretty damn sweet.
I washed my hands three times before texting you. Still missed a spot.|Classic. 😂|You can bring the grease.|You're a terrible influence.
For the record, I do own clothes that aren't work clothes.|I believe you.|No uniform required.|Good. I'm looking forward to the change.
If dinner's awkward, we can always talk about the engine.|I'm sure we'll find something.|Engines are a perfectly good topic.|See, I knew you were cool.
My first toolbox was a hand-me-down. Half the sockets were missing.|Still a good start.|What did you build first?|A little go-kart that went way too fast.
Sometimes I try to fix people's problems when they just need someone to listen.|Listening helps too.|I appreciate the effort.|I'll work on that. Not everything needs a wrench.
My dream workshop would have a couch and a coffee machine. Room for company.|Sounds amazing.|I'll claim the couch.|And I'll make sure it's a comfortable one.
I want us to be able to laugh when something doesn't go to plan.|That's important.|We can figure it out together.|Hell yeah. We'll make something good out of it. ❤️`,
a19:`The scarf was originally meant for me. Made it a little too long.|Lucky me.|It fits perfectly.|Good. Then it has a purpose.
I like snow because it changes familiar things into something new.|That's a lovely thought.|What do you like seeing in it?|The trees. Everything feels still.
I don't always know what to say when someone is kind to me.|You don't have to say anything.|I understand.|...Thanks.
I chose a coat with pockets big enough for two pairs of gloves.|Practical and sweet.|I'll bring warm clothes too.|Good. No freezing on my watch.
There's something nice about hot chocolate outdoors when it's cold.|Absolutely.|Extra whipped cream?|Of course. I'm not completely heartless.
I like holding hands. Just never really thought I'd say that out loud.|That's sweet.|Only if you're comfortable.|...I appreciate that.
I grew up loving winter mornings. Nobody else wanted to leave their blankets.|I can picture it.|What did you do?|Walked until my cheeks were numb. Then cocoa.
I used to assume people would get tired of my quietness.|Not me.|Quiet can be comfortable.|I'm glad.
Imagine a small cabin with a fireplace and no urgent messages.|Perfect.|Can we bring blankets?|Several. And enough chocolate.
I don't have a lot of fancy words for affection. I hope the little things count.|They count a lot.|I notice them.|...Good. Very good. 🤍`,
a20:`I pressed one of the wildflowers in my med notebook. Very official botanical research.|Important findings.|Peer-reviewed flowers!|HAHA exactly! 🌸
After a difficult day, I need a reminder that I'm a person, not just a medic.|You absolutely are.|What helps you unwind?|A walk. Tea. Someone who doesn't need anything from me.
I appreciate the way you ask how I'm doing and actually wait for the answer.|I want to know.|You deserve that attention.|Aw. Thank you for really hearing me.
Okay, doctor Commander, what's your prescribed treatment for pre-date nerves?|A deep breath and a smile.|A dose of good company.|I can work with that. 😂
I found a little café with a garden. It has the most ridiculous tiny cakes.|I'm sold.|We'll have to investigate.|Thoroughly. For scientific purposes.
I want us to be comfortable telling each other when we need space or support.|That's a good plan.|Honesty first.|Exactly. Caring goes both ways.
I got into medicine because I liked helping. I forgot to take breaks for myself for a while.|You deserve those breaks.|I'm glad you're learning.|I'm trying to be a better patient, too.
Being looked after can feel awkward when you're used to being the one doing it.|It takes time.|You don't owe me anything.|That means more than you might realize.
I'd love a little routine that feels peaceful. Maybe a walk before breakfast.|That sounds healthy.|And a cup of tea afterward.|Yes! The perfect slow morning.
More than anything, I hope we can make each other feel safe to be honest.|Absolutely.|That's what I want too.|Then we're starting from a very good place. ❤️`,
a21:`The secret to recognizing constellations is imagination. And a little practice.|I'm ready to learn.|The saucepan is canon now.|Oh dear. The astronomers will never forgive us.
My tricks make people laugh, but sometimes I like just being understood.|I get that.|What do you enjoy when you're not performing?|The quiet after a good show. When I can simply be.
You have a way of seeing past the little distractions.|You deserve to be seen.|I like the mystery too.|And I appreciate that you know the difference.
I might bring you a second card tonight. This one's not a trick.|I'm intrigued.|No sleight of hand? 😏|For you, I'll try being straightforward.
I know a rooftop with a lovely view of the market lights.|Sounds beautiful.|Lead the way.|With pleasure. No disappearing acts, I promise.
A date doesn't need a magic trick to make it memorable.|Absolutely.|Good company is enough.|You're rather perceptive, you know.
When I was young I practiced shuffling cards until my fingers ached.|That's dedication.|Who taught you?|Mostly myself. A few kind strangers gave me pointers.
Sometimes I hide behind the performance because it's easier than being vulnerable.|You can drop the act with me.|It's okay to take your time.|I think I'm learning that.
I'd like a quiet corner of the world where we can make our own little traditions.|That sounds lovely.|A little stargazing perhaps?|A particularly charming tradition. 🌙
If I can make one thing last, I'd prefer it to be trust rather than an illusion.|Trust matters.|Let's keep it real.|Then no tricks. Just us. ❤️`,
a22:`I wrote a tiny virtual pet. it keeps calling my code 'mid'. 😭|Savage pet.|Patch its attitude!|NO it's sentient enough to roast me. iconic.
I get kinda anxious joining games with strangers. Co-op with you is way more fun.|The party slot is open.|We can play at our pace.|best co-op lobby FR
sometimes I actually want to log off and hang out without staring at stats.|Offline mode? I'm in.|We can just talk.|WHAT a revolutionary feature! 😊
outfit loading... 87%... missing texture: matching socks|Mismatched socks are a feature.|Ship it 😂|LMAO okay approved
my dream arcade date involves not checking leaderboards every 2 seconds. maybe.|We can manage that.|No competitive ranked queue.|casual mode unlocked!!
you don't need to min-max what you say to me btw. i'm not running analytics.|Good, because I won't.|Same goes for you.|nice. no dialogue optimization required.
My first computer was so slow I had time to make toast between loading screens.|Classic hardware.|What did you play on it?|Tiny pixel games. absolutely LOVED them.
i kinda hide behind memes when i feel awkward. trying to be a human occasionally.|You can be awkward here.|Memes are welcome too.|😭 rare wholesome interaction detected
Wouldn't it be cool to have a regular little co-op night, even if it's just a dumb game?|Absolutely.|Let's play for fun.|YES no objectives, just chaos and snacks.
I want a relationship with no fake XP farming. Just honest humans being weird.|That's ideal.|The genuine version is best.|good ending unlocked. 💗`,
a23:`I tried landing on a carrier in the simulator. The ocean says hello.|Oh no 😂|Practice makes perfect.|The ocean has had enough practice with me!!
I like watching the sky when I don't have to be anywhere.|That's a peaceful thought.|What clouds do you like?|The big fluffy ones that look like islands.
You make the little downtime between flights feel pretty special.|I'm glad.|I enjoy those moments too.|Aw. Good to know.
The air-show tickets have survived being in my flight jacket for three days.|Mission success!|Don't lose them now!|HAHA they're in a SAFE place. Probably.
I want to grab something to eat before the show. Flying and hunger don't mix.|Very sensible.|I've got snacks.|Best co-pilot ever!!
A little spontaneous adventure sounds nice, but no pressure to keep up with me.|We can take our time.|I'll tell you if I need a break.|Perfect flight plan, honestly.
My first flight lesson was a disaster. I was so nervous I nearly dropped my headset.|Everyone starts somewhere.|What made you keep flying?|The moment the wheels left the ground. Everything changed.
I get so excited about leaving that I sometimes forget how nice it is to come back.|Coming home matters.|I'm glad you enjoy both.|Yeah. I want to make more good memories on the ground.
A quiet breakfast at the airport café before sunrise sounds pretty perfect.|Count me in.|Just bring coffee.|Absolutely. Coffee before navigation!
Even if things get turbulent, I hope we can talk through them.|Of course.|We'll communicate clearly.|That's the best kind of co-pilot. ❤️`,
a24:`A drop of perfume is sufficient. Two, perhaps, for a special occasion.|Less is more.|I'll remember that.|You have excellent taste.
I find it rather lovely when someone laughs at a misstep instead of apologizing excessively.|Mistakes are human.|Dancing should be fun.|Exactly. Elegance can be playful.
You allow me to speak without choosing every word quite so carefully.|I'm glad.|You can be yourself.|How wonderfully liberating.
I have a pair of shoes that are comfortable enough to dance all evening. A triumph!|A very practical triumph.|You'll be unstoppable.|Indeed. No suffering for beauty required.
I prefer a single slow dance to an entire elaborate evening.|I can understand that.|A quiet moment for two.|Precisely what I had in mind.
I quite like being asked what I'm comfortable with. It is a thoughtful courtesy.|Always.|We can take it at your pace.|Thank you, truly.
When I was learning to dance, my instructor said a partner should listen with their whole body.|That's a lovely description.|It's all about trust.|And patience. No one learns the steps alone.
I don't wish to be perfectly composed every hour of my life.|Nobody has to be.|The real you is lovely.|You make that much easier to believe.
I imagine mornings with music playing softly in the background.|That sounds beautiful.|Can we make coffee too?|Naturally. Coffee is an essential accompaniment.
I would prefer something honest to something impressive.|So would I.|Let's be genuine with each other.|A rather exquisite agreement. ❤️`,
a25:`I pinned the little sea monster drawing above my desk. Excellent mascot.|Captain Monster!|A prestigious appointment.|Ha! I'll draft the commission.
A quiet harbor is lovely, but the horizon always tugs at me a little.|I understand.|Where would you sail next?|Someplace with warm wind and terrible dockside coffee.
Good companionship is as valuable as good bearings.|Well said.|I'm glad I can offer that.|Aye. You've proven dependable.
I found a restaurant with outdoor seating. Hope the weather holds.|I'll bring a jacket.|We'll make the best of it.|That's the spirit.
I'm not much for grand romantic spectacles. A good meal and good company will suffice.|Perfect for me.|Simple is nice.|Glad to hear it.
The sea has taught me to be comfortable changing course. The same goes for evenings.|A flexible plan.|No need to force anything.|Precisely.
My first voyage taught me a great deal about loneliness. You can feel alone on a crowded deck.|I know the feeling.|You can talk to me.|That's a fine thing to hear.
I used to think being steady meant never admitting the water was rough.|Everyone needs a harbor.|You don't have to pretend.|Aye. I'm learning to say when I need one.
I dream of a little balcony facing the sea. Two chairs and fresh coffee.|Beautiful.|I'd watch the sunrise there.|I'd rather like that too.
I will always respect your course, even when it differs from mine.|And I'll respect yours.|That's important.|Then we'll never need to navigate by guesswork. ❤️`,
a26:`My favorite legend ends not with a victory, but with a hero returning home.|That's a better ending.|Tell me about it sometime.|I shall. It is a story worth hearing.
I believe you show courage in how you treat people, not just on the field.|Thank you.|That matters to me.|Your actions support your words.
I value a friend who can tell me when I'm wrong.|Honesty is important.|I hope we can do that for each other.|An excellent kind of loyalty.
I almost chose a formal ceremony to give you this token. Then I realized how foolish that would be.|A personal moment is better.|No ceremony required.|Indeed. Simplicity is its own grace.
I know a place where the grass is golden in the late afternoon.|Let's go there.|It sounds peaceful.|A fine setting for a quiet conversation.
You need not accept every gesture I offer. Affection should never be owed.|I appreciate that.|I'll always be honest.|Then my respect for you is well placed.
I spent much of my early life pursuing strength. I neglected gentleness for a time.|Both matter.|You've learned a lot.|And I am grateful that I continue learning.
I find I no longer wish to be remembered only for great deeds.|There's more to you.|Kindness leaves its own mark.|A rather beautiful truth.
The life I imagine is full of ordinary joys. Warm meals, walks, familiar laughter.|That sounds wonderful.|No great quest necessary.|Precisely. Let the ordinary become precious.
Whatever we choose, I hope neither of us must diminish ourselves for the other.|Absolutely.|We should help each other grow.|Then I can think of no finer companionship. ❤️`,
a27:`The old song was a waltz, though I admit I was making up half the steps.|That's wonderful.|Freestyle waltz!|Hehe. An excellent name for it.
Sometimes I wish someone would advise me instead of asking for my advice.|You can ask anytime.|Even leaders need guidance.|How kind of you to remember.
I appreciate that you see the woman who wants to laugh as well as the commander.|Both are important.|You deserve joy.|Thank you, dear. Truly.
I found a little café that opens just before sunrise. Imagine the view from its terrace.|That sounds perfect.|Early coffee, yes please.|I knew you would appreciate it.
I am looking forward to wearing something comfortable and leaving my duties behind for an hour.|You deserve a break.|No uniforms required.|Exactly the spirit.
I want the morning to be pleasant, whatever shape our friendship takes.|Me too.|No pressure at all.|Then we will enjoy the light together.
When I was younger, I thought wisdom meant having an answer for everything.|What changed?|Nobody knows everything.|I met people whose questions were more beautiful than my answers.
I have often encouraged others to seek happiness. It is strange to follow my own advice.|You deserve happiness too.|I'm glad you're trying.|Thank you. I shall be a good student of joy.
A simple routine would suit me: sunlight, coffee, and perhaps someone to share the news with.|A lovely morning.|I'd bring pastries.|An excellent addition to the plan.
Love, I think, should be a kindness freely given, not a burden carried.|Beautifully said.|I believe that too.|Then we have a very sweet understanding. ❤️`,
a28:`I am still rediscovering little pleasures. I bought a plant, for instance.|What kind?|That's a lovely start.|A stubborn little succulent. We understand one another.
It's strange how long it took me to remember what I enjoyed for myself.|Take your time.|I'm glad you're rediscovering it.|I am. Slowly, but sincerely.
You have never asked me to become what others expected me to be.|I like who you are.|You're free to make your own choices.|Your respect is something I value especially.
I selected my dress because I liked it, not because it was appropriate for a ceremony.|Good for you.|I'm sure it's beautiful.|Thank you. Choosing for myself feels rather wonderful.
The reservation is somewhere quiet. I intend to enjoy my evening without giving a speech.|That sounds ideal.|Just good food and company.|Exactly. A rare pleasure.
I hoped to ask you in my own time, with no one else deciding the terms of the evening.|Of course.|Whatever feels right to you.|How refreshing it is to be understood.
I spent a long time thinking duty was all I was allowed to want.|You deserve a life of your own.|Your choices are yours.|Yes. I am learning to live that truth.
I am not looking for someone to rescue me. I want someone who sees my freedom as precious.|I respect your independence.|I want you to be yourself.|Then you understand why I hold this feeling so dear.
I have begun imagining a future full of choices I once thought impossible. Ordinary little choices.|Those are worth treasuring.|What would you choose?|A peaceful breakfast. A book I selected. Time beside someone I trust.
If we share a future, I'd like it to be one we both choose, every day.|I want that too.|Let's take it day by day.|A beautiful beginning, without conditions. ❤️`,
a29:`The coffee machine is somehow louder than the battlefield. Makes me miss the VOID a little.|What's the VOID like?|Sounds peaceful in comparison.|Quiet. A bit strange. But it was home for a while.
Sometimes I look at the sunset and forget to check whether it's real or rendered.|Just enjoy it.|What color is it tonight?|Coral and mint, if you can believe it. Very on-brand.
I don't really like being the center of attention. I prefer being the person someone knows they can rely on.|That's a good person to be.|You can rely on me too.|Thanks. I won't take that for granted.
You caught me smiling at my phone earlier, didn't you?|Guilty. 🙂|I didn't want to embarrass you.|You're lucky I find your face kind of endearing.
I saved a track from an old playlist for us. It sounds like the city right before it starts raining.|Send it.|I'd love that.|Done. Listen to it when the world gets a bit too loud.
I think I'd rather spend my free evening on a couch than at some fancy place.|Perfect.|Nothing beats a quiet night.|Exactly. Comfortable is underrated.
It took me a while to stop thinking every goodbye meant the connection had dropped.|That's understandable.|I'm not going anywhere tonight.|Easy to say, maybe. But it's nice hearing it.
You make ordinary moments feel worth recording. Even the ridiculous ones.|Like our chess disaster?|Ordinary is special.|Especially our chess disaster. Never speak of that game again. 😂
I want to be honest, even when I'm not the most composed person in the room.|You can be yourself.|We can figure it out together.|That's what matters. No pretending.
Sometimes I imagine an apartment with two mugs by the sink, and I don't feel quite so far from home anymore.|That sounds beautiful.|I'd like that kind of home.|Me too. More than I expected.`,
a30:`I made my own chess piece. It's shaped like a notification bell. Allie said that is NOT how the game works.|I respect the creativity.|She's probably right. 😂|the haters can't stop innovation!!
I put tiny hearts on my gloves. Psychological warfare. Extremely advanced tech.|Intimidating. 💗|That's actually pretty cool.|FINALLY someone understands the strategy.
I don't always know what to say when somebody asks how I'm actually doing.|You don't need a perfect answer.|You can be honest with me.|Okay. That's... really nice, actually.
Allie just caught me trying on like five different hoodies before our evening. Betrayal.|Five?!|Pick your favorite.|I HAVE FIVE FAVORITES. That's the issue!!!
I found a neon sign shaped like a heart downtown. Immediately thought of you.|Show me. ❤️|That sounds like your place.|Screenshot saved. Next time we have a night off, wanna go?
Promise there won't be a leaderboard for our date. Unless you want a leaderboard for who orders the most fries.|I'm competitive.|No rankings tonight.|Okay, but I'm ordering extra fries either way.
Sometimes I send a funny selfie just so people remember I exist. It's nice not feeling like I have to do that with you.|You don't have to earn attention.|I see you.|...thanks. For real.
I put my phone face down for a whole episode of a terrible movie when you were next to me. Historic event.|I'm honored. 😂|That's a real achievement.|Achievement unlocked: enjoying the moment!!
You know, Allie's probably going to say she knew the whole time. I'm NEVER telling her she was right.|Her secret is safe.|You'll have to admit it someday.|NOOOO but yes probably. 😭
If we do this, I want to be able to laugh and mess up and still be okay.|Me too.|We don't have to be perfect.|That sounds like the kind of love worth having. 💕`
};
const counts=[0,1,2,3,4],out={};
for(const [id,script] of Object.entries(data)){
 const rows=script.split("\n").map(line=>{const [prompt,a,b,reply]=line.split("|");return {prompt,choices:[a,b],replies:[reply,reply]};});
 let start=0;out[id]=counts.map(n=>{const group=rows.slice(start,start+n);start+=n;return group;});
}
if(typeof module!=="undefined")module.exports=out;else root.TetraCommsExtra=out;
})(this);
