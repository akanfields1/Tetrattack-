/* Android-only transport with the same existing revision/checkpoint protocol. */
(function(root){
"use strict";
async function fetcher(url,options={}){
 if(url!=="/api/save")throw new Error("External connections disabled");
 const bridge=root.TetrattackNative;
 if(!bridge)throw new Error("Android save bridge unavailable");
 const data=JSON.parse(bridge.request(options.method||"GET",options.body||""));
 const status=Number(data.status);
 return {ok:status===200,status,json:async()=>({profile:data.profile,revision:data.revision})};
}
root.TetraOffline={fetcher};
})(window);
