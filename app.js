/* INKHOLE — «Под кожей» */
(()=>{
const {$,$$,reduce,fine}=Kit;
Kit.hold=!reduce;
const mob=()=>innerWidth<=1000;

/* ---------- флэш-эскизы ---------- */
const F=[
 ['Змея','s',70,'M20 80 C20 60 80 70 80 50 S20 40 30 25 Q40 12 52 20 M52 20 l6-3 M52 20 l5 4'],
 ['Кинжал','m',140,'M50 8 L56 60 L50 70 L44 60Z M34 62 H66 M50 70 V92 M44 92 H56'],
 ['Мотылёк','m',150,'M50 30 V75 M50 35 C30 10 10 30 22 48 C30 58 44 52 50 45 M50 35 C70 10 90 30 78 48 C70 58 56 52 50 45 M50 55 C36 60 28 74 38 82 C46 86 50 70 50 62 M50 55 C64 60 72 74 62 82 C54 86 50 70 50 62'],
 ['Глаз','s',60,'M10 50 Q50 15 90 50 Q50 85 10 50Z M50 50 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 M50 18 V8 M30 24 L24 14 M70 24 L76 14'],
 ['Роза','m',160,'M50 40 C40 30 58 22 60 34 C62 46 40 48 38 36 C36 22 62 18 68 34 C72 48 52 58 40 50 M50 56 V94 M50 72 C38 64 30 70 28 78 C40 80 46 76 50 72 M50 80 C62 72 70 78 72 86 C60 88 54 84 50 80'],
 ['Молния','s',55,'M56 8 L30 54 H48 L40 92 L72 40 H52Z'],
 ['Череп','m',170,'M28 46 C28 22 72 22 72 46 C72 58 66 62 66 70 H34 C34 62 28 58 28 46Z M40 46 a6 6 0 1 0 0.1 0 M60 46 a6 6 0 1 0 0.1 0 M50 54 l-4 8 h8z M40 70 V80 M50 70 V80 M60 70 V80 M36 80 H64'],
 ['Луна','s',65,'M62 14 A38 38 0 1 0 62 86 A30 30 0 1 1 62 14Z M74 30 l2 6 6 2 -6 2 -2 6 -2-6 -6-2 6-2z'],
 ['Рука','m',150,'M36 92 V52 C36 46 44 46 44 52 V30 C44 24 52 24 52 30 V50 M52 28 C52 22 60 22 60 28 V50 M60 34 C60 28 68 28 68 34 V60 C68 80 60 92 50 92 M36 60 C30 54 24 58 28 64 L36 76 M48 64 a4 4 0 1 0 .1 0'],
 ['Звезда','s',50,'M50 8 L60 40 L92 40 L66 60 L76 92 L50 72 L24 92 L34 60 L8 40 L40 40Z'],
 ['Ласточка','m',130,'M20 40 C40 36 48 46 50 56 C54 40 70 30 92 34 C76 40 66 48 60 60 L74 84 L54 70 L40 86 L46 62 C38 52 30 46 20 40Z M50 56 l3 -2'],
 ['Сердце','s',60,'M50 86 C20 64 10 46 18 30 C26 16 44 18 50 34 C56 18 74 16 82 30 C90 46 80 64 50 86Z M50 34 V86 M36 50 L64 50']
];
const sold=new Set([2,7]);
const desk=$('#desk');
F.forEach(([n,sz,p,d],i)=>{const c=document.createElement('button');c.type='button';
  c.className='card'+(sold.has(i)?' sold':'');c.dataset.i=i;c.dataset.c=sz;
  if(!sold.has(i))c.dataset.cur='Взять';
  c.setAttribute('aria-label',`${n}, ${p} €${sold.has(i)?', уже набит':''}`);
  c.innerHTML=`<span class="st">${sold.has(i)?'Набито':'№ '+String(i+1).padStart(2,'0')}</span><svg viewBox="0 0 100 100"><path d="${d}"/></svg><span class="cap"><span>${n}</span><span>${p} €</span></span>`;
  desk.append(c)});
const cards=$$('.card');

/* фильтр */
$('#flt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  $$('#flt button').forEach(x=>x.classList.toggle('on',x===b));const c=b.dataset.c;
  cards.forEach(k=>{const i=+k.dataset.i;const show=c==='all'||(c==='free'?!sold.has(i):k.dataset.c===c);k.classList.toggle('dim',!show)});
  if(!reduce)gsap.fromTo(cards.filter(k=>!k.classList.contains('dim')),{y:-14},{y:0,duration:.7,ease:'elastic.out(1,.5)',stagger:.03,overwrite:'auto'})});

/* модалка */
const mod=$('#mod');let cur=null,last=null;
const openM=i=>{cur=F[i];last=document.activeElement;
  $('#msvg').innerHTML=`<path d="${cur[3]}"/>`;$('#mt').textContent=cur[0];
  $('#md').textContent=`${cur[1]==='s'?'малый · до 6 см':'средний · до 12 см'} · ${cur[2]} €`;
  mod.hidden=false;Kit.stop&&Kit.stop();$('#mx').focus();
  if(!reduce){const p=$('#msvg path'),L=p.getTotalLength();
    gsap.fromTo('.mbox',{y:60,rotate:-4,opacity:0},{y:0,rotate:0,opacity:1,duration:.8,ease:'expo.out'});
    gsap.fromTo(p,{strokeDasharray:L,strokeDashoffset:L},{strokeDashoffset:0,duration:1.4,ease:'power2.inOut',delay:.15})}};
const closeM=()=>{if(mod.hidden)return;mod.hidden=true;Kit.start&&Kit.start();last&&last.focus()};
desk.addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;const i=+c.dataset.i;
  if(sold.has(i)){if(!reduce)gsap.fromTo(c,{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.3)'});return}openM(i)});
$('#mx').addEventListener('click',closeM);
mod.addEventListener('click',e=>{if(e.target===mod)closeM()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
$('#mb').addEventListener('click',()=>{if(cur){setChip('Флэш-эскиз');$('#msg').value='Флэш: '+cur[0]}closeM()});

/* ---------- форма ---------- */
const ft=$('#ft');
const setChip=t=>ft.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.textContent===t));
ft.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setChip(b.textContent)});
$$('[data-t]').forEach(a=>a.addEventListener('click',()=>setChip(a.dataset.t)));
const sz=$('#sz'),szv=$('#szv');sz.addEventListener('input',()=>szv.textContent=sz.value+' см');
$('#file').addEventListener('change',e=>{const f=e.target.files[0];$('#drop span').textContent=f?'✓ '+f.name:'+ Прикрепить референс'});
$('#f').addEventListener('submit',e=>{e.preventDefault();let ok=true;
  e.target.querySelectorAll('[required]').forEach(i=>{const b=!i.value.trim();i.classList.toggle('err',b);if(b)ok=false});
  if(!ok)return;e.target.hidden=true;const o=$('#ok');o.hidden=false;ScrollTrigger.refresh();
  if(!reduce)gsap.from(o,{scale:.6,rotate:-8,opacity:0,duration:.9,ease:'expo.out'})});

/* силуэт тела */
const zl=$('#zl'),place=$('#place');
$$('.zn').forEach(z=>{z.setAttribute('tabindex','0');z.setAttribute('role','button');z.setAttribute('aria-label',z.dataset.z);
  const pick=()=>{$$('.zn').forEach(x=>x.classList.toggle('on',x===z));zl.textContent='→ '+z.dataset.z.toLowerCase();place.value=z.dataset.z;
    if(!reduce)gsap.fromTo(z,{scale:1.12,transformOrigin:'50% 50%'},{scale:1,duration:.7,ease:'elastic.out(1,.4)'})};
  z.addEventListener('click',pick);z.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}})});

