/* The card maker. Photos stay on this device until the buyer goes to pay. */
(function(){var M=window.TCHMake,$=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};if(!M||!$('#mk'))return;
var K=1529.5/500,S={layout:'full',head:'',sub:'',font:'mona',col:'red',pos:'bottom',msg:'',ifont:'caveat',speed:'budget'},ph=[],sel=0,D=null,want=0,step=0;
var IF={caveat:"'Caveat',cursive",dancing:"'Dancing Script',cursive",amatic:"'Amatic SC',cursive",playfair:"'Playfair Display',serif",poppins:"'Poppins',sans-serif"};
function lay(){return M.LAY[S.layout]}function need(){return lay().s.length}function got(){var n=0;for(var i=0;i<need();i++)if(ph[i])n++;return n}
function say(t){$('#mk-say').textContent=t||''}
function draw(){$('#mk-front').innerHTML=M.svg(S,ph,{ed:1,label:'Your card front'});mark();warn()}
function mark(){var g=$('#mk-front g[data-s="'+sel+'"]');$$('#mk-front g[data-s]').forEach(function(x){x.style.cursor=ph[+x.dataset.s]?'grab':'pointer';x.style.touchAction=ph[+x.dataset.s]?'none':'auto'});
 var p=ph[sel],t=$('#mk-tools');t.hidden=!p||sel>=need();if(p){$('#t-z').value=p.z;$('#t-x').value=p.x;$('#t-y').value=p.y}$('#mk-which').textContent=need()>1?'Photo '+(sel+1)+' of '+need():'Your photo'}
function warn(){var bad=[];for(var i=0;i<need();i++)if(ph[i]){var q=M.place(lay().s[i],ph[i]);if(ph[i].iw/(q.w*K)<.45)bad.push(i+1)}
 $('#mk-warn').textContent=bad.length?(need()>1?'Photo '+bad.join(' and ')+' is':'This photo is')+' small, or zoomed in a long way, so it may print a bit soft.':''}
var tq=0;function thumbs(){clearTimeout(tq);tq=setTimeout(function(){$$('#mk-lay button').forEach(function(b){var k=b.dataset.k,t=ph.map(function(p){return p&&Object.assign({},p,{src:p.t})});b.querySelector('i').innerHTML=M.svg(Object.assign({},S,{layout:k}),t,{ed:2});b.setAttribute('aria-pressed',k===S.layout)})},120)}
var sq=0;function save(){try{localStorage.setItem('tchmake',JSON.stringify(S))}catch(e){}clearTimeout(sq);sq=setTimeout(function(){M.store.set('draft',{S:S,ph:ph.map(function(p){return p&&{d:p.d,iw:p.iw,ih:p.ih,z:p.z,x:p.x,y:p.y,t:p.t}})}).catch(function(){})},500)}
function all(){draw();thumbs();save();side()}
function side(){$('#mk-pos').hidden=S.layout!=='full';$('#mk-cols').hidden=S.layout==='throne'||S.layout==='full';$('#mk-fixed').hidden=S.layout!=='throne';
 $('#mk-ins').textContent=S.msg;$('#mk-ins').style.fontFamily=IF[S.ifont];$('#mk-left').textContent=(255-S.msg.length)+' characters left';if(D){$('#mk-price').textContent='£'+D.prices.standard[S.speed].toFixed(2);$('#mk-when').textContent=D.speeds[S.speed].when}}
/* photos in */
function blob(d){var a=d.split(','),q=atob(a[1]),u=new Uint8Array(q.length);for(var i=0;i<q.length;i++)u[i]=q.charCodeAt(i);return new Blob([u],{type:'image/jpeg'})}
function shrink(img,w,h,max,q,turn){var s=Math.min(1,max/Math.max(w,h)),a=Math.round(w*s),b=Math.round(h*s),c=document.createElement('canvas');c.width=turn?b:a;c.height=turn?a:b;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);if(turn){x.translate(b,0);x.rotate(Math.PI/2)}x.drawImage(img,0,0,a,b);return{d:c.toDataURL('image/jpeg',q),w:c.width,h:c.height}}
function read(img,turn){var w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,a=shrink(img,w,h,2600,.9,turn),b=shrink(img,w,h,260,.7,turn);return{d:a.d,src:URL.createObjectURL(blob(a.d)),t:b.d,iw:a.w,ih:a.h,z:1,x:0,y:0}}
function open(src){return new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=no;i.src=src})}
function take(files){var fs=[].slice.call(files).filter(function(f){return /^image\//.test(f.type)||/\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)});if(!fs.length){say('That file is not a photo. Try a JPG or PNG.');return}
 var slots=[want];for(var i=0;i<4;i++)if(!ph[i]&&slots.indexOf(i)<0)slots.push(i);if(fs.length>1&&need()===1&&got()===0&&S.layout==='full'){S.layout=fs.length>2?'four':'two';slots=[0,1,2,3]}
 fs=fs.slice(0,slots.length);say('Getting your photo'+(fs.length>1?'s':'')+' ready…');var bad=0;
 fs.reduce(function(p,f,n){return p.then(function(){var u=URL.createObjectURL(f);return open(u).then(function(im){ph[slots[n]]=read(im);sel=slots[n]}).catch(function(){bad++}).then(function(){URL.revokeObjectURL(u)})})},Promise.resolve()).then(function(){
  if(sel>=need())sel=0;all();say(bad?'Your browser could not open '+(bad>1?'some of those photos':'that photo')+'. If it came from an iPhone, save it as a JPG first, or make the card on the phone itself.':got()<need()?'Good. This layout has room for '+(need()-got())+' more.':'Good. Drag the photo on the card to move it.');window.tchMade&&tchMade()})}
function ask(i){want=i;$('#mk-file').click()}
$('#mk-file').onchange=function(){if(this.files.length)take(this.files);this.value=''};$('#mk-add').onclick=function(){for(var i=0;i<need();i++)if(!ph[i])return ask(i);ask(sel<need()?sel:0)};
var pv=$('#mk-front');pv.addEventListener('dragover',function(e){e.preventDefault()});pv.addEventListener('drop',function(e){e.preventDefault();var g=e.target.closest&&e.target.closest('g[data-s]');want=g?+g.dataset.s:0;take(e.dataTransfer.files)});
/* move and pinch, straight on the card */
var pt={},dr=null;function im(i){return pv.querySelector('image[data-i="'+i+'"]')}function put(i){var q=M.place(lay().s[i],ph[i]),e=im(i);if(!e)return;e.setAttribute('x',q.x);e.setAttribute('y',q.y);e.setAttribute('width',q.w);e.setAttribute('height',q.h)}
function lim(v,a,b){return Math.max(a,Math.min(b,v))}
function shift(p,s,dx,dy){var q=M.place(s,p);if(q.w-s[2]>1)p.x=lim(p.x-dx*2/(q.w-s[2]),-1,1);if(q.h-s[3]>1)p.y=lim(p.y-dy*2/(q.h-s[3]),-1,1)}
pv.addEventListener('pointerdown',function(e){var g=e.target.closest('g[data-s]');if(!g)return;var i=+g.dataset.s;if(!ph[i])return;pt[e.pointerId]=[e.clientX,e.clientY];if(sel!==i){sel=i;mark()}dr=i;try{pv.setPointerCapture(e.pointerId)}catch(x){}});
pv.addEventListener('pointermove',function(e){if(dr==null||!pt[e.pointerId])return;var k=500/pv.firstElementChild.getBoundingClientRect().width,p=ph[dr],s=lay().s[dr],ids=Object.keys(pt),o=pt[e.pointerId];
 if(ids.length===2){var a=pt[ids[0]],b=pt[ids[1]],d0=Math.hypot(a[0]-b[0],a[1]-b[1]);pt[e.pointerId]=[e.clientX,e.clientY];a=pt[ids[0]];b=pt[ids[1]];p.z=lim(p.z*Math.hypot(a[0]-b[0],a[1]-b[1])/(d0||1),1,4)}
 else{shift(p,s,(e.clientX-o[0])*k,(e.clientY-o[1])*k);pt[e.pointerId]=[e.clientX,e.clientY]}put(dr)});
function up(e){if(!pt[e.pointerId])return;delete pt[e.pointerId];if(!Object.keys(pt).length){dr=null;mark();warn();save()}}pv.addEventListener('pointerup',up);pv.addEventListener('pointercancel',up);
pv.addEventListener('click',function(e){var g=e.target.closest('g[data-s]');if(g&&!ph[+g.dataset.s])ask(+g.dataset.s)});
pv.addEventListener('wheel',function(e){var g=e.target.closest('g[data-s]'),i=g&&+g.dataset.s;if(g&&ph[i]&&(e.ctrlKey||e.metaKey)){e.preventDefault();ph[i].z=lim(ph[i].z*(e.deltaY<0?1.06:.94),1,4);sel=i;put(i);mark();warn();save()}},{passive:false});
[['z','#t-z'],['x','#t-x'],['y','#t-y']].forEach(function(a){$(a[1]).oninput=function(){if(ph[sel]){ph[sel][a[0]]=+this.value;put(sel);warn();save()}}});
$('#t-turn').onclick=function(){var p=ph[sel];if(p)open(p.src).then(function(i){URL.revokeObjectURL(p.src);ph[sel]=read(i,1);all()})};$('#t-swap').onclick=function(){ask(sel)};$('#t-del').onclick=function(){if(ph[sel])URL.revokeObjectURL(ph[sel].src);ph[sel]=null;all();say('Photo taken off.')};
/* choices */
$('#mk-lay').innerHTML=Object.keys(M.LAY).map(function(k){return '<button type="button" data-k="'+k+'"><i></i><span>'+M.LAY[k].n+'</span></button>'}).join('');$$('#mk-lay button').forEach(function(b){b.onclick=function(){S.layout=b.dataset.k;if(sel>=need())sel=0;all();say(got()<need()?'This layout has room for '+need()+' photo'+(need()>1?'s':'')+'. Add '+(need()-got())+' more.':'')}});
$('#mk-cols').querySelector('div').innerHTML=Object.keys(M.COL).map(function(k){return '<label title="'+M.COL[k][0]+'"><input type="radio" name="col" value="'+k+'"><span style="background:'+M.COL[k][1]+'"></span><em>'+M.COL[k][0]+'</em></label>'}).join('');
$('#f-font').innerHTML=Object.keys(M.FN).map(function(k){return '<option value="'+k+'">'+M.FN[k]+'</option>'}).join('');
function bind(q,k){$(q).addEventListener('input',function(){S[k]=this.value;draw();thumbs();save();side()})}bind('#f-head','head');bind('#f-sub','sub');bind('#f-font','font');bind('#f-msg','msg');bind('#f-ifont','ifont');
$$('input[name=col],input[name=pos],input[name=speed]').forEach(function(r){r.onchange=function(){S[r.name]=r.value;all()}});
/* steps */
var tabs=$$('#mk-tabs button'),panes=$$('.mk-pane');function go(n,quiet){step=n;tabs.forEach(function(b,i){b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1});panes.forEach(function(p,i){p.hidden=i!==n});var ins=n===2;$('#mk').classList.toggle('typing',n===1||n===2);$('#mk-front').hidden=ins;$('#mk-inside').hidden=!ins;$('#mk-tip').hidden=ins;$('#mk-next').hidden=n===3;$('#mk-buy').hidden=n!==3;$('#mk-next').textContent=['Next: words on the front','Next: message inside','Next: delivery'][n]||'';
 if(!quiet){var b=$('#mk-tabs').getBoundingClientRect();if(b.top<0||b.top>innerHeight*.7)scrollTo({top:Math.max(0,scrollY+$('#mk').getBoundingClientRect().top-8)})}}
tabs.forEach(function(b,i){b.onclick=function(){go(i,1)};b.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=(i+d+4)%4;go(n,1);tabs[n].focus()}}});$('#mk-next').onclick=function(){if(step===0&&got()<need()){say(got()?'Add '+(need()-got())+' more photo'+(need()-got()>1?'s':'')+', or pick a layout with fewer.':'Add a photo first.');return}go(step+1)};
/* into the basket: cut each photo to exactly what shows on the card, at print size */
function cut(i){var p=ph[i],s=lay().s[i],q=M.place(s,p);return open(p.src).then(function(im){var up=Math.min(1,p.iw/(q.w*K)*1.15),c=document.createElement('canvas');c.width=Math.max(2,Math.round(s[2]*K*Math.max(up,.4)));c.height=Math.max(2,Math.round(c.width*s[3]/s[2]));var r=p.iw/q.w,x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,(s[0]-q.x)*r,(s[1]-q.y)*r,s[2]*r,s[3]*r,0,0,c.width,c.height);for(var k=.92,d=c.toDataURL('image/jpeg',k);d.length>1450000&&k>.5;){k-=.08;d=c.toDataURL('image/jpeg',k)}return{src:d,iw:c.width,ih:c.height,z:1,x:0,y:0}})}
$('#mk-go').onclick=function(){var b=this;if(!D)return;if(got()<need()){go(0);say('Add '+(got()?(need()-got())+' more photo'+(need()-got()>1?'s':'')+', or pick a layout with fewer.':'a photo first.'));return}
 var bk=[];try{bk=JSON.parse(localStorage.getItem('tchbasket')||'[]')}catch(e){}if(bk.filter(function(x){return x.size==='standard'&&x.speed===S.speed}).length>=D.maxq){$('#mk-err').textContent='Your basket already has '+D.maxq+' cards at that delivery speed, which is the most for one payment. Pay for those first.';return}
 b.disabled=true;b.textContent='Adding…';var id='pic-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),n=[];for(var i=0;i<need();i++)n.push(i);
 Promise.all(n.map(cut)).then(function(a){return Promise.all(a.map(function(p,i){return M.store.set(id+'-'+i,p)}))}).then(function(){
  bk.push({make:1,design:'make-'+S.layout,layout:S.layout,name:'Your own card: '+lay().n.toLowerCase(),size:'standard',speed:S.speed,headline:(S.head||S.sub||'Your photo card').trim(),head:S.head,sub:S.sub,font:S.font,col:S.col,pos:S.pos,palette:S.col,msg:S.msg,ifont:S.ifont,pics:n.map(function(i){return id+'-'+i})});
  localStorage.setItem('tchbasket',JSON.stringify(bk));location.href='/cards/basket/'}).catch(function(){b.disabled=false;b.textContent='Add to basket';$('#mk-err').textContent='Your browser would not save the photo. If you are in a private window, open this page in a normal one and try again.'})};
