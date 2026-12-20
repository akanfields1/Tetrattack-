(function(root){
"use strict";
// A read-only collection. Existing campaign, bond and comms rules remain the
// source of truth, so unlocked images never need a separate saved inventory.
function collect(profile,G,D,B,C,M){
 const items=[];
 for(const card of G.academy){
  if(!profile.owned.includes(card.id))continue;
  const add=(category,key,title,source)=>items.push({id:card.id+":"+key,operator:card.id,name:card.name,category,title,...source});
  if(M.hasPhoto(profile,card.id))add("selfie","selfie","Private selfie",{src:M.photoPath(card.id)});
  if(M.hasPhoto(profile,card.id,M.veteranIndex))add("selfie","veteran","50-win · "+M.threads[card.id][M.veteranIndex].photoTitle,{src:M.photoPath(card.id,M.veteranIndex)});
  const off=D.get(card)?.art;
  if(off)add("off-duty","original","Original off-duty portrait",{sprite:{src:"/assets/dossier-"+off[0]+".webp",cols:3,rows:1,col:off[1],row:0,ratio:D.artRatios?.[off[0]]||.5}});
  for(const [pose,title] of [["bond-casual","Casual outfit"],["bond-glamour","Glamour portrait"]]){
   const art=B.portrait(profile,card,pose);if(!art)continue;
   add("outfit",pose,title,{sprite:{src:"/assets/bond-"+art.sheet+".webp",cols:art.cols,rows:2,col:art.col,row:art.row,ratio:art.sheet==="astra"?2:art.ratio}});
  }
  const outfit=C.outfitFor(card.id);
  if(outfit&&C.outfitUnlocked(profile.campaign,card.id)){
   for(const [pose,label] of [["happy","Victory"],["determined","Field"],["angry","Captured"]])add("outfit","costume-"+pose,outfit.name+" · "+label,{src:"/assets/campaign/"+card.id+"-"+pose+".webp?v=37"});
  }
  if(outfit&&outfit.chapter!==null&&C.chapterStars(profile.campaign,outfit.chapter)===15)add("outfit","illustration",outfit.name+" · Illustration",{src:"/assets/campaign/illustration-"+outfit.chapter+".webp?v=37"});
 }
 // Put the bonus chat photos first, then the collected off-duty and costume art.
 const order={selfie:0,"off-duty":1,outfit:2};return items.sort((a,b)=>order[a.category]-order[b.category]);
}
root.TetraGallery={collect};
})(this);