/* шапка: подложка, прятать при скролле вниз, цвет на светлых секциях */
const hd=$('.hd');let ly0=0;
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>40);hd.classList.toggle('off',y>ly0&&y>400&&mod.hidden);ly0=y},{passive:true});
/* стопка работ: смещение карточек */
$$('.wk').forEach((w,i)=>w.style.top=`calc(${mob()?80:90}px + ${i*14}px)`);

if(reduce){$('#pl').remove();$('#hero').style.setProperty('--r','34vmax');return}

/* ---------- прелоадер: игла рисует мотылька ---------- */
const plp=$('#plp'),PL=plp.getTotalLength();
gsap.set(plp,{strokeDasharray:PL,strokeDashoffset:PL});
const hs=new SplitText('#hh .l1, #hh .l2',{type:'chars'});
gsap.set(hs.chars,{yPercent:70,rotate:()=>gsap.utils.random(-14,14),opacity:0});
gsap.set(['.hd','.hero-row','#spin'],{opacity:0,y:30});
Kit.stop();
const n={v:0},pln=$('#pln');
gsap.timeline()
 .to(plp,{strokeDashoffset:0,duration:1.7,ease:'power1.inOut'},0)
 .to(n,{v:100,duration:1.7,ease:'power1.inOut',onUpdate:()=>pln.textContent=String(Math.round(n.v)).padStart(3,'0')},0)
 .to('.pl-s',{fill:'#C6FF00',duration:.3},'>-.05')
 .to('#pl',{clipPath:'inset(0 0 100% 0)',duration:1,ease:'expo.inOut'},'+=.15')
 .add(()=>{$('#pl').remove();Kit.start();Kit.release();intro()},'-=.45');

