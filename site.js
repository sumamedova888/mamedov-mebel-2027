// menu, language and WhatsApp helpers: shared by every page
(()=>{const $$=(s,r=document)=>[...r.querySelectorAll(s)], WA='https://wa.me/995599600534?text=';
try{localStorage.removeItem('mf-lang')}catch(e){} // left over from an earlier version, nothing is stored now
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
