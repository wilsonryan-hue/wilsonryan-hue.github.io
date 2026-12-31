(function(){
function $(s,r){return (r||document).querySelector(s)}function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
var IF={caveat:"'Caveat',cursive",dancing:"'Dancing Script',cursive",amatic:"'Amatic SC',cursive",playfair:"'Playfair Display',serif",poppins:"'Poppins',sans-serif"};
function getB(){try{return JSON.parse(localStorage.getItem('tchbasket')||'[]')}catch(e){return[]}}
function cardCode(x){var h=5381;x=String(x);for(var i=0;i<x.length;i++)h=(h*33+x.charCodeAt(i))>>>0;return h.toString(36)}
function setB(b){try{localStorage.setItem('tchbasket',JSON.stringify(b))}catch(e){alert('Your browser could not save the basket (photo too large?). Try a smaller photo.');return false}cnt();return true}
function cnt(){var c=$('#bcount');if(c)c.textContent=getB().length}cnt();
function money(n){return '\u00a3'+Number(n).toFixed(2)}
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
// filters + sort
var fb=$('.filters');if(fb){var tiles=$$('.grid .tile'),gridEl=$('.grid');
 var qs=new URLSearchParams(location.search);$$('select[data-k]',fb).forEach(function(x){var v=qs.get(x.dataset.k);if(v)x.value=v});
 function apply(){var f={};$$('select[data-k]',fb).forEach(function(x){if(x.value)f[x.dataset.k]=x.value});var n=0;
  tiles.forEach(function(t){var ok=Object.keys(f).every(function(k){return (k==='style'?t.dataset.style:t.dataset[k])===f[k]});t.hidden=!ok;if(ok)n++});
  var so=$('select[data-sort]',fb).value;tiles.slice().sort(function(a,b){return so==='n'?a.dataset.n.localeCompare(b.dataset.n):(+a.dataset.i)-(+b.dataset.i)}).forEach(function(t){gridEl.appendChild(t)});
  $('.fcount',fb).textContent=n+' designs'}
 $$('select',fb).forEach(function(x){x.addEventListener('change',apply)});apply()}
var D=null;function data(cb){if(D)return cb(D);fetch('/cards/templates.json').then(function(r){return r.json()}).then(function(d){D=d;cb(d)})}
function svgFor(it,d){if(it.make)return TCHMake.card(it);var t=null;d.templates.some(function(x){if(x.id===it.design){t=Object.assign({},x);return true}});if(!t)return'';var pal=null;d.templates.some(function(x){if(x.palette===it.palette){pal=x.pal;return true}});if(pal)t.pal=pal;
 var s=TCHCards.render(t,{headline:it.headline,sub:it.sub,font:it.font,photo:it.photo});if(it.size==='square')s=t.v===3?s.replace('viewBox="0 0 500 700"','viewBox="-100 0 700 700"'):s.replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ').replace('viewBox="0 0 500 700"','viewBox="0 100 500 500"');return s}
function frontHTML(it,d,w){return it.make?TCHMake.card(it):it.ready?'<img src="'+esc(it.img)+'" alt="'+esc(it.name+', front')+'" width="'+(w||90)+'" height="'+Math.round((w||90)*1.4)+'">':svgFor(it,d)}
// ===== ready-made designed cards (product page): no editor, fixed print file
var rm=$('#rm');if(rm)$('#rm-add').onclick=function(){data(function(d){var sp=$('input[name=rm-speed]:checked',rm),b=getB(),it={design:rm.dataset.id,ready:1,slug:rm.dataset.slug,name:rm.dataset.name,size:'standard',speed:sp?sp.value:'budget',headline:rm.dataset.front,sub:'',msg:rm.dataset.msg,ifont:'caveat',img:rm.dataset.img,inside:rm.dataset.inside,print:rm.dataset.print},
 same=b.filter(function(x){return x.size===it.size&&x.speed===it.speed}).length;
 if(same>=d.maxq){if(confirm('Checkout takes up to '+d.maxq+' cards of the same size and delivery per payment. For more, send a free bulk request and we reply with a fixed quote within 1 working day. Open the bulk order form?'))location.href='/cards/bulk/';return}
 b.push(it);if(setB(b))location.href='/cards/basket/'})};
// ===== editor
if($('#ed'))data(function(d){var qd=new URLSearchParams(location.search).get('d'),rdy=(d.ready||[]).filter(function(r){return r.id===qd||r.slug===qd})[0];if(rdy){location.replace('/cards/d/'+rdy.slug+'/');return}var ALL=d.templates,T=ALL.filter(function(t){return !t.hidden}),byId={},pals={};T.forEach(function(t){if(!pals[t.palette])pals[t.palette]=t.pal});T.forEach(function(t){byId[t.id]=t});
 var q=new URLSearchParams(location.search),cur=byId[q.get('d')]||byId[$('#f-design').getAttribute('data-default')]||T[0],photo=null,sd=$('#f-design'),sp=$('#f-pal');
 sd.innerHTML='';T.forEach(function(t){var o=document.createElement('option');o.value=t.id;o.textContent=t.name;sd.appendChild(o)});
 Object.keys(pals).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=k.replace(/^tch /,'').replace(/^./,function(c){return c.toUpperCase()});sp.appendChild(o)});
 function val(n){var r=$('input[name='+n+']:checked');return r?r.value:null}
 function item(){return{design:cur.id,name:cur.name,size:val('size'),speed:val('speed'),headline:$('#f-head').value,sub:$('#f-sub').value,font:$('#f-font').value,palette:sp.value,photo:photo,msg:$('#f-msg').value,ifont:$('#f-ifont').value}}
 function load(t){cur=t;sd.value=t.id;$('#f-head').value=t.headline;$('#f-sub').value=(t.kicker!=null?t.kicker:t.sub)||'';$('#f-font').value=t.font;sp.value=t.palette;$('#f-msg').value=t.inside;draw()}
 function draw(){var it=item();$('#pv-front').innerHTML=svgFor(it,d);$('#pv-front').classList.toggle('sq',it.size==='square');$('#ins-text').textContent=it.msg;$('#ins-text').style.fontFamily=IF[it.ifont];
  $('#f-count').textContent=(255-it.msg.length)+' characters left';$('#f-price').innerHTML=money(d.prices[it.size][it.speed])+' <small>card + delivery to one UK address</small>';
  $('#pv-note').textContent=d.sizes[it.size].label+' '+d.sizes[it.size].dims+(it.size==='square'&&cur.v!==3?' (top and bottom of the design are trimmed to square)':'')}
 $$('#ed input,#ed select,#ed textarea').forEach(function(e){if(e.id!=='f-photo'&&e.id!=='f-design')e.addEventListener('input',draw);e.addEventListener('change',draw)});
 sd.addEventListener('change',function(){load(byId[sd.value]);history.replaceState(null,'','?d='+sd.value)});
 $('#f-photo').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;var img=new Image();img.onload=function(){var c=document.createElement('canvas'),s=Math.min(1,1400/Math.max(img.width,img.height));c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);photo=c.toDataURL('image/jpeg',.82);draw()};img.src=URL.createObjectURL(f)});
 $$('.ed-tabs button').forEach(function(b){b.onclick=function(){$$('.ed-tabs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');$('#pv-front').hidden=b.dataset.v!=='front';$('#pv-inside').hidden=b.dataset.v!=='inside'}});
 $('#f-add').onclick=function(){var b=getB(),it=item(),same=b.filter(function(x){return x.size===it.size&&x.speed===it.speed}).length;if(same>=d.maxq){if(confirm('Checkout takes up to '+d.maxq+' cards of the same size and delivery per payment. For more, send a free bulk request and we reply with a fixed quote within 1 working day. Open the bulk order form?'))location.href='/cards/bulk/';return}b.push(it);if(setB(b))location.href='/cards/basket/'};
 load(cur)});