/* ---------- герой ---------- */
const hero=$('#hero');
const L={x:innerWidth*.68,y:innerHeight*.45,r:0};
const paint=()=>{hero.style.setProperty('--x',L.x+'px');hero.style.setProperty('--y',L.y+'px');hero.style.setProperty('--r',L.r+'px')};
paint();
const lx=gsap.quickTo(L,'x',{duration:.35,ease:'power3',onUpdate:paint}),ly=gsap.quickTo(L,'y',{duration:.35,ease:'power3',onUpdate:paint});
function intro(){
  const R=Math.min(Math.max(innerWidth,innerHeight)*.17,230);
  gsap.timeline()
   .to(hs.chars,{yPercent:0,rotate:0,opacity:1,duration:1.3,stagger:.06,ease:'expo.out'})
   .to(L,{r:R,duration:1.4,ease:'expo.out',onUpdate:paint},.25)
   .to(['.hd','.hero-row','#spin'],{opacity:1,y:0,duration:1.1,stagger:.08,ease:'expo.out'},.4);
  if(fine){
    hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect();lx(e.clientX-r.left);ly(e.clientY-r.top)});
    hero.addEventListener('mouseenter',()=>gsap.to(L,{r:R,duration:.6,ease:'expo.out',onUpdate:paint,overwrite:'auto'}));
    hero.addEventListener('mouseleave',()=>gsap.to(L,{r:R*.55,duration:.6,ease:'expo.out',onUpdate:paint,overwrite:'auto'}));
  }else{
    /* на телефоне линза плавает сама */
    const w=()=>gsap.to(L,{x:gsap.utils.random(.2,.8)*innerWidth,y:gsap.utils.random(.2,.6)*innerHeight,duration:2.6,ease:'sine.inOut',onUpdate:paint,onComplete:w});
    gsap.delayedCall(1.2,w);
  }
}
/* уход героя: буквы разъезжаются */
gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}})
 .to('#hh .l1',{xPercent:-18,ease:'none'},0).to('#hh .l2',{xPercent:14,ease:'none'},0)
 .to('.hero-bg img',{scale:1.15,ease:'none'},0).to('#lens img',{scale:1.15,ease:'none'},0);

