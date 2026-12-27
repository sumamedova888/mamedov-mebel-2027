// language, menu, WhatsApp links: shared by every page
(()=>{const $$=(s,r=document)=>[...r.querySelectorAll(s)], WA='https://wa.me/995599600534?text=';
const keep={get(k){try{return localStorage.getItem(k)}catch(e){}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
$$('[data-en]').forEach(e=>e._az=e.innerHTML);$$('[data-en-alt]').forEach(e=>e._alt=e.alt);$$('[data-en-label]').forEach(e=>e._l=e.getAttribute('aria-label'));$$('[data-en-ph]').forEach(e=>e._ph=e.placeholder);
const M=window.MF={lang:'az',wa:t=>WA+encodeURIComponent(t),t:(a,e,v)=>{const i={ka:0,tr:1}[M.lang];let s=M.lang==='az'?a:i===undefined?e:(window.WORDS[e]||[e,e])[i];if(v)for(const k in v)s=s.replaceAll('{'+k+'}',v[k]);return s},keep,on:[],
 set(l){M.lang=l;document.documentElement.lang=l;$$('[data-en]').forEach(e=>e.innerHTML=M.t(e._az,e.dataset.en));$$('[data-en-alt]').forEach(e=>e.alt=M.t(e._alt,e.dataset.enAlt));$$('[data-en-ph]').forEach(e=>e.placeholder=M.t(e._ph,e.dataset.enPh));$$('[data-en-label]').forEach(e=>e.setAttribute('aria-label',M.t(e._l,e.dataset.enLabel)));
  $$('.lang').forEach(x=>{x.querySelector('select').value=l;x.querySelector('b').textContent=l.toUpperCase()});$$('a.wa').forEach(a=>a.href=M.wa(M.t(a.dataset.ma||'Salam! Mebel sifarişi ilə bağlı yazıram.',a.dataset.me||'Hello! I’d like to ask about ordering furniture.')));keep.set('mf-lang',l);M.on.forEach(f=>f())}};
$$('.lang select').forEach(s=>s.onchange=()=>M.set(s.value));
const bu=document.querySelector('.burger'),nav=document.getElementById('nav'),menu=o=>{nav.classList.toggle('open',o);bu.setAttribute('aria-expanded',o)};
bu.onclick=()=>menu(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.closest('a'))menu(false)};addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);bu.focus()}});
// the bar with call and WhatsApp appears once the opening buttons are off screen, and steps aside for the request form
const dk=document.querySelector('.dock'),ask=document.getElementById('ask'),fs=()=>{const r=ask&&ask.getBoundingClientRect();dk.classList.toggle('on',scrollY>innerHeight*.7&&!(r&&r.top<innerHeight*.7&&r.bottom>innerHeight*.3))};addEventListener('scroll',fs,{passive:true});fs();
addEventListener('DOMContentLoaded',()=>{const l=new URLSearchParams(location.search).get('lang')||keep.get('mf-lang');M.set(['az','ka','tr','en'].includes(l)?l:'az')})})();
