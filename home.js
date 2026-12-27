(()=>{const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], M=window.MF;
const smooth=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
const EV=window.COLOURS.map(([code,name,group,isNew,hex,img])=>({code,name,group,hex,img})), by=c=>EV.find(s=>s.code===c), flat=c=>c.group==='gloss'||c.group==='soft';
const bg=(el,c)=>{el.style.backgroundColor=c.hex;if(!flat(c))el.style.backgroundImage=`url(${c.img})`};

/* four promises: open one to try it */
const FA=$$('#facts>li'),FU=$('#facts');let door=null,city=['Tbilisi','Tbilisi'],tw=320;
const mt=v=>(v/100).toFixed(1).replace('.',M.t(',','.'))+M.t(' m',' m');
FA.forEach((l,i)=>l.querySelector('.top').onclick=()=>{const was=l.classList.contains('open'),shut=was&&innerWidth<1000;FA.forEach((x,j)=>{const o=i===j&&!shut;x.classList.toggle('open',o);x.querySelector('.top').setAttribute('aria-expanded',o)});FU.style.setProperty('--c',i)});
const press=(q,b)=>$$(q).forEach(x=>x.setAttribute('aria-pressed',x===b));
function promises(){$('#tape').style.setProperty('--w',(tw-100)/400);$('#tape output').textContent=mt(tw);$('#tw').setAttribute('aria-valuetext',mt(tw));$('#watape').href=M.wa(M.t('Salam! Pulsuz ölçü istəyirəm. Divarın eni təxminən {w}.','Hello! I’d like free measuring. The wall is about {w} wide.',{w:mt(tw)}));
  $('#road b').textContent=M.t(...city);$('#wacity').href=M.wa(M.t('Salam! {c} üçün mebel sifarişi və pulsuz çatdırılma barədə yazıram. Ünvan: ','Hello! I’d like to order furniture with free delivery to {c}. Address: ',{c:M.t(...city)}));
  if(door)$('#door p').textContent=door.code+' '+door.name}
$('#tw').oninput=e=>{tw=+e.target.value;promises()};
$$('[data-city]').forEach(b=>b.onclick=()=>{press('[data-city]',b);city=b.dataset.city.split('|');const r=$('#road');r.classList.remove('go');void r.offsetWidth;r.classList.add('go');promises()});
const finish=(g,b)=>{const L=EV.filter(c=>c.group===g),n=L.indexOf(door);door=L[(n+1)%L.length];$('#door img').src=door.img;if(b)press('[data-fin]',b);promises()};
$$('[data-fin]').forEach(b=>b.onclick=()=>finish(b.dataset.fin,b));finish('gloss');

/* rooms: tap a room, see its photos (and videos: any file ending in .mp4 plays here) */
const R=window.ROOMS, tabs=$$('.tabs button'), ul=$('.reel ul'); let room=0, at=0;
function open(i){room=i;at=0;tabs.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});
  ul.replaceChildren(...R[i].media.map(([f,a,e,w,h],j)=>{const li=document.createElement('li');
    if(/\.mp4$/.test(f)){const v=document.createElement('video'),b=document.createElement('button');v.src=f;v.poster=f.replace('.mp4','.jpg');v.playsInline=v.muted=v.loop=true;v.preload='none';v.setAttribute('aria-label',M.t(a,e));b.type='button';b.className='play';b.innerHTML=PLAY;b.setAttribute('aria-label',M.t('Videonu oynadın','Play video'));b.onclick=()=>{v.controls=true;v.play();b.hidden=true;v.focus()};li.append(v,b)}
    else{const im=new Image(w,h);im.src=f;im.alt=M.t(a,e);im.loading=j?'lazy':'eager';if(w>=h)im.className='wide';li.append(im)}return li}));
  ul.scrollLeft=0;$('.arr').hidden=R[i].media.length<2;tell()}
function tell(){const r=R[room],m=r.media[at];$('.tell h3').textContent=M.t(r.az,r.en);$('.tell .d').textContent=M.t(r.daz,r.den);$('.tell .now').textContent=(r.media.length>1?`${at+1}/${r.media.length}  `:'')+M.t(m[1],m[2]);
  $('#waroom').href=M.wa(M.t('Salam! Saytda "{n}" işinizi gördüm ({r}). Belə mebelin qiyməti ilə maraqlanıram.','Hello! I saw “{n}” on your website ({r}). I’d like a price for something similar.',{n:M.t(m[1],m[2]),r:M.t(r.az,r.en)}))}
