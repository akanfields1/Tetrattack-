/* User-composed Tetrattack score. Native media decoding, one active player,
   short fades only on scene changes; no animation or continuous JS audio work. */
(function(root){
"use strict";
const PREF="tetrattack-music-volume-v1";
const TRACKS={lobby:"/music/tetra-lobby.mp3",field:"/music/tetra-field.mp3"};
const clamp=v=>Number.isFinite(Number(v))?Math.min(1,Math.max(0,Number(v))):0;
function createMusic(env){
 let volume=.32;
 try{const val=env.localStorage?.getItem(PREF);if(val!==null&&val!==undefined)volume=clamp(val);}catch{}
 let audio=null,scene=null,loaded=null,unlocked=false,hidden=!!env.document?.hidden,available=typeof env.Audio==="function";
 let timer=null,changing=false,pending=null,revision=0;
 const schedule=(fn,ms)=>env.setTimeout(fn,ms);
 function cancelFade(){if(timer!==null){env.clearTimeout(timer);timer=null;}changing=false;}
 function pause(){cancelFade();revision++;pending=null;if(audio){audio.pause();audio.volume=0;}}
 function eligible(){return available&&unlocked&&!hidden&&volume>0&&!!scene;}
 function fade(to,ms,done){
  cancelFade();if(!audio){done?.();return;}
  const start=audio.volume,steps=Math.max(1,Math.ceil(ms/30));let i=0;
  changing=true;
  function tick(){
   timer=null;
   if(!audio)return;
   audio.volume=clamp(start+(to-start)*(++i/steps));
   if(i<steps)timer=schedule(tick,30);
   else{changing=false;done?.();}
  }
  timer=schedule(tick,30);
 }
 function start(){
  if(!eligible())return;
  try{
   if(!audio){
    audio=new env.Audio();
    audio.preload="auto";audio.loop=true;audio.volume=0;
   }
   if(loaded!==scene){
    revision++;pending=null;audio.pause();loaded=scene;
    audio.src=TRACKS[loaded];audio.volume=0;
   }
   if(pending||!audio.paused)return;
   const token=revision;
   const attempt=Promise.resolve(audio.play());pending=attempt;
   attempt.then(()=>{
    if(pending===attempt)pending=null;
    if(token!==revision||!eligible()||loaded!==scene){
     if(!eligible())audio.pause();
     return;
    }
    fade(volume,180);
   }).catch(()=>{
    // Autoplay restrictions or transient load errors: next trusted tap retries.
    if(pending===attempt)pending=null;
   });
  }catch{available=false;}
 }
 function sync(){
  if(!eligible()){pause();return;}
  if(audio&&loaded!==scene&&!audio.paused&&audio.volume>0){
   fade(0,150,()=>{if(eligible())start();});
  }else{
   cancelFade();
   if(audio&&loaded===scene&&!audio.paused&&!pending){fade(volume,120);}
   else start();
  }
 }
 function setScene(next){
  if(!Object.prototype.hasOwnProperty.call(TRACKS,next)||scene===next)return;
  scene=next;sync();
 }
 function unlock(){
  if(!unlocked)unlocked=true;
  if(!eligible()||changing||pending)return;
  if(!audio||audio.paused||loaded!==scene)sync();
 }
 function setVolume(next){
  volume=clamp(next);
  try{env.localStorage?.setItem(PREF,String(volume));}catch{}
  if(!eligible()){pause();return;}
  if(changing&&loaded===scene){cancelFade();audio.volume=volume;}
  if(audio&&loaded===scene&&!audio.paused&&!pending){audio.volume=volume;}
  else if(!changing)sync();
 }
 function setHidden(next){hidden=!!next;if(hidden)pause();else sync();}
 return {setScene,unlock,setVolume,setHidden,get volume(){return volume;},get available(){return available;}};
}
const api={createMusic,TRACKS,PREF};
if(typeof module!=="undefined")module.exports=api;else root.TetraMusic=createMusic(root);
})(typeof window!=="undefined"?window:globalThis);
