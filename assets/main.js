/* 479 CODE — site behaviour. Change contact details here; every link follows. */
const WA='2347074733491', MAIL='479code@gmail.com';
const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
const CALM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(tag,attrs={},...kids)=>{const n=document.createElement(tag);for(const k in attrs){k in n&&k!=='list'?n[k]=attrs[k]:n.setAttribute(k,attrs[k])}n.append(...kids);return n};
const nf=n=>Math.round(n).toLocaleString('en-NG');
const wa=t=>'https://wa.me/'+WA+(t?'?text='+encodeURIComponent(t):'');

/* ---- Code 128 (set B): real, scannable barcodes ---- */
const C128='212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'.split(' ');
function encode(text){
  const v=[...text].map(c=>c.charCodeAt(0)-32).filter(x=>x>=0&&x<95), codes=[104,...v];
  codes.push(codes.reduce((s,c,i)=>s+c*(i||1),0)%103,106);
  const bars=[];let x=0;
  for(const c of codes)[...C128[c]].forEach((w,i)=>{if(i%2===0)bars.push([x,+w]);x+=+w});
  return{bars,width:x};
}
/* skyline tops like the logo; every bar still fills the lower part, which is what a scanner reads */
const topOf=(i,t)=>{let h=t.length*7+i*131;for(const c of t)h=(h*33+c.charCodeAt(0)+i*17)%9973;return(h%1000)/1000*.46};
function drawBars(svg,text,skyline=true,anim=false){
  const{bars,width}=encode(text||' ');
  svg.setAttribute('viewBox','0 0 '+width+' 100');svg.setAttribute('preserveAspectRatio','none');
  svg.replaceChildren(...bars.map(([x,w],i)=>{const r=document.createElementNS('http://www.w3.org/2000/svg','rect'),y=skyline?topOf(i,text)*100:0;
    for(const[k,v]of Object.entries({x,y,width:w,height:100-y}))r.setAttribute(k,v);
    if(anim)r.style.animationDelay=i*9+'ms';return r}));
}
function barcodePNG(text){
  const{bars,width}=encode(text),m=Math.max(4,Math.floor(1000/(width+20))),W=(width+20)*m,H=Math.round(W*.52),band=Math.round(H*.2);
  const c=el('canvas',{width:W,height:H}),g=c.getContext('2d');
  g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#000';
  bars.forEach(([x,w],i)=>{const y=H*.06+topOf(i,text)*(H-band)*.9;g.fillRect((x+10)*m,y,w*m,H-band-y)});
  g.fillStyle='#ababab';g.fillRect(0,H-band,W,band);g.fillStyle='#000';
  g.font='600 '+Math.min(band*.55,W/(text.length*.78))+'px "Plex Mono",monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(text,W/2,H-band/2);
  return c;
}

/* ---- chrome ---- */
const root=document.documentElement, tb=$('#theme');
tb.onclick=()=>{const l=root.dataset.theme!=='light';l?root.dataset.theme='light':delete root.dataset.theme;try{localStorage.setItem('479theme',l?'light':'dark')}catch(e){}};
const mb=$('#menu'),nav=$('.links');
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>menu(!nav.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);if(!$('#ask').hidden){$('#ask').hidden=true;$('#askBtn').focus()}}});
const bar=$('#progress');addEventListener('scroll',()=>{bar.style.transform='scaleX('+scrollY/Math.max(1,root.scrollHeight-innerHeight)+')'},{passive:true});
$$('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
$$('[data-mail]').forEach(a=>a.href='mailto:'+MAIL);
$$('svg[data-bars]').forEach(s=>drawBars(s,s.dataset.bars));
if(!CALM&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
  $$('.head,.row,.steps li,.proj,.post,.demo').forEach(n=>{if(n.getBoundingClientRect().top>innerHeight){n.classList.add('up');io.observe(n)}})}
if(!CALM&&matchMedia('(pointer:fine)').matches){const c=el('div',{id:'cursor'});document.body.append(c);let x=0,y=0,cx=0,cy=0,run=false;
  const loop=()=>{cx+=(x-cx)*.25;cy+=(y-cy)*.25;c.style.transform=`translate(${cx}px,${cy}px)`;(run=Math.abs(x-cx)+Math.abs(y-cy)>.3)&&requestAnimationFrame(loop)};
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;if(!c.classList.contains('on')){cx=x;cy=y;c.classList.add('on')}c.classList.toggle('big',!!e.target.closest('a,button,summary,input'));if(!run){run=true;loop()}});
  root.addEventListener('mouseleave',()=>c.classList.remove('on'))}