tabs.forEach((b,i)=>{b.onclick=()=>{open(i);b.scrollIntoView({behavior:smooth,block:'nearest',inline:'center'})};b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+tabs.length)%tabs.length;tabs[n].focus();tabs[n].click()}}});
ul.addEventListener('scroll',()=>{const n=Math.round(ul.scrollLeft/ul.clientWidth);if(n!==at&&R[room].media[n]){ul.querySelectorAll('video').forEach(v=>v.pause());at=n;tell()}},{passive:true});
$$('.arr button').forEach(b=>b.onclick=()=>{const n=(at+ +b.dataset.d+R[room].media.length)%R[room].media.length;ul.scrollTo({left:n*ul.clientWidth,behavior:smooth})});

/* hero kitchen: colours, doors and light */
const cv=$('#paint'),pick={low:by('P010'),up:by('P271')};let zone='low',first={low:true,up:true},K=null,night=false,queue=[];
const quick=['P100','P109','P012','P010','P107','P308','P309','P271'].filter(by);
KITCHEN(cv,{calm:smooth==='auto',change:()=>labels(),lost:()=>{cv.classList.remove('on')}}).then(k=>{K=k;cv.classList.add('on');queue.forEach(f=>f());labels()}).catch(()=>{$('.tools').classList.add('still')});
const doors=$('#doors'),lamp=$('#lamp');doors.onclick=()=>{K?.doors(!K.isOpen());labels()};lamp.onclick=()=>{night=!night;K?.light(night);labels()};
function labels(){const o=!!K?.isOpen();doors.setAttribute('aria-pressed',o);lamp.setAttribute('aria-pressed',night);doors.lastElementChild.textContent=o?M.t('Qapıları bağlayın','Close doors'):M.t('Qapıları açın','Open doors');lamp.lastElementChild.textContent=night?M.t('İşığı söndürün','Lights off'):M.t('İşığı yandırın','Lights on')}
const sws=$('#sws'),tiles=$('#tiles');
const sw=(c,box)=>{const b=document.createElement('button');b.type='button';b.dataset.c=c.code;b.title=c.code+' '+c.name;b.setAttribute('aria-label',b.title);bg(b,c);b.onclick=()=>set(c);box.append(b)};
quick.forEach(c=>sw(by(c),sws));
const lum=h=>[1,3,5].reduce((a,i,n)=>a+parseInt(h.substr(i,2),16)*[.3,.59,.11][n],0);
const allb=$('#allc'),allp=$('#allp');allb.onclick=()=>{const o=allp.hidden;allp.hidden=!o;allb.setAttribute('aria-expanded',o);if(!tiles.children.length)[...EV].sort((a,b)=>lum(b.hex)-lum(a.hex)).forEach(c=>sw(c,tiles));mark()};
function mark(){const c=pick[zone],n=first[zone];$('#cname').textContent=n?M.t('Fasad üçün rəng seçin','Choose a front colour'):`${c.code} ${c.name}`;$$('#sws button,#tiles button').forEach(b=>b.setAttribute('aria-pressed',!n&&b.dataset.c===c.code));
  const p=[];if(!first.low)p.push(M.t('aşağı ','lower fronts ')+pick.low.code+' '+pick.low.name);if(!first.up)p.push(M.t('yuxarı ','upper fronts ')+pick.up.code+' '+pick.up.name);
  $('#wacol').href=M.wa(p.length?M.t('Salam! Mətbəx üçün bu rəngləri seçdim: ','Hello! I chose these kitchen colours: ')+p.join(', ')+'.':M.t('Salam! Mətbəx rəngi seçmək istəyirəm.','Hello! I’d like help choosing kitchen colours.'))}
function set(c,z=zone){pick[z]=c;first[z]=false;mark();const f=()=>K.color(z,c,flat(c)).catch(()=>{});K?f():queue.push(f);const r=$('.stage').getBoundingClientRect();if(r.top<0)scrollBy({top:r.top-80,behavior:smooth})}
$$('[name=zone]').forEach(r=>r.onchange=()=>{zone=r.value;mark()});
const from=()=>{const c=by((location.hash.slice(1)||'').toUpperCase());if(c){set(c,'low');requestAnimationFrame(()=>$('.stage').scrollIntoView({block:'center'}))}};addEventListener('hashchange',from);

