"use strict";
const G=window.ArcGame,P=window.ArcProgress,S=window.ArcSound,T=window.TetraPresentation,D=window.TetraDossiers,B=window.TetraBond,CS=window.TetraSave,C=window.TetraCampaign,M=window.TetraComms,A=window.TetraGallery,Music=window.TetraMusic;
let pendingRecruit=null;
let profile=P.normalize(null),rewarded=false,swapSlot=null,recruiting=false,matchRecords={},lastBondChange=null,saving=false,saveStatus=null,activeMission=null,campaignChapter=0,pendingMission=null,matchSkill=false,lastCampaignChange=null;
const cloud=CS.createStore(P,CS.safeStorage(),window.TetraOffline.fetcher,status=>{saveStatus=status;});
function canMutate(status){return !!(status?.cloud);}
function saveMessage(status){
 return status?.cloud?"Saved on this device":status?.local?"Device save pending · retry or copy a recovery backup before closing.":"Not saved · retry or copy a recovery backup before closing";
}
function paintSaveStatus(){
 const status=saveStatus,warning=el("storageWarning");
 warning.hidden=saving||!!status?.cloud;for(const b of document.querySelectorAll("[data-pending-backup]"))b.hidden=saving||!!status?.cloud;
 el("resultRetrySave").hidden=saving||!!status?.cloud;
 if(el("homeOperatorDialog").open)el("homePickStatus").textContent=saving?"Saving selection…":saveMessage(status);
 el("commsSaveStatus").textContent=saving?"Saving conversation…":saveMessage(status);el("commsRetry").hidden=saving||!!status?.cloud;
 el("storageMessage").textContent=saveMessage(status);
 el("recruitSaveStatus").textContent=saving?"Saving progress…":saveMessage(status);el("recruitSaveStatus").classList.toggle("pending",!status?.cloud);
 el("retryReadySave").hidden=saving||!!status?.cloud;
 el("campaignSave").textContent=saving?"Saving progress…":saveMessage(status);el("campaignRetry").hidden=saving||!!status?.cloud;
 if(!result.hidden){el("resultSave").textContent=saving?"Saving progress…":saveMessage(status);el("resultSave").classList.toggle("pending",!status?.cloud);}
 if(!el("recruitReveal").hidden){
  el("revealSave").textContent=saving?"Saving recruitment…":saveMessage(status);el("revealSave").classList.toggle("pending",!status?.cloud);
  el("retryRevealSave").hidden=saving||!!status?.cloud;
  const unsafe=!canMutate(status);
  el("revealContinue").disabled=saving||unsafe;el("revealSquad").disabled=saving||unsafe;el("revealDossier").disabled=saving||unsafe;
 }
}
async function saveProfile(){
 saving=true;paintSaveStatus();if(state)render();renderHome();
 const status=await cloud.commit(profile);profile=status.profile;saveStatus=status;saving=false;renderProgress();if(state)render();renderHome();paintSaveStatus();
 return status;
}
async function retrySave(){
 if(saving)return; saving=true;paintSaveStatus();if(state)render();renderHome();
 const status=await cloud.retry();profile=status.profile;saveStatus=status;saving=false;renderProgress();if(state)render();renderHome();paintSaveStatus();if(status.cloud)window.TetraArt?.retryVisible();
 if(el("recruitDialog").open&&!el("recruitReady").hidden){
  if(status.cloud&&pendingRecruit&&confirmedRecruit(pendingRecruit,status.profile)){const r=pendingRecruit;pendingRecruit=null;showRecruitReveal(r);}
  else{if(status.cloud)pendingRecruit=null;showRecruitReady();}
 }
 if(el("collectionDialog").open)renderSquad();
 if(el("campaignDialog").open)renderCampaign();
 if(el("dossierDialog").open&&dossierCard)renderWardrobe(dossierCard);
 if(el("commsDialog").open)refreshComms();
}
const el=id=>document.getElementById(id),board=el("board"),hand=el("hand"),msg=el("message"),result=el("result");
// The first trusted interaction grants mobile-browser audio playback.
function syncSoundToggle(){
 const b=el("soundToggle"),on=!!((S.available&&S.volume>0)||(Music.available&&Music.volume>0));
 b.setAttribute("aria-pressed",String(on));b.setAttribute("aria-label","Audio settings"+(on?"":" (muted)"));
 b.title="Audio settings";b.disabled=!S.available&&!Music.available;
 for(const [id,output,volume,available] of [["musicVolume","musicPercent",Music.volume,Music.available],["sfxVolume","sfxPercent",S.volume,S.available]]){
  const n=Math.round(volume*100);el(id).value=String(n);el(id).disabled=!available;el(output).textContent=available?n+"%":"Unavailable";
 }
}
function unlockSound(e){if(e.isTrusted){S.unlock();Music.unlock();}}
document.addEventListener("pointerdown",unlockSound,{capture:true,passive:true});
document.addEventListener("keydown",unlockSound,true);
document.addEventListener("click",unlockSound,true);
document.addEventListener("visibilitychange",()=>{document.body.classList.toggle("app-inactive",document.hidden);Music.setHidden(document.hidden);if(document.hidden)S.stopAll();});
window.addEventListener("pagehide",()=>{Music.setHidden(true);S.stopAll();});
window.addEventListener("pageshow",()=>Music.setHidden(document.hidden));
el("soundToggle").onclick=()=>{syncSoundToggle();openDialog("audioDialog");};
el("musicVolume").oninput=e=>{Music.setVolume(Number(e.target.value)/100);syncSoundToggle();};
el("sfxVolume").oninput=e=>{S.setVolume(Number(e.target.value)/100);syncSoundToggle();};
el("sfxVolume").onchange=()=>S.play("select");
syncSoundToggle();
function skinPath(c,mood){const pose=["happy","determined","angry"].includes(mood)?mood:"determined";return "/assets/campaign/"+c.id+"-"+pose+".webp?v=37";}
function artPosition(node,c,mood){
 const equipped=c.faction==="academy"&&C.outfitEquipped(profile,c.id);
 node.classList.toggle("skin-art",c.faction==="academy"||!!c.portrait);
 if(c.faction==="academy"||c.portrait){
  const pose=["happy","determined","angry"].includes(mood)?mood:"determined";
  const path=c.portrait|| (equipped?skinPath(c,mood):"/assets/portraits/"+c.id+"-"+pose+".webp");
  node.style.setProperty("--recruit-image",'url("'+path+'")');
  node.style.setProperty("--recruit-width","100%");
  node.style.setProperty("--x","50%");
  node.style.setProperty("--y","50%");
 }else{
  const cols=c.faction==="vanguard"?3:4,rows=c.faction==="vanguard"?2:3;
  node.style.setProperty("--x",((c.art%cols)/(cols-1)*100)+"%");
  node.style.setProperty("--y",(Math.floor(c.art/cols)/(rows-1)*100)+"%");
  node.style.removeProperty("--recruit-image");
  node.style.removeProperty("--recruit-width");
 }
}
const dirName={n:"up",s:"down",e:"right",w:"left"},dirGlyph={n:"↑",s:"↓",e:"→",w:"←"};
let homeOpen=true,bossAlertAction=null,storyAction=null;
let state,selected=null,busy=false,epoch=0,aiTimer=null,lastMove=null,matchCount=0,lastMessage="",clashTimer=null,clashRound=null,odArmed=false,odActive=null,odFrame=0,odAngle=0,interceptActive=null,takeoverArmed=false,takeoverActive=null,takeoverFrame=0,pivotArmed=false,pivotActive=null,pivotFrame=0,pivotReadyTimer=null;
function cardNode(c,owner="neutral",extra="",location="standby"){
 const mood=c.faction==="vanguard"?"":location==="standby"?"determined":owner==="enemy"?"angry":"happy";
 const node=document.createElement("div");node.className="card "+(owner==="enemy"?"enemy":owner==="player"?"mine":"neutral")+(c.faction==="vanguard"?" unit":"")+(extra?" "+extra:"")+(mood?" mood-"+mood:"")+(c.atlas?" recruit-art":"")+(c.tier==="S"?" elite-card":"");node.setAttribute("aria-label",c.name+", power "+c.power+", attacks "+c.arrows.map(d=>dirName[d]).join(", ")+(owner==="player"?", academy controlled":owner==="enemy"?", vanguard controlled":"")+(mood?", "+mood:""));
 const p=document.createElement("div");p.className="portrait";
 artPosition(p,c,mood);
 const power=document.createElement("span");power.className="card-power";power.textContent=c.power;p.append(power);
 if(c.boss){node.classList.add("boss-card");if(c.armor)node.classList.add("armor-card");const badge=document.createElement("span");badge.className="ace-mark";badge.textContent="★";badge.setAttribute("aria-label","Boss");p.append(badge);}
 if(c.frozenDirection){node.classList.add("frozen-card");const ice=document.createElement("span");ice.className="freeze-mark";ice.textContent="❄";ice.title="Frozen "+dirName[c.frozenDirection]+" arrow";p.append(ice);node.setAttribute("aria-label",node.getAttribute("aria-label")+", frozen "+dirName[c.frozenDirection]+" arrow");}
 if(c.tier==="S"){const badge=document.createElement("span");badge.className="ace-mark";badge.textContent="S";badge.setAttribute("aria-label","S tier");p.append(badge);}
 const passive=G.passiveFor(c);
 if(passive){const mark=document.createElement("span"),inactive=owner==="enemy"||passive.kind==="aegis"&&c.passiveSpent;mark.className="passive-mark passive-"+passive.kind+(inactive?" inactive":"");mark.textContent=passive.symbol;mark.title=passive.name+" · "+(inactive?(owner==="enemy"?"Inactive while captured":"Spent this duel"):passive.short);mark.setAttribute("aria-hidden","true");p.append(mark);node.setAttribute("aria-label",node.getAttribute("aria-label")+", "+mark.title);}
 c.arrows.forEach(d=>{const a=document.createElement("span");a.className="dir dir-"+d;a.textContent=dirGlyph[d];a.setAttribute("aria-hidden","true");p.append(a);});
 const n=document.createElement("div");n.className="card-name";n.textContent=c.name;node.append(p,n);return node;
}
// Two real card faces turn over together in perspective. The hidden face
// is the former faction, the visible final face carries the new nameplate.
function flipNode(c,owner){
 const wrapper=document.createElement("div");wrapper.className="flip-wrapper";
 const inner=document.createElement("div");inner.className="flip-inner";
 const old=cardNode(c,owner==="player"?"enemy":"player","flip-old","field"),next=cardNode(c,owner,"flip-new","field");
 old.setAttribute("aria-hidden","true");wrapper.setAttribute("aria-label",next.getAttribute("aria-label"));inner.append(old,next);wrapper.append(inner);return wrapper;
}
function deployEffect(owner){
 const fx=document.createElement("div");fx.className="deploy-fx "+(owner==="player"?"mine":"enemy");fx.setAttribute("aria-hidden","true");return fx;
}
let dialogueTimer=null,currentField=null;
function clearDialogue(){
 clearTimeout(dialogueTimer);dialogueTimer=null;
 el("dialogueBubble").hidden=true;el("messageRow").classList.remove("talking");
}
function speak(card,kind){
 const line=B.line(profile,card,kind)||T.lineFor(card,kind);if(!line)return;
 clearDialogue();
 const bubble=el("dialogueBubble"),face=el("dialogueFace"),mood=kind==="captured"?"angry":kind==="deploy"?"determined":"happy";
 bubble.className="dialogue-bubble"+(kind==="captured"?" is-captured":"");
 face.className="dialogue-face mood-"+mood+(card.atlas?" recruit-art":"");artPosition(face,card,mood);
 el("dialogueName").textContent=card.name+":";
 el("dialogueText").textContent="“"+line+"”";
 bubble.hidden=false;el("messageRow").classList.add("talking");
 const token=epoch;
 dialogueTimer=setTimeout(()=>{if(token===epoch)clearDialogue();},1900);
}
function speakForMove(m){
 const d=T.combatLine(m.state.board,m.captured,m.owner,m.card,m.intercept?.success?m.intercept.card:null);
 if(d)speak(d.card,d.kind);
}
function applyField(field){
 currentField=field;document.body.dataset.field=field.id;
 document.body.style.setProperty("--field-image",'url("assets/'+field.asset+'")');
 document.body.style.setProperty("--field-color",field.color);
 el("fieldName").textContent=activeMission?("OP "+(activeMission.chapter+1)+"-"+(activeMission.index+1)+" · "+activeMission.name.toUpperCase()):field.name.toUpperCase();
}
function setMessage(t){lastMessage=t;msg.textContent=t;}
let boardRenderKey="",handRenderKey="";
function render(){
 if(homeOpen||!state)return;
 const sc=G.scores(state.board),clashing=state.pending.length>0,done=state.moves===12&&!clashing;el("pScore").textContent=sc.player;el("eScore").textContent=sc.enemy;el("pRemaining").textContent=state.player.length+" cards";el("eRemaining").textContent=state.enemy.length+" cards";el("progress").textContent=state.moves+" / 12 placed";
 el("goHome").disabled=saving||busy&&!done;
 renderBossStatus();
 el("collection").disabled=saving||busy&&!done;el("recruit").disabled=saving||busy&&!done;el("dossiers").disabled=saving||busy&&!done;el("campaign").disabled=saving||busy&&!done;el("resultCampaignMap").disabled=saving;el("newGame").disabled=saving||!saveStatus?.cloud||!!takeoverActive||!!pivotActive;el("help").disabled=!!takeoverActive||!!pivotActive;el("rematch").disabled=saving||!saveStatus?.cloud;
 const badge=el("turnBadge");badge.textContent=pivotActive?"PIVOT":takeoverActive?"TAKEOVER":interceptActive?"INTERCEPT":odActive?"OVERDRIVE":clashing?"CARD CLASH":done?"DUEL COMPLETE":state.turn==="player"?"YOUR TURN":"RIVAL TURN";badge.className="match-chip "+(pivotActive?"pivoting":takeoverActive?"taking-over":interceptActive?"intercepting":odActive||clashing?"clashing":done?"finished":state.turn==="enemy"?"enemy":"");
 el("roundInfo").textContent=pivotActive?"Rotary lock":pivotArmed?"Select card":takeoverActive?"Override":takeoverArmed?"Select target":interceptActive?"Incoming attack":odActive?"Timing strike":clashing?"Equal power":done?"Final result":state.moves===0?(state.turn==="player"?"You go first":"Rival goes first"):"Turn "+(state.moves+1)+" of 12";
 const found=state.player.find(c=>c.id===selected);
 const nextBoardKey=JSON.stringify([epoch,state.board,found,selected,busy,done,state.turn,state.moves,state.takeoverUsed,state.overdriveUsed,odArmed,takeoverArmed,pivotArmed,lastMove?.cell,lastMove?.captured,lastMove?.shielded,lastMove?.intercept,lastMove?.takeover,profile.campaign.equipped]);
 if(nextBoardKey!==boardRenderKey){boardRenderKey=nextBoardKey;
 board.replaceChildren();
 state.board.forEach((b,i)=>{
  const cell=document.createElement("button");cell.type="button";cell.className="cell";cell.setAttribute("aria-label","Row "+(Math.floor(i/4)+1)+", column "+(i%4+1));
  if(b){cell.classList.add("occupied");cell.disabled=true;const effect=(lastMove?.intercept?.success&&lastMove.intercept.target===i||lastMove?.shielded?.includes(i))?"protected":lastMove?.captured.includes(i)?"captured":lastMove?.cell===i?"played":"";const cn=effect==="captured"?flipNode(b.card,b.owner):cardNode(b.card,b.owner,effect,"field");cell.append(cn);if(effect==="played")cell.append(deployEffect(b.owner));if(effect==="protected"){const fx=document.createElement("div");fx.className="intercept-fx";fx.setAttribute("aria-hidden","true");cell.append(fx)}if(effect==="captured"){const fx=document.createElement("div");fx.className="impact-fx"+(lastMove?.takeover?" takeover-fx":"");fx.setAttribute("aria-hidden","true");for(let j=0;j<(lastMove?.takeover?12:8);j++){const spark=document.createElement("i");spark.className="impact-spark";spark.style.setProperty("--a",(j*(lastMove?.takeover?30:45)+12)+"deg");spark.style.setProperty("--delay",(j%3*12)+"ms");fx.append(spark)}cell.append(fx)}cell.setAttribute("aria-label",cn.getAttribute("aria-label")+", row "+(Math.floor(i/4)+1)+", column "+(i%4+1));
   if(takeoverArmed&&!busy&&G.takeoverEligible(state)&&b.owner==="enemy"){
    cell.disabled=false;cell.classList.add("takeover-ready");cell.setAttribute("aria-label","Target "+b.card.name+" for Hostile Takeover");
    cell.onclick=()=>showTakeover(i);
   }
  }
  else{const c=found;const boostable=!!c&&G.overdriveTarget(state.board,c,i,"player");const can=!busy&&!takeoverArmed&&!pivotArmed&&!done&&state.turn==="player"&&!!c&&(!odArmed||boostable);cell.disabled=!can;cell.classList.toggle("placeable",can);const plus=document.createElement("span");plus.className="plus";plus.textContent="+";cell.append(plus);if(can){const captures=c?G.captureTargets(state.board,c,i,"player").length:0,clashes=c?G.contestTargets(state.board,c,i,"player").length:0,armor=c?G.armorTargets(state.board,c,i,"player").length:0;if(odArmed){cell.classList.add("overdrive-ready");plus.className="flip-hint od-hint";plus.textContent="⚡ Boost";cell.setAttribute("aria-label",cell.getAttribute("aria-label")+", Overdrive eligible");}else if(captures||clashes||armor){cell.classList.add(captures?"capture-ready":clashes?"clash-ready":"armor-ready");if(clashes)cell.classList.add("has-clash");plus.className="flip-hint"+(clashes?" clash-hint":"");plus.textContent=[captures?captures+" flip"+(captures===1?"":"s"):"",clashes?clashes+" clash"+(clashes===1?"":"es"):"",armor?"Break armor":""].filter(Boolean).join(" · ");cell.setAttribute("aria-label",cell.getAttribute("aria-label")+(captures?", captures "+captures+" card"+(captures===1?"":"s"):"")+(clashes?", "+clashes+" tactical clash"+(clashes===1?"":"es"):"")+(armor?", breaks boss armor":""));}cell.addEventListener("click",()=>playAt(i));cell.addEventListener("pointerenter",()=>{if(odArmed)msg.textContent="Overdrive eligible • timing determines your bonus.";else if(captures||clashes||armor)msg.textContent="This placement: "+[captures?captures+" guaranteed flip"+(captures===1?"":"s"):"",clashes?clashes+" tactical clash"+(clashes===1?"":"es"):"",armor?"breaks armor without capturing":""].filter(Boolean).join(", ")+". "});cell.addEventListener("pointerleave",()=>msg.textContent=lastMessage);}}
  board.append(cell);
 });}
 el("handCount").textContent=state.player.length;
 const odButton=el("overdrive");
 const eligible=!state.overdriveUsed&&state.player.some(c=>state.board.some((b,i)=>!b&&G.overdriveTarget(state.board,c,i)));
 odButton.disabled=busy||done||state.turn!=="player"||state.overdriveUsed||(!eligible&&!odArmed);
 odButton.classList.toggle("armed",odArmed);odButton.setAttribute("aria-pressed",odArmed?"true":"false");odButton.textContent=state.overdriveUsed?"⚡ Used":odArmed?"⚡ Armed":"⚡ Overdrive";
 const pivotButton=el("pivot"),pivotReady=G.pivotEligible(state);
 pivotButton.disabled=busy||done||!pivotReady;
 pivotButton.classList.toggle("armed",pivotArmed);pivotButton.setAttribute("aria-pressed",String(pivotArmed));
 pivotButton.textContent=state.pivotUsed?"↻ Used":pivotArmed?"↻ Armed":"↻ Pivot";
 pivotButton.title=state.pivotUsed?"Tactical Pivot spent":pivotArmed?"Choose a hand card or tap to disarm":pivotReady?"Rotate a hand card by solving the rotary lock":"Only available on your turn with a rotatable card";
 const takeoverButton=el("takeover"),takeoverReady=G.takeoverEligible(state);
 takeoverButton.disabled=busy||done||!takeoverReady;
 takeoverButton.classList.toggle("available",takeoverReady&&!busy);
 takeoverButton.classList.toggle("armed",takeoverArmed);
 takeoverButton.classList.toggle("spent",!!state.takeoverUsed);
 takeoverButton.setAttribute("aria-pressed",String(takeoverArmed));
 takeoverButton.textContent=state.takeoverUsed?"◎ Used":takeoverArmed?"◎ Armed":"◎ Takeover";
 takeoverButton.title=state.takeoverUsed?"Hostile Takeover spent":takeoverArmed?"Cancel target selection":takeoverReady?"Arm Hostile Takeover — choose an enemy card":"Available when Vanguard leads by 2 or more, on your turn";
 odButton.title=state.overdriveUsed?"Overdrive has been used":!eligible?"No eligible attack yet":odArmed?"Tap to disarm":"Arm one timing strike";
 el("selectedInfo").textContent=pivotActive?"Rotary lock":pivotArmed?"Pick a card":takeoverActive?"Override":takeoverArmed?"Tap any red card":interceptActive?"Incoming attack":odActive?"Timing strike":odArmed?(found?(state.board.some((b,i)=>!b&&G.overdriveTarget(state.board,found,i))?"Choose gold tile":"Try another card"):"Select a card"):found?found.name+" · "+found.power+" "+found.arrows.map(d=>dirGlyph[d]).join("")+(found.frozenDirection?" · "+dirGlyph[found.frozenDirection]+" frozen":""):clashing?"Clash pending":done?"Duel complete":busy?"Rival thinking":"Tap a card";
 const nextHandKey=JSON.stringify([epoch,state.player,selected,busy,done,state.turn,takeoverArmed,pivotArmed,state.pivotUsed,profile.campaign.equipped]);
 if(nextHandKey===handRenderKey)return;handRenderKey=nextHandKey;hand.replaceChildren();
 if(!state.player.length){const e=document.createElement("div");e.className="empty-hand";e.textContent="All academy cards deployed.";hand.append(e)}
 for(const c of state.player){const button=document.createElement("button");button.type="button";button.className="hand-button"+(selected===c.id?" selected":"")+(pivotArmed&&G.pivotEligible(state,c.id)?" pivot-ready":"");button.setAttribute("aria-pressed",selected===c.id?"true":"false");button.disabled=busy||takeoverArmed||done||state.turn!=="player"||(pivotArmed&&!G.pivotEligible(state,c.id));button.append(cardNode(c,"player"));button.setAttribute("aria-label","Select "+c.name+", power "+c.power+", attacks "+c.arrows.map(d=>dirName[d]).join(", ")+(c.frozenDirection?", "+dirName[c.frozenDirection]+" arrow frozen until next deployment":"")+(G.passiveFor(c)?", "+G.passiveFor(c).name+": "+G.passiveFor(c).short:""));button.onclick=()=>{clearDialogue();if(pivotArmed&&G.pivotEligible(state,c.id)){selected=c.id;showPivot(c);return;}selected=selected===c.id?null:c.id;S.play(selected?"select":"deselect");lastMove=null;setMessage(odArmed?(selected?"Choose a gold tile to attempt Overdrive.":"Choose a card for Overdrive."):(selected?(G.passiveFor(c)?G.passiveFor(c).name+" · "+G.passiveFor(c).short+". Tap a tile.":"Tap an empty square to deploy "+c.name+"."):"Choose a card, then tap an empty space."));render()};hand.append(button)}
}
const teamName=owner=>owner==="player"?"Academy":"Vanguard";
function later(ms,fn){clearTimeout(clashTimer);const token=epoch;clashTimer=setTimeout(()=>{if(token===epoch)fn()},ms)}
function playAt(i){if(busy||takeoverArmed||pivotArmed||state.turn!=="player"||selected===null)return;if(odArmed){const card=state.player.find(c=>c.id===selected);if(card&&G.overdriveTarget(state.board,card,i))showOverdrive(card,i);return;}const m=G.move(state,selected,i);if(m)acceptMove(m);}
el("overdrive").onclick=()=>{if(el("overdrive").disabled)return;clearDialogue();takeoverArmed=false;pivotArmed=false;odArmed=!odArmed;S.play(odArmed?"arm":"deselect");setMessage(odArmed?"Overdrive armed • choose a card and a gold tile.":"Overdrive disarmed. Choose a placement.");render();};
function showOverdrive(card,cell){
 clearDialogue();busy=true;odArmed=false;odActive={cardId:card.id,cell,stopped:false};odAngle=160+Math.random()*160;
 const panel=el("overdrivePanel"),needle=el("odNeedle"),button=el("stopOverdrive"),dial=panel.querySelector(".od-dial");
 dial.classList.remove("good","perfect","miss");el("odCardName").textContent=card.name+" • base power "+card.power;
 el("odDialLabel").textContent="STOP";el("odDialSub").textContent="ON TARGET";el("odStatus").textContent="Tap when the pointer reaches gold or green.";
 button.disabled=false;button.textContent="Stop!";needle.style.transform="rotate("+odAngle+"deg)";
 setMessage("Overdrive • time your strike!");render();panel.hidden=false;S.play("charge");button.focus({preventScroll:true});
 const start=performance.now(),initial=odAngle,period=window.matchMedia("(prefers-reduced-motion: reduce)").matches?2500:1750;
 function frame(now){if(!odActive||odActive.stopped)return;odAngle=(initial+(now-start)*360/period)%360;needle.style.transform="rotate("+odAngle+"deg)";odFrame=requestAnimationFrame(frame);}
 odFrame=requestAnimationFrame(frame);
}
function stopOverdrive(){
 if(!odActive||odActive.stopped)return;
 odActive.stopped=true;cancelAnimationFrame(odFrame);
 const bonus=G.overdriveResult(odAngle);if(bonus>0)matchSkill=true;S.stopAll();S.play(bonus===2?"perfect":bonus===1?"good":"miss");const button=el("stopOverdrive"),panel=el("overdrivePanel"),dial=panel.querySelector(".od-dial");
 dial.classList.add(bonus===2?"perfect":bonus===1?"good":"miss");el("odDialLabel").textContent=bonus===2?"PERFECT":bonus===1?"GOOD":"MISS";el("odDialSub").textContent="+"+bonus+" POWER";
 el("odStatus").textContent=bonus===2?"Perfect strike! +2 attack power.":bonus===1?"Good timing! +1 attack power.":"Missed! No bonus this time.";
 button.disabled=true;button.textContent=bonus?"+"+bonus+" power":"No bonus";
 const action=odActive;
 later(800,()=>{if(odActive!==action)return;panel.hidden=true;odActive=null;const m=G.move(state,action.cardId,action.cell,bonus);if(m)acceptMove(m);else{busy=false;render();}});
}
el("stopOverdrive").onclick=stopOverdrive;
// Hostile Takeover is a free, one-shot comeback action on the player's
// turn. Arming or cancelling costs nothing; choosing a red card commits it.
el("takeover").onclick=()=>{
 if(busy||!G.takeoverEligible(state))return;
 clearDialogue();odArmed=false;pivotArmed=false;selected=null;lastMove=null;
 takeoverArmed=!takeoverArmed;S.play(takeoverArmed?"takeoverArm":"deselect");
 setMessage(takeoverArmed?"Takeover armed • tap any highlighted red card.":"Takeover cancelled. Choose a card to deploy.");render();
};
function showTakeover(cell){
 if(!takeoverArmed||busy||!G.takeoverEligible(state)||state.board[cell]?.owner!=="enemy")return;
 clearDialogue();takeoverArmed=false;busy=true;selected=null;lastMove=null;
 const attempt={cell,stage:0,phase:"ready",start:0,slow:window.matchMedia("(prefers-reduced-motion: reduce)").matches};
 takeoverActive=attempt;
 el("takeoverPanel").classList.remove("aligned","locked","failed","success","countdown");
 el("takeoverTarget").textContent="Target: "+state.board[cell].card.name;
 for(const step of el("takeoverSteps").children)step.className="";
 setMessage("Hostile Takeover • lock all three rings!");
 render();el("takeoverPanel").hidden=false;S.play("takeoverArm");
 prepareTakeoverStage(attempt,0);
}
function prepareTakeoverStage(attempt,delay){
 if(takeoverActive!==attempt)return;
 const panel=el("takeoverPanel"),tap=el("takeoverTap"),stage=attempt.stage;
 attempt.phase="ready";panel.classList.remove("aligned","locked","countdown");
 el("takeoverSignal").textContent="READY";el("takeoverRound").textContent=(stage+1)+" / 3";
 el("takeoverRing").setAttribute("r","98");
 el("takeoverBand").setAttribute("stroke-width",String(G.TAKEOVER_STAGES[stage].tolerance*2));
 [...el("takeoverSteps").children].forEach((step,i)=>step.className=i<stage?"done":i===stage?"current":"");
 el("takeoverStatus").textContent="Tap when the moving ring overlaps the target.";
 tap.disabled=true;
 const beginRing=()=>{
  if(takeoverActive!==attempt||attempt.phase!=="ready")return;
  panel.classList.remove("countdown");
  el("takeoverStatus").textContent="Tap when the moving ring overlaps the target.";
  attempt.phase="running";attempt.start=performance.now();
  el("takeoverSignal").textContent="TAP";tap.disabled=false;
  tap.focus({preventScroll:true});S.play("takeoverSweep",0,stage);
  function frame(now){
   if(takeoverActive!==attempt||attempt.phase!=="running")return;
   const timing=G.takeoverTiming(stage,Math.max(0,now-attempt.start),attempt.slow);
   if(!timing)return;
   el("takeoverRing").setAttribute("r",String(timing.radius));
   panel.classList.toggle("aligned",timing.hit);
   if(timing.late){finishTakeover(attempt,false,"Too late!");return;}
   takeoverFrame=requestAnimationFrame(frame);
  }
  takeoverFrame=requestAnimationFrame(frame);
 };
 if(stage===0){
  // The first ring starts only after three full seconds of preparation;
  // taps during the countdown are ignored, not counted as misses.
  panel.classList.add("countdown");
  const countDown=n=>{
   if(takeoverActive!==attempt||attempt.phase!=="ready")return;
   if(n===0){beginRing();return;}
   el("takeoverSignal").textContent=String(n);
   el("takeoverStatus").textContent="Get ready — tap when the ring turns green.";
   S.play("takeoverCountdown",0,3-n);
   later(1000,()=>countDown(n-1));
  };
  countDown(3);
 }else later(delay,beginRing);
}
el("takeoverTap").onclick=()=>{
 const attempt=takeoverActive;
 if(!attempt||attempt.phase!=="running")return;
 const timing=G.takeoverTiming(attempt.stage,performance.now()-attempt.start,attempt.slow);
 if(!timing?.hit){finishTakeover(attempt,false,timing?.late?"Too late!":"Too early!");return;}
 cancelAnimationFrame(takeoverFrame);
 attempt.phase="locked";el("takeoverTap").disabled=true;
 el("takeoverPanel").classList.remove("aligned");el("takeoverPanel").classList.add("locked");
 el("takeoverRing").setAttribute("r",String(G.TAKEOVER_TARGET));
 el("takeoverSignal").textContent="LOCKED";
 el("takeoverSteps").children[attempt.stage].className="done";
 S.play("takeoverLock",0,attempt.stage);
 if(attempt.stage===G.TAKEOVER_STAGES.length-1){finishTakeover(attempt,true);return;}
 attempt.stage++;el("takeoverStatus").textContent="Target lock acquired.";
 later(280,()=>prepareTakeoverStage(attempt,120));
};
function finishTakeover(attempt,success,reason=""){
 if(takeoverActive!==attempt||attempt.phase==="result")return;
 attempt.phase="result";cancelAnimationFrame(takeoverFrame);clearTimeout(clashTimer);
 const outcome=G.resolveTakeover(state,attempt.cell,success);
 if(!outcome){takeoverActive=null;busy=false;el("takeoverPanel").hidden=true;render();return;}
 state=outcome.state;if(success)matchSkill=true;
 const panel=el("takeoverPanel");panel.classList.remove("aligned","locked");
 panel.classList.add(success?"success":"failed");
 el("takeoverTap").disabled=true;el("takeoverSignal").textContent=success?"SUCCESS":"MISSED";
 if(!success)el("takeoverSteps").children[attempt.stage].className="failed";
 el("takeoverStatus").textContent=success?outcome.card.name+" is now under Academy control.":reason+" Takeover spent.";
 S.play(success?"takeoverSuccess":"takeoverMiss");
 later(720,()=>{
  if(takeoverActive!==attempt)return;
  panel.hidden=true;takeoverActive=null;lastMove=outcome;
  setMessage(success?outcome.card.name+" captured! • Your normal placement is next.":"Takeover failed. • Your normal placement is next.");
  if(success){
   S.play("takeoverImpact");S.captureBatch(state.board,outcome.captured,"player",.12);
   const speech=T.combatLine(state.board,outcome.captured,"player",null,null,false);if(speech)speak(speech.card,speech.kind);
   render();later(700,()=>{lastMove=null;busy=false;render();});
  }else{lastMove=null;busy=false;render();}
 });
}
// A genuinely touch-driven QTE. Each ring can be dragged from any point
// along its circumference; pointer capture keeps the drag stable on mobile.
const pivotSvg=el("pivotSvg");
const pivotRings=G.PIVOT_RINGS.map((_,i)=>el("pivotRing"+i));
function resetPivot(){
 clearTimeout(pivotReadyTimer);cancelAnimationFrame(pivotFrame);pivotReadyTimer=null;pivotFrame=0;
 releasePivotDrag(pivotActive);
 pivotArmed=false;pivotActive=null;el("pivotPanel").hidden=true;
}
el("pivot").onclick=()=>{
 if(el("pivot").disabled||!G.pivotEligible(state))return;
 clearDialogue();odArmed=false;takeoverArmed=false;lastMove=null;
 if(pivotArmed){pivotArmed=false;setMessage("Pivot disarmed. Choose a card to deploy.");render();return;}
 const card=state.player.find(c=>c.id===selected);
 if(card&&G.pivotEligible(state,card.id)){showPivot(card);return;}
 pivotArmed=true;selected=null;S.play("arm");setMessage("Pivot armed • choose a rotatable card in your hand.");render();
};
function paintPivot(attempt){
 for(let i=0;i<attempt.angles.length;i++){
  el("pivotRotor"+i).setAttribute("transform","rotate("+attempt.angles[i]+" 130 130)");
  pivotRings[i].classList.toggle("locked",attempt.locked[i]);pivotRings[i].setAttribute("aria-valuenow",String(Math.floor(attempt.angles[i])));
  pivotRings[i].setAttribute("aria-disabled",String(attempt.locked[i]||attempt.phase!=="running"));
  el("pivotSteps").children[i].className=attempt.locked[i]?"done":"";
 }
 if(attempt.phase==="running")el("pivotCoreText").textContent=attempt.locked.filter(Boolean).length+"/3";
}
function showPivot(card){
 if(busy||!G.pivotEligible(state,card.id))return;
 clearDialogue();pivotArmed=false;odArmed=false;takeoverArmed=false;busy=true;selected=card.id;lastMove=null;
 const attempt={cardId:card.id,phase:"ready",angles:G.pivotStartAngles(),locked:[false,false,false],drag:null,deadline:0};
 pivotActive=attempt;const panel=el("pivotPanel");panel.classList.remove("success","failed","urgent");
 el("pivotChoice").hidden=true;el("pivotTitle").textContent="Rotary lock";el("pivotCardName").textContent=card.name+" · "+card.arrows.map(d=>dirGlyph[d]).join(" ");
 el("pivotCoreText").textContent="2";el("pivotClock").textContent="6.00s";el("pivotStatus").textContent="Get ready. Drag each ring to its green alignment mark.";
 setMessage("Tactical Pivot • align all three rings!");paintPivot(attempt);render();panel.hidden=false;S.play("takeoverCountdown",0,1);
 pivotReadyTimer=setTimeout(()=>{
  if(pivotActive!==attempt||attempt.phase!=="ready")return;
  el("pivotCoreText").textContent="1";S.play("takeoverCountdown",0,2);
  pivotReadyTimer=setTimeout(()=>{
   if(pivotActive!==attempt||attempt.phase!=="ready")return;
   attempt.phase="running";attempt.deadline=performance.now()+G.PIVOT_TIME;paintPivot(attempt);
   el("pivotStatus").textContent="Drag all three colored markers into their green targets.";
   S.play("charge");
   function frame(now){
    if(pivotActive!==attempt||attempt.phase!=="running")return;
    const remaining=Math.max(0,attempt.deadline-now);
    el("pivotClock").textContent=(remaining/1000).toFixed(2)+"s";panel.classList.toggle("urgent",remaining<2000);
    if(remaining<=0){completePivot(attempt,null);return;}
    pivotFrame=requestAnimationFrame(frame);
   }
   pivotFrame=requestAnimationFrame(frame);
  },1000);
 },1000);
}
function pivotPoint(e){
 const r=pivotSvg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*260-130,y=(e.clientY-r.top)/r.height*260-130;
 return {radius:Math.hypot(x,y),angle:(Math.atan2(x,-y)*180/Math.PI+360)%360};
}
function timedPivot(attempt){if(!attempt||attempt.phase!=="running")return false;if(performance.now()>=attempt.deadline){completePivot(attempt,null);return false;}return true;}
function releasePivotDrag(attempt){
 if(!attempt?.drag)return;
 const id=attempt.drag.id;attempt.drag=null;
 if(pivotSvg.hasPointerCapture?.(id))pivotSvg.releasePointerCapture(id);
}
function turnPivotRing(attempt,index,delta){
 if(!timedPivot(attempt)||attempt.locked[index])return;
 const next=G.pivotRotate(index,attempt.angles[index],delta);if(!next)return;
 attempt.angles[index]=next.angle;
 if(next.locked){
  attempt.locked[index]=true;releasePivotDrag(attempt);S.play("takeoverLock",0,attempt.locked.filter(Boolean).length-1);
 }
 paintPivot(attempt);
 if(attempt.locked.every(Boolean))choosePivotDirection(attempt);
}
pivotSvg.addEventListener("pointerdown",e=>{
 const a=pivotActive;if(!timedPivot(a)||a.drag)return;
 const point=pivotPoint(e),index=G.pivotRingAt(point.radius);
 if(index<0||a.locked[index])return;
 e.preventDefault();a.drag={id:e.pointerId,index,angle:point.angle};
 try{pivotSvg.setPointerCapture(e.pointerId);}catch{}
});
pivotSvg.addEventListener("pointermove",e=>{
 const a=pivotActive;if(!a?.drag||a.drag.id!==e.pointerId||!timedPivot(a))return;
 const p=pivotPoint(e),d=a.drag;if(p.radius<15)return;
 e.preventDefault();const delta=G.pivotDelta(d.angle,p.angle);d.angle=p.angle;turnPivotRing(a,d.index,delta);
});
for(const event of ["pointerup","pointercancel","lostpointercapture"])pivotSvg.addEventListener(event,e=>{
 const a=pivotActive;if(a?.drag?.id===e.pointerId)releasePivotDrag(a);
});
pivotRings.forEach((ring,index)=>ring.addEventListener("keydown",e=>{
 if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;
 const a=pivotActive;if(!timedPivot(a))return;e.preventDefault();
 turnPivotRing(a,index,["ArrowLeft","ArrowDown"].includes(e.key)?-15:15);
}));
function choosePivotDirection(attempt){
 if(pivotActive!==attempt||attempt.phase!=="running")return;
 attempt.phase="choice";releasePivotDrag(attempt);cancelAnimationFrame(pivotFrame);const panel=el("pivotPanel");panel.classList.remove("urgent");panel.classList.add("success");paintPivot(attempt);
 const card=state.player.find(c=>c.id===attempt.cardId);
 if(!card){completePivot(attempt,null);return;}
 el("pivotTitle").textContent="Alignment complete";el("pivotCoreText").textContent="LOCKED";el("pivotStatus").textContent="Choose which way to rotate "+card.name+"'s attack arrows.";
 el("pivotLeftArrows").textContent=G.rotateCard(card,-1).arrows.map(d=>dirGlyph[d]).join(" ")||"Frozen";
 el("pivotRightArrows").textContent=G.rotateCard(card,1).arrows.map(d=>dirGlyph[d]).join(" ")||"Frozen";
 el("pivotChoice").hidden=false;S.play("takeoverSuccess");el("pivotLeft").focus({preventScroll:true});
}
el("pivotLeft").onclick=()=>{if(pivotActive?.phase==="choice")completePivot(pivotActive,-1);};
el("pivotRight").onclick=()=>{if(pivotActive?.phase==="choice")completePivot(pivotActive,1);};
function completePivot(attempt,direction){
 if(pivotActive!==attempt||attempt.phase==="result")return;
 attempt.phase="result";releasePivotDrag(attempt);clearTimeout(pivotReadyTimer);cancelAnimationFrame(pivotFrame);const panel=el("pivotPanel");panel.classList.remove("urgent");el("pivotChoice").hidden=true;
 const outcome=G.resolvePivot(state,attempt.cardId,direction);
 if(!outcome){resetPivot();busy=false;render();return;}
 state=outcome.state;selected=outcome.card.id;
 if(outcome.success){
  matchSkill=true;el("pivotTitle").textContent="Pivot successful";el("pivotCoreText").textContent="90°";el("pivotStatus").textContent=outcome.card.name+" rotated "+(direction===-1?"left":"right")+" • "+outcome.card.arrows.map(d=>dirGlyph[d]).join(" ");S.play("takeoverLock",0,2);
 }else{
  panel.classList.add("failed");el("pivotTitle").textContent="Alignment missed";el("pivotCoreText").textContent="MISS";el("pivotClock").textContent="0.00s";el("pivotStatus").textContent="Pivot spent. Your normal placement is still available.";S.play("takeoverMiss");
 }
 setMessage(outcome.success?outcome.card.name+"'s attack arrows rotated. Choose a placement.":"Pivot missed • choose a normal placement.");
 later(600,()=>{if(pivotActive!==attempt)return;resetPivot();busy=false;render();});
}
function scheduleEnemy(){const token=epoch;clearTimeout(aiTimer);aiTimer=setTimeout(()=>{if(token!==epoch||state.turn!=="enemy"||state.pending.length||interceptActive)return;const m=G.chooseEnemy(state);if(!m)return;announceBoss(m,()=>{const counter=m.bossEvent?.id==="counter";const target=counter?m.bossEvent.target:G.interceptTarget(state,m);if(target!==null)showIntercept(m,target,counter);else acceptMove(m);});},620)}
// Wait for a red-to-green cue. A tap during the wait or after the reaction
// window spends the attempt and lets the original move resolve normally.
function showIntercept(move,target,boss=false){
 clearDialogue();busy=true;lastMove=null;selected=null;
 const panel=el("interceptPanel"),button=el("interceptTap"),card=state.board[target].card;
 const attempt={move,target,boss,phase:"wait",deadline:0};interceptActive=attempt;
 panel.classList.remove("go","saved","failed");button.disabled=false;
 el("interceptTitle").textContent=boss?"Counterattack Intercept":"Emergency Intercept";
 el("interceptThreat").textContent=boss?"Admiral Eclipse targets "+card.name+".":move.card.name+" is attacking "+card.name+".";
 el("interceptInstruction").textContent="Wait for green. Tap as soon as it lights up!";
 el("interceptSignal").textContent="WAIT";el("interceptHint").textContent="DON’T TAP YET";
 el("interceptNote").textContent=boss?"Boss reaction — regular Intercept is not spent.":"One chance to save "+card.name+".";
 setMessage("Incoming attack • emergency intercept!");render();panel.hidden=false;S.play("interceptAlert");button.focus({preventScroll:true});
 later(1050+Math.random()*1250,()=>{
  if(interceptActive!==attempt||attempt.phase!=="wait")return;
  attempt.phase="go";panel.classList.add("go");el("interceptSignal").textContent="TAP!";el("interceptHint").textContent="INTERCEPT NOW";el("interceptInstruction").textContent="Green! Tap now!";
  attempt.deadline=performance.now()+780;S.play("interceptGo");
  later(780,()=>finishIntercept("late"));
 });
}
function finishIntercept(reason){
 const attempt=interceptActive;if(!attempt||attempt.phase==="result")return;
 const success=reason==="tap"&&attempt.phase==="go"&&performance.now()<=attempt.deadline;
 const tooEarly=reason==="tap"&&attempt.phase==="wait";
 const m=G.resolveIntercept(state,attempt.move,success,attempt.boss);if(!m)return;if(success)matchSkill=true;
 attempt.phase="result";S.stopAll();S.play(success?"shield":"interceptFail");const panel=el("interceptPanel"),button=el("interceptTap");
 panel.classList.remove("go");panel.classList.add(success?"saved":"failed");button.disabled=true;
 el("interceptSignal").textContent=success?"BLOCKED!":tooEarly?"TOO EARLY":"TOO LATE";el("interceptHint").textContent=success?"CARD SAVED":"ATTACK INCOMING";
 el("interceptInstruction").textContent=success?"Intercept successful!":tooEarly?"Tapped before green.":"Missed the reaction window.";
 el("interceptNote").textContent=m.intercept.card.name+(success?" stays on your side.":" is captured.");
 later(850,()=>{if(interceptActive!==attempt)return;panel.hidden=true;interceptActive=null;acceptMove(m);});
}
el("interceptTap").onclick=()=>finishIntercept("tap");
// A visual-only bolt, played exactly once for a meaningful passive event.
// The overlay never captures input and does not affect the game's timing.
let passiveFx=null,passiveFxTimer=0;
function clearPassiveStrike(){clearTimeout(passiveFxTimer);passiveFx?.remove();passiveFx=null;}
function playPassiveStrike(m){
 const events=m.passiveEvents||[];if(!events.length)return;
 clearPassiveStrike();S.play("passiveStrike",.02);
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const field=board.closest(".battlefield"),event=events.find(e=>e.kind==="aegis")||events[0],target=board.children[event.cell];
 if(!field||!target)return;
 const rect=field.getBoundingClientRect(),hit=target.getBoundingClientRect(),w=rect.width,h=rect.height;if(w<1||h<1)return;
 const canvas=document.createElement("canvas"),dpr=Math.min(1.5,window.devicePixelRatio||1);
 canvas.className="passive-strike-fx";canvas.setAttribute("aria-hidden","true");canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 const ctx=canvas.getContext("2d");if(!ctx)return;ctx.scale(dpr,dpr);
 const end={x:hit.left-rect.left+hit.width*.5,y:hit.top-rect.top+hit.height*.48};
 // Start opposite the activating card, making the streak travel across the field.
 const start={x:end.x<w/2?w-1:1,y:end.y<h*.43?h-2:2};
 const color=event.card.id==="a29"?"#60ffd0":event.card.id==="a30"?"#ff3baf":event.kind==="aegis"?"#f3d27f":event.kind==="flanker"?"#b992ff":"#6bd9ff";
 const core=event.kind==="aegis"?"#fff9d5":"#e9fbff";
 let seed=17+event.cell*31+m.state.moves*101;
 const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 function zigzag(a,b,segments,spread){
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len,pts=[a];
  for(let i=1;i<segments;i++){const t=i/segments,jitter=(rand()-.5)*2*spread*(.45+Math.sin(Math.PI*t)*.55);pts.push({x:a.x+dx*t+nx*jitter,y:a.y+dy*t+ny*jitter});}
  pts.push(b);return pts;
 }
 function stroke(points,ink,width,blur=0,opacity=1){
  ctx.save();ctx.globalAlpha=opacity;ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";ctx.shadowColor=ink;ctx.shadowBlur=blur;ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();ctx.restore();
 }
 const pts=zigzag(start,end,12,Math.min(w,h)*.075);
 stroke(pts,color,9,18,.23);stroke(pts,color,4,10,.9);stroke(pts,core,1.8,3,1);
 for(const i of [3,6,9]){
  const p=pts[i],direction=i===6?-1:1,b={x:p.x+(rand()-.5)*w*.43,y:p.y+direction*h*.15};
  const branch=zigzag(p,b,5,Math.min(w,h)*.028);stroke(branch,color,2,8,.68);stroke(branch,core,.75,2,.78);
 }
 // Bright, localized impact ring and short sparks; no full-screen flash.
 ctx.save();ctx.shadowColor=color;ctx.shadowBlur=11;ctx.strokeStyle=color;ctx.lineWidth=2;ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(end.x,end.y,Math.min(hit.width,hit.height)*.24,0,Math.PI*2);ctx.stroke();ctx.restore();
 for(let i=0;i<7;i++){const a=i*Math.PI*2/7+rand()*.3,r=12+rand()*12;stroke([{x:end.x+Math.cos(a)*r,y:end.y+Math.sin(a)*r},{x:end.x+Math.cos(a)*(r+9+rand()*11),y:end.y+Math.sin(a)*(r+9)}],core,1.5,5,.8);}
 field.append(canvas);passiveFx=canvas;
 passiveFxTimer=setTimeout(()=>{if(passiveFx===canvas)clearPassiveStrike();},440);
}
function moveMessage(m){const events=[...new Map((m.passiveEvents||[]).map(e=>[e.card.id+e.kind,e])).values()];const passiveText=events.map(e=>e.kind==="aegis"?e.card.name+" blocked a flip!":e.card.name+" · "+G.passiveFor(e.card).name+" +"+e.bonus).join(" • ");return (passiveText?passiveText+" • ":"")+(m.bossEvent?C.intel.find(x=>x.id===m.bossEvent.id)?.name+" • ":"")+(m.intercept?(m.intercept.success?m.intercept.card.name+" protected! • ":"Intercept missed • "):"")+(m.overdrive!==null&&m.overdrive!==undefined?(m.overdrive?"Overdrive +"+m.overdrive+" • ":"Overdrive missed • "):"")+m.card.name+" deployed"+(m.captured.length?" • captured "+m.captured.length+"!":".")+(m.contested.length?" Equal power!":state.moves===12?"":state.turn==="enemy"?" Rival thinking…":" Your turn.");}
function acceptMove(m){if(m.bossEvent&&!m.bossWarned){announceBoss(m,()=>acceptMove(m));return;}matchRecords=P.trackMove(matchRecords,m.state.board,m.captured,m.owner,m.card);state=m.state;S.play(m.owner==="player"?"deploy":"enemyDeploy");S.captureBatch(m.state.board,m.captured,m.owner);if(m.shielded?.length)S.play("shield");lastMove=m;selected=null;busy=state.pending.length>0||state.turn==="enemy"||state.moves===12;setMessage(moveMessage(m));render();playPassiveStrike(m);if(!m.passiveEvents?.length)speakForMove(m);if(state.pending.length)later(m.captured.length||m.intercept?.success?650:390,showClash);else if(state.moves===12)later(650,finish);else if(state.turn==="enemy")scheduleEnemy();}
const rpsButtons=Array.from(el("rpsChoicePanel").querySelectorAll("button"));
const rpsLabel=choice=>choice[0].toUpperCase()+choice.slice(1);
function rpsIcon(choice){
 const icon=document.createElement("span");icon.className="rps-icon rps-"+choice;icon.setAttribute("aria-hidden","true");icon.append(document.createElement("i"),document.createElement("i"));return icon;
}
function rpsToken(owner,choice){
 const title=el(owner==="player"?"rpsPlayerName":"rpsEnemyName"),icon=el(owner==="player"?"rpsPlayerIcon":"rpsEnemyIcon");
 title.textContent=choice==="sealed"?"Locked":rpsLabel(choice);icon.replaceChildren(rpsIcon(choice));
}
function newClashRound(retry=false){
 // The rival commits before the player is able to make a choice.
 clashRound={enemy:G.rpsChoice(),locked:false};
 el("rpsChoicePanel").hidden=false;el("rpsReveal").hidden=true;el("rpsReveal").classList.remove("revealed","rps-tie");
 el("rpsPlayer").classList.remove("rps-won","rps-lost");el("rpsEnemy").classList.remove("rps-won","rps-lost");
 for(const b of rpsButtons)b.disabled=false;
 el("clashStatus").textContent=retry?"Still tied. Choose again.":"Choose your move. Vanguard has locked in.";
 rpsButtons[0].focus({preventScroll:true});
}
function showClash(){
 const c=state.pending[0];if(!c)return;clearDialogue();busy=true;
 const panel=el("clashPanel");
 el("clashAttacker").className="clash-side "+c.owner;el("clashDefender").className="clash-side "+c.defenderOwner;
 el("clashAttackerName").textContent=c.attacker.name;el("clashDefenderName").textContent=c.defender.name;
 const attackParts=[c.attacker.power,...(c.flanking?[2]:[]),...(c.attackBonus?[c.attackBonus]:[]),...(c.boost?[c.boost]:[])];
 el("clashAttack").textContent=attackParts.length>3?c.power:attackParts.join("+");el("clashAttack").title=attackParts.join(" + ")+" = "+c.power;el("clashDefense").textContent=c.defenseBonus?c.defender.power+"+"+c.defenseBonus:c.defender.power;
 panel.hidden=false;newClashRound();S.play("clash");
}
function chooseClashMove(choice){
 const round=clashRound;
 if(!round||round.locked||!G.RPS_CHOICES.includes(choice)||!state.pending.length||el("clashPanel").hidden)return;
 round.locked=true;for(const b of rpsButtons)b.disabled=true;
 el("rpsChoicePanel").hidden=true;el("rpsReveal").hidden=false;rpsToken("player","sealed");rpsToken("enemy","sealed");
 el("clashStatus").textContent="Choices locked…";S.play("rpsLock");
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 later(reduced?70:420,()=>{
  if(clashRound!==round)return;
  const winner=G.rpsWinner(choice,round.enemy);
  // Reveal both symbols in a single render so neither side sees an early tell.
  rpsToken("player",choice);rpsToken("enemy",round.enemy);el("rpsReveal").classList.add("revealed");
  if(winner==="tie"){
   el("rpsReveal").classList.add("rps-tie");el("clashStatus").textContent="Double "+rpsLabel(choice)+"! Another round.";S.play("rpsTie");
   later(reduced?400:760,()=>{if(clashRound===round)newClashRound(true);});return;
  }
  el(winner==="player"?"rpsPlayer":"rpsEnemy").classList.add("rps-won");el(winner==="player"?"rpsEnemy":"rpsPlayer").classList.add("rps-lost");
  S.play(winner==="player"?"rpsWin":"rpsLose");
  const resolved=G.resolveClash(state,winner);if(!resolved)return;
  matchRecords=P.trackMove(matchRecords,resolved.state.board,resolved.captured,resolved.clash.owner,resolved.clash.attacker,false);state=resolved.state;
  const won=teamName(winner),name=resolved.clash.defender.name,flip=resolved.captured.length>0;
  el("clashStatus").textContent=won+" wins! "+name+(flip?" changes sides.":" holds position.");
  later(reduced?480:900,()=>{
   if(clashRound!==round)return;
   el("clashPanel").hidden=true;clashRound=null;lastMove={cell:-1,captured:resolved.captured};
   S.captureBatch(resolved.state.board,resolved.captured,resolved.clash.owner,0);setMessage(won+" won the clash • "+name+(flip?" flipped!":" held position."));busy=true;render();
   const speech=T.combatLine(resolved.state.board,resolved.captured,resolved.clash.owner,resolved.clash.attacker,null,false);if(speech)speak(speech.card,speech.kind);
   later(flip?650:200,()=>{lastMove=null;if(state.pending.length){showClash();return}if(state.moves===12){finish();return}busy=state.turn==="enemy";setMessage(won+" won the clash. "+(busy?"Rival thinking…":"Your turn."));render();if(busy)scheduleEnemy();});
  });
 });
}
for(const b of rpsButtons)b.onclick=()=>chooseClashMove(b.dataset.choice);
function awardCompletedVictory(){if(!rewarded&&state?.moves===12&&!state.pending.length){const score=G.scores(state.board);rewarded=true;const before=profile,win=score.player>score.enemy;profile=P.completeDuel(profile,matchRecords,win);if(activeMission){lastCampaignChange=C.complete(profile,activeMission.id,score,matchSkill);profile=lastCampaignChange.profile;}lastBondChange={xp:win?3:1,favorite:win&&matchRecords[before.homeOperator]?.duels?getCard(before.homeOperator)?.name:null,leveled:B.levelUps(before,profile,matchRecords),count:Object.values(matchRecords).filter(x=>x.duels).length};saveProfile();renderProgress();}}
function finish(){
 clearDialogue();busy=false;selected=null;lastMove=null;
 const sc=G.scores(state.board),{outcome,card:hero,mood}=G.resultCharacter(state);S.play(outcome==="Victory"?"victory":outcome==="Defeat"?"defeat":"draw");
 setMessage("Duel complete • "+sc.player+" – "+sc.enemy);el("resultTitle").textContent=outcome;el("resultMark").textContent=outcome==="Victory"?"✦":outcome==="Draw"?"◇":"×";
 el("resultBlue").textContent=sc.player;el("resultRed").textContent=sc.enemy;
 const portrait=el("resultPortrait");
 if(hero){
  portrait.className="result-portrait mood-"+mood+(hero.atlas?" recruit-art":"");
  artPosition(portrait,hero,mood);
  portrait.setAttribute("aria-label",hero.name+", "+mood);
 }
 awardCompletedVictory();
 const kind=outcome==="Victory"?"victory":outcome==="Defeat"?"defeat":"draw";
 const quote=B.line(profile,hero,kind)||T.lineFor(hero,kind);el("resultQuote").textContent=quote?hero.name+': “'+quote+'”':"";
 const change=lastBondChange;el("resultBond").textContent=change?.count?"Bond +"+change.xp+" XP each"+(change.favorite?" · "+change.favorite+" +1 bonus XP":"")+(change.leveled.length?" · "+change.leveled.length+" leveled up!":""):"";
 const gain=1+(lastCampaignChange?.extra||0);
 el("resultText").textContent=outcome==="Victory"?"+"+gain+" recruitment ticket"+(gain===1?"":"s")+" • "+profile.tickets+" available":outcome==="Draw"?"Territory evenly split.":"Vanguard controls the field.";
 const detail=el("resultCampaign");detail.hidden=!activeMission;
 if(activeMission){const ch=lastCampaignChange;detail.textContent=activeMission.name+" · "+starGlyph(ch?.stars||0)+(ch?.unlocks.length?" · "+ch.unlocks.join(" · ")+" unlocked!":"");}
 el("resultCampaignMap").hidden=!activeMission;el("rematch").textContent=activeMission?"Replay":"Play again";
 result.classList.remove("victory","draw","defeat");result.classList.add(outcome.toLowerCase());result.hidden=false;render();paintSaveStatus();
 if(activeMission?.boss&&outcome==="Victory"&&lastCampaignChange?.first)openStory(activeMission.chapter,"outro");
}
function start(mission=null){clearPassiveStrike();showBattle();bossAlertAction=null;storyAction=null;el("bossAlertDialog").close();clearDialogue();S.stopAll();awardCompletedVictory();activeMission=mission;clearTimeout(aiTimer);clearTimeout(clashTimer);epoch++;cancelAnimationFrame(odFrame);cancelAnimationFrame(takeoverFrame);resetPivot();takeoverArmed=false;takeoverActive=null;el("takeoverPanel").hidden=true;interceptActive=null;el("interceptPanel").hidden=true;odArmed=false;odActive=null;el("overdrivePanel").hidden=true;clashRound=null;el("clashPanel").hidden=true;rewarded=false;matchRecords={};lastBondChange=null;lastCampaignChange=null;matchSkill=false;applyField(activeMission?T.fields.find(f=>f.id===C.chapters[activeMission.chapter].field):T.chooseField(currentField?.id));const quick=activeMission?null:G.quickDuelSettings(profile.squad);state=G.deal(Math.random,profile.squad,activeMission?C.army(G,activeMission):quick.deck,activeMission?C.aiNoise(activeMission):quick.aiNoise);if(quick){el("fieldName").textContent+=" · "+quick.label.toUpperCase();el("fieldName").title="Quick Duel: "+quick.label+" rival ("+quick.a+" A-tier, "+quick.s+" S-tier)";}else el("fieldName").title="Campaign difficulty is fixed";if(activeMission?(!activeMission.boss&&activeMission.index%2===1):matchCount%2){state.turn="enemy";busy=true}else busy=false;matchCount++;selected=null;lastMove=null;result.hidden=true;setMessage(busy?"Vanguard deploys first…":"Choose a card, then tap an empty space.");render();if(busy)scheduleEnemy();}
function openDialog(id){clearDialogue();const d=el(id);if(d.open)return;if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","");}
el("help").onclick=()=>openDialog("helpDialog");
el("collection").onclick=openSquad;
el("recruit").onclick=()=>{showRecruitReady();openDialog("recruitDialog");};
el("dossiers").onclick=()=>openDossiers();
document.querySelectorAll(".dialog .close").forEach(btn=>btn.onclick=()=>btn.closest("dialog").close());
function requestDuel(mission=null){
 if(saving||!saveStatus?.cloud){paintSaveStatus();return;}
 pendingMission=mission;
 if(state&&state.moves>0&&(state.moves<12||state.pending.length)){
  el("restartMessage").textContent=mission?"Your current match will be abandoned to start "+mission.name+".":"Your current match will be abandoned.";
  openDialog("restartDialog");
 }else{el("campaignDialog").close();launchMission(mission);}
}
el("newGame").onclick=()=>requestDuel(null);
el("confirmRestart").onclick=()=>{el("restartDialog").close();el("campaignDialog").close();launchMission(pendingMission)};
el("rematch").onclick=()=>{if(!saving&&saveStatus?.cloud)launchMission(activeMission);};el("viewBoard").onclick=()=>{result.hidden=true};
function starGlyph(bits){return [1,2,4].map(b=>bits&b?"★":"☆").join("");}
function openCampaign(){
 campaignChapter=homeOpen?C.next(profile.campaign).chapter:activeMission?.chapter??C.next(profile.campaign).chapter;
 renderCampaign();openDialog("campaignDialog");el("campaignDialog").scrollTop=0;
}
el("campaign").onclick=openCampaign;el("resultCampaignMap").onclick=openCampaign;
el("campaignRetry").onclick=retrySave;
function viewCampaignArt(chapter){
 if(C.chapterStars(profile.campaign,chapter)!==15)return;
 const ch=C.chapters[chapter],img=document.createElement("img");img.src="/assets/campaign/illustration-"+chapter+".webp?v=37";img.alt=getCard(ch.operator).name+" — campaign illustration";img.className="campaign-full-art";
 el("artViewerName").textContent=getCard(ch.operator).name+" · "+ch.outfit;el("artViewerContent").replaceChildren(img);openDialog("dossierArtDialog");
}
function renderCampaign(){
 const c=profile.campaign,stars=C.totalStars(c),clears=C.missionList.filter(m=>C.cleared(c,m.id)).length;
 el("campaignClears").textContent=clears+" / 25";el("campaignStars").textContent=stars+" / 75";el("campaignFill").style.width=(stars/75*100)+"%";
 const tabs=el("campaignTabs");tabs.replaceChildren();
 for(let i=0;i<C.chapters.length;i++){
  const b=document.createElement("button");b.type="button";b.className="campaign-tab"+(i===campaignChapter?" selected":"");b.textContent="Chapter "+(i+1);b.setAttribute("aria-pressed",String(i===campaignChapter));b.onclick=()=>{campaignChapter=i;S.play("select");renderCampaign();};tabs.append(b);
 }
 const ch=C.chapters[campaignChapter],field=T.fields.find(f=>f.id===ch.field),chapter=el("campaignChapter");
 chapter.style.backgroundImage="linear-gradient(90deg,#0e2033ed,#0e203377),url('/assets/"+field.asset+"')";
 chapter.innerHTML='<div class="campaign-chapter-copy"><h3></h3><p></p></div><img alt="">';
 chapter.querySelector("h3").textContent=ch.name;chapter.querySelector("p").textContent=field.name+" · "+C.chapterStars(c,campaignChapter)+" / 15 stars";
 const boss=chapter.querySelector("img");boss.src="/assets/campaign/boss-"+campaignChapter+".webp?v=37";boss.alt=ch.boss;
 const intel=C.intel[campaignChapter];const mapIntel=el("mapBossIntel");mapIntel.replaceChildren();
 const title=document.createElement("strong"),detail=document.createElement("span");title.textContent=ch.boss+" · "+intel.name;detail.textContent=intel.description;mapIntel.append(title,detail);
 el("chapterBrief").onclick=()=>openStory(campaignChapter,"intro");el("chapterDebrief").hidden=!C.chapterCleared(c,campaignChapter);el("chapterDebrief").onclick=()=>openStory(campaignChapter,"outro");

 const list=el("campaignMissions");list.replaceChildren();
 for(const m of C.missionList.filter(m=>m.chapter===campaignChapter)){
  const unlocked=C.eligible(c,m.id),bits=C.mask(c,m.id),btn=document.createElement("button");btn.type="button";btn.className="mission-row"+(m.boss?" boss-mission":"")+(C.cleared(c,m.id)?" cleared":"");
  btn.disabled=!unlocked||saving||!saveStatus?.cloud;btn.innerHTML='<span class="mission-number"></span><span class="mission-copy"><strong></strong><small></small></span><span class="mission-stars"></span>';
  btn.querySelector(".mission-number").textContent=m.boss?"♜":m.index+1;
  btn.querySelector("strong").textContent=m.name;
  btn.querySelector("small").textContent=!unlocked?"Locked · clear previous mission":C.cleared(c,m.id)?"Replay · 1 ticket":m.boss?"Boss · 5 tickets":"First clear · 2 tickets";
  btn.querySelector(".mission-stars").textContent=starGlyph(bits);btn.setAttribute("aria-label",m.name+", "+C.bitCount(bits)+" of 3 stars"+(!unlocked?", locked":""));btn.onclick=()=>requestDuel(m);list.append(btn);
 }
 const rewards=el("campaignRewards");rewards.replaceChildren();
 const operator=getCard(ch.operator),outfit=C.outfitUnlocked(c,ch.operator),bonus=C.chapterStars(c,campaignChapter)===15;
 function reward(img,title,sub,unlocked,action){
  const b=document.createElement("button");b.type="button";b.className="campaign-reward"+(unlocked?" unlocked":"");b.disabled=!unlocked||saving;
  const picture=document.createElement("img");picture.src=img;picture.alt="";const copy=document.createElement("div"),name=document.createElement("strong"),desc=document.createElement("small");name.textContent=title;desc.textContent=sub;copy.append(name,desc);b.append(picture,copy);
  if(unlocked)b.onclick=action;rewards.append(b);
 }
 reward(skinPath(operator,"happy"),ch.outfit,operator.name+" · "+(outfit?"Unlocked — wardrobe":"Clear the boss"),outfit,()=>{el("campaignDialog").close();openDossiers(ch.operator);});
 reward("/assets/campaign/illustration-"+campaignChapter+".webp?v=37","Exclusive illustration",bonus?"Unlocked — view art":"Earn 15 chapter stars",bonus,()=>viewCampaignArt(campaignChapter));
 const finale=el("campaignFinale");finale.replaceChildren();
 function finalReward(img,title,sub,unlock,action){
  const b=document.createElement("button");b.type="button";b.className="campaign-reward finale-reward"+(unlock?" unlocked":"");b.disabled=!unlock||saving;
  const pic=document.createElement("img");pic.src=img;pic.alt="";const text=document.createElement("div"),name=document.createElement("strong"),subtitle=document.createElement("small");name.textContent=title;subtitle.textContent=sub;text.append(name,subtitle);b.append(pic,text);if(unlock)b.onclick=action;finale.append(b);
 }
 finalReward("/assets/portraits/a28-happy.webp","Commander Astra · S tier",C.finished(c)?"Unlocked · Power 10, two directions":"Clear all 25 missions · Power 10",C.finished(c),()=>{el("campaignDialog").close();openDossiers("a28");});
 finalReward("/assets/campaign/a28-happy.webp?v=37","Imperial Starlight",stars===75?"Unlocked — wardrobe":"Earn all 75 stars",stars===75,()=>{el("campaignDialog").close();openDossiers("a28");});
 paintSaveStatus();
}
function renderWardrobe(card){
 const section=el("wardrobe"),info=C.outfitFor(card.id),unlocked=C.outfitUnlocked(profile.campaign,card.id),equipped=C.outfitEquipped(profile,card.id);
 section.hidden=!info;if(!info)return;
 el("wardrobeStatus").textContent=unlocked?"Cosmetic · saved on device":info.chapter===null?"Earn all 75 campaign stars":"Clear Chapter "+(info.chapter+1)+" boss";
 el("campaignOutfitName").textContent=info.name;
 for(const [id,on] of [["defaultOutfit",false],["campaignOutfit",true]]){
  const b=el(id);b.disabled=saving||(!unlocked&&on);b.classList.toggle("equipped",equipped===on);b.setAttribute("aria-pressed",String(equipped===on));
  b.onclick=async()=>{if(saving||equipped===on)return;const p=C.equip(profile,card.id,on);if(!p)return;profile=p;showDossierPose("determined");renderWardrobe(card);S.play("select");const status=await saveProfile();renderWardrobe(card);el("wardrobeStatus").textContent=saveMessage(status);};
 }
}
function renderProgress(){
 const count=el("ticketCount");count.textContent=profile.tickets+"/3";
 el("recruit").classList.toggle("ready",profile.tickets>=P.COST&&P.canRecruit(profile));
 el("recruit").setAttribute("aria-label","Recruitment, "+profile.tickets+" tickets available");
 renderHome();
}
function getCard(id){return G.academy.find(c=>c.id===id);}
function squadCard(c,active,index){
 const b=document.createElement("button");b.type="button";b.className="squad-card"+(active?" in-squad":"")+(active&&swapSlot===index?" swap-selected":"");
 b.append(cardNode(c,"neutral"));b.setAttribute("aria-label",(active?"Active: ":"Reserve: ")+c.name+", "+c.tier+" tier, power "+c.power);
 const tier=document.createElement("span"),passive=G.passiveFor(c);tier.className="roster-tier tier-"+c.tier;tier.textContent=c.tier+" tier"+(passive?" · "+passive.name:"");if(passive){b.title=passive.name+" · "+passive.short;b.setAttribute("aria-label",b.getAttribute("aria-label")+", "+passive.name+": "+passive.short);}b.append(tier);
 if(active)b.setAttribute("aria-pressed",swapSlot===index?"true":"false");
 b.onclick=async()=>{
  if(saving)return;
  if(active){swapSlot=swapSlot===index?null:index;S.play(swapSlot===null?"deselect":"select");renderSquad();return;}
  if(swapSlot===null){el("squadInstruction").textContent="Select the active card you want to replace first.";return;}
  const r=P.swap(profile,swapSlot,c.id);
  if(r.error){el("squadInstruction").textContent=r.error;return;}
  profile=r.profile;const status=await saveProfile();S.play("select");swapSlot=null;renderSquad();el("squadInstruction").textContent=c.name+" joined your squad for the next duel. "+saveMessage(status)+". ";
 };
 return b;
}
function renderSquad(){
 el("ownedCount").textContent=profile.owned.length+" / "+G.academy.length+" recruited";
 el("eliteCount").textContent=profile.squad.filter(id=>getCard(id).tier==="S").length+" / 1 S-tier";
 const active=el("activeSquad"),roster=el("roster");active.replaceChildren();roster.replaceChildren();
 profile.squad.forEach((id,i)=>active.append(squadCard(getCard(id),true,i)));
 const reserves=G.academy.filter(c=>profile.owned.includes(c.id)&&!profile.squad.includes(c.id));
 reserves.sort((a,b)=>"SAB".indexOf(a.tier)-"SAB".indexOf(b.tier));
 for(const c of reserves)roster.append(squadCard(c,false,-1));
 if(!reserves.length){const e=document.createElement("p");e.className="no-reserves";e.textContent="Your six starters are ready. Win duels to recruit new characters.";roster.append(e);}
 const locked=G.academy.filter(c=>!profile.owned.includes(c.id));
 if(locked.length){
  const h=document.createElement("h3");h.className="locked-heading";h.textContent=locked.length+" yet to recruit";roster.append(h);
  for(const c of locked){const node=document.createElement("div");node.className="locked-unit tier-"+c.tier;node.innerHTML='<span class="lock-symbol">?</span><span class="locked-label">'+(c.exclusive?"CAMPAIGN":c.tier+" TIER")+'</span>';node.setAttribute("aria-label","Unrecruited "+c.tier+" tier character");roster.append(node);}
 }
 el("squadInstruction").textContent=swapSlot!==null?"Choose a reserve to replace "+getCard(profile.squad[swapSlot]).name+".":"Tap an active card, then choose a reserve to replace it.";
}
function openSquad(){swapSlot=null;renderSquad();openDialog("collectionDialog");}
function showRecruitReady(){
 recruiting=false;el("recruitReady").hidden=false;el("recruitReveal").hidden=true;
 el("recruitTickets").textContent=profile.tickets;
 const full=!P.canRecruit(profile),missingS=P.missingS(profile);
 el("pullRecruit").disabled=saving||!canMutate(saveStatus)||profile.tickets<P.COST||full;
 const lp=saveStatus?.cloud?profile.lastPull:null;el("lastPullReceipt").hidden=!lp;el("lastPullReceipt").textContent=lp?"Last recruit: "+getCard(lp.id).name+(lp.duplicate?" (duplicate)":""):"";el("reviewRecruit").hidden=!lp;paintSaveStatus();
 el("recruitStatus").textContent=!canMutate(saveStatus)?(pendingRecruit?"Recruitment queued. Retry to confirm the same draw.":"Recruitment pauses until the device save is confirmed."):full?"All available recruits collected. Astra is a campaign reward!":profile.tickets>=P.COST?"A new assignment awaits. Tap to recruit.":"Win "+(3-profile.tickets)+" more duel"+(profile.tickets===2?"":"s")+" to recruit.";
 el("pityLine").textContent=missingS?"Guaranteed new S-tier in "+(10-profile.pulls%10)+" recruit"+(profile.pulls%10===9?"":"s"):"All recruitable S-tier aces recruited";
 [...el("ticketMeter").children].forEach((n,i)=>n.classList.toggle("filled",profile.tickets>i));
}
function confirmedRecruit(r,p){return !!p?.lastPull&&p.lastPull.number===r.profile.lastPull.number&&p.lastPull.id===r.card.id&&p.owned.includes(r.card.id);}
async function pullRecruit(){
 if(saving||recruiting||!canMutate(saveStatus)||el("pullRecruit").disabled)return;
 const r=P.recruit(profile);if(!r)return;
 recruiting=true;pendingRecruit=r;el("pullRecruit").disabled=true;el("recruitStatus").textContent="Saving recruitment on your device…";profile=r.profile;
 const status=await saveProfile();renderProgress();
 // Never display a newly rolled operator until the exact recruitment is
 // confirmed durable. A dropped write cannot create a false reveal.
 if(!status.cloud||!confirmedRecruit(r,status.profile)){
  if(status.cloud)pendingRecruit=null;
  showRecruitReady();return;
 }
 pendingRecruit=null;showRecruitReveal(r);
}
function showRecruitReveal(r){
 el("revealDossier").dataset.card=r.card.id;const c=r.card,art=el("revealArt"),reveal=el("recruitReveal");S.play(r.duplicate?"duplicate":c.tier==="S"?"recruitS":"recruit");
 art.className="reveal-art mood-happy"+(c.atlas?" recruit-art":"");artPosition(art,c,"happy");art.setAttribute("aria-label",c.name+" smiling");
 const portrait=el("revealArtImage");
 portrait.alt=c.name+" smiling";
 portrait.hidden=false;
 portrait.onerror=()=>{portrait.hidden=true;};
 portrait.src="/assets/portraits/"+c.id+"-happy.webp";
 reveal.className="recruit-reveal reveal-"+c.tier;el("revealTier").textContent=c.tier+" TIER"+(r.guaranteed?" · GUARANTEED":"");
 el("revealLabel").textContent=r.duplicate?"ALREADY RECRUITED · +1 TICKET":"NEW RECRUIT";
 el("revealName").textContent=c.name;el("revealQuote").textContent=r.duplicate?"Welcome back, Commander.":"“"+c.intro+"”";
 el("revealStats").textContent="Power "+c.power+"  ·  "+c.arrows.map(d=>dirGlyph[d]).join("  ")+(c.tier==="S"?"  ·  ACE":"");
 const passive=G.passiveFor(c);el("revealPassive").hidden=!passive;el("revealPassive").textContent=passive?passive.name+" · "+passive.description:"";
 el("revealSquad").hidden=r.duplicate;el("recruitReady").hidden=true;reveal.hidden=false;
 paintSaveStatus();el("revealContinue").focus({preventScroll:true});window.TetraArt?.warm(["/assets/portraits/"+c.id+"-determined.webp","/assets/portraits/"+c.id+"-angry.webp"]);
}
el("pullRecruit").onclick=pullRecruit;
el("reviewRecruit").onclick=()=>{if(!saveStatus?.cloud||!profile.lastPull)return;const lp=profile.lastPull;showRecruitReveal({card:getCard(lp.id),duplicate:lp.duplicate,guaranteed:lp.guaranteed});};
el("retryReadySave").onclick=retrySave;
el("revealContinue").onclick=()=>{S.stopAll();showRecruitReady();};
el("revealSquad").onclick=()=>{el("recruitDialog").close();openSquad();};
el("revealDossier").onclick=()=>{const id=el("revealDossier").dataset.card;if(!profile.owned.includes(id))return;el("recruitDialog").close();openDossiers(id);};
// Dossiers are visible only for recruited operators. They never modify the squad.
let dossierCard=null;
const dossierTierRank={S:0,A:1,B:2};
const dossierRoster=()=>G.academy.filter(c=>profile.owned.includes(c.id)).sort((a,b)=>(dossierTierRank[a.tier]??3)-(dossierTierRank[b.tier]??3));
const combatPoses=[
 {id:"determined",label:"Standby",line:"deploy"},
 {id:"happy",label:"Field",line:"victory"},
 {id:"angry",label:"Captured",line:"captured"}
];
function openDossiers(id){
 if(!id)renderDossierList();else renderDossierDetail(getCard(id));
 openDialog("dossierDialog");el("dossierDialog").scrollTop=0;
}
function renderDossierList(){
 dossierCard=null;el("dossierList").hidden=false;el("dossierDetail").hidden=true;el("dossierBack").hidden=true;
 el("dossierTitle").textContent="Dossiers";
 const available=dossierRoster(),grid=el("dossierGrid");grid.replaceChildren();
 el("dossierOwned").textContent=available.length+" / "+G.academy.length+" recruited";
 for(const c of available){
  const b=document.createElement("button");b.type="button";b.className="dossier-tile tier-"+c.tier;b.setAttribute("aria-label","Open "+c.name+"'s dossier");
  const art=document.createElement("div");art.className="dossier-tile-art"+(c.atlas?" recruit-art":"");artPosition(art,c,"happy");
  const copy=document.createElement("div");copy.className="dossier-tile-copy";const name=document.createElement("strong");name.textContent=c.name;const tier=document.createElement("span");tier.className="dossier-tile-rank";tier.textContent=c.tier;b.append(art,copy);copy.append(name,tier);const bond=document.createElement("div");bond.className="dossier-tile-bond";const status=B.status(profile,c);bond.textContent="♡ Bond "+status.level+" · "+status.displayXP+" XP";b.append(bond);
  b.onclick=()=>{S.play("select");renderDossierDetail(c);};grid.append(b);
 }
 const count=G.academy.length-available.length;el("dossierLocked").textContent=count?count+" additional dossiers unlock through recruitment or campaign.":"All operator dossiers unlocked.";
 el("dossierDialog").scrollTop=0;
}
function renderDossierDetail(c){
 if(!c||!profile.owned.includes(c.id)){renderDossierList();return;}
 dossierCard=c;const data=D.get(c),available=dossierRoster(),idx=available.findIndex(x=>x.id===c.id);
 el("dossierList").hidden=true;el("dossierDetail").hidden=false;el("dossierBack").hidden=false;el("dossierTitle").textContent="Operator file";
 el("dossierFeature").className="dossier-feature tier-"+c.tier;el("dossierRank").textContent=c.tier+" TIER";
 el("dossierJob").textContent=data.job;el("dossierName").textContent=c.name;el("dossierAge").textContent=data.age;el("dossierPower").textContent=c.power;
 el("dossierArrows").textContent=c.arrows.map(d=>dirGlyph[d]).join(" ");el("dossierArrows").setAttribute("aria-label",c.arrows.map(d=>dirName[d]).join(", "));
 const passive=G.passiveFor(c);el("dossierPassive").hidden=!passive;el("dossierPassiveIcon").textContent=passive?.symbol||"";el("dossierPassiveName").textContent=passive?passive.name+" · Passive":"";el("dossierPassiveDescription").textContent=passive?passive.description+" Inactive while captured.":"";
 el("dossierTraits").textContent=data.traits;el("dossierBio").textContent=data.bio;el("dossierLikes").textContent=data.likes;
 const records=profile.records?.[c.id]||{},recordGrid=el("dossierRecords");recordGrid.replaceChildren();
 for(const [key,label] of [["duels","DUELS"],["wins","WINS"],["captures","FLIPS"],["lost","LOST"]]){
  const entry=document.createElement("div"),title=document.createElement("span"),value=document.createElement("strong");title.textContent=label;value.textContent=records[key]||0;entry.append(title,value);recordGrid.append(entry);
 }
 const poses=el("dossierPoses");poses.replaceChildren();
 for(const pose of combatPoses){
  const b=document.createElement("button");b.type="button";b.dataset.pose=pose.id;b.textContent=pose.label;b.setAttribute("aria-pressed","false");
  b.onclick=()=>{S.play("select");showDossierPose(pose.id);};poses.append(b);
 }
 el("dossierPrev").disabled=idx===0;el("dossierNext").disabled=idx===available.length-1;
 renderWardrobe(c);renderBond(c);showDossierPose("determined");el("dossierGallery").setAttribute("aria-label","View "+c.name+"’s gallery");el("dossierDialog").scrollTop=0;
}
function renderBond(c){
 const st=B.status(profile,c),greeting=B.greeting(profile,c);
 el("bondLevel").textContent=st.level;el("bondName").textContent=st.name;
 el("bondXP").textContent=st.displayXP+" / "+M.thresholds[4]+" XP";
 el("bondFill").style.width=(st.displayXP/M.thresholds[4]*100)+"%";
 el("bondTrack").setAttribute("aria-valuenow",Math.round(st.displayXP/M.thresholds[4]*100));el("bondTrack").setAttribute("aria-valuetext",st.next?(st.next.xp-st.totalXP)+" XP to level "+st.next.level:"Maximum bond");
 el("bondNext").textContent=st.next?(st.next.xp-st.totalXP)+" XP to "+st.next.name+" · "+st.next.reward:"Maximum bond · All rewards unlocked";
 el("bondGreeting").hidden=!greeting;el("bondGreeting").textContent=greeting?"“"+greeting+"”":"";
 const rewards=el("bondRewards");rewards.replaceChildren();
 for(const t of B.tiersFor(c)){const row=document.createElement("div"),level=document.createElement("span"),name=document.createElement("strong"),label=document.createElement("span");row.className="bond-milestone"+(st.level>=t.level?" unlocked":"");level.textContent=st.level>=t.level?"✓":"Lv "+t.level;name.textContent=t.name;label.textContent=t.reward+" · "+t.xp+" XP";row.append(level,name,label);rewards.append(row);}
}
function showDossierPose(pose){
 const c=dossierCard,p=combatPoses.find(x=>x.id===pose);if(!c||!p)return;
 const art=el("dossierArt");art.className="dossier-art mood-"+pose+(c.atlas?" recruit-art":"");artPosition(art,c,pose);
 art.setAttribute("aria-label",c.name+" — "+p.label+" combat portrait");
 const quote=B.line(profile,c,p.line,()=>0)||T.lineFor(c,p.line)||c.intro;
 el("dossierQuote").textContent=quote?"“"+quote+"”":"";
 for(const b of el("dossierPoses").children)b.setAttribute("aria-pressed",String(b.dataset.pose===pose));
}
function cycleDossier(delta){const all=dossierRoster(),idx=all.findIndex(c=>c.id===dossierCard?.id);if(idx+delta<0||idx+delta>=all.length)return;S.play("select");renderDossierDetail(all[idx+delta]);}
el("dossierGallery").onclick=()=>{if(dossierCard){S.play("select");openGallery(dossierCard.id);}};
el("dossierBack").onclick=renderDossierList;
el("dossierPrev").onclick=()=>cycleDossier(-1);
el("dossierNext").onclick=()=>cycleDossier(1);
el("syncSave").onclick=retrySave;el("resultRetrySave").onclick=retrySave;el("retryRevealSave").onclick=retrySave;
// Gallery — read-only, assembled from already unlocked artwork whenever opened.
let galleryCategory="all",galleryOperator="all";
function galleryArt(item,full=false){
 if(item.src){const img=document.createElement("img");img.src=item.src;img.alt=item.name+" — "+item.title;img.className=full?"gallery-full-image":"gallery-image";img.decoding="async";if(!full)img.loading="lazy";return img;}
 const a=item.sprite,art=document.createElement("div");art.className="gallery-sprite"+(full?" gallery-full-sprite":"");art.setAttribute("role","img");art.setAttribute("aria-label",item.name+" — "+item.title);
 art.style.setProperty("--gallery-ratio",a.ratio);art.style.backgroundImage='url("'+a.src+'")';art.style.backgroundSize=(a.cols*100)+"% "+(a.rows*100)+"%";art.style.backgroundPosition=(a.cols>1?a.col/(a.cols-1)*100:0)+"% "+(a.rows>1?a.row/(a.rows-1)*100:0)+"%";return art;
}
function openGalleryArt(item){S.play("select");el("artViewerName").textContent=item.name+" · "+item.title;el("artViewerContent").replaceChildren(galleryArt(item,true));openDialog("dossierArtDialog");}
function renderGallery(){
 const all=A.collect(profile,G,D,B,C,M).filter(item=>galleryOperator==="all"||item.operator===galleryOperator),selected=all.filter(item=>galleryCategory==="all"||item.category===galleryCategory);
 const operator=galleryOperator==="all"?null:getCard(galleryOperator);el("galleryTitle").textContent=operator?operator.name+"’s Gallery":"Gallery";
 el("galleryCount").textContent=selected.length===all.length?all.length+" unlocked artwork"+(all.length===1?"":"s"):selected.length+" of "+all.length+" unlocked";
 for(const button of el("galleryCategories").children)button.setAttribute("aria-pressed",String(button.dataset.category===galleryCategory));
 const grid=el("galleryGrid");grid.replaceChildren();
 for(const item of selected){
  const tile=document.createElement("button");tile.type="button";tile.className="gallery-tile";tile.setAttribute("aria-label","View "+item.name+" — "+item.title);
  const frame=document.createElement("div");frame.className="gallery-frame";frame.append(galleryArt(item));const copy=document.createElement("div");copy.className="gallery-copy";const name=document.createElement("strong"),subtitle=document.createElement("small");name.textContent=item.name;subtitle.textContent=item.title;copy.append(name,subtitle);tile.append(frame,copy);tile.onclick=()=>openGalleryArt(item);grid.append(tile);
 }
 const empty=el("galleryEmpty");empty.hidden=selected.length>0;empty.textContent=galleryCategory==="selfie"?"No selfies here yet. Finish an operator’s Bond 5 conversation, then receive their photo in the bonus chat.":galleryCategory==="outfit"?"No unlocked costumes here yet. Progress through Bond 4 and 5 or clear campaign missions to collect artwork.":"No artwork here yet. Recruit operators and unlock their artwork to fill this gallery.";
}
function openGallery(operatorId="all"){
 galleryCategory="all";galleryOperator=typeof operatorId==="string"&&profile.owned.includes(operatorId)?operatorId:"all";const select=el("galleryOperator");select.replaceChildren(new Option("All operators","all"));for(const card of dossierRoster())select.append(new Option(card.name,card.id));select.value=galleryOperator;renderGallery();openDialog("galleryDialog");el("galleryDialog").scrollTop=0;
}
for(const button of el("galleryCategories").children)button.onclick=()=>{galleryCategory=button.dataset.category;S.play("select");renderGallery();};
el("galleryOperator").onchange=()=>{galleryOperator=el("galleryOperator").value;S.play("select");renderGallery();};
el("homeGallery").onclick=()=>openGallery();
// Headquarters: all owned characters are available, preserving equipped skins.
function homeArt(card,mood="happy"){return C.outfitEquipped(profile,card.id)?skinPath(card,mood):"/assets/portraits/"+card.id+"-"+mood+".webp";}
let homeTalkTimer=null,homeReaction=false,lastHomeTap=0,homePreloadKey="",homePreloads=[];const homeTapIndex=new Map();
function preloadHomeExpressions(card){
 const paths=["happy","determined"].map(mood=>homeArt(card,mood)),key=paths.join("|");
 if(homePreloadKey===key)return;
 homePreloadKey=key;homePreloads=paths.map(src=>{const img=new Image();img.decoding="async";img.src=src;if(img.decode)img.decode().catch(()=>{});return img;});
}
function setHomePortrait(card,mood="happy"){
 const portrait=el("homePortrait"),src=homeArt(card,mood);
 portrait.dataset.mood=mood;
 if(portrait.getAttribute("src")!==src)portrait.src=src;
 portrait.alt=card.name+" — "+(C.outfitEquipped(profile,card.id)?C.outfitFor(card.id).name:"Academy operator");
}
function stopHomeReaction(){clearTimeout(homeTalkTimer);homeTalkTimer=null;homeReaction=false;el("homePortrait").classList.remove("reacting");el("homeGreeting").classList.remove("reacting");}
function renderHome(){
 if(!homeOpen)return;
 const card=getCard(profile.homeOperator)||getCard("a0");
 preloadHomeExpressions(card);if(!homeReaction)setHomePortrait(card,"happy");
 el("homeRole").textContent=D.get(card)?.job||"Academy operator";el("homeName").textContent=card.name;
 el("homeBond").textContent=card.tier+" TIER · ♡ BOND "+B.status(profile,card).level;
 if(!homeReaction)el("homeGreeting").textContent="“"+(B.greeting(profile,card)||card.intro)+"”";
 el("homeTalk").setAttribute("aria-label","Talk to "+card.name);
 el("homeTickets").textContent=profile.tickets;el("homeStars").textContent=C.totalStars(profile.campaign)+" / 75";el("homeOwned").textContent=profile.owned.length+" / "+G.academy.length;
 const banner=T.campaignBanner(profile.campaign,C),campaignButton=el("homeCampaign");
 if(campaignButton.dataset.field!==banner.asset){campaignButton.dataset.field=banner.asset;campaignButton.style.setProperty("--campaign-art",'url("/assets/'+banner.asset+'")');}
 el("homeNextMission").textContent=banner.finished?"Campaign cleared · collect remaining stars":"Next: "+banner.mission+" · "+banner.name;
 el("homeResume").hidden=!(state&&state.moves<12);for(const id of ["homeQuick","homeCampaign","homeResume","chooseOperator","homeRecruit","homeSquad","homeDossiers","homeGallery","homeComms"])el(id).disabled=saving;el("homeQuick").disabled=saving||!saveStatus?.cloud;
}
function showHome(){
 if(state&&busy&&state.moves<12)return;
 homeOpen=true;Music.setScene("lobby");clearPassiveStrike();clearDialogue();el("homeScreen").hidden=false;el("battleScreen").hidden=true;el("goHome").hidden=true;document.body.classList.add("at-home");renderHome();window.scrollTo(0,0);
}
function showBattle(){stopHomeReaction();homeOpen=false;Music.setScene("field");el("homeScreen").hidden=true;el("battleScreen").hidden=false;el("goHome").hidden=false;document.body.classList.remove("at-home");window.scrollTo(0,0);}
function openHomePicker(){
 const grid=el("homeRoster");grid.replaceChildren();
 for(const card of dossierRoster()){
  const b=document.createElement("button");b.type="button";b.className="home-roster-card"+(card.id===profile.homeOperator?" chosen":"");b.setAttribute("aria-pressed",String(card.id===profile.homeOperator));b.disabled=saving;
  const img=document.createElement("img");img.src=homeArt(card);img.alt="";img.decoding="async";img.loading="lazy";const label=document.createElement("strong");label.textContent=card.name;const tier=document.createElement("small");tier.textContent=card.id===profile.homeOperator?"Selected":card.tier+" tier";b.append(img,label,tier);
  b.onclick=async()=>{if(saving)return;stopHomeReaction();lastHomeTap=0;profile={...profile,homeOperator:card.id};S.play("select");renderHome();el("homeOperatorDialog").close();await saveProfile();};grid.append(b);
 }
 el("homePickStatus").textContent=saveMessage(saveStatus);openDialog("homeOperatorDialog");
}
el("goHome").onclick=showHome;el("chooseOperator").onclick=openHomePicker;
el("homeTalk").onclick=()=>{
 if(saving||!homeOpen)return;
 const now=performance.now(),playSound=!lastHomeTap||now-lastHomeTap>=250;lastHomeTap=now;
 const card=getCard(profile.homeOperator)||getCard("a0"),portrait=el("homePortrait"),greeting=el("homeGreeting");
 const index=homeTapIndex.get(card.id)||0,reaction=T.homeReactionFor(card,B.status(profile,card).level,index,portrait.dataset.mood);
 homeTapIndex.set(card.id,index+1);stopHomeReaction();homeReaction=true;if(playSound)S.play("select");
 greeting.textContent="“"+reaction.text+"”";setHomePortrait(card,reaction.mood);
 portrait.classList.add("reacting");greeting.classList.add("reacting");
 homeTalkTimer=setTimeout(()=>{stopHomeReaction();if(homeOpen)renderHome();},4500);
};
el("homeQuick").onclick=()=>requestDuel(null);
el("homeResume").onclick=()=>{if(!saving&&state){showBattle();render();}};
el("homeCampaign").onclick=openCampaign;el("homeSquad").onclick=openSquad;el("homeDossiers").onclick=()=>openDossiers();
el("homeRecruit").onclick=()=>{showRecruitReady();openDialog("recruitDialog");};

const hero=el("homeHero");
hero.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const r=hero.getBoundingClientRect();hero.style.setProperty("--look-x",((e.clientX-r.left)/r.width-.5)*9+"px");hero.style.setProperty("--look-y",((e.clientY-r.top)/r.height-.5)*7+"px");});
hero.addEventListener("pointerleave",()=>{hero.style.setProperty("--look-x","0px");hero.style.setProperty("--look-y","0px");});
// Story sequences use existing operator art. Chapter briefings can be reread.
function openStory(ci,mode="intro",action=null){
 const ch=C.chapters[ci],intel=C.intel[ci],field=T.fields.find(f=>f.id===ch.field),intro=mode==="intro",outro=mode==="outro";
 storyAction=action;el("storyTitle").textContent=outro?"Chapter debrief":intro?"Chapter briefing":"Boss intel";el("storySubtitle").textContent=ch.name+" · "+field.name;
 el("storyBackdrop").style.backgroundImage="linear-gradient(0deg,#081a31e3,transparent),url('/assets/"+field.asset+"')";
 const lines=el("storyLines");lines.replaceChildren();
 for(const entry of (intro?intel.intro:outro?intel.outro:[])){
  const [name,quote]=entry.split("|"),card=G.academy.find(c=>c.name===name),row=document.createElement("div");row.className="story-line";
  const img=document.createElement("img");img.src=homeArt(card);img.alt="";const text=document.createElement("div"),who=document.createElement("strong"),words=document.createElement("p");who.textContent=name;words.textContent=quote;text.append(who,words);row.append(img,text);lines.append(row);
 }
 el("storyBossIntel").hidden=outro;el("storyBossImage").src="/assets/campaign/boss-"+ci+".webp?v=37";el("storyBossName").textContent=ch.boss+" · Power "+ch.bossPower;el("storyBossAbility").textContent=intel.name;el("storyBossDescription").textContent=intel.description;
 el("storyContinue").textContent=action?"Deploy":"Continue";openDialog("storyDialog");el("storyDialog").scrollTop=0;
}
el("storyDialog").addEventListener("close",()=>{storyAction=null;});
el("storyContinue").onclick=()=>{const action=storyAction;storyAction=null;el("storyDialog").close();if(action)action();};
function launchMission(m){
 if(saving||!saveStatus?.cloud){paintSaveStatus();return;}
 if(m?.boss){openStory(m.chapter,"boss",()=>start(m));return;}
 if(m?.index===0&&!C.cleared(profile.campaign,m.id)){openStory(m.chapter,"intro",()=>start(m));return;}
 start(m);
}
// Preview and activation alert for one-use boss specials.
function renderBossStatus(){
 const section=el("bossBattleIntel");section.hidden=!activeMission?.boss;if(section.hidden)return;
 const ch=C.chapters[activeMission.chapter],intel=C.intel[activeMission.chapter];
 el("bossBattleInfo").textContent=ch.boss+" · "+intel.name;
 el("bossBattleStatus").textContent=state?.bossUsed?"SPENT":"READY";section.classList.toggle("spent",!!state?.bossUsed);
}
el("bossBattleInfo").onclick=()=>{if(!busy&&activeMission?.boss)openStory(activeMission.chapter,"boss");};
function announceBoss(move,continuation){
 if(!move.bossEvent||move.bossWarned){continuation();return;}
 busy=true;move.bossWarned=true;bossAlertAction=continuation;const event=move.bossEvent,intel=C.intel.find(x=>x.id===event.id);
 el("bossAlertTitle").textContent=event.boss.name;el("bossAlertAbility").textContent=intel.name;el("bossAlertImage").src=event.boss.portrait;
 let text=intel.trigger;
 if(event.id==="freeze")text=event.targetCard.name+"'s "+dirName[event.direction]+" arrow is frozen until your next deployment.";
 if(event.id==="ambush")text="Phantom Zero adds a "+dirName[event.direction]+" attack to this deployment only.";
 if(event.id==="reinforce")text=event.targetCard.name+" is reclaimed by Vanguard.";
 if(event.id==="counter")text="Admiral Eclipse targets "+event.targetCard.name+". Wait for green to block the capture.";
 el("bossAlertText").textContent=text;clearDialogue();render();S.play("interceptAlert");openDialog("bossAlertDialog");el("bossAlertConfirm").focus({preventScroll:true});
}
el("bossAlertDialog").addEventListener("cancel",e=>e.preventDefault());
el("bossAlertConfirm").onclick=()=>{const action=bossAlertAction;bossAlertAction=null;el("bossAlertDialog").close();if(action)action();};
// Comms is deliberately only available on demand at HQ. No push messages,
 // popup interruptions, daily quotas, or extra XP from rereading an old thread.
