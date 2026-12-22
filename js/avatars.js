/* Aarohi illustrations: faceless hair silhouettes + nail hand. (Bride faces are real photos in /img.) */

/* ---------- Hair (back view, faceless) ---------- */
function hairBack(id,o={}){
  let braid='';for(let i=0;i<12;i++){const y=250+i*22,x=200+Math.sin(i*.8)*5;braid+=`<g transform="translate(${x.toFixed(1)} ${y}) rotate(${i%2?-22:22})"><ellipse class="br" style="--i:${i}" rx="17" ry="20" fill="url(#${id}hr)" stroke="#120a08" stroke-opacity=".25"/></g>`}
  const flower=(x,y,i,r=1)=>`<g transform="translate(${x} ${y}) scale(${r})"><g class="fl" style="--i:${i}"><g fill="#fffaf3" stroke="#e7dccb" stroke-width=".5"><circle cy="-6" r="4.8"/><circle cx="5.7" cy="-1.8" r="4.8"/><circle cx="3.5" cy="4.8" r="4.8"/><circle cx="-3.5" cy="4.8" r="4.8"/><circle cx="-5.7" cy="-1.8" r="4.8"/></g><circle r="2.6" fill="#d9ad5f"/></g></g>`;
  const mari=(x,y,i)=>`<g transform="translate(${x} ${y})"><g class="fl" style="--i:${i}"><circle r="6.5" fill="#e8943a"/><circle r="4" fill="#f4b95a"/><circle r="1.6" fill="#b5651d"/></g></g>`;
  let fls='';for(let k=0;k<11;k++){const a=k/11*6.283-1.57;fls+=(k%4===3?mari:flower)((200+Math.cos(a)*62).toFixed(1),(120+Math.sin(a)*58).toFixed(1),k)}
  for(let k=0;k<5;k++)fls+=flower((158+k*21).toFixed(0),(222+Math.sin(k)*3).toFixed(0),11+k,.8);
  const bun=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}hr)"/><path d="M${cx-r*.6} ${cy-4}C${cx-r*.3} ${cy-r*.9} ${cx+r*.6} ${cy-r*.8} ${cx+r*.7} ${cy+2}M${cx-r*.5} ${cy+r*.3}C${cx-r*.2} ${cy-r*.3} ${cx+r*.4} ${cy-r*.3} ${cx+r*.5} ${cy+r*.35}" stroke="#fff" stroke-opacity=".16" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  return `<svg class="pt" data-s="${o.style??0}" viewBox="0 0 400 520" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
 <linearGradient id="${id}hr" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#2a1b17"/><stop offset=".5" stop-color="#4a342c"/><stop offset="1" stop-color="#21140f"/></linearGradient>
 <linearGradient id="${id}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9bf9f"/><stop offset="1" stop-color="#d9a584"/></linearGradient>
 <clipPath id="${id}hc"><rect class="hclip" x="0" y="0" width="400" height="520"/></clipPath>
</defs>
<!-- back, neck, shoulders -->
<path d="M70 520C76 440 130 410 168 398L232 398C270 410 324 440 330 520Z" fill="url(#${id}sk)"/>
<path class="f-blouse" d="M60 520C66 470 112 446 150 436Q200 462 250 436C288 446 334 470 340 520Z"/>
<path d="M200 436V520" stroke="#3b302b" stroke-opacity=".12" stroke-width="2"/>
<path d="M172 300V400Q200 420 228 400V300Z" fill="url(#${id}sk)"/>
<!-- head -->
<ellipse cx="200" cy="196" rx="66" ry="92" fill="url(#${id}hr)"/>
<path class="hl" d="M150 140Q200 100 252 150M138 200Q130 250 150 290" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
<!-- open waves -->
<g class="hs hs0"><g clip-path="url(#${id}hc)">
 <path d="M138 220C92 280 112 372 94 470C90 498 102 512 112 520L288 520C298 512 310 498 306 470C288 372 308 280 262 220C250 296 150 296 138 220Z" fill="url(#${id}hr)"/>
 <path class="hl" d="M132 280C120 350 138 410 126 490M164 300C158 370 172 430 164 505M236 300C242 370 228 430 236 505M268 280C280 350 262 410 274 490M200 310C198 380 206 440 200 512" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
