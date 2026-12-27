// menu, language and WhatsApp helpers: shared by every page
(()=>{const $$=(s,r=document)=>[...r.querySelectorAll(s)], WA='https://wa.me/995599600534?text=';
try{localStorage.removeItem('mf-lang')}catch(e){} // left over from an earlier version
const M=window.MF={lang:document.documentElement.lang,wa:t=>WA+encodeURIComponent(t),t:(a,e,v)=>{const i={ka:0,tr:1}[M.lang];let s=M.lang==='az'?a:i===undefined?e:(window.WORDS[e]||[e,e])[i];if(v)for(const k in v)s=s.replaceAll('{'+k+'}',v[k]);return s},on:[]};
// every language has its own page
$$('.lang select').forEach(s=>s.onchange=()=>{location.href=s.value+location.hash});
const bu=document.querySelector('.burger'),nav=document.getElementById('nav'),menu=o=>{nav.classList.toggle('open',o);bu.setAttribute('aria-expanded',o)};
bu.onclick=()=>menu(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.closest('a'))menu(false)};addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);bu.focus()}});
// the bar with call and WhatsApp appears once the opening buttons are off screen, and steps aside for the request form
const dk=document.querySelector('.dock'),ask=document.getElementById('ask'),fs=()=>{const r=ask&&ask.getBoundingClientRect();dk.classList.toggle('on',scrollY>innerHeight*.7&&!(r&&r.top<innerHeight*.7&&r.bottom>innerHeight*.3))};addEventListener('scroll',fs,{passive:true});fs();
addEventListener('DOMContentLoaded',()=>{const l=new URLSearchParams(location.search).get('lang'),o=l&&l!==M.lang&&document.querySelector(`.lang option[lang="${CSS.escape(l)}"]`);if(o){location.replace(o.value+location.hash);return}M.on.forEach(f=>f())});
// coming back with the browser's back button must not leave the menu on another language
addEventListener('pageshow',()=>$$('.lang select').forEach(s=>[...s.options].forEach(o=>o.selected=o.defaultSelected)))})();
// cookie consent: Google tags stay off until the visitor agrees
(()=>{const K='mm-consent',box=document.getElementById('consent'),re=document.getElementById('reask'),out=document.getElementById('done');if(!box)return;
// Meta Pixel: loads only after a yes, counts the visit and taps on WhatsApp links
const pixel=()=>{if(window.fbq){fbq('consent','grant');return}
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','26000520392950857');fbq('track','PageView')};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');if(a&&window.fbq&&get()==='yes')fbq('track','Contact')},true);
const get=()=>{try{return localStorage.getItem(K)}catch(e){return window.mmConsent||null}},say=()=>{if(out)out.textContent=out.dataset[get()||'none']},open=o=>{box.hidden=!o;document.body.classList.toggle('asking',o)};
box.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=b.dataset.c,was=get(),s=c==='yes'?'granted':'denied';window.mmConsent=c;try{localStorage.setItem(K,c)}catch(e){}
 gtag('consent','update',{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s});if(c==='yes'&&was!=='yes')dataLayer.push({event:'cookie_consent_granted'});if(c==='yes')pixel();else if(window.fbq)fbq('consent','revoke');
 if(c==='no'){const h=location.hostname.replace(/^www\./,'');document.cookie.split(';').map(x=>x.split('=')[0].trim()).filter(n=>/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(n)).forEach(n=>['','; domain='+h,'; domain=.'+h].forEach(d=>document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d))}
 open(false);say();if(re&&re.dataset.on){re.focus();delete re.dataset.on}};
if(re)re.onclick=()=>{re.dataset.on=1;open(true);box.querySelector('button').focus()};const saved=get();if(!saved)open(true);if(saved==='yes')pixel();say()})();
