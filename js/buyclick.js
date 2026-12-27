/* TCH buy-click marker (29 Nov 2026). On a real click of a Stripe buy link, append "__h" to client_reference_id
   so Stripe sessions from real clicks can be told apart from crawler/preview loads of the raw href. */
(function(){function mark(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="buy.stripe.com/"],a[href*="book.stripe.com/"]');if(!a)return;
try{var u=new URL(a.href),r=u.searchParams.get('client_reference_id')||'nr';if(!/__h$/.test(r)){u.searchParams.set('client_reference_id',(r.replace(/[^A-Za-z0-9_-]/g,'_').slice(0,197))+'__h');a.href=u.toString()}}catch(x){}}
document.addEventListener('click',mark,true);document.addEventListener('auxclick',mark,true);document.addEventListener('contextmenu',mark,true)})();

/* carry the campaign tag: if this page was opened with ?src=..., keep it on links to other TCH pages and add it to the
   Stripe reference, so a sale can be traced to a post. Uses the page address only: no cookies, nothing stored. */
(function(){var m=/[?&]src=([A-Za-z0-9_-]{1,40})/.exec(location.search);if(!m)return;var t=m[1];document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;
try{var u=new URL(a.href);if(u.origin===location.origin&&u.searchParams.get('src')!==t){u.searchParams.set('src',t);a.href=u.toString()}
else if(/^b(uy|ook)\.stripe\.com$/.test(u.hostname)){var r=u.searchParams.get('client_reference_id')||'nr';if(r.indexOf(t)<0&&!/^TCH-/.test(r)){u.searchParams.set('client_reference_id',(r.replace(/__h$/,'')+'-'+t).slice(0,190)+'__h');a.href=u.toString()}}}catch(x){}},true)})();