/* gallery */
const li=$$('#shots li[data-g]'),fb=$$('#filt button');fb.forEach(b=>b.onclick=()=>{fb.forEach(x=>x.setAttribute('aria-pressed',x===b));filt=b.dataset.f;show()});
let filt='',full=false;const fit=l=>!filt||(filt==='v'?!!l.dataset.v:l.dataset.g===filt);const show=()=>{const ok=li.filter(fit);li.forEach(l=>{const i=ok.indexOf(l);l.hidden=i<0||(!full&&!filt&&i>11)});$('#more').hidden=full||!!filt};show();$('#more').onclick=()=>{full=true;const f=li.find(l=>l.hidden);show();f.querySelector('button').focus({preventScroll:true})};
const lb=$('#lb'),vis=()=>li.filter(fit),lv=$('.box>video');let cur=0;const put=()=>{const im=vis()[cur].querySelector('img');const mv=vis()[cur].dataset.v;$('.box>img').hidden=!!mv;lv.hidden=!mv;lv.pause();if(mv){lv.src=mv;lv.poster=im.src;lv.setAttribute('aria-label',im.alt);lv.play().catch(()=>{})}else lv.removeAttribute('src');$('.box>img').src=im.src;$('.box>img').alt=im.alt;$('.box p').textContent=im.alt;$('#walb').href=M.wa(M.t('Salam! Saytda "{n}" işinizi gördüm. Belə mebel sifariş etmək istəyirəm.','Hello! I saw “{n}” on your website. I’d like to order something similar.',{n:im.alt}))},go=d=>{cur=(cur+d+vis().length)%vis().length;put()};
li.forEach(l=>l.querySelector('button').onclick=()=>{cur=vis().indexOf(l);put();lb.showModal()});lb.onclick=e=>{const b=e.target.closest('button');if(b?.dataset.s)go(+b.dataset.s);else if(b||e.target===lb)lb.close()};lb.addEventListener('close',()=>lv.pause());lb.onkeydown=e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{if(e.target===lv)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)go(d<0?1:-1)},{passive:true});

/* order walkthrough: one small kitchen carried through all four steps */
const S=$$('.flow [role=tab]'),k=$('svg.k'),ctl=$('.ctl'),cols=['P100','P107','P010','P309','P271'].map(by).filter(Boolean);let step=0,w=320,col=by('P010');
const m=v=>(v/100).toFixed(1).replace('.',M.t(',','.'))+M.t(' m',' m');
function draw(){const s=1.36,ww=w*s,x=380-ww/2,n=Math.max(3,Math.round(w/60)),u=ww/n,f=step>1?(flat(col)?col.hex:'url(#tx)'):'none',ln=step>1?'#29282455':'#292824',da=step<1?'stroke-dasharray="9 9"':'';let o='';
  if(!flat(col))o+=`<defs><pattern id="tx" width="120" height="150" patternUnits="userSpaceOnUse"><image href="${col.img}" width="120" height="150" preserveAspectRatio="xMidYMid slice"/></pattern></defs>`;
  o+=`<rect x="0" y="344" width="760" height="6" fill="#DCCDBA"/>`;
  if(step===3)o+=`<rect x="${x}" y="138" width="${ww}" height="66" fill="#fff"/><rect x="${x}" y="134" width="${ww}" height="5" fill="#ffe2ab"/>`;
  for(let i=0;i<n;i++){const q=x+i*u;o+=`<rect x="${q+1}" y="42" width="${u-2}" height="92" fill="${f}" stroke="${ln}" stroke-width="2" ${da}/><rect x="${q+1}" y="216" width="${u-2}" height="118" fill="${f}" stroke="${ln}" stroke-width="2" ${da}/>`;
    if(step===3){o+=`<rect x="${q+u/2-13}" y="228" width="26" height="5" rx="2" fill="#292824"/><rect x="${q+u/2-13}" y="122" width="26" height="4" rx="2" fill="#292824"/>`}}
  if(step===3){const q=x+u;o+=`<rect x="${q+4}" y="240" width="${u-8}" height="74" rx="4" fill="#292824"/><rect x="${q+12}" y="256" width="${u-24}" height="44" rx="3" fill="#55514a"/><rect x="${x-5}" y="204" width="${ww+10}" height="11" fill="#F7F5F0" stroke="#29282433"/><path d="M${x+ww-u*1.5} 204v-34q0-14 14-14t14 14v6" fill="none" stroke="#292824" stroke-width="5" stroke-linecap="round"/><rect x="${x}" y="334" width="${ww}" height="10" fill="#292824"/>`}
  if(step===0)o+=`<path d="M70 60V20h40M650 20h40v40M690 300v40h-40M110 340H70v-40" fill="none" stroke="#C76B45" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="380" cy="176" r="27" fill="#C76B45"/><circle cx="380" cy="176" r="18" fill="none" stroke="#fff" stroke-width="3"/>`;
  if(step===1)o+=`<path d="M${x} 176H${x+ww}M${x} 162v28M${x+ww} 162v28" stroke="#C76B45" stroke-width="5" stroke-linecap="round"/><rect x="330" y="155" width="100" height="42" rx="8" fill="#C76B45"/><text x="380" y="184" style="fill:#fff">${m(w)}</text>`;
  k.innerHTML=o}
