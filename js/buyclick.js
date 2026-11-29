/* TCH buy-click marker (29 Nov 2026). On a real click of a Stripe buy link, append "__h" to client_reference_id
   so Stripe sessions from real clicks can be told apart from crawler/preview loads of the raw href. */
(function(){function mark(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="buy.stripe.com/"],a[href*="book.stripe.com/"]');if(!a)return;
try{var u=new URL(a.href),r=u.searchParams.get('client_reference_id')||'nr';if(!/__h$/.test(r)){u.searchParams.set('client_reference_id',(r.replace(/[^A-Za-z0-9_-]/g,'_').slice(0,197))+'__h');a.href=u.toString()}}catch(x){}}
document.addEventListener('click',mark,true);document.addEventListener('auxclick',mark,true);document.addEventListener('contextmenu',mark,true)})();