</g></g>
<!-- soft bun (low) -->
<g class="hs hs1">${bun(200,312,50)}<g fill="#c9a86a"><rect x="148" y="304" width="14" height="3" rx="1.5" transform="rotate(-20 155 305)"/><rect x="238" y="308" width="14" height="3" rx="1.5" transform="rotate(20 245 309)"/></g></g>
<!-- braid -->
<g class="hs hs2"><path d="M180 270C190 300 210 300 220 270L224 300L176 300Z" fill="#21140f"/>${braid}<rect x="186" y="508" width="28" height="9" rx="4.5" fill="#c9a86a"/></g>
<!-- floral updo -->
<g class="hs hs3">${bun(200,104,56)}<g>${fls}</g></g>
</svg>`;
}

/* ---------- Nails ---------- */
const NAILS={
  almond:[-12,18,-14,2,-8,-20,0,-26,0,-26,0,-26,0,-26,8,-20,14,2,12,18,6,22,-6,22,-12,18],
  square:[-13,18,-13,5,-13,-8,-13,-22,-6,-24,6,-24,13,-22,13,-8,13,5,13,18,6,21,-6,21,-13,18],
  round:[-12,18,-14,4,-12,-14,-8,-22,-4,-27,4,-27,8,-22,12,-14,14,4,12,18,6,22,-6,22,-12,18],
  coffin:[-12,18,-13,6,-9,-12,-6,-26,-2,-27,2,-27,6,-26,9,-12,13,6,12,18,6,22,-6,22,-12,18]
};
const nailD=a=>`M${a[0]} ${a[1]}C${a.slice(2,8).join(' ')}C${a.slice(8,14).join(' ')}C${a.slice(14,20).join(' ')}C${a.slice(20,26).join(' ')}Z`;
function nailInner(id,i,shape='almond'){
  const d=nailD(NAILS[shape]);
  return `<clipPath id="${id}ns${i}"><path class="nshape" d="${d}"/></clipPath><clipPath id="${id}nr${i}"><rect class="nrect" x="-20" y="26" width="40" height="0"/></clipPath>
<path class="nbare nshape" d="${d}" fill="#f8dfd0" stroke="#e4b9a3" stroke-width=".7"/>
<g clip-path="url(#${id}ns${i})">
 <g clip-path="url(#${id}nr${i})"><rect x="-20" y="-32" width="40" height="60" fill="var(--polish)"/><path d="M-20 -32H20V-4Q0 -12 -20 -4Z" fill="#fff" opacity=".1"/></g>
 <g class="a-french"><path d="M-20 -40H20V-13Q0 -5 -20 -13Z" fill="#fffaf3"/></g>
 <g class="a-gems"><circle cx="0" cy="9" r="2.8" fill="#fff" stroke="#c9a86a" stroke-width=".8"/><circle cx="-5.5" cy="3" r="1.5" fill="#fff"/><circle cx="5.5" cy="3" r="1.5" fill="#fff"/><circle cx="0" cy="-2" r="1.3" fill="#f6e0a4"/><circle cx="0" cy="-10" r="1" fill="#fff"/></g>
 <g class="a-floral"><g fill="#fff"><circle cx="0" cy="-9" r="2.8"/><circle cx="-4.5" cy="-5" r="2.8"/><circle cx="4.5" cy="-5" r="2.8"/><circle cx="-2.8" cy="-.5" r="2.8"/><circle cx="2.8" cy="-.5" r="2.8"/></g><circle cx="0" cy="-5" r="1.6" fill="#d9ad5f"/><path d="M0 4Q-3 10-7 12M0 4Q3 10 7 12" stroke="#7f9475" stroke-width="1.1" fill="none"/></g>
 <g class="a-chrome"><path d="M-20-30L20-4V6L-20-20Z" fill="#fff" opacity=".45"/><path d="M-20-6L20 18V26L-20 2Z" fill="#fff" opacity=".28"/></g>
 <g class="a-glitter" fill="#fff"><circle cx="-6" cy="-14" r="1"/><circle cx="5" cy="-18" r="1.2"/><circle cx="2" cy="-6" r=".9"/><circle cx="-4" cy="2" r="1.1"/><circle cx="6" cy="6" r="1"/><circle cx="-7" cy="10" r=".9"/><circle cx="1" cy="14" r="1.1"/><circle cx="8" cy="-8" r=".8"/></g>
 <rect class="nbase" x="-20" y="-32" width="40" height="60" fill="url(#${id}bg)"/>
 <rect class="glint" x="-40" y="-40" width="10" height="80" fill="#fff" opacity=".55"/>