let commsView="inbox",commsCard=null,commsIndex=0,commsToken=0,commsTyping=false,commsReceipt=null;
const commsDialog=el("commsDialog");
function commsHeader(title,sub,card=null,back=false){
 el("commsTitle").textContent=title;el("commsSubtitle").textContent=sub;el("commsBack").hidden=!back;
 const img=el("commsHeaderAvatar");img.hidden=!card;if(card)img.src=homeArt(card);
}
function commsMode(mode){
 commsView=mode;el("commsInbox").hidden=mode!=="inbox";el("commsOperator").hidden=mode!=="operator";el("commsChat").hidden=mode!=="chat";
}
function openComms(){
 if(saving)return;commsToken++;commsTyping=false;commsReceipt=null;renderCommsInbox();paintSaveStatus();openDialog("commsDialog");
}
function renderCommsInbox(){
 commsMode("inbox");commsCard=null;commsHeader("Comms","Private operator messages");
 const grid=el("commsRoster");grid.replaceChildren();
 const roster=dossierRoster().sort((a,b)=>Number(M.available(profile,b.id)>0)-Number(M.available(profile,a.id)>0)||a.name.localeCompare(b.name));
 for(const card of roster){
  const available=M.available(profile,card.id),done=M.threads[card.id].filter((_,i)=>M.isComplete(profile,card.id,i)).length;
  const latest=M.threads[card.id].find((_,i)=>M.unlocked(profile,card.id,i)&&!M.isComplete(profile,card.id,i));
  const b=document.createElement("button");b.type="button";b.className="comms-contact";b.disabled=saving;
  const img=document.createElement("img");img.src=homeArt(card);img.alt="";img.className="comms-avatar";
  const text=document.createElement("div");text.className="comms-contact-copy";const name=document.createElement("strong"),preview=document.createElement("span");name.textContent=card.name;preview.textContent=latest?latest.title:done===M.threads[card.id].length?"All conversations completed":M.threads[card.id][M.veteranIndex]&&M.isComplete(profile,card.id,M.bonusIndex)?Math.min(M.winsFor(profile.records,card.id),M.veteranWins)+"/"+M.veteranWins+" wins · Veteran photo":"Next conversation unlocks with bond XP";text.append(name,preview);
  const right=document.createElement("div");right.className="comms-contact-meta";const bond=document.createElement("small");bond.textContent="Bond "+B.status(profile,card).level;right.append(bond);
  if(available){const badge=document.createElement("b");badge.className="comms-unread";badge.textContent=available;badge.setAttribute("aria-label",available+" available conversations");right.append(badge);}else{const count=document.createElement("small");count.textContent=done+"/"+M.threads[card.id].length;right.append(count);}
  b.append(img,text,right);b.onclick=()=>{S.play("select");renderCommsOperator(card);};grid.append(b);
 }
 el("commsInbox").scrollTop=0;
}
function renderCommsOperator(card=commsCard){
 if(!card)return renderCommsInbox();commsToken++;commsTyping=false;commsReceipt=null;commsCard=card;
 commsMode("operator");const bond=B.status(profile,card),items=M.threads[card.id];
 commsHeader(card.name,"Conversations",card,true);el("commsBond").textContent="Bond "+bond.level+" · "+bond.name;el("commsTotalXP").textContent=bond.totalXP+" XP · "+M.earnedXP(profile,card.id)+" from Comms";
 el("commsCompleted").textContent=items.filter((_,i)=>M.isComplete(profile,card.id,i)).length+" / "+items.length+" completed";
 const list=el("commsThreads");list.replaceChildren();
 for(let i=0;i<items.length;i++){
  const t=items[i],path=M.pathFor(profile,card.id,i),locked=!M.unlocked(profile,card.id,i),done=M.isComplete(profile,card.id,i),b=document.createElement("button");
  b.type="button";b.className="comms-thread"+(t.veteran?" veteran":t.bonus?" bonus":"")+(locked?" locked":done?" done":path.length?" in-progress":" ready");b.disabled=locked||saving;
  const level=document.createElement("span");level.className="comms-thread-level";level.textContent=t.veteran?"50★":t.bonus?"♥":"Lv "+t.level;
  const copy=document.createElement("div"),name=document.createElement("strong"),sub=document.createElement("small");name.textContent=t.title;sub.textContent=locked?(t.veteran?Math.min(M.winsFor(profile.records,card.id),M.veteranWins)+"/"+M.veteranWins+" wins · "+(M.isComplete(profile,card.id,M.bonusIndex)?"Selfie chat complete":"Complete the selfie chat"):t.bonus?"Complete the Bond 5 chat":"Unlocks at "+M.thresholds[i]+" bond XP"):done?(M.pathFor(profile,card.id,i).length<M.stagesFor(profile,card.id,i).length?"Completion restored":"Read conversation"):path.length?"Continue conversation":"New conversation";copy.append(name,sub);
  const reward=document.createElement("span");reward.className="comms-thread-reward";reward.textContent=locked?"🔒":t.bonus?(M.hasPhoto(profile,card.id,i)?"✓ Photo":"📷 Photo"):done?"✓ +"+t.reward+" XP":"+"+t.reward+" XP";b.append(level,copy,reward);
  b.onclick=()=>openCommsThread(i);list.append(b);
 }
 el("commsOperator").scrollTop=0;
}
function addBubble(container,side,text){
 const row=document.createElement("div");row.className="dm-row "+side;
 const b=document.createElement("div");b.className="dm-bubble";b.textContent=text;row.append(b);container.append(row);
}
function addCommsPhoto(container,card,index){
 const row=document.createElement("div");row.className="dm-row incoming";
 const button=document.createElement("button");button.type="button";button.className="dm-photo";button.setAttribute("aria-label","View "+card.name+"'s selfie");
 const img=document.createElement("img");img.src=M.photoPath(card.id,index);img.alt=card.name+(index===M.veteranIndex?"'s 50-win commemorative photo":"'s personal selfie");img.width=400;img.height=400;img.decoding="async";
 const label=document.createElement("span");label.textContent="📷  Photo · tap to view";
 button.append(img,label);row.append(button);container.append(row);
 button.addEventListener("click",()=>{el("commsPhotoTitle").textContent=card.name+" · Private photo";const full=el("commsPhotoFull");full.src=img.src;full.alt=img.alt;openDialog("commsPhotoDialog");});
}
function addTyping(container){
 const row=document.createElement("div");row.className="dm-row incoming";const b=document.createElement("div");b.className="dm-bubble dm-typing";b.setAttribute("aria-label",commsCard.name+" is typing");
 for(let i=0;i<3;i++)b.append(document.createElement("i"));row.append(b);container.append(row);
}
function scrollComms(){const messages=el("commsMessages");requestAnimationFrame(()=>{messages.scrollTop=messages.scrollHeight;});}
function renderCommsChat({typing=false,opening=false,awaiting=0}={}){
 if(!commsCard)return renderCommsInbox();
 const t=M.threads[commsCard.id][commsIndex],path=M.pathFor(profile,commsCard.id,commsIndex),stages=M.stagesFor(profile,commsCard.id,commsIndex),complete=M.isComplete(profile,commsCard.id,commsIndex);
 commsMode("chat");commsHeader(commsCard.name,typing?"Typing…":complete?"Conversation completed":"Private conversation",commsCard,true);
 el("commsTopic").textContent=(t.veteran?"50-win reward":t.bonus?"Bonus":"Bond "+t.level)+" · "+t.title;el("commsReward").textContent=t.bonus?(M.hasPhoto(profile,commsCard.id,commsIndex)&&!typing?"✓ Photo received":"📷 Private photo"):complete&&!typing?"✓ +"+t.reward+" XP":"+"+t.reward+" XP";
 const messages=el("commsMessages");messages.replaceChildren();
 if(!opening)for(let i=0;i<stages.length;i++){
  if(complete&&i>=path.length)break;
  const stage=stages[i];addBubble(messages,"incoming",stage.prompt);
  if(i>=path.length)break;
  addBubble(messages,"outgoing",stage.choices[path[i]]);
  if(awaiting===i+1)break;
  addBubble(messages,"incoming",stage.replies[path[i]]);
  if(stage.photoAfter)addCommsPhoto(messages,commsCard,commsIndex);
 }
 if(typing)addTyping(messages);
 const responses=el("commsResponses"),receipt=el("commsReceipt");responses.replaceChildren();
 receipt.hidden=!complete||typing;receipt.textContent=complete&&!typing?(path.length<stages.length?"✓ Completion and bond XP restored · unsaved replies unavailable":!saveStatus?.cloud?"✓ Completed · device save pending":commsReceipt||(t.bonus?"✓ Private photo saved in this conversation":"✓ Conversation complete · +"+t.reward+" bond XP earned")):"";
 if(!complete&&!typing){
  for(const [index,label] of stages[path.length].choices.entries()){
   const b=document.createElement("button");b.type="button";b.className="dm-response";b.disabled=saving||!saveStatus?.cloud;b.textContent=label;b.onclick=()=>sendCommsChoice(index);responses.append(b);
  }
 }
 if(complete&&!typing){const b=document.createElement("button");b.type="button";b.className="dm-response dm-done";b.textContent="Back to conversations";b.onclick=()=>renderCommsOperator();responses.append(b);}
 scrollComms();
}
function openCommsThread(index){
 if(saving||!commsCard||!M.unlocked(profile,commsCard.id,index))return;
 commsIndex=index;commsReceipt=null;const token=++commsToken,path=M.pathFor(profile,commsCard.id,index);
 S.play("select");commsTyping=path.length===0&&!M.isComplete(profile,commsCard.id,index);
 renderCommsChat(commsTyping?{typing:true,opening:true}:{});
 if(commsTyping)setTimeout(()=>{if(token!==commsToken||!commsDialog.open)return;commsTyping=false;renderCommsChat();S.play("select");},650);
}
async function sendCommsChoice(choice){
 if(commsTyping||saving||!saveStatus?.cloud||commsView!=="chat"||!commsCard)return;
 const id=commsCard.id,index=commsIndex,t=M.threads[id][index],old=B.status(profile,id).level,result=M.choose(profile,id,index,choice);if(!result)return;
 profile=result.profile;const stage=M.pathFor(profile,id,index).length,token=++commsToken;
 commsTyping=true;commsReceipt=null;
 if(t.bonus&&M.isComplete(profile,id,index))commsReceipt="✓ Private photo saved in this conversation";
 if(result.reward){const after=B.status(profile,id).level;commsReceipt="✓ +"+result.reward+" bond XP earned"+(after>old?" · Bond level "+after+" unlocked!":"");}
 S.play("select");renderCommsChat({typing:true,awaiting:stage});
 // Save immediately on choice, not after the typing animation. Reloading
 // mid-conversation resumes at the next choice; completed paths pay only once.
 const write=saveProfile(),delay=new Promise(resolve=>setTimeout(resolve,result.reward?1050:850));
 await delay;
 if(token===commsToken&&commsDialog.open){commsTyping=false;renderCommsChat();S.play(result.reward?"takeoverSuccess":"select");}
 await write;
 if(commsDialog.open){if(token===commsToken){commsTyping=false;renderCommsChat();}else if(!commsTyping)refreshComms();}
}
function refreshComms(){
 if(commsView==="inbox")renderCommsInbox();else if(commsView==="operator")renderCommsOperator();else if(!commsTyping)renderCommsChat();
 paintSaveStatus();
}
el("homeComms").onclick=openComms;el("commsRetry").onclick=retrySave;
el("commsBack").onclick=()=>{commsToken++;commsTyping=false;commsReceipt=null;if(commsView==="chat")renderCommsOperator();else renderCommsInbox();};
commsDialog.addEventListener("close",()=>{commsToken++;commsTyping=false;commsReceipt=null;});
// Auto-retry without interrupting an active duel or Comms typing.
function syncWhenIdle(){
 if(saveStatus?.loaded&&!saveStatus.cloud&&!saving&&!commsTyping&&!document.hidden&&(!state||homeOpen||state.moves===12))retrySave();
}
window.addEventListener("online",syncWhenIdle);
window.addEventListener("focus",syncWhenIdle);
window.addEventListener("pagehide",()=>cloud.flushOnHide());
document.addEventListener("visibilitychange",()=>{if(document.hidden)cloud.flushOnHide();else syncWhenIdle();});
// Local writes complete immediately; retry only after an explicit retry or app resume.
function showBackup(){
 el("backupText").value=cloud.backup();el("backupStatus").textContent="Copy this recovery text to Notes or download a backup file. It includes your pending progress.";
 openDialog("backupDialog");
}
for(const btn of document.querySelectorAll("[data-open-backup]"))btn.onclick=showBackup;
el("copyBackup").onclick=async()=>{
 const text=el("backupText");text.select();
 try{window.TetrattackNative.copyBackup(text.value);el("backupStatus").textContent="Backup copied. Keep it outside the game.";}
 catch{el("backupStatus").textContent="Copy the selected text manually and keep it outside the game.";}
};
el("downloadBackup").onclick=()=>{
 window.TetrattackNative.exportBackup(el("backupText").value);
 el("backupStatus").textContent="Choose where to save your recovery file."
};
el("restoreBackup").onclick=async()=>{
 if(saving)return;
 try{
  saving=true;el("backupStatus").textContent="Restoring progress…";
  const status=await cloud.restore(el("backupText").value);profile=status.profile;saveStatus=status;saving=false;renderProgress();if(state)render();renderHome();paintSaveStatus();
  el("backupText").value=cloud.backup();el("backupStatus").textContent=status.cloud?"Recovery merged and saved on this device.":"Recovery pending. Keep your backup until device save succeeds.";
 }catch{saving=false;el("backupStatus").textContent="That is not a valid Tetrattack backup. Paste the complete recovery text.";}
};
async function loadAccount(){
 const retry=el("bootRetry"),message=el("bootMessage");
 retry.hidden=true;message.textContent="Loading your saved progress…";
 const status=await cloud.init();profile=status.profile;saveStatus=status;
 if(!status.loaded){
  message.textContent="Could not read your device save. Retry to recover your progress.";
  retry.hidden=false;return;
 }
 el("bootSave").hidden=true;renderProgress();showHome();paintSaveStatus();
}
window.TetraAndroidBack=()=>{
 const dialogs=Array.from(document.querySelectorAll("dialog[open]"));
 if(dialogs.length){const top=dialogs.at(-1);if(top.id!=="bossAlertDialog")top.close();return true;}
 if(!homeOpen){if(!busy&&!saving)showHome();return true;}
 return false;
};
el("bootRetry").onclick=loadAccount;
loadAccount();
