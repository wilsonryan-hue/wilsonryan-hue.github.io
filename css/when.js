(function(){var B='2027-01-01 2027-03-26 2027-03-29 2027-05-03 2027-05-31 2027-08-30 2027-12-27 2027-12-28 2026-12-28'.split(' ');
var iso=function(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)};
var add=function(n){var d=new Date();while(n){d.setDate(d.getDate()+1);var w=d.getDay();if(w&&w<6&&B.indexOf(iso(d))<0)n--}return d};
var say=function(d){return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})};
var R={budget:[3,6,'2nd class'],first:[2,4,'1st class'],express:[2,4,'tracked post']};
[].forEach.call(document.querySelectorAll('[data-when]'),function(e){var go=function(){var c=document.querySelector('input[name=rm-speed]:checked'),r=R[c?c.value:'budget'];var d=add(r[1]+1);e.textContent='Order today and allow until '+say(d)+' by '+r[2]+'.'};go();document.addEventListener('change',go)});})();
