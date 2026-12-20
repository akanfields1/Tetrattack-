/* Original, short tactical HUD sounds. No external samples or network
   requests. All synthesis happens after the player's first interaction. */
(function(root){
"use strict";
const PREF="arc-academy-sound-muted-v1";
const VOLUME_PREF="arc-academy-sound-volume-v1";
function captureCue(board,cell,owner){
 const unit=board?.[cell];
 if(!unit||unit.owner!==owner)return null;
 return owner==="enemy"?"captureEnemy":unit.card.faction==="academy"?"reclaim":"captureFriendly";
}
function createAudio(env){
 let context=null,master=null,noiseBuffer=null,muted=false,volume=1,available=true,resuming=false;
 const active=new Set();
 try{muted=env.localStorage?.getItem(PREF)==="1";const v=env.localStorage?.getItem(VOLUME_PREF);if(v!==null&&v!==undefined&&Number.isFinite(Number(v)))volume=Math.max(0,Math.min(1,Number(v)));}catch{}
 if(muted)volume=0;muted=volume===0;
 function stopAll(){for(const source of [...active]){try{source.stop();}catch{}active.delete(source);}}
 function unlock(){
  if(muted||!available)return false;
  if(!context){
   const Context=env.AudioContext||env.webkitAudioContext;
   if(!Context){available=false;return false;}
   try{
    context=new Context();
    const limiter=context.createDynamicsCompressor();
    limiter.threshold.value=-19;limiter.knee.value=12;limiter.ratio.value=5;limiter.attack.value=.003;limiter.release.value=.12;
    master=context.createGain();master.gain.value=.30*volume;master.connect(limiter);limiter.connect(context.destination);
    noiseBuffer=context.createBuffer(1,Math.ceil(context.sampleRate*.8),context.sampleRate);
    const x=noiseBuffer.getChannelData(0);
    for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;
   }catch{available=false;context=null;return false;}
  }
  if(context.state==="suspended"&&!resuming){
   resuming=true;
   try{Promise.resolve(context.resume()).catch(()=>{}).finally(()=>resuming=false);}catch{resuming=false;}
  }
  return true;
 }
 function setVolume(next){
  volume=Number.isFinite(Number(next))?Math.max(0,Math.min(1,Number(next))):0;muted=volume===0;
  try{env.localStorage?.setItem(PREF,muted?"1":"0");env.localStorage?.setItem(VOLUME_PREF,String(volume));}catch{}
  if(muted){stopAll();if(master)master.gain.setValueAtTime(0,context.currentTime);}
  else{unlock();if(master)master.gain.setValueAtTime(.30*volume,context.currentTime);}
  return volume;
 }
 function setMuted(next){setVolume(next?0:1);return muted;}
 function track(source,nodes,when,duration){
  active.add(source);
  source.onended=()=>{active.delete(source);for(const node of nodes){try{node.disconnect();}catch{}}};
  source.start(when);source.stop(when+duration+.012);
 }
 function tone(t,f1,f2,len,amp,type="sine",attack=.004){
  const osc=context.createOscillator(),gain=context.createGain();
  osc.type=type;osc.frequency.setValueAtTime(Math.max(20,f1),t);osc.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+len);
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(Math.max(.0001,amp),t+Math.min(attack,len*.35));gain.gain.exponentialRampToValueAtTime(.0001,t+len);
  osc.connect(gain);gain.connect(master);track(osc,[osc,gain],t,len);
 }
 function noise(t,len,amp,f1,f2=f1,kind="bandpass",q=.7,attack=.003){
  const src=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain();
  src.buffer=noiseBuffer;filter.type=kind;filter.Q.value=q;
  filter.frequency.setValueAtTime(f1,t);filter.frequency.exponentialRampToValueAtTime(f2,t+len);
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(Math.max(.0001,amp),t+Math.min(attack,len*.35));gain.gain.exponentialRampToValueAtTime(.0001,t+len);
  src.connect(filter);filter.connect(gain);gain.connect(master);track(src,[src,filter,gain],t,len);
 }
 function chime(t,f,len=.20,amp=.21){
  tone(t,f,f,len,amp,"sine",.004);tone(t,f*2.01,f*1.995,len*.62,amp*.30,"sine");
 }
 function metal(t,f,amp=.22,len=.11){
  tone(t,f,f*.86,len,amp,"triangle");tone(t,f*2.63,f*2.54,len*.67,amp*.25,"sine");noise(t,.045,amp*.48,4100,1500);
 }
 function thump(t,amp=.55,f=146,tail=.19){
  tone(t,f,42,tail,amp,"sine");noise(t,tail*.86,amp*.46,1450,210,"lowpass");noise(t,.075,amp*.33,3200,750,"bandpass");
 }
 function impact(t,step,hostile=false){
  const lift=1+Math.min(3,step)*.12,amp=.45+Math.min(3,step)*.05;
  thump(t,hostile?amp*1.13:amp,hostile?96:150*lift,.22);
  noise(t+.012,.22,hostile?.36:.26,hostile?520:1700,hostile?180:400,"lowpass");
  metal(t+.028,hostile?370:530*lift,.12,.12);
 }
 function play(name,delay=0,step=0){
  if(muted||!context||!available||env.document?.hidden||context.state==="closed"||(context.state!=="running"&&!resuming))return false;
  const t=context.currentTime+.012+Math.max(0,delay),lift=1+Math.min(3,step)*.12;
  try{
   switch(name){
    case "select":tone(t,970,630,.055,.11,"triangle");noise(t,.026,.045,3300,1300);break;
    case "deselect":tone(t,620,400,.05,.075,"triangle");break;
    case "deploy":thump(t,.37,124,.15);metal(t+.013,490,.10,.09);break;
    case "enemyDeploy":thump(t,.33,98,.15);metal(t+.016,285,.11,.09);break;
    case "captureFriendly":impact(t,step);chime(t+.08,554*lift,.18,.17);chime(t+.14,831*lift,.23,.16);break;
    case "captureEnemy":impact(t,step,true);tone(t+.06,370/lift,270/lift,.13,.17,"sawtooth");tone(t+.17,255/lift,160/lift,.23,.15,"triangle");break;
    case "reclaim":impact(t,step);[523,659,880].forEach((f,i)=>chime(t+.065+i*.062,f*lift,.23,.16));break;
    case "clash":metal(t,700,.16,.13);metal(t+.10,475,.15,.13);break;
    case "rpsLock":metal(t,1120,.17,.11);tone(t+.06,480,850,.17,.095,"triangle");break;
    case "rpsTie":metal(t,650,.14,.10);metal(t+.105,650,.14,.10);break;
    case "rpsWin":metal(t,1020,.25,.15);chime(t+.05,698,.20,.16);chime(t+.14,1047,.24,.16);break;
    case "rpsLose":metal(t,850,.23,.14);tone(t+.05,420,310,.14,.15,"triangle");tone(t+.15,290,180,.20,.13,"triangle");break;
    case "arm":chime(t,440,.12,.12);chime(t+.075,660,.16,.13);break;
    case "charge":tone(t,160,680,.40,.18,"triangle",.06);tone(t+.05,320,1120,.35,.09,"sawtooth",.05);noise(t,.43,.13,600,4800,"bandpass",1.3,.09);break;
    case "perfect":thump(t,.51,175,.19);noise(t,.23,.26,1800,6500,"bandpass");[587,880,1175].forEach((f,i)=>chime(t+.04+i*.075,f,.29,.21));break;
    case "good":thump(t,.24,135,.13);chime(t+.03,523,.20,.17);chime(t+.11,784,.23,.15);break;
    case "miss":tone(t,260,180,.11,.15,"triangle");tone(t+.12,170,98,.17,.11,"triangle");break;
    case "interceptAlert":[0,.21].forEach(dt=>{tone(t+dt,460,420,.13,.19,"sawtooth");tone(t+dt,690,630,.10,.07,"sine");});break;
    case "interceptGo":chime(t,1120,.13,.19);break;
    case "passiveStrike":noise(t,.13,.14,5800,1300,"bandpass",1.1);tone(t+.012,1220,190,.12,.10,"triangle");chime(t+.055,1047,.14,.09);break;
    case "shield":thump(t,.30,170,.16);metal(t+.02,610,.27,.20);chime(t+.075,784,.28,.20);chime(t+.14,1175,.30,.13);noise(t,.19,.16,1800,680,"bandpass");break;
    case "interceptFail":tone(t,320,160,.23,.16,"sawtooth");tone(t+.16,140,75,.24,.16,"triangle");break;
    case "takeoverArm":tone(t,470,770,.12,.12,"triangle");chime(t+.09,1047,.19,.12);break;
    case "takeoverCountdown":chime(t,520+step*150,.16,.14);break;
    case "takeoverSweep":tone(t,330*lift,110*lift,.36,.10,"triangle",.025);break;
    case "takeoverLock":metal(t,950*lift,.14,.16);chime(t+.045,784*lift,.16,.19);chime(t+.11,1175*lift,.22,.16);break;
    case "takeoverSuccess":thump(t,.32,135,.15);[523,698,932,1245].forEach((f,i)=>chime(t+i*.065,f,.23,.17));break;
    case "takeoverMiss":tone(t,490,215,.18,.14,"triangle");tone(t+.11,225,95,.22,.16,"sawtooth");break;
    case "takeoverImpact":thump(t,.46,145,.20);noise(t,.40,.24,1300,7000,"bandpass",.9,.045);tone(t+.03,1100,120,.28,.12,"sawtooth",.03);chime(t+.12,1047,.31,.17);break;
    case "victory":{thump(t,.26,145,.18);[392,523,659,784].forEach((f,i)=>chime(t+i*.12,f,i===3?.42:.23,.19));chime(t+.42,1047,.43,.15);chime(t+.42,659,.43,.10);break;}
    case "defeat":{[392,330,247,196].forEach((f,i)=>tone(t+i*.115,f,f*.96,.26,.16,"triangle"));tone(t+.31,98,65,.36,.20,"sine");break;}
    case "draw":chime(t,392,.19,.13);chime(t+.15,523,.27,.15);break;
    case "recruit":tone(t,320,780,.24,.11,"triangle",.025);[523,659,784].forEach((f,i)=>chime(t+.17+i*.075,f,.25,.17));break;
    case "recruitS":thump(t,.52,190,.24);tone(t,160,58,.52,.36,"sine");noise(t,.48,.22,700,5800,"bandpass",.8,.04);[392,523,659,880,1047,1319].forEach((f,i)=>chime(t+.12+i*.105,f,.40,.18));chime(t+.65,659,.43,.14);break;
    case "duplicate":chime(t,587,.19,.11);chime(t+.11,440,.22,.12);break;
    default:return false;
   }
   return true;
  }catch{return false;}
 }
 function captureBatch(board,indices,owner,delay=.075){
  let count=0;
  for(const cell of indices||[]){
   const cue=captureCue(board,cell,owner);
   if(cue){play(cue,delay+count*.105,count);count++;}
  }
  return count;
 }
 return {unlock,play,captureBatch,stopAll,setMuted,setVolume,get volume(){return volume},get muted(){return muted},get available(){return available}};
}
const api={createAudio,captureCue,PREF};
if(typeof module!=="undefined")module.exports=api;else root.ArcSound=createAudio(root);
})(typeof window!=="undefined"?window:globalThis);