// ===== basket
if($('#basket')&&window.tchWake)tchWake();
if($('#basket'))data(function(d){(window.TCHMake?TCHMake.load(getB()).then(function(){return TCHMake.fonts()}):Promise.resolve()).then(function(){basket(d)},function(){basket(d)})});
function basket(d){var box=$('#basket');
 function groups(b){var g={};b.forEach(function(it,i){var k=it.size+'|'+it.speed;(g[k]=g[k]||[]).push(i)});return g}
 function render(){var b=getB();if(!b.length){box.innerHTML='<p>Your basket is empty. <a href="/cards/">Find a card</a>.</p>';return}
  var g=groups(b),h='';Object.keys(g).forEach(function(k){var p=k.split('|'),n=g[k].length,price=d.prices[p[0]][p[1]];
   h+='<div class="bgroup"><h2>'+esc(d.sizes[p[0]].label)+', '+esc(d.speeds[p[1]].label)+'</h2>';
   g[k].forEach(function(i){var it=b[i],rc=it.rcpt||{};h+='<div class="bitem">'+frontHTML(it,d)+'<div><b>'+esc(it.headline)+'</b><br><small>'+esc(it.name)+(it.ready?' (ready-made, not editable)':'')+'</small><br><small>'+(it.msg?'Inside: '+esc(it.msg).slice(0,400):'Blank inside')+'</small>'+(it.make&&!TCHMake.whole(it)?'<br><b>We have lost the photo for this card on this device. Remove it and make it again.</b>':'')+'<details class="rcpt"'+(rc.line1?' open':'')+' data-i="'+i+'"><summary>'+(rc.line1?'Send to: '+esc(rc.name||'')+', '+esc(rc.postcode||''):'Send this card straight to someone else (optional)')+'</summary><label>Recipient name<br><input data-r="name" value="'+esc(rc.name||'')+'" autocomplete="off"></label><br><label>Address line 1<br><input data-r="line1" value="'+esc(rc.line1||'')+'" autocomplete="off"></label><br><label>Address line 2 (optional)<br><input data-r="line2" value="'+esc(rc.line2||'')+'" autocomplete="off"></label><br><label>Town<br><input data-r="town" value="'+esc(rc.town||'')+'" autocomplete="off"></label><br><label>Postcode<br><input data-r="postcode" value="'+esc(rc.postcode||'')+'" autocomplete="off"></label></details></div><div>'+money(price)+'<br><button data-rm="'+i+'">Remove</button> <a href="'+(it.make?'/cards/make/':it.ready?'/cards/d/'+esc(it.slug)+'/':'/cards/create/?d='+it.design)+'">Add another</a></div></div>'});
   h+=(n>=d.maxq?'<p class="small">That is the most for one payment. Need more? <a href="/cards/bulk/">Bulk orders (6+ cards)</a>.</p>':'')+'<p><b>'+n+' card'+(n>1?'s':'')+': '+money(price*n)+'</b> including delivery to one address.</p><button class="btn wide" data-go="'+k+'">Check proof and pay</button></div>'});
  if(Object.keys(g).length>1)h='<p class="small">Cards with different sizes or delivery speeds are paid in separate payments.</p>'+h;
  box.innerHTML=h;$$('[data-rm]',box).forEach(function(x){x.onclick=function(){var b=getB();b.splice(+x.dataset.rm,1);setB(b);render()}});
  $$('[data-go]',box).forEach(function(x){x.onclick=function(){proof(x.dataset.go)}});
  $$('details.rcpt input',box).forEach(function(inp){inp.addEventListener('change',function(){var b=getB(),i=+inp.closest('details').dataset.i;if(!b[i])return;b[i].rcpt=b[i].rcpt||{};b[i].rcpt[inp.dataset.r]=inp.value.trim();setB(b)})})}
 function proof(k){var b=getB(),idx=groups(b)[k],h='';if(idx.some(function(i){return b[i].make&&!TCHMake.whole(b[i])})){alert('One card has lost its photo on this device. Remove it and make it again.');return}var nr=0;idx.forEach(function(i){var it=b[i];if(it.ready){nr++;h+='<div class="pitem">'+frontHTML(it,d,200)+'<img class="pins-img" src="'+esc(it.inside)+'" alt="Inside of the card: '+esc(it.msg)+'" width="1000" height="621"></div>'}else h+='<div class="pitem">'+svgFor(it,d)+'<div class="pins" style="font-family:'+IF[it.ifont]+'">'+(it.msg?esc(it.msg):'<i style="font:400 15px sans-serif;color:#5c5a70">Left blank for you to write in</i>')+'</div></div>'});
  var pc=$('#proof-cancel');if(pc){var rmsg='<b>Cancellation rights:</b> ready-made designs are standard (not personalised) cards, so you can cancel within 14 days of delivery. Email us, then post the unused card back; we refund the item price within 14 days of getting it back. You pay return postage unless the card was faulty or our mistake. See our <a href="/terms.html#cancel">terms</a>.';
   if(nr===idx.length)pc.innerHTML=rmsg;else if(nr>0)pc.innerHTML=pc.getAttribute('data-default')+'<br><br>'+rmsg;else pc.innerHTML=pc.getAttribute('data-default')}
  $('#proof-items').innerHTML=h;$('#proof').hidden=false;$('#proof-ok').checked=false;$('#proof-pay').disabled=true;
  var n=idx.length,pr=d.prices[k.split('|')[0]][k.split('|')[1]];$('#proof-note').textContent='Secure payment page will show '+n+' x '+money(pr)+' = '+money(pr*n)+'. The quantity is fixed to match your basket.';
  $('#proof-ok').onchange=function(){$('#proof-pay').disabled=!this.checked};
  $('#proof-back').onclick=function(){$('#proof').hidden=true};
  $('#proof-pay').onclick=function(){var btn=this;btn.disabled=true;btn.textContent='Saving your cards...';
   var code='TCH-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase(),email=$('#proof-email').value.trim(),items=idx.map(function(i){return b[i]});
   var payload={_cc:'tchworks.shop@agentmail.to',_subject:'Card order '+code,_captcha:'false',_template:'box',order:code,email:email,size:k.split('|')[0],speed:k.split('|')[1],count:items.length,ready_ids:items.filter(function(x){return x.ready}).map(function(x){return x.design}).join(','),print_files:items.filter(function(x){return x.ready}).map(function(x){return 'https://www.tchworks.co.uk'+x.print}).join(' '),expected_total_pence:Math.round(d.prices[k.split('|')[0]][k.split('|')[1]]*100)*items.length,
    cards:JSON.stringify(items.map(function(it){var c=Object.assign({},it);delete c.photo;if(c.make){c.photos=c.pics.length;delete c.pics;delete c.palette;delete c.headline}if(c.ready){c.print='https://www.tchworks.co.uk'+c.print}c.hasPhoto=!!it.photo||!!it.make;return c}))};
   var rcpts=items.map(function(it,n){var r=it.rcpt||{};return r.line1?('Card '+(n+1)+' ('+(it.headline||it.name||'')+'): '+(r.name||'')+', '+r.line1+(r.line2?', '+r.line2:'')+', '+(r.town||'')+', '+(r.postcode||'')):''}).filter(Boolean);if(rcpts.length)payload.recipient_addresses=rcpts.join(' | ');
   localStorage.setItem('tchlast',JSON.stringify({code:code,group:k,count:items.length,photo:false,total:Math.round(d.prices[k.split('|')[0]][k.split('|')[1]]*100)*items.length,expected_total_pence:Math.round(d.prices[k.split('|')[0]][k.split('|')[1]]*100)*items.length,email:email,t:Date.now()}));
   function go(){var u=d.links[k+'|'+items.length]+'?client_reference_id='+encodeURIComponent(code+'_c_'+items.map(function(x){return cardCode(x.design)}).join('-'));if(email)u+='&prefilled_email='+encodeURIComponent(email);if(window.tchBuy)tchBuy('basket');location.href=u}
   /* two routes; leave for payment once our own server has the details. If it is slow, the thank-you page sends them again */
   try{localStorage.setItem('tchorder',JSON.stringify(payload))}catch(e){}
   var left=0,pics=[],opt={};function leave(){if(!left){left=1;go()}}
   items.forEach(function(it,n){if(it.make)TCHMake.pics(it).forEach(function(p,m){pics.push({card:n+1,n:m+1,src:p.src})});else if(it.photo)pics.push({card:n+1,n:1,src:it.photo})});
   function last(){tchSend(payload,opt).then(function(ok){if(ok)localStorage.removeItem('tchorder');leave()});setTimeout(leave,10000)}
   if(!pics.length)return last();
   /* cards with photos: nobody pays until our server says it has every photo */
   payload.photos=pics.length;try{localStorage.setItem('tchorder',JSON.stringify(payload))}catch(e){}
   var er=$('#proof-err');if(!er){er=document.createElement('p');er.id='proof-err';er.setAttribute('role','alert');btn.parentNode.insertBefore(er,btn.nextSibling)}er.textContent='';
   function told(n){btn.textContent='Sending your photo'+(pics.length>1?'s, '+Math.min(n+1,pics.length)+' of '+pics.length:'')+'…'}told(0);
   tchPhotos(pics,code,told).then(function(ok){if(!ok){btn.disabled=false;btn.textContent='Try again';er.innerHTML='<b>Your photo did not reach us, so we have not taken you to pay.</b> Check your signal and try again. Still stuck? Email <a href="mailto:tchworks.shop@agentmail.to">tchworks.shop@agentmail.to</a>.';return}
    btn.textContent='Opening secure payment…';
    try{var fd=new FormData();Object.keys(payload).forEach(function(x){fd.append(x,payload[x])});pics.forEach(function(x){var q=atob(x.src.split(',')[1]),u8=new Uint8Array(q.length);for(var z=0;z<q.length;z++)u8[z]=q.charCodeAt(z);fd.append('photo'+x.card+'_'+x.n,new Blob([u8],{type:'image/jpeg'}),code+'-card'+x.card+'-photo'+x.n+'.jpg')});opt.form={method:'POST',headers:{Accept:'application/json'},body:fd}}catch(e){}
    last()})}}
 render()}
