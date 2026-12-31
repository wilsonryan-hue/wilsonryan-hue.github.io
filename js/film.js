/* The opening film on the homepage. Plays once each time someone opens the site in a new tab. Browsers do not let a page
   make noise until it is touched, so it tries with sound, and if that is refused it plays silently with a sound button. */
(function(){var btn=document.getElementById('filmgo');if(btn)btn.onclick=function(e){if(!window.HTMLDialogElement)return;e.preventDefault();film(1)};
film(0);
function film(tap){var again=tap||/[?&]film=1/.test(location.search);
try{if(!again&&(navigator.webdriver||sessionStorage.getItem('tchfilm')))return}catch(e){}
var calm=(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)||(navigator.connection&&navigator.connection.saveData);
if(calm&&!again)return;
var st=document.createElement('style');st.textContent='.film{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#05060d;color:#fff;overflow:hidden;transition:opacity .45s;font-family:"Mona Sans",system-ui,sans-serif}.film:focus{outline:0}.film.out{opacity:0}.film video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.film button{position:absolute;font-family:inherit;font-weight:700;font-size:17px;line-height:1;border:0;border-radius:999px;cursor:pointer;min-height:48px;padding:0 22px}.film .sk{top:max(16px,env(safe-area-inset-top));right:16px;background:rgb(5 6 13/.72);color:#fff;box-shadow:inset 0 0 0 1.5px rgb(255 255 255/.55)}.film .so{left:50%;bottom:max(28px,calc(env(safe-area-inset-bottom) + 20px));transform:translateX(-50%);background:#f8d059;color:#15132b;font-size:20px;min-height:60px;padding:0 32px;white-space:nowrap;box-shadow:0 8px 30px rgb(0 0 0/.5)}.film button:focus-visible{outline:3px solid #fff;outline-offset:3px}.film button[hidden]{display:none}';
var d=document.createElement('dialog');d.className='film';d.tabIndex=-1;d.setAttribute('autofocus','');d.setAttribute('aria-label','Opening film, 38 seconds');
d.innerHTML='<video playsinline preload="auto" poster="/img/film/poster.jpg" src="/img/film/new-card-in-town.mp4"></video><button class="sk" type="button">Skip to the shop</button><button class="so" type="button" hidden>Play with sound</button>';
var v=d.querySelector('video'),sk=d.querySelector('.sk'),so=d.querySelector('.so'),gone=0,o=document.documentElement;
function shut(){if(gone)return;gone=1;try{v.pause()}catch(e){}d.classList.add('out');setTimeout(function(){try{d.close()}catch(e){}d.remove();o.style.overflow=''},450)}
function loud(){v.muted=false;v.currentTime=0;so.hidden=true;v.play().catch(function(){so.hidden=false})}
sk.onclick=shut;so.onclick=loud;v.onclick=function(){if(v.muted||v.paused)loud()};v.onended=shut;v.onerror=shut;d.addEventListener('cancel',function(e){e.preventDefault();shut()});
document.head.appendChild(st);document.body.appendChild(d);if(!d.showModal){d.remove();return}
try{sessionStorage.setItem('tchfilm','1')}catch(e){}
d.showModal();o.style.overflow='hidden';
v.play().catch(function(){if(gone)return;v.muted=true;so.hidden=false;v.play().catch(function(){})});
}
})();