/* ---- hero ---- */
const code=$('#code');
if(code){
  const svg=$('svg',code),inp=$('#name'),save=$('#save'),beam=$('#beam');
  const clean=s=>s.normalize('NFKD').toUpperCase().replace(/[^\x20-\x5F]/g,'').slice(0,20);
  const draw=()=>drawBars(svg,clean(inp.value).trim()||'479CODE.COM',true,!CALM);
  let t;inp.oninput=()=>{clearTimeout(t);t=setTimeout(draw,120)};draw();
  save.onclick=()=>{const s=clean(inp.value).trim()||'479CODE.COM';barcodePNG(s).toBlob(b=>{const a=el('a',{href:URL.createObjectURL(b),download:s.replace(/[^A-Z0-9]+/g,'-').toLowerCase()+'-barcode.png'});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)})};
  code.onpointermove=e=>{code.classList.add('held');beam.style.left=e.clientX-code.getBoundingClientRect().left+'px'};
  code.onpointerleave=()=>{code.classList.remove('held');beam.style.left=''};
  const w=$('#word'),words=['trackable','automated','accountable','scannable'];let i=0;
  if(!CALM)setInterval(()=>{if(!document.hidden)w.textContent=words[++i%words.length]},2800);
}

/* ---- shared demo parts ---- */
const slider=(label,min,max,step,val,unit,on)=>{const id='s'+Math.random().toString(36).slice(2,8),o=el('output',{htmlFor:id}),i=el('input',{type:'range',id,min,max,step,value:val});
  const show=()=>o.textContent=(step<1?(+i.value).toFixed(1):nf(i.value))+' '+unit;i.oninput=()=>{show();on()};show();
  return{node:el('div',{className:'field'},el('label',{htmlFor:id},label),o,i),get v(){return+i.value},set v(x){i.value=x;show()}}};
const chips=(items,on,cur)=>{const box=el('div',{className:'chips'});items.forEach((t,i)=>{const b=el('button',{type:'button',className:'chip'},t);b.setAttribute('aria-pressed',i===cur);b.onclick=()=>{[...box.children].forEach(c=>c.setAttribute('aria-pressed',c===b));on(i)};box.append(b)});return box};

