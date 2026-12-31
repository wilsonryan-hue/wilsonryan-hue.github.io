/* Make-your-own cards. One drawing routine for the maker, the basket, the proof and the print file, so what a buyer sees is what we print.
   Also keeps photos in the browser's own store, because they are too big for the basket. */
(function(root){
var W=500,H=700,uid=0;
var FF={mona:"'TCH Mona',sans-serif",brico:"'Bricolage Grotesque',sans-serif",fraunci:"'TCH Fraunces',serif",caveat:"'Caveat',cursive",playfair:"'Playfair Display',serif",poppins:"'Poppins',sans-serif",bebas:"'Bebas Neue',sans-serif",vibes:"'Great Vibes',cursive"};
var FN={mona:'Big and bold',brico:'Friendly bold',caveat:'Handwritten',fraunci:'Soft italic',playfair:'Classic serif',poppins:'Clean modern',bebas:'Tall poster',vibes:'Wedding script'};
var WT={mona:900,brico:800,fraunci:600,caveat:600,playfair:700,poppins:700,bebas:400,vibes:400},LH={mona:.95,brico:1.03,fraunci:1.1,caveat:.95,playfair:1.12,poppins:1.12,bebas:.95,vibes:1.08},CAP={mona:.72,brico:.72,fraunci:.72,caveat:.6,playfair:.71,poppins:.7,bebas:.7,vibes:.66};
var COL={red:['Red','#de552c','#fbf2e5','#f8d059'],pink:['Pink','#f0c7b9','#15132b','#106968'],yellow:['Yellow','#f8d059','#15132b','#8a2d10'],teal:['Teal','#106968','#fbf2e5','#f8d059'],night:['Midnight','#0a1a3f','#f2ead3','#e3ab3f'],wine:['Banquet red','#5e1020','#f2ead3','#e3ab3f'],blue:['Blue','#2a4dd1','#fbf2e5','#f8d059'],sage:['Sage','#9ab39b','#15132b','#15132b'],cream:['Cream','#fbf2e5','#15132b','#106968'],white:['White','#ffffff','#15132b','#de552c'],black:['Black','#15132b','#ffffff','#f8d059']};
/* s: photo spaces x,y,w,h (and shape, turn). t: where the words go x,y,w,h. */
var LAY={
full:{n:'Full photo',s:[[0,0,500,700]]},
below:{n:'Photo and words',s:[[0,0,500,480]],t:[34,506,432,160]},
frame:{n:'Framed',s:[[46,46,408,474]],t:[40,546,420,118]},
polaroid:{n:'Instant photo',s:[[72,70,356,356,'',-4]],t:[40,558,420,108]},
heart:{n:'Heart',s:[[42,52,416,400,'heart']],t:[36,490,428,170]},
two:{n:'Two photos',s:[[0,0,500,262],[0,438,500,262]],t:[30,282,440,136]},
four:{n:'Four photos',s:[[28,28,218,240],[254,28,218,240],[28,276,218,240],[254,276,218,240]],t:[30,540,440,128]},
throne:{n:'On the throne',s:[[137,208,226,300]],t:[96,590,308,72],fixed:1}
};
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var cx=null;function tw(s,f,z){if(!cx)cx=document.createElement('canvas').getContext('2d');cx.font=(WT[f]||700)+' 100px '+FF[f];return cx.measureText(s).width*z/100-(f==='mona'?s.length*z*.03:0)}
function wrap(s,f,z,w){var L=[],c='';s.split(/\s+/).filter(Boolean).forEach(function(p){var q=c?c+' '+p:p;if(c&&tw(q,f,z)>w){L.push(c);c=p}else c=q});if(c)L.push(c);return L}
function fit(s,f,w,h,max){for(var z=max;z>14;z-=z>60?2:1){var L=wrap(s,f,z,w);if(L.length*z*LH[f]<=h&&L.every(function(l){return tw(l,f,z)<=w}))return{L:L,z:z}}return{L:wrap(s,f,14,w),z:14}}
function line(s,x,y,f,z,c){return '<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="middle" font-family="'+FF[f]+'" font-weight="'+WT[f]+'" font-size="'+z.toFixed(1)+'"'+(f==='mona'?' letter-spacing="'+(-z*.03).toFixed(2)+'"':'')+' fill="'+c+'">'+esc(s)+'</text>'}
/* big words then the small line, centred in the box */
function wordsIn(it,b,ink,hi,max){var h=(it.head||'').trim(),s=(it.sub||'').trim(),f=FF[it.font]?it.font:'mona';if(!h&&!s)return '';
 var sf='caveat',S=s?fit(s,sf,b[2],h?b[3]*.34:b[3],h?38:max||90):null,sh=S?S.L.length*S.z*LH[sf]:0,g=S&&h?10:0,T=h?fit(h,f,b[2],b[3]-sh-g,max||90):null,th=T?T.L.length*T.z*LH[f]:0,y=b[1]+(b[3]-th-sh-g)/2,x=b[0]+b[2]/2,o='';
 if(T)T.L.forEach(function(l,i){o+=line(l,x,y+T.z*LH[f]*(i+.5)+T.z*CAP[f]/2,f,T.z,ink)});
 if(S)S.L.forEach(function(l,i){o+=line(l,x,y+th+g+S.z*LH[sf]*(i+.5)+S.z*CAP[sf]/2,sf,S.z,h?hi:ink)});return o}
function place(s,p){var k=Math.max(s[2]/p.iw,s[3]/p.ih)*(p.z||1),w=p.iw*k,h=p.ih*k;return{x:s[0]-(w-s[2])*(.5+(p.x||0)/2),y:s[1]-(h-s[3])*(.5+(p.y||0)/2),w:w,h:h,k:k}}
function shape(s){if(s[4]==='heart'){var x=s[0],y=s[1],w=s[2],h=s[3];return '<path d="M'+(x+w/2)+' '+(y+h)+'C'+(x+w*.36)+' '+(y+h*.86)+' '+x+' '+(y+h*.6)+' '+x+' '+(y+h*.31)+'C'+x+' '+(y-h*.02)+' '+(x+w*.38)+' '+(y-h*.12)+' '+(x+w/2)+' '+(y+h*.17)+'C'+(x+w*.62)+' '+(y-h*.12)+' '+(x+w)+' '+(y-h*.02)+' '+(x+w)+' '+(y+h*.31)+'C'+(x+w)+' '+(y+h*.6)+' '+(x+w*.64)+' '+(y+h*.86)+' '+(x+w/2)+' '+(y+h)+'Z"'}return '<rect x="'+s[0]+'" y="'+s[1]+'" width="'+s[2]+'" height="'+s[3]+'"'}
function spot(s,p,i,ed,u){var id='mk'+u+'_'+i,o='<clipPath id="'+id+'">'+shape(s)+'/></clipPath><g clip-path="url(#'+id+')" data-s="'+i+'">';
 if(p){var q=place(s,p);o+='<image data-i="'+i+'" href="'+esc(p.src)+'" x="'+q.x.toFixed(2)+'" y="'+q.y.toFixed(2)+'" width="'+q.w.toFixed(2)+'" height="'+q.h.toFixed(2)+'" preserveAspectRatio="none"/>'}
 else{var a=s[0]+s[2]/2,b=s[1]+s[3]/2;o+=shape(s)+' fill="#d9dbe3"/>';if(ed)o+=ed===2?'<path d="M'+(a-34)+' '+b+'H'+(a+34)+'M'+a+' '+(b-34)+'V'+(b+34)+'" stroke="#5c5a70" stroke-width="12" stroke-linecap="round"/>':'<g fill="none" stroke="#15132b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M'+(a-34)+' '+(b-34)+'h16l8 -12h20l8 12h16v44h-68z"/><circle cx="'+a+'" cy="'+(b-13)+'" r="12"/></g><text x="'+a+'" y="'+(b+48)+'" text-anchor="middle" font-family="\'Mona Sans\',sans-serif" font-size="25" font-weight="700" fill="#15132b">Add a photo</text>'}
 return o+'</g>'}
var CROWN='<path d="M-70 6L-82 -58L-40 -26L0 -78L40 -26L82 -58L70 6Z" fill="#e3b44a" stroke="#120a06" stroke-width="5" stroke-linejoin="round"/><path d="M-70 6H70V-14H-73Z" fill="#c69a35" stroke="#120a06" stroke-width="4"/><g fill="#efd27a" stroke="#120a06" stroke-width="4"><circle cx="-82" cy="-62" r="9"/><circle cx="82" cy="-62" r="9"/><circle cy="-82" r="11"/></g><circle cx="-36" cy="-4" r="6" fill="#234cae"/><circle cy="-4" r="6" fill="#b81c2c"/><circle cx="36" cy="-4" r="6" fill="#234cae"/>';
function torch(x){return '<g transform="translate('+x+' 250)"><circle cy="-46" r="92" fill="#f0a033" opacity=".16"/><circle cy="-46" r="54" fill="#f6b84a" opacity=".2"/><path d="M-13 0H13L7 74H-7Z" fill="#4a2c17" stroke="#120a06" stroke-width="4" stroke-linejoin="round"/><path d="M0 -92C24 -58 24 -34 15 -14H-15C-24 -34 -16 -54 0 -92Z" fill="#ef7d22" stroke="#120a06" stroke-width="4" stroke-linejoin="round"/><path d="M0 -58C12 -40 10 -28 7 -16H-7C-11 -28 -8 -40 0 -58Z" fill="#f8d059"/><path d="M-20 -14H20V2H-20Z" fill="#6b4323" stroke="#120a06" stroke-width="4"/></g>'}
function hall(u){var o='<rect width="500" height="700" fill="#3a332d"/><g stroke="#231d18" stroke-width="4">';for(var y=0,r=0;y<560;y+=56,r++){o+='<path d="M0 '+y+'H500"/>';for(var x=r%2?-40:0;x<540;x+=88)o+='<path d="M'+x+' '+y+'v56"/>'}
 o+='</g>'+torch(50)+torch(450)+'<path d="M92 580V206Q100 176 132 172Q170 112 250 106Q330 112 368 172Q400 176 408 206V580Z" fill="#5a3619" stroke="#120a06" stroke-width="6"/>';
 var c='mv'+u;o+='<clipPath id="'+c+'"><path id="q" d="M116 580V214Q166 142 250 136Q334 142 384 214V580Z"/></clipPath><g clip-path="url(#'+c+')"><rect x="100" y="120" width="300" height="470" fill="#7c1424"/><g stroke="#4a0a14" stroke-width="2.5">';
 for(var i=-14;i<16;i++)o+='<path d="M'+(100+i*34)+' 120l470 470M'+(400-i*34)+' 120l-470 470"/>';o+='</g></g><path d="M116 580V214Q166 142 250 136Q334 142 384 214V580" fill="none" stroke="#d9a63c" stroke-width="6"/><g fill="#e3b44a" stroke="#120a06" stroke-width="4"><circle cx="106" cy="190" r="17"/><circle cx="394" cy="190" r="17"/></g>';
 return o}
function svg(it,ph,o){o=o||{};ph=ph||[];var L=LAY[it.layout]||LAY.full,c=COL[it.col]||COL.red,u=++uid,b='',pic=function(i){return spot(L.s[i],ph[i],i,o.ed,u)},k=it.layout;
 if(k==='throne'){b=hall(u)+'<rect x="133" y="212" width="246" height="316" fill="#000" opacity=".35"/><rect x="127" y="198" width="246" height="320" fill="#fbf2e5" stroke="#120a06" stroke-width="5"/>'+pic(0)+'<g transform="translate(250 196)">'+CROWN+'</g><rect y="556" width="500" height="144" fill="#4a2c17"/><path d="M0 556H500" stroke="#120a06" stroke-width="7"/><path d="M0 684H500" stroke="#2c190c" stroke-width="5"/>'+((it.head||'').trim()||(it.sub||'').trim()?'<rect x="76" y="576" width="348" height="100" rx="5" fill="#f2ead3" stroke="#120a06" stroke-width="5"/>':'')+wordsIn(it,L.t,'#15132b','#8a2d10',62)}
 else if(k==='full'){var any=(it.head||'').trim()||(it.sub||'').trim(),top=it.pos==='top',g='mg'+u;b='<rect width="500" height="700" fill="'+c[1]+'"/>'+pic(0);if(any)b+='<linearGradient id="'+g+'" x1="0" x2="0" y1="'+(top?1:0)+'" y2="'+(top?0:1)+'"><stop offset="0" stop-color="#05060d" stop-opacity="0"/><stop offset=".55" stop-color="#05060d" stop-opacity=".5"/><stop offset="1" stop-color="#05060d" stop-opacity=".72"/></linearGradient><g pointer-events="none"><rect y="'+(top?0:380)+'" width="500" height="320" fill="url(#'+g+')"/>'+wordsIn(it,[32,top?34:492,436,174],'#fff','#f8d059',100)+'</g>'}
 else{var none=!(it.head||'').trim()&&!(it.sub||'').trim(),mv={frame:67,polaroid:69,heart:92,four:78}[k];b='<rect width="500" height="700" fill="'+c[1]+'"/>'+(none&&mv?'<g transform="translate(0 '+mv+')">':'<g>');
  if(k==='polaroid')b+='<g transform="rotate(-4 250 280)"><rect x="50" y="52" width="400" height="462" fill="#000" opacity=".22" transform="translate(7 9)"/><rect x="50" y="48" width="400" height="462" fill="#fff"/>'+pic(0)+'</g>';
  else for(var i=0;i<L.s.length;i++)b+=pic(i);
  if(k==='frame')b+='<rect x="36" y="36" width="428" height="494" fill="none" stroke="'+c[2]+'" stroke-width="4"/>';
  b+='</g>'+wordsIn(it,L.t,c[2],c[3],k==='below'||k==='heart'?92:74)}
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 700" width="500" height="700"'+(o.label?' role="img" aria-label="'+esc(o.label)+'"':'')+'>'+b+'</svg>'}
/* the browser's own store */
var dbp=null;function db(){return dbp||(dbp=new Promise(function(ok,no){try{var r=indexedDB.open('tchmake',1);r.onupgradeneeded=function(){r.result.createObjectStore('k')};r.onsuccess=function(){ok(r.result)};r.onerror=function(){dbp=null;no(r.error)}}catch(e){dbp=null;no(e)}}))}
function run(mode,fn){return db().then(function(d){return new Promise(function(ok,no){var t=d.transaction('k',mode),r=fn(t.objectStore('k'));t.oncomplete=function(){ok(r&&r.result)};t.onerror=t.onabort=function(){no(t.error)}})})}
var store={get:function(k){return run('readonly',function(s){return s.get(k)})},set:function(k,v){return run('readwrite',function(s){return s.put(v,k)})},del:function(k){return run('readwrite',function(s){return s.delete(k)})},keys:function(){return run('readonly',function(s){return s.getAllKeys()})}};
/* basket cards: photos fetched once, then drawn like any other card */
var have={};function load(items){var ks=[];items.forEach(function(x){(x.pics||[]).forEach(function(k){if(!have[k])ks.push(k)})});return Promise.all(ks.map(function(k){return store.get(k).then(function(v){if(v)have[k]=v}).catch(function(){})}))}
function pics(it){return (it.pics||[]).map(function(k){return have[k]||null})}
function whole(it){return pics(it).every(Boolean)}
function tidy(items){var keep={};items.forEach(function(x){(x.pics||[]).forEach(function(k){keep[k]=1})});return store.keys().then(function(a){return Promise.all(a.filter(function(k){return /^pic-/.test(k)&&!keep[k]}).map(store.del))}).catch(function(){})}
root.TCHMake={LAY:LAY,COL:COL,FN:FN,FF:FF,WT:WT,svg:svg,place:place,store:store,load:load,pics:pics,whole:whole,tidy:tidy,card:function(it){return svg(it,pics(it),{label:it.headline})},fonts:function(){return Promise.all(Object.keys(FF).map(function(f){return document.fonts.load(WT[f]+' 40px '+FF[f],'Aa').catch(function(){})}))}};
})(window);
