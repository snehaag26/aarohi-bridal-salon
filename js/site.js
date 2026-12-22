/* Aarohi shared chrome + scroll engine */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
const secProg=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))};

(function chrome(){
  const page=document.body.dataset.page;
  const NAV=[['index.html','Home','home'],['makeup.html','Makeup','makeup'],['hair.html','Hair','hair'],['nails.html','Nails','nails'],['contact.html','Contact','contact']];
  document.body.insertAdjacentHTML('afterbegin',`<div id="bar"></div><div id="cursor"></div>
<header class="nav" id="nav"><div class="nav-in"><a href="index.html" class="logo" aria-label="Aarohi home"><span class="mono">A</span><span><b>Aarohi</b><small>Bridal studio</small></span></a>
<ul class="links" id="navl"><i class="ind" id="ind"></i>${NAV.map(n=>`<li><a href="${n[0]}" class="${n[2]===page?'on':''}">${n[1]}</a></li>`).join('')}</ul>
<div class="nav-r"><a href="#book" class="btn gold navcta"><span>Book a trial</span><em>→</em></a><button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button></div></div></header>
<div class="menu" id="menu"><nav>${NAV.map((n,i)=>`<a href="${n[0]}" style="--i:${i}" class="${n[2]===page?'on':''}"><small>0${i+1}</small>${n[1]}<em>→</em></a>`).join('')}</nav>
<div class="menu-foot"><small>Studio</small><div>12, Rose Lane, Your City<br>Mon–Sun · 10am – 8pm</div><div class="row2"><a class="btn line" href="tel:+910000000000">Call</a><a class="btn gold" href="#book">Book a trial</a></div></div></div>
<div class="mbar" id="mbar"><a href="tel:+910000000000">Call</a><a href="https://wa.me/910000000000">WhatsApp</a><a href="#book">Book a trial</a></div>`);
  document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap">
<div><b>Aarohi</b>Salon &amp; Bridal Studio<br>12, Rose Lane, Your City</div>
<div><a href="makeup.html">Makeup</a><br><a href="hair.html">Hair</a><br><a href="nails.html">Nails</a></div>
<div>Mon–Sun · 10am – 8pm<br>By appointment for bridal</div>
<div>hello@aarohi.example<br>@aarohi.bridal</div></div></footer>
<a href="#book" class="btn gold fab" id="fab">Book a trial</a>`);
  const setOpen=o=>{$('#nav').classList.toggle('open',o);$('#burger').setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''};
  $('#burger').onclick=()=>setOpen(!$('#nav').classList.contains('open'));
  $$('#menu a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
  /* sliding indicator */
  const nl=$('#navl'),ind=$('#ind'),aa=$$('a',nl);
  const to=a=>{if(!a){ind.style.width=0;return}const li=a.parentElement;ind.style.width=li.offsetWidth+'px';ind.style.transform=`translateX(${li.offsetLeft}px)`};
  const act=()=>$('a.on',nl);
  const place=()=>to(act());place();addEventListener('resize',place);if(document.fonts)document.fonts.ready.then(place);
  aa.forEach(a=>{a.addEventListener('pointerenter',()=>{nl.classList.toggle('hov',a!==act());aa.forEach(x=>x.classList.toggle('hv',x===a&&a!==act()));to(a)});});
  nl.addEventListener('pointerleave',()=>{nl.classList.remove('hov');aa.forEach(x=>x.classList.remove('hv'));place()});
  /* hide on scroll down, show on scroll up */
  let ly=0;addEventListener('scroll',()=>{const y=scrollY,n=$('#nav');n.classList.toggle('hide',y>ly&&y>520&&!n.classList.contains('open'));ly=y},{passive:true});
  /* page curtain */
  const cu=$('#curtain');
  const openC=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>cu.classList.add('open')));
  if(document.readyState==='complete')openC();else addEventListener('load',openC);
  setTimeout(openC,1800);
  addEventListener('pageshow',e=>{if(e.persisted){cu.classList.remove('leaving');cu.classList.add('open')}});
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||a.target)return;
    const h=a.getAttribute('href');if(!/\.html(#.*)?$/.test(h)&&!/^index/.test(h))return;if(h.startsWith('#'))return;
    e.preventDefault();cu.classList.remove('open');cu.classList.add('leaving');setTimeout(()=>location.href=h,560)});
})();

/* ---------- scroll engine ---------- */
const Scroll={items:[],pins:[],add(el,fn,k=.14){this.items.push({el,fn,k,cur:0,last:-1});kick()}};
const bar=$('#bar'),nav=$('#nav'),fab=$('#fab'),mbar=$('#mbar');
let raf=0;const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
function tick(){raf=0;let more=false;
  for(const it of Scroll.items){const th=secProg(it.el);it.cur=lerp(it.cur,th,it.k);if(Math.abs(th-it.cur)<5e-4)it.cur=th;
    if(Math.abs(it.cur-it.last)>1e-5){it.fn(it.cur);it.last=it.cur}if(it.cur!==th)more=true}
  const sc=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform=`scaleX(${max>0?sc/max:0})`;nav.classList.toggle('solid',sc>60);fab.classList.toggle('show',sc>innerHeight*1.1);mbar.classList.toggle('show',sc>240);
  const pr=$('#proc');if(pr){const r=pr.getBoundingClientRect(),pp=clamp((innerHeight*.6-r.top)/r.height);$('#procLine').style.setProperty('--pl',pp.toFixed(3));
    $$('.step').forEach((s,i,a)=>s.classList.toggle('on',pp>(i/a.length)+.01))}
  if(more)kick();
}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);

/* ---------- renderers ---------- */
const REV=[['“She draped my dupatta and I actually cried. I looked like myself, only softer.”','Ananya · Bridal makeup'],['“Airbrush survived 41°C, six hours of pheras and my dad’s speech.”','Meera · Luxe Airbrush'],['“Braid and gajra done in 40 minutes and it lasted all night.”','Ritika · Bridal hair'],['“The nail art matched my lehenga thread for thread. Obsessed.”','Sana · Bridal nails'],['“Calmest wedding morning ever — everyone got ready here.”','Kavya · Royal Experience']];
function renderLists(D){
  const L=n=>$(`[data-list="${n}"]`);
  if(L('packs'))L('packs').innerHTML=D.packs.map((p,i)=>`<article class="pack ${p.hot?'hot':''} rv" style="--d:${i*.12}s">${p.hot?'<span class="ribbon">Most booked</span>':''}<h3>${p.t}</h3><p class="sub">${p.s}</p><div class="from">Starting from</div><div class="price">${p.p}</div><ul>${p.f.map(f=>`<li>${f}</li>`).join('')}</ul><a href="#book" class="btn ${p.hot?'gold':'line'}">Choose this</a></article>`).join('');
  if(L('rows'))L('rows').innerHTML=D.rows.map((r,i)=>`<a href="#book" class="row ${i===0?'star':''} rv"><span class="i">0${i+1}</span><h3>${r[0]}</h3><p>${r[1]}</p><span class="ar">→</span></a>`).join('');
  if(L('steps'))L('steps').innerHTML=`<div class="proc-line" id="procLine"></div>`+D.steps.map((s,i)=>`<div class="step"><div class="n">${i+1}</div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
  if(L('stats'))L('stats').innerHTML=D.stats.map((s,i)=>`<div class="stat rv" style="--d:${i*.1}s"><b class="gold-txt" data-n="${s[0]}" data-d="${s[3]||0}" data-s="${s[2]||''}">0</b><span>${s[1]}</span></div>`).join('');
  if(L('reviews'))L('reviews').innerHTML=[...REV,...REV].map(r=>`<div class="rc"><div class="st">★★★★★</div><p>${r[0]}</p><small>${r[1]}</small></div>`).join('');
  if(L('mq'))L('mq').innerHTML=Array(2).fill(D.mq.map(x=>`<span>${x}</span>`).join('')).join('');
  const bm=$('[data-mount="book"]');
  if(bm)bm.innerHTML=`<section class="pad book" id="book"><div class="wrap book-grid"><div class="rv"><span class="eyebrow">Reserve your date</span>
<h2 data-split style="margin:20px 0 22px">${D.bookTitle||'Let\'s make <em>your day</em> unforgettable.'}</h2><p style="color:var(--muted);font-size:17px;max-width:420px">Dates fill up months ahead. Tell us yours and we'll reply within a day.</p></div>
<form id="form" class="rv" style="--d:.15s"><div class="two"><div class="fld"><label for="n">Your name</label><input id="n" required placeholder="Priya Sharma"></div><div class="fld"><label for="ph">Phone</label><input id="ph" required placeholder="+91 ·····"></div></div>
<div class="two"><div class="fld"><label for="dt">Date</label><input id="dt" type="date" required></div><div class="fld"><label for="pk">Service</label><select id="pk">${(D.options||['Bridal makeup','Bridal hair','Bridal nails','Full bridal package','Not sure yet']).map(o=>`<option>${o}</option>`).join('')}</select></div></div>
<div class="fld"><label for="ms">Tell us your vibe</label><textarea id="ms" rows="3" placeholder="Outfit colour, look you love, number of people…"></textarea></div>
<button class="btn gold" type="submit">Request my appointment</button><div class="thanks" id="thanks"><div><h3>Thank you</h3><p style="margin-top:12px;opacity:.8">Demo form — connect it to your inbox or WhatsApp to go live.</p></div></div></form></div></section>`;
  const nx=$('[data-mount="next"]');
  if(nx&&D.next)nx.innerHTML=`<div class="wrap nextpage"><span class="eyebrow">Next</span><a href="${D.next[0]}">${D.next[1]} →</a></div>`;
}
function initCommon(){
  /* heading split */
  $$('[data-split]').forEach(h=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const s=document.createElement('span');s.className='w';s.innerHTML=`<span style="--i:${i++}">${w}</span>`;f.append(s)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};walk(h);
    $$('.w',h).forEach(w=>{if(w.closest('em'))w.querySelector('span').classList.add('gold-txt')})});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  $$('.rv,[data-split]').forEach(e=>io.observe(e));
  const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,n=+el.dataset.n,d=+(el.dataset.d||0),sfx=el.dataset.s||'',t0=performance.now();
    (function f(now){const k=clamp((now-t0)/1600),v=n*(1-Math.pow(1-k,3));el.textContent=v.toFixed(d).replace(/\B(?=(\d{3})+(?!\d))/g,',')+sfx;if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
  $$('[data-n]').forEach(e=>cio.observe(e));
  /* pause animations offscreen */
  const po=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('paused',!e.isIntersecting)));
  $$('[data-pause]').forEach(e=>po.observe(e));
  /* pack spotlight / tilt */
  $$('.pack').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%');c.style.transform=`rotateY(${(x-.5)*6}deg) rotateX(${(.5-y)*6}deg)`;c.style.transitionDelay='0s'});c.addEventListener('pointerleave',()=>c.style.transform='')});
  /* cursor glow + magnetic buttons */
  if(matchMedia('(pointer:fine)').matches){const cur=$('#cursor');let cx=0,cy=0,tx=0,ty=0,cr=0;
    addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;cur.style.opacity=1;
      if(!cr)cr=requestAnimationFrame(function m(){cx=lerp(cx,tx,.14);cy=lerp(cy,ty,.14);cur.style.transform=`translate(${cx}px,${cy}px)`;cr=Math.abs(cx-tx)+Math.abs(cy-ty)>.5?requestAnimationFrame(m):0})},{passive:true});
    $$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')})}
  const f=$('#form');if(f)f.addEventListener('submit',e=>{e.preventDefault();$('#thanks').classList.add('show');setTimeout(()=>$('#thanks').classList.remove('show'),4500)});
  kick();
}
function sparks(box,n=30,cols=['#c9a86a','#e8b9b0','#fff','#a9b8a0']){box.innerHTML='';
  for(let i=0;i<n;i++){const a=Math.random()*6.283,d=100+Math.random()*(innerWidth<900?130:240),e=document.createElement('i');e.className='spark';
    e.style.cssText=`--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d*.8}px;--s:${8+Math.random()*18}px;--c:${cols[i%cols.length]}`;box.appendChild(e)}
  setTimeout(()=>box.innerHTML='',1800)}
const fall=t=>{if(t<.75){const u=t/.75;return .9*u*u}const v=(t-.75)/.25,c1=1.70158,c3=c1+1;return .9+.1*(1+c3*Math.pow(v-1,3)+c1*Math.pow(v-1,2))};

function zoomTo(img,cx,cy,s){const f=img.parentElement,W=f.clientWidth,H=f.clientHeight;img.style.transform=`translate(${(W/2-cx*W*s).toFixed(1)}px,${(H/2-cy*H*s).toFixed(1)}px) scale(${s})`}
