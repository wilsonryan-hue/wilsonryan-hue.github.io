(function(){
var E=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')};
var iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)};
var D=function(s){var p=String(s).split('-');return new Date(+p[0],p[1]-1,+p[2],12)};
window.d=function(s){var x=D(s);return isNaN(x)?'(add a date)':x.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})};
window.m=function(n){n=parseFloat(String(n).replace(/[£, ]/g,''))||0;return (n<0?'-':'')+'£'+Math.abs(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',')};
window.add=function(s,n){var x=D(s);x.setDate(x.getDate()+n);return isNaN(x)?'':iso(x)};
window.days=function(a,b){return Math.round((D(b)-D(a))/864e5)};
window.low=function(s){s=String(s||'').trim().replace(/\.$/,'');return /^[A-Z][a-z]/.test(s)?s.charAt(0).toLowerCase()+s.slice(1):s};
window.H=function(s){return '<h3>'+E(s)+'</h3>'};
window.P=function(s){return '<p>'+E(s)+'</p>'};
window.rows=function(r){return '<dl>'+r.map(function(x){return '<div><dt>'+E(x[0])+'</dt><dd>'+E(x[1])+'</dd></div>'}).join('')+'</dl>'};
window.two=function(r){return '<div class="two">'+r.map(function(x){return '<p><b>'+E(x[0])+'</b><br>'+E(x[1])+'</p>'}).join('')+'</div>'};
window.tot=function(a,b){return '<p class="tot"><span>'+E(a)+'</span><b>'+E(b)+'</b></p>'};
window.sign=function(a,b){return '<div class="two sgn"><p>'+E(a)+'<br><br>Signed and dated</p><p>'+E(b)+'<br><br>Signed and dated</p></div>'};
window.warn=function(s){return '<p class="wrn">'+E(s)+'</p>'};
/* Bank Rate on the 30 June or 31 December before, plus 8. Add a row every January and July. */
var R={'2023b':13,'2024a':13.25,'2024b':13.25,'2025a':12.75,'2025b':12.25,'2026a':11.75,'2026b':11.75,'2027a':12};
window.late=function(amt,due,to){amt=parseFloat(String(amt).replace(/[£, ]/g,''))||0;var s=add(due,1),x=D(s),r=R[x.getFullYear()+(x.getMonth()<6?'a':'b')],n=days(due,to),y=amt*(r||0)/100/365;return{start:s,rate:r,days:n,daily:y,int:Math.max(0,y*n),fix:amt<1000?40:amt<10000?70:100}};
window.mtd=function(s){var x=D(s),y=x.getFullYear(),L=[[y,1,7],[y,4,7],[y,7,7],[y,10,7],[y+1,1,7]].map(function(a){return new Date(a[0],a[1],a[2],23)});for(var i=0;i<L.length;i++)if(L[i]>=x)return d(iso(L[i]))};
window.TOOL=function(f){
 var F=document.getElementById('tool'),o=document.getElementById('paper'),I=[].slice.call(F.querySelectorAll('[data-k]')),now=new Date();
 I.forEach(function(i){var k=i.getAttribute('data-d');if(k){var x=new Date();x.setDate(now.getDate()+(k=='today'?0:+k));i.value=iso(x)}});
 var go=function(){var v={};I.forEach(function(i){v[i.getAttribute('data-k')]=i.inputMode=='decimal'?i.value.replace(/[£, ]/g,''):i.value});o.innerHTML=f(v)};
 F.addEventListener('input',go);F.addEventListener('submit',function(e){e.preventDefault()});go();
 document.getElementById('print').onclick=function(){window.print()};
 document.getElementById('copy').onclick=function(){var b=this,t=o.innerText.replace(/\n{3,}/g,'\n\n');var ok=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy the words'},1800)};if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok);else{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();ok()}};
};
})();