</g>
<path class="nshine" d="M-6 13Q-8-2-3-16" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
}
const FINGERS=[
  {n:'pinky',b:[126,410],t:[84,252],w:35},{n:'ring',b:[166,388],t:[146,176],w:40},{n:'middle',b:[204,380],t:[204,134],w:42},
  {n:'index',b:[242,388],t:[262,176],w:40},{n:'thumb',b:[286,456],t:[346,338],w:43}
];
function fingerNailXf(f){
  const dx=f.t[0]-f.b[0],dy=f.t[1]-f.b[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,sc=f.w*.0285;
  const end=[f.t[0]+ux*(f.w/2-3),f.t[1]+uy*(f.w/2-3)],o=[end[0]-ux*26*sc,end[1]-uy*26*sc],rot=Math.atan2(dx,-dy)*180/Math.PI;
  return {x:o[0],y:o[1],rot,sc,tip:end};
}
function hand(id){
  const fx=FINGERS.map(fingerNailXf);
  return `<svg class="hand" data-art="none" viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
 <linearGradient id="${id}sk" gradientUnits="userSpaceOnUse" x1="60" y1="120" x2="340" y2="560"><stop offset="0" stop-color="#f7dcc6"/><stop offset="1" stop-color="#e8bb9b"/></linearGradient>
 <linearGradient id="${id}bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".6" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient>
 <filter id="${id}bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
</defs>
<ellipse cx="200" cy="560" rx="150" ry="16" fill="#3b302b" opacity=".08" filter="url(#${id}bl)"/>
${FINGERS.map(f=>`<path d="M${f.b[0]} ${f.b[1]}L${f.t[0]} ${f.t[1]}" stroke="url(#${id}sk)" stroke-width="${f.w}" stroke-linecap="round" fill="none"/><path d="M${f.b[0]} ${f.b[1]}L${f.t[0]} ${f.t[1]}" stroke="#fbe6d6" stroke-opacity=".35" stroke-width="${f.w*.4}" stroke-linecap="round" fill="none"/>`).join('')}
<path d="M98 410Q200 350 306 410L316 470Q300 540 270 560L132 560Q100 540 92 470Z" fill="url(#${id}sk)"/>
<g class="ring"><ellipse cx="160" cy="352" rx="21" ry="6" transform="rotate(-9 160 352)" fill="none" stroke="#c9a86a" stroke-width="3.4"/><path d="M156 345l4-7 4 7z" fill="#fffaf0" stroke="#c9a86a" stroke-width="1"/></g>
<path d="M100 545Q200 575 300 545L322 620H78Z" fill="#efe6dc"/><path d="M100 545Q200 575 300 545" stroke="#c9a86a" stroke-width="2" fill="none"/>
${fx.map((x,i)=>`<g class="nail" data-i="${i}" transform="translate(${x.x.toFixed(1)} ${x.y.toFixed(1)}) rotate(${x.rot.toFixed(1)}) scale(${x.sc.toFixed(3)})">${nailInner(id,i)}</g>`).join('')}
<g class="brushN" style="opacity:0"><g transform="rotate(-30)"><rect x="-3.5" y="-2" width="8" height="120" rx="4" fill="#3b302b"/><rect x="-4" y="-14" width="9" height="13" fill="#c9a86a"/><path d="M-4-14Q.5-44 5-14Z" fill="var(--polish)"/></g></g>
${fx.map((x,i)=>`<path class="sparkle" style="--d:${(i*.35).toFixed(2)}s" transform="translate(${x.tip[0].toFixed(0)} ${x.tip[1].toFixed(0)})" d="M0-10L2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5Z" fill="#fff" stroke="#e6d3a8" stroke-width=".6"/>`).join('')}
</svg>`;
}
const hand$={fx:FINGERS.map(fingerNailXf)};

/* Small set of five nails for gallery cards */
function nailSet(id,o={}){
  const hs=[26,8,0,8,22],shape=o.shape||'almond';
  return `<svg class="nset" data-art="${o.art||'none'}" viewBox="0 0 330 230" style="--polish:${o.color||'#e8b9b0'}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><linearGradient id="${id}bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".6" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient></defs>
${hs.map((h,i)=>{const x=38+i*64,y=70+h;return `<rect x="${x-26}" y="${y}" width="52" height="${230-y}" rx="26" fill="#f1cdb4"/><rect x="${x-9}" y="${y+10}" width="18" height="${200-y}" rx="9" fill="#f9e3d3" opacity=".6"/><g transform="translate(${x} ${y+30}) scale(1.28)" class="nail" data-i="${i}">${nailInner(id,i,shape).replace(/<rect class="nrect"[^>]*>/,'<rect class="nrect" x="-20" y="-40" width="40" height="70"/>')}</g>`}).join('')}
</svg>`;
}
