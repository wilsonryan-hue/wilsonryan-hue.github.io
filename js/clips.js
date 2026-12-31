/* Little silent snippets from the film. They load and play only while on screen, and stay as still pictures
   for anyone who has asked for less movement or is saving data. */
(function(){var vs=[].slice.call(document.querySelectorAll('video.clip')),off=0;if(!vs.length)return;
if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)||(navigator.connection&&navigator.connection.saveData)||!window.IntersectionObserver)return;
function go(v){v.muted=true;var p=v.play();if(p)p.catch(function(){})}
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.seen=e.isIntersecting;if(e.isIntersecting&&!off)go(e.target);else e.target.pause()})},{threshold:.25});
vs.forEach(function(v){io.observe(v)});
var bs=[].slice.call(document.querySelectorAll('.clip-stop'));
bs.forEach(function(b){b.hidden=false;b.onclick=function(){off=!off;vs.forEach(function(v){if(off)v.pause();else if(v.seen)go(v)});bs.forEach(function(x){x.textContent=off?'Play the clips':'Pause the clips'})}});
})();