// ===== thanks
var ty=$('#ty');if(ty){try{var o=JSON.parse(localStorage.getItem('tchlast')||'null'),sid=new URLSearchParams(location.search).get('session_id')||'';
 if(o){ty.innerHTML='<p><b>Your order code:</b> '+esc(o.code)+'</p>';
  if(o.photo)ty.innerHTML+='<p><b>One more thing: your photo.</b> Please email the original to <a href="mailto:tchworks.shop@agentmail.to?subject=Photo%20for%20'+encodeURIComponent(o.code)+'">tchworks.shop@agentmail.to</a> with that code. The copy from your phone or camera prints sharper than the one in the preview.</p>';
  if(!o.paid){var un=null;try{un=JSON.parse(localStorage.getItem('tchorder')||'null')}catch(e){}
   if(un&&un.order===o.code){un.note='sent again after payment';var say=document.createElement('p');say.textContent='Saving your card details…';ty.appendChild(say);var tries=0;(function again(){tchSend(un,{noForm:tries>0}).then(function(ok){if(ok){localStorage.removeItem('tchorder');say.textContent='We have your card details.'}else if(++tries<5)setTimeout(again,9000);else{say.innerHTML='<b>We could not save your card details just now.</b> <a href="'+tchMail(un,'Card order '+un.order).replace(/"/g,'%22')+'">Email them to us with one tap</a>, and we will print from that.'}})})()}
   tchSend({_cc:'tchworks.shop@agentmail.to',_subject:'Card order PAID '+o.code,_captcha:'false',order:o.code,paid:'yes',stripe_session:sid,count:o.count,expected_total_pence:o.total});
   var b=getB().filter(function(it){return it.size+'|'+it.speed!==o.group});setB(b);o.paid=true;localStorage.setItem('tchlast',JSON.stringify(o))}
  if(getB().length)ty.insertAdjacentHTML('beforeend','<p>You still have cards in your <a href="/cards/basket/">basket</a> for a different size or delivery speed.</p>')}}catch(e){}}
})();
(function(){var n=document.querySelector('.shopnav'),c=n&&n.querySelector('.cw');if(!c)return;function u(){n.classList.toggle('end',c.scrollLeft+c.clientWidth>=c.scrollWidth-4)}c.addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u()})();
