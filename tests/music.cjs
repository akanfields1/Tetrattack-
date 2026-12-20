"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs");
const vm=require("node:vm");
function load(name){const c={module:{exports:{}},Promise,console};vm.runInNewContext(fs.readFileSync("game/"+name+".js","utf8"),c);return c.module.exports;}
const {createMusic,TRACKS,PREF}=load("music");
const {createAudio}=load("sound");
const flush=async()=>{await Promise.resolve();await Promise.resolve();};
(async()=>{
 let timers=new Map(),nextTimer=0,players=[],reject=false,plays=0;
 const store=new Map();
 class Audio{
  constructor(){this.paused=true;this.volume=0;this.currentTime=0;players.push(this);}
  set src(s){this.path=s;this.currentTime=0;}
  get src(){return this.path;}
  async play(){plays++;if(reject){reject=false;throw new Error("autoplay");}this.paused=false;}
  pause(){this.paused=true;}
 }
 const env={Audio,document:{hidden:false},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},setTimeout:fn=>{timers.set(++nextTimer,fn);return nextTimer;},clearTimeout:id=>timers.delete(id)};
 const advance=async()=>{for(let n=0;n<60;n++){await flush();if(timers.size===0){await flush();if(!timers.size)return;}const [id,fn]=timers.entries().next().value;timers.delete(id);fn();}assert.fail("fade did not finish");};
 const m=createMusic(env);
 m.setScene("lobby");assert.equal(players.length,0,"no autoplay before first interaction");
 reject=true;m.unlock();await advance();assert(players[0].paused);
 m.unlock();await advance();const a=players[0];assert.equal(a.src,TRACKS.lobby);assert(a.loop&&!a.paused);assert.equal(a.volume,.32);
 a.currentTime=24;const count=plays;m.setScene("lobby");m.unlock();await advance();assert.equal(a.currentTime,24);assert.equal(plays,count);
 m.setScene("field");await advance();assert.equal(a.src,TRACKS.field);assert.equal(players.length,1);assert.equal(a.volume,.32);
 a.currentTime=12;m.setHidden(true);assert(a.paused);assert.equal(timers.size,0);
 m.unlock();await advance();assert(a.paused);
 m.setHidden(false);await advance();assert.equal(a.currentTime,12);assert(!a.paused);
 m.setVolume(0);assert(a.paused);assert.equal(store.get(PREF),"0");
 m.setScene("lobby");await advance();assert(a.paused);m.setVolume(.55);await advance();assert.equal(a.src,TRACKS.lobby);assert(!a.paused);assert.equal(a.volume,.55);
 m.setScene("field");m.setScene("lobby");await advance();assert.equal(a.src,TRACKS.lobby);assert(!a.paused);
 m.setScene("field");m.setHidden(true);await advance();assert(a.paused);assert.equal(timers.size,0);
 m.setHidden(false);await advance();assert.equal(a.src,TRACKS.field);assert(!a.paused);
 assert.equal(createMusic(env).volume,.55,"music preference persists");
 store.set("arc-academy-sound-muted-v1","1");const s=createAudio(env);
 assert.equal(s.volume,0);assert(s.muted);s.setVolume(.6);assert.equal(s.volume,.6);assert(!s.muted);assert.equal(createAudio(env).volume,.6);s.setVolume(0);assert(s.muted);assert.equal(createMusic(env).volume,.55,"independent settings");
 for(const src of Object.values(TRACKS)){const stat=fs.statSync("game"+src);assert(stat.size>100000&&stat.size<2000000);}
 const h=fs.readFileSync("game/index.html","utf8"),ui=fs.readFileSync("game/ui.js","utf8");
 assert(h.includes('id="musicVolume"')&&h.includes('id="sfxVolume"')&&h.includes('music.js?v=46'));
 assert(ui.includes('Music.setScene("lobby")')&&ui.includes('Music.setScene("field")'));
 console.log("PASS: native loop, one player, autoplay retry, transitions, rapid switching, visibility suspension, resume, persisted independent controls, bundled media");
})().catch(e=>{console.error(e);process.exitCode=1;});
