/* ORDERS PAUSED, 31 December 2026. Our download service is off and we cannot yet prove cards reach the printer, so nobody may pay.
   To open again: set OPEN=true. Only when (1) the download service answers and (2) one real card order has been printed and posted. */
(function(){var OPEN=false;if(OPEN)return;
var Q='a[href*="buy.stripe.com/"],a[href*="book.stripe.com/"],#proof-pay',B='Orders paused',T='Orders are paused while we fix our printing and downloads. You can look round and use the free tools, but you cannot buy today. Already ordered? Email tchworks.shop@agentmail.to.';
function stop(e){var a=e.target&&e.target.closest&&e.target.closest(Q);if(a){e.preventDefault();e.stopImmediatePropagation()}}
document.addEventListener('click',stop,true);document.addEventListener('auxclick',stop,true);
function sweep(){document.querySelectorAll(Q).forEach(function(a){if(a.textContent!==B)a.textContent=B;if(a.id==='proof-pay'){if(!a.disabled)a.disabled=true}else if(a.getAttribute('aria-disabled')!=='true'){a.setAttribute('aria-disabled','true');a.style.opacity='.55';a.style.cursor='default'}})}
function start(){var d=document.createElement('div');d.id='tch-paused';d.setAttribute('role','status');d.textContent=T;d.style.cssText='background:#5e1020;color:#fff;font:600 16px/1.4 "DM Sans",system-ui,sans-serif;padding:12px 16px;text-align:center';document.body.insertBefore(d,document.body.firstChild);sweep();new MutationObserver(sweep).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href','disabled']})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start)})();
/* Visit counter. Sends one short line when someone arrives from outside, and one when they press a buy button:
   the page, the site they came from, and phone or computer. No cookie, nothing stored on the device, no name or
   address kept. Browsers that ask not to be tracked are left out. */
(function(){try{var n=navigator,h=location.hostname;if(n.globalPrivacyControl||n.doNotTrack==='1'||(n.webdriver&&!/[?&]counttest=1/.test(location.search))||!/tchworks\.co\.uk$/.test(h))return;
var U='https://tch-fulfilment.onrender.com/v';function s(k,x){try{var b=k+'|'+location.pathname.slice(0,90)+'|'+x+'|'+(innerWidth<760?'phone':'computer');n.sendBeacon(U,b)}catch(e){}}
var r='',m=/[?&]src=([A-Za-z0-9_-]{1,40})/.exec(location.search);try{r=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,''):''}catch(e){}
if(!/tchworks\.co\.uk$/.test(r))s('visit',(m?'tag '+m[1]:r||'direct').slice(0,60));
var done=0;function buy(w){if(done)return;done=1;setTimeout(function(){done=0},4000);s('buy',String(w||'').replace(/[^\w .-]/g,'').slice(0,60)||'-')}window.tchBuy=buy;
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="buy.stripe.com/"],a[href*="book.stripe.com/"],a[href*="gumroad.com/l/"]');if(a)buy('link')},true)}catch(e){}})();