$('#mk-new').onclick=function(){if(!confirm('Start again? This clears the photos and words on this card.'))return;ph=[];sel=0;S.head=S.sub=S.msg='';$('#f-head').value=$('#f-sub').value=$('#f-msg').value='';go(0,1);all();say('')};
function show(){$('#f-head').value=S.head;$('#f-sub').value=S.sub;$('#f-msg').value=S.msg;$('#f-font').value=S.font;$('#f-ifont').value=S.ifont;$$('input[name=col],input[name=pos],input[name=speed]').forEach(function(r){r.checked=S[r.name]===r.value})}
var q=new URLSearchParams(location.search).get('layout');
fetch('/cards/templates.json').then(function(r){return r.json()}).then(function(d){D=d;side()}).catch(function(){$('#mk-err').textContent='The prices did not load. Refresh the page.'});
M.store.get('draft').catch(function(){}).then(function(v){var w=null;try{w=JSON.parse(localStorage.getItem('tchmake')||'null')}catch(e){}if(v&&v.S){S=Object.assign(S,v.S,w||{});if(!M.LAY[S.layout])S.layout='full';ph=(v.ph||[]).map(function(p){return p&&Object.assign({},p,{src:URL.createObjectURL(blob(p.d))})})}if(q&&M.LAY[q])S.layout=q;show();go(0,1);all();M.fonts().then(function(){draw();thumbs()});if(got())say('We kept your last card on this device.');try{M.tidy(JSON.parse(localStorage.getItem('tchbasket')||'[]'))}catch(e){}});
})();
