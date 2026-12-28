/* Paid writing jobs. /services/start/ takes the brief, locks it and sends it. /services/collect/ opens the finished work with the private code in the page address. */
(function(){
var S='https://tch-fulfilment.onrender.com',$=function(i){return document.getElementById(i)},q=new URLSearchParams(location.search);
var J={
cv:['CV rewrite',[['old','Your current CV','Paste the words, or add the file below. Rough is fine.',2],['job','The job you want','A job title, or paste the advert.',1],['wins','Three things you did well at work','Numbers help: how many, how much, how often.',1],['add','Licences, courses or languages to include','',0],['avoid','Anything to leave out','',0]]],
speech:['Speech',[['who','What is the occasion, who are you, and who is it about?','',1],['date','The date of the event','',1],['stories','Three or four stories or memories','A few lines each. The small details are the good bit.',1],['tone','How should it sound?','Funny, soft, dry, short, nervous. And who will be in the room?',1],['avoid','Anything we must not mention','',0]]],
proof:['Proofreading',[['text','Paste your document','Or add the file below.',0],['who','Who is it for?','',1],['style','Any house style or words to keep as they are','',0]]],
products:['Product descriptions',[['list','Your products','One per line or paste the supplier details. Sizes, materials and what is in the box.',1],['buyer','Who buys from you, and why you?','',1],['tone','Two or three words for how you sound','',0],['avoid','Claims or words to avoid','',0]]],
sheet:['Spreadsheet clean-up',[['need','What do you need at the end?','For example: one row per customer, sorted by surname.',1],['rules','Anything we should know about the columns','',0]]],
copy:['Website copy',[['site','Your website address, and which pages','Paste the words that are there now if you can.',1],['who','Who are your customers?','',1],['best','What are you best at?','',1],['facts','Prices, area and opening times','Only what you want on the page.',1],['next','What should people do next?','Call, book, message, visit.',1],['avoid','Anything to avoid','',0]]],
grant:['Grant application',[['fund','Which fund is it? Paste the link and the questions with their word limits','',1],['deadline','The closing date','',1],['org','Your group: who you are and who you help','',1],['project','What you want to do, where, when and for how many people','',1],['need','How you know it is needed','',1],['money','What it costs, line by line','',1]]]};
var enc=new TextEncoder();
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return x.toString(16).padStart(2,'0')}).join('')}
function b64(u){var s='';u=new Uint8Array(u);for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)}
function code(){var a=crypto.getRandomValues(new Uint8Array(21));return b64(a).replace(/\+/g,'-').replace(/\//g,'_')}
function due(n){var d=new Date();while(n>0){d.setDate(d.getDate()+1);var k=d.toISOString().slice(0,10);if(d.getDay()%6&&['2026-12-28','2027-01-01','2027-03-26','2027-03-29','2027-05-03','2027-05-31','2027-08-30','2027-12-27','2027-12-28'].indexOf(k)<0)n--}return d}
function say(d){return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}
function sleep(n){return new Promise(function(r){setTimeout(r,n)})}
function send(o,first){var n=0;return (function go(){return tchSend(o,{noForm:!first||n>0}).then(function(ok){if(ok)return true;if(++n>5)return false;return sleep(6000).then(go)})})()}
/* ---- services added later are plain data in /services/jobs.json: questions only, shown as text ---- */
async function more(){for(var i=0;i<4;i++){try{var r=await fetch('/services/jobs.json',{cache:'no-cache'});if(r.ok){var x=await r.json();Object.keys(x).forEach(function(k){if(/^[a-z]{3,20}$/.test(k)&&!Object.prototype.hasOwnProperty.call(J,k)&&Array.isArray(x[k])&&Array.isArray(x[k][1]))J[k]=x[k]});return}}catch(e){}await sleep(1500)}}
/* ---- brief ---- */
if($('f'))(async function(){var job=q.get('job'),C,sent;if(!Object.prototype.hasOwnProperty.call(J,job))await more();
if(!Object.prototype.hasOwnProperty.call(J,job)){Object.keys(J).forEach(function(k){var a=document.createElement('a');a.className='btn btn-secondary';a.textContent=J[k][0];a.href='?job='+k;$('jobs').appendChild(a)})}
else{$('pick').hidden=true;$('f').hidden=false;$('lede').textContent=J[job][0]+'. The more you tell us, the better it comes back. It takes about ten minutes.';
J[job][1].forEach(function(x){var l=document.createElement('label'),t=document.createElement('textarea');l.htmlFor=t.id='q-'+x[0];l.textContent=x[1];if(x[2]||!x[3]){var s=document.createElement('small');s.textContent=(x[2]+(x[3]?'':' You can leave this one empty.')).trim();l.appendChild(s)}t.required=!!x[3];t.maxLength=70000;$('q').appendChild(l);$('q').appendChild(t)});
if(window.tchWake)tchWake();
$('files').addEventListener('change',function(){var has=this.files.length>0;J[job][1].forEach(function(x){if(x[3]===2)$('q-'+x[0]).required=!has})}); /* 2 means: needed, unless a file is added */
$('f').addEventListener('submit',async function(e){e.preventDefault();if(sent)return;var said=$('said'),b=$('go'),fs=Array.from($('files').files),tot=fs.reduce(function(a,f){return a+f.size},0);
if(tot>300*1024){said.textContent='Those files come to '+Math.round(tot/1024)+' KB and the limit is 300 KB. Paste the words in the box above instead, or save a smaller copy.';return}
if(job==='sheet'&&!fs.length){said.textContent='Please add the file you want cleaned.';return}
if(job==='proof'&&!fs.length&&!$('q-text').value.trim()){said.textContent='Please paste your document or add the file.';return}
b.disabled=true;said.textContent='Sending. Please keep this page open.';C=C||code();var o={},by=due(3);J[job][1].forEach(function(x){o[x[1]]=$('q-'+x[0]).value.trim()});
var big=JSON.stringify(o),parts=[];for(var i=0;i<big.length;i+=9000)parts.push(['answers',big.slice(i,i+9000)]);
for(var k=0;k<fs.length;k++){var d=b64(await fs[k].arrayBuffer());for(var j=0;j<d.length;j+=12000)parts.push(['file '+(k+1)+' '+fs[k].name,d.slice(j,j+12000)])}
for(var n=0;n<parts.length;n++){said.textContent='Sending part '+(n+1)+' of '+parts.length+'. Please keep this page open.';
var ok=await send({_subject:'Service job: '+J[job][0],Type:'Service job',Job:job,Email:$('em').value.trim(),Payment:q.get('s')||'none given',Tier:q.get('t')||'','Collect code':C,'Ready by':by.toISOString().slice(0,10),Part:(n+1)+' of '+parts.length,What:parts[n][0],Text:parts[n][1]},false);
if(!ok){b.disabled=false;said.textContent='That did not go through. Your answers are still here, so please try again in a minute.';return}}
sent=true;var u=location.origin+'/services/collect/#'+C+'.'+by.toISOString().slice(0,10);$('f').hidden=true;$('done').hidden=false;$('by').textContent='the end of '+say(by);$('own').textContent=u;$('own').href=u;
$('mail').href='mailto:'+encodeURIComponent($('em').value.trim())+'?subject='+encodeURIComponent('My TCH job: collect it here')+'&body='+encodeURIComponent('My finished work will be here by '+say(by)+':\n\n'+u);$('wa').href='https://wa.me/?text='+encodeURIComponent('My TCH work will be here by '+say(by)+': '+u);
$('copy').onclick=function(){navigator.clipboard.writeText(u).then(function(){$('copy').textContent='Copied'})};try{localStorage.setItem('tchjob',u)}catch(x){}scrollTo(0,0)})}})();
/* ---- collection ---- */
if($('ch')){var m=/^#([A-Za-z0-9_-]{28})(?:\.(\d{4}-\d\d-\d\d))?$/.exec(location.hash),h=$('h'),l=$('l');
if(!m){h.textContent='This address is not complete';l.textContent='Please open the full address you saved when you sent us your job. It has a long code at the end.'}
else (async function(){var id=hex(await crypto.subtle.digest('SHA-256',enc.encode('id:'+m[1]))).slice(0,40),kb=await crypto.subtle.digest('SHA-256',enc.encode('key:'+m[1])),r=null;
for(var i=0;i<9&&!r;i++){try{r=await fetch(S+'/c/'+id,{cache:'no-store'})}catch(e){r=null}if(r&&r.status>=500)r=null;if(!r)await sleep(7000)}
if(!r){h.textContent='We cannot check just now';l.textContent='Please try again in a few minutes.';return}
if(r.status===404){var by=m[2]?new Date(m[2]+'T12:00:00'):null,late=by&&Date.now()>by.getTime()+12*36e5;h.textContent=late?'We are late, and we are sorry':'Not ready yet';l.textContent=late?'This should have been here by '+say(by)+'. Email us with your receipt number and choose: wait a little longer, or have your money back.':by?'It will be here by the end of '+say(by)+'. Keep this page address and come back then.':'Keep this page address and come back soon.';return}
try{var p=new Uint8Array(await r.arrayBuffer()),key=await crypto.subtle.importKey('raw',kb,{name:'AES-GCM'},false,['decrypt']),o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:p.slice(0,12)},key,p.slice(12))))}catch(e){h.textContent='We could not open it';l.textContent='Please check that you have the full page address.';return}
h.textContent='Your work is ready';l.textContent=o.note;o.files.forEach(function(f){var u=Uint8Array.from(atob(f.data),function(c){return c.charCodeAt(0)}),a=document.createElement('a'),d=document.createElement('p');a.className='btn btn-primary';a.href=URL.createObjectURL(new Blob([u],{type:f.type}));a.download=f.name;a.textContent='Download '+f.name;d.appendChild(a);$('out').appendChild(d)});
var k=document.createElement('p');k.textContent='Finished on '+o.made+'. It stays here for 60 days, so please save your copy.';$('out').appendChild(k);$('ch').hidden=false;
$('ch').addEventListener('submit',async function(e){e.preventDefault();var b=this.querySelector('button');b.disabled=true;$('cs').textContent='Sending.';var by=due(3),ok=await send({_subject:'Service job: changes',Type:'Service changes','Collect code':m[1],'Ready by':by.toISOString().slice(0,10),Changes:$('w').value.slice(0,9000)},false);b.disabled=ok;$('cs').textContent=ok?'Got it. The new version will be on this page by the end of '+say(by)+'.':'That did not go through. Please try again in a minute.'})})()}
})();
