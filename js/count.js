/* Visit counter. Sends one short line when someone arrives from outside, and one when they press a buy button:
   the page, the site they came from, and phone or computer. No cookie, nothing stored on the device, no name or
   address kept. Browsers that ask not to be tracked are left out. */
(function(){try{var n=navigator,h=location.hostname;if(n.globalPrivacyControl||n.doNotTrack==='1'||(n.webdriver&&!/[?&]counttest=1/.test(location.search))||!/tchworks\.co\.uk$/.test(h))return;
var U='https://tch-fulfilment.onrender.com/v';function s(k,x){try{var b=k+'|'+location.pathname.slice(0,90)+'|'+x+'|'+(innerWidth<760?'phone':'computer');n.sendBeacon(U,b)}catch(e){}}
var r='',m=/[?&]src=([A-Za-z0-9_-]{1,40})/.exec(location.search);try{r=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,''):''}catch(e){}
if(!/tchworks\.co\.uk$/.test(r))s('visit',(m?'tag '+m[1]:r||'direct').slice(0,60));
var done=0;function buy(w){if(done)return;done=1;setTimeout(function(){done=0},4000);s('buy',String(w||'').replace(/[^\w .-]/g,'').slice(0,60)||'-')}window.tchBuy=buy;
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="buy.stripe.com/"],a[href*="book.stripe.com/"],a[href*="gumroad.com/l/"]');if(a)buy('link')},true)}catch(e){}})();