/* ---------- флэш: из кучи на столе — в сетку ---------- */
Kit.ready(()=>{
const mm=gsap.matchMedia();
const pile=(scatter)=>{const d=desk.getBoundingClientRect(),cx=d.width/2,cy=d.height/2;
  return cards.map((c,i)=>{const r={x:c.offsetLeft+c.offsetWidth/2,y:c.offsetTop+c.offsetHeight/2};
    return{x:cx-r.x+gsap.utils.random(-scatter,scatter),y:cy-r.y+gsap.utils.random(-scatter*.6,scatter*.6),rot:gsap.utils.random(-28,28)}})};
const stamps=$$('.card.sold .st');
mm.add('(min-width:1001px)',()=>{
  const P=pile(60);
  const tl=gsap.timeline({scrollTrigger:{trigger:'.fl-pin',start:'top top',end:'+=160%',pin:true,scrub:.6,invalidateOnRefresh:true}});
  tl.fromTo(cards,{x:i=>P[i].x,y:i=>P[i].y,rotate:i=>P[i].rot,scale:.92},
     {x:0,y:0,rotate:i=>gsap.utils.random(-2.5,2.5),scale:1,ease:'power3.inOut',duration:1,stagger:{each:.05,from:'random'}})
    .fromTo(stamps,{scale:4,opacity:0},{scale:1.3,opacity:1,duration:.25,ease:'back.out(3)',stagger:.08},'>-.1')
    .to({},{duration:.2});
});
mm.add('(max-width:1000px)',()=>{
  const P=pile(30);
  gsap.fromTo(cards,{x:i=>P[i].x*.8,y:i=>P[i].y*.8,rotate:i=>P[i].rot},
    {x:0,y:0,rotate:i=>gsap.utils.random(-2,2),ease:'power2.out',stagger:.03,
     scrollTrigger:{trigger:desk,start:'top 85%',end:'center 60%',scrub:.6}});
});

/* ---------- работы: карточки ложатся друг на друга ---------- */
const wks=$$('.wk');
wks.forEach((w,i)=>{const nx=wks[i+1];if(!nx)return;
  gsap.to(w,{scale:.9,filter:'brightness(.45)',ease:'none',
    scrollTrigger:{trigger:nx,start:'top bottom',end:()=>'top '+(parseFloat(getComputedStyle(nx).top)||90)+'px',scrub:true}})});
wks.forEach(w=>gsap.fromTo(w.querySelector('img'),{scale:1.25},{scale:1,ease:'none',scrollTrigger:{trigger:w,start:'top bottom',end:'top 20%',scrub:true}}));

/* ---------- билеты: наклон за мышью ---------- */
if(fine)$$('.tk').forEach(t=>{const rx=gsap.quickTo(t,'rotationX',{duration:.4}),ry=gsap.quickTo(t,'rotationY',{duration:.4});
  t.addEventListener('mousemove',e=>{const r=t.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*14);rx(-((e.clientY-r.top)/r.height-.5)*14)});
  t.addEventListener('mouseleave',()=>{rx(0);ry(0)})});
gsap.from('.tk',{y:120,rotate:i=>[-6,0,6][i],opacity:0,duration:1.3,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'#tix',start:'top 85%'}});

/* ---------- уход: цифры наливаются кислотой ---------- */
$$('.cr li').forEach(li=>{const b=li.querySelector('b');
  gsap.fromTo(b,{'--f':'0%'},{'--f':'100%',ease:'none',scrollTrigger:{trigger:li,start:'top 85%',end:'top 45%',scrub:true}});
  gsap.from(li.querySelector('div'),{x:60,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:li,start:'top 85%'}})});

/* ---------- запись: силуэт проявляется ---------- */
gsap.from('#body .zn, #body .head',{opacity:0,scale:.6,transformOrigin:'50% 50%',duration:.9,stagger:.06,ease:'back.out(2)',scrollTrigger:{trigger:'#body',start:'top 80%'}});

[['#price','la'],['#book','lp']].forEach(([q,c])=>ScrollTrigger.create({trigger:q,start:'top 72px',end:'bottom 72px',toggleClass:{targets:hd,className:c}}));
/* ---------- подвал ---------- */
gsap.from('.ft-big',{yPercent:60,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.ft',start:'top 90%'}});
});
})();