function controls(){ctl.replaceChildren();
  if(step===0){ctl.innerHTML=`<p class="chat">${M.t('Salam! Mətbəx lazımdır, divar təxminən 3 metrdir.','Hello! I need a kitchen, the wall is about 3 metres.')}<small>${M.t('Nümunə mesaj','Sample message')}</small></p>`}
  if(step===1){ctl.innerHTML=`<label>${M.t('Divarın eni','Wall width')}<input type="range" min="200" max="480" step="10" value="${w}"></label>`;const r=ctl.querySelector('input');r.setAttribute('aria-valuetext',m(w));r.oninput=()=>{w=+r.value;r.setAttribute('aria-valuetext',m(w));draw()}}
  if(step===2){const d=document.createElement('div');d.className='row';cols.forEach(c=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',c.code+' '+c.name);b.setAttribute('aria-pressed',c===col);bg(b,c);b.onclick=()=>{col=c;d.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));p.textContent=c.code+' '+c.name;draw()};d.append(b)});const p=document.createElement('p');p.textContent=col.code+' '+col.name;p.style.fontWeight=600;ctl.append(d,p)}
  if(step===3)ctl.innerHTML=`<p style="font-weight:600">${M.t('Sizin nümunə: eni {w}, rəngi {c}','Your example: {w} wide, colour {c}',{w:m(w),c:col.code+' '+col.name})}</p>`}
const names=[['Ölçüyə keçin','Go to measuring'],['Rəng seçin','Choose the colour'],['Quraşdırın','Install it']];
function flow(i,focus){step=i;S.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;b.parentElement.classList.toggle('done',j<i)});$('.scene').setAttribute('aria-labelledby',S[i].id);$('#say').textContent=S[i].querySelector('p').textContent;
  $('#back').hidden=!i;const last=i===3;$('#next').hidden=last;$('#wastep').hidden=!last;if(!last)$('#next').textContent=M.t(...names[i]);
  controls();draw();if(focus)S[i].focus();wastep()}
function wastep(){$('#wastep').href=M.wa(M.t('Salam! Mətbəx sifariş etmək istəyirəm. Divarın eni təxminən {w}, bəyəndiyim rəng {c}. Ölçüyə nə vaxt gələ bilərsiniz?','Hello! I’d like to order a kitchen. The wall is about {w} wide and I like colour {c}. When could you come to measure?',{w:m(w),c:col.code+' '+col.name}))}
S.forEach((b,i)=>{b.onclick=()=>flow(i);b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();flow((i+d+4)%4,true)}}});
$('#next').onclick=()=>flow(step+1);$('#back').onclick=()=>{flow(step-1);if(!step)$('#next').focus()};

/* request */
$('#ask').onsubmit=e=>{e.preventDefault();const f=e.target,v=n=>[...f.querySelectorAll(`[name=${n}]:checked`)].map(i=>M.t(i.value,i.dataset.env)),t=$('#note').value.trim(),what=v('what'),L=[M.t('Salam! Mebel sifariş etmək istəyirəm.','Hello! I’d like to order furniture.')];
  if(what.length)L.push(M.t('Lazımdır: ','I need: ')+what.join(', '));L.push(M.t('Yer: ','Location: ')+v('city').join(''));if(t)L.push(t);const a=document.createElement('a');a.href=M.wa(L.join('\n'));f.dataset.url=a.href;a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()};
$$('[data-room]').forEach(a=>a.addEventListener('click',()=>{const i=$(`[name=what][value="${a.dataset.room}"]`);if(i)i.checked=true}));
M.on.push(()=>{const keepAt=at;$$('.reel li').forEach((l,j)=>{const x=R[room].media[j],e=l.firstElementChild,s=x&&M.t(x[1],x[2]);if(x)e.tagName==='IMG'?e.alt=s:e.setAttribute('aria-label',s)});at=keepAt;tell();mark();labels();promises();flow(step)});
open(0);from()})();