const demos={
 fuel(box){
  const cap=33000;let ready=false;const on=()=>ready&&calc();
  const open=slider('Opening stock',0,20000,100,14000,'L',on),del=slider('Delivered by tanker',0,13000,100,10000,'L',on),sold=slider('Sold through the pumps',0,20000,50,9200,'L',on),dip=slider('Closing dip reading',0,33000,10,14760,'L',on),tol=slider('Allowed variance',0.1,2,0.1,0.5,'%',on);
  const sets=[[14000,10000,9200,14760],[14000,10000,9200,14150],[14000,10000,9200,14300],[8000,0,6400,1580]];
  const pick=chips(['Normal day','Short delivery','Under-recorded sales','No delivery'],i=>{[open.v,del.v,sold.v,dip.v]=sets[i];calc()},0);
  const v=el('p',{className:'verdict'}),say=el('p'),tb=el('i'),rb=el('i'),tl=el('b'),rl=el('b');v.setAttribute('aria-live','polite');
  box.append(el('div',{},el('h3',{},'Close the day'),el('p',{className:'note'},'Sample figures. Move anything.'),pick,open.node,del.node,sold.node,dip.node,tol.node),
   el('div',{className:'out'},el('p',{},'Variance'),v,say,el('div',{className:'tank'},el('section',{style:'padding:0'},el('div',{},tb,tl),el('span',{},'Should be in the tank')),el('section',{style:'padding:0'},el('div',{className:'real'},rb,rl),el('span',{},'Actually in the tank'))),el('p',{className:'note'},'Opening stock + delivery − sales = book stock. Compare it with the dip, every day, on every tank.')));
  function calc(){const book=open.v+del.v-sold.v,d=dip.v-book,base=Math.max(sold.v,1),pc=d/base*100;
   if(book<0){v.textContent='Check the figures';v.className='verdict late';say.textContent='Sales are higher than the fuel available, so one of these readings is wrong.'}
   else{const bad=Math.abs(pc)>tol.v;v.textContent=(d>0?'+':d<0?'−':'')+nf(Math.abs(d))+' L';v.className='verdict '+(bad?'bad':'good');
    say.textContent=bad?(d<0?'Shortage of ':'Excess of ')+Math.abs(pc).toFixed(2)+'% of sales, outside your limit. The manager gets an alert before the next shift opens.':Math.abs(pc).toFixed(2)+'% of sales, inside your limit. The day closes clean.'}
   const h=x=>Math.max(0,Math.min(100,x/cap*100))+'%';tb.style.height=h(book);rb.style.height=h(dip.v);tl.textContent=nf(Math.max(0,book))+' L';rl.textContent=nf(dip.v)+' L'}
  ready=true;calc();
 },
 attendance(box){
  const names=['Amina B.','Chidi O.','Tunde A.','Grace E.'];let who=0,ok=true,ready=false;const done=new Set;
  const dist=slider('Distance from the site gate',0,400,5,40,'m',()=>ready&&move()),rad=slider('Approved radius',50,300,10,100,'m',()=>ready&&move()),mins=slider('Minutes after shift start',-30,60,1,-6,'min',()=>{});
  const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg');s.setAttribute('viewBox','0 0 480 210');s.setAttribute('role','img');s.setAttribute('aria-label','Site with approved radius and the employee position');
  s.innerHTML='<circle cx="110" cy="105" fill="var(--band)" opacity=".28"/><circle cx="110" cy="105" fill="none" stroke="var(--fg)" stroke-dasharray="5 6" stroke-width="2"/><path d="M92 122V92l18-14 18 14v30z" fill="var(--fg)"/><g><circle cy="105" r="11" fill="var(--red)"/><circle cy="105" r="4" fill="#fff"/></g>';
  const cs=s.querySelectorAll('circle'),g=s.querySelector('g');
  const move=()=>{const k=.85;cs[0].setAttribute('r',rad.v*k);cs[1].setAttribute('r',rad.v*k);g.setAttribute('transform',`translate(${110+dist.v*k} 0)`)};
  const v=el('p',{className:'verdict'},'Ready'),say=el('p',{},'Pick someone and clock them in.'),log=el('ul',{className:'log'});v.setAttribute('aria-live','polite');
  const go=el('button',{type:'button',className:'btn solid',style:'margin-top:22px;width:100%'},'Clock in');
  go.onclick=()=>{const m=480+mins.v,t=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');let c,h,p;
   if(!ok)[c,h,p]=['bad','Rejected','This phone is not registered to '+names[who]+'. Flagged to HR.'];
   else if(dist.v>rad.v)[c,h,p]=['bad','Rejected',names[who]+' is '+dist.v+' m away, outside the approved radius.'];
   else if(done.has(who))[c,h,p]=['late','Already in',names[who]+' has clocked in today. The second attempt is logged.'];
   else{done.add(who);[c,h,p]=mins.v>0?['late','Late '+mins.v+' min',names[who]+' is on site. Lateness goes into the daily report.']:['good','On time',names[who]+' is on site with a registered phone.']}
   v.textContent=h;v.className='verdict '+c;say.textContent=p;log.prepend(el('li',{},el('span',{},t),el('span',{className:c},names[who]+' · '+h)));while(log.children.length>5)log.lastChild.remove()};
  box.append(el('div',{},el('h3',{},'Clock in at 08:00'),el('p',{className:'note'},'Sample staff. Try cheating it.'),chips(names,i=>who=i,0),el('div',{className:'site'},s),dist.node,rad.node,mins.node,chips(['Registered phone','A friend’s phone'],i=>ok=!i,0),go),el('div',{className:'out'},el('p',{},'Result'),v,say,log));
  ready=true;move();
 },
 fleet(box){
  const T=[['TRK-01',.08,72,.9],['TRK-02',.34,64,1.4],['TRK-03',.57,78,.6],['TRK-04',.8,58,1.9]].map(([id,p,b,f])=>({id,p,b,f,over:false,s:b,n:0})),stops=['Berger','Mowe','Sagamu','Ogere','Ibadan'];
  let sel=0,t=0,tm=0;const lim=slider('Speed limit',50,100,5,80,'km/h',()=>{});
  const v=el('p',{className:'verdict'}),say=el('p'),log=el('ul',{className:'log'}),list=el('div',{className:'trucks'});
  T.forEach((k,i)=>{k.i=el('i');k.o=el('b');k.n0=el('button',{type:'button',className:'truck'},el('span',{},k.id,k.o),el('div',{className:'road'},k.i));k.n0.onclick=()=>{sel=i;paint()};list.append(k.n0)});
  const near=p=>stops[Math.min(4,Math.round(p*4))];
  function paint(){T.forEach((k,i)=>{k.i.style.left=2+k.p*96+'%';k.o.textContent=Math.round(k.s)+' km/h';k.n0.classList.toggle('over',k.over);k.n0.setAttribute('aria-pressed',i===sel)});
   const k=T[sel];v.textContent=Math.round(k.s)+' km/h';v.className='verdict '+(k.over?'bad':'good');say.textContent=k.id+' near '+near(k.p)+'. '+(k.over?'Above the limit now. ':'Within the limit. ')+k.n+' overspeed event'+(k.n===1?'':'s')+' this trip.'}
  function step(){t+=.5;tm+=2;for(const k of T){k.p+=k.s/260000*4;if(k.p>1){k.p=0;k.n=0}k.s=k.b+Math.sin(t*.35*k.f+k.b)*16;const o=k.s>lim.v;
    if(o&&!k.over){k.n++;const m=600+Math.floor(tm/6);log.prepend(el('li',{},el('span',{},String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')),el('span',{className:'bad'},k.id+' · '+Math.round(k.s)+' km/h near '+near(k.p))));while(log.children.length>5)log.lastChild.remove()}k.over=o}paint()}
  box.append(el('div',{},el('h3',{},'Watch the corridor'),el('p',{className:'note'},'Simulated trucks on a schematic of the Lagos–Ibadan road. Tap one, or change the limit.'),list,el('div',{className:'stops'},...stops.map(s=>el('span',{},s))),lim.node),el('div',{className:'out'},el('p',{},'Selected vehicle'),v,say,log));
  for(let i=0;i<14;i++)step();
  let id=0;const vis=new IntersectionObserver(([e])=>{clearInterval(id);if(e.isIntersecting&&!CALM)id=setInterval(step,900)});vis.observe(box);
 }};
$$('[data-demo]').forEach(n=>{n.replaceChildren();demos[n.dataset.demo](n)});

/* ---- project filters ---- */
$$('[data-f]').forEach(b=>b.onclick=()=>{$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.proj').forEach(p=>p.hidden=b.dataset.f!=='all'&&!p.dataset.cat.split(' ').includes(b.dataset.f))});
const pickCat=()=>{const b=$('[data-f="'+location.hash.slice(1).replace(/\W/g,'')+'"]');if(b)b.click()};if($('[data-f]')){pickCat();addEventListener('hashchange',pickCat)}

/* ---- project brief ---- */
const brief=$('#brief');
if(brief){
  const pre=$('#preview'),need=new URLSearchParams(location.search).get('need');
  const val=k=>$$('[data-k="'+k+'"][aria-pressed=true]',brief).map(b=>b.textContent).join(', ');
  const text=()=>{const g=id=>$('#'+id).value.trim();
    return['Hello 479 CODE, I have a project.','',...[['Name',g('bName')],['Business',g('bBiz')],['Need',val('need')],['Where things stand',val('stage')],['Team size',val('size')],['Timeline',val('time')]].filter(x=>x[1]).map(x=>x[0]+': '+x[1]),...(g('bMsg')?['',g('bMsg')]:[])].join('\n')};
  const sync=()=>{pre.textContent=text();$('#sendWa').href=wa(text());$('#sendMail').href='mailto:'+MAIL+'?subject='+encodeURIComponent('Project brief'+($('#bBiz').value.trim()?': '+$('#bBiz').value.trim():''))+'&body='+encodeURIComponent(text())};
  $$('[data-k]',brief).forEach(b=>{if(b.dataset.v&&b.dataset.v===need)b.setAttribute('aria-pressed','true');b.onclick=()=>{const was=b.getAttribute('aria-pressed')==='true';if(b.dataset.k!=='need')$$('[data-k="'+b.dataset.k+'"]',brief).forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',String(!was));sync()}});
  brief.addEventListener('input',sync);brief.addEventListener('submit',e=>e.preventDefault());
  const cp=$('#copy');cp.onclick=async()=>{try{await navigator.clipboard.writeText(text());cp.textContent='Copied'}catch(e){const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);cp.textContent='Selected, now copy'}setTimeout(()=>cp.textContent='Copy text',2200)};
  sync();
}

/* ---- quick answers: runs on the page, no outside service ---- */
const base=document.body.dataset.base||'';
const QA=[
 [/fuel|station|pump|tank|dip|petrol|diesel|nozzle/,'Fuel TrackPro reconciles every pump and tank daily across all your stations, and alerts you when litres go missing.','Try the live demo','systems.html#fuel'],
 [/attend|clock|staff|late|hr\b|shift|buddy/,'Smart Attendance checks location, device and time at clock-in, then sends HR a daily summary.','Try the live demo','systems.html#attendance'],
 [/fleet|truck|gps|track|telemat|driver|vehicle|deliver|logistic/,'We handle GPS tracking, overspeed and trip analysis, driver output, fuel and maintenance for fleets.','Try the live demo','systems.html#fleet'],
 [/\berp\b|inventory|stock|account|invoice|\bpos\b|point of sale/,'We’ve built an ERP for an oil and gas company, point-of-sale systems for shops, and invoicing tools.','See ERP and operations work','projects.html#erp'],
 [/e-?commerce|online (shop|store)|sell online/,'We build online shops with cart, checkout and an owner’s side. One of ours lets customers save towards a package.','See e-commerce work','projects.html#shop'],
 [/airtime|data plan|payment|wallet|ajo\b|esusu|saving/,'479Pay is our own airtime and data platform, with wallets and scheduled top-ups.','See payment projects','projects.html#pay'],
 [/propert|estate|rent|tenant|landlord/,'479Property+ is our property management and revenue tracking platform, now in development.','See 479Property+','systems.html#property'],
 [/pric|cost|how much|charge|fee|quote|budget|expens/,'It depends on the scope, so we don’t list figures here. Send a short brief and we’ll reply with a proposal for your project.','Write a brief','contact.html'],
 [/website|web ?site|e-?commerce|landing|shop/,'We design and hand-build company sites, online shops and landing pages that load fast on phones.','Website development','services.html#web'],
 [/app\b|apps|android|ios|iphone|mobile/,'We build web, Android and iOS apps, from first version to ongoing releases.','App development','services.html#app'],
 [/consult|audit|advice|process|kpi/,'We study how the operation runs, find where time and stock leak, and design the fix.','Business consultancy','services.html#consultancy'],
 [/automat|report|alert|integrat|excel|sheet|dashboard/,'We build dashboards, scheduled reports and alerts, including on top of the Excel or Google Sheets you already use.','Automation','services.html#automation'],
 [/where|locat|address|lagos|nigeria/,'We’re based in Lagos, Nigeria, and work remotely with clients elsewhere.','About us','about.html'],
 [/long|time|when|weeks|deadline/,'It depends on the scope. Tell us your deadline in the brief and we’ll say honestly if it’s realistic.','Write a brief','contact.html'],
 [/contact|call|phone|whatsapp|email|human|person|talk/,'WhatsApp is quickest: +234 707 473 3491. Email works too: '+MAIL+'.','Contact page','contact.html'],
 [/^(hi|hello|hey|good|salam|how far)\b/,'Hello! Ask about our systems, services or how to start.','See the systems','systems.html']];
const ask=$('#ask'),msgs=$('#msgs'),ab=$('#askBtn');
const put=(t,me,label,href)=>{const m=el('p',{className:'msg'+(me?' me':'')},t);if(label)m.append(' ',el('a',{href},label));msgs.append(m);msgs.scrollTop=msgs.scrollHeight};
const reply=q=>{put(q,true);const s=q.toLowerCase(),a=QA.find(x=>x[0].test(s));a?put(a[1],false,a[2],/^(http|mailto)/.test(a[3])?a[3]:base+a[3]):put('I don’t have a ready answer for that. Send it to the team and a person will reply.',false,'Ask on WhatsApp',wa(q))};
ab.onclick=()=>{ask.hidden=!ask.hidden;ab.setAttribute('aria-expanded',!ask.hidden);if(!ask.hidden){if(!msgs.children.length)put('Quick answers about 479 CODE. For anything else, I’ll pass you to a person.');$('input',ask).focus()}};
$('#askX').onclick=()=>{ask.hidden=true;ab.setAttribute('aria-expanded','false');ab.focus()};
$$('#ask .chip').forEach(b=>b.onclick=()=>reply(b.textContent));
$('#ask form').onsubmit=e=>{e.preventDefault();const i=$('input',ask),q=i.value.trim();if(q){reply(q);i.value=''}};
