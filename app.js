/* INKHOLE — «Под кожей» */
(()=>{
const {$,$$,reduce,fine}=Kit;
Kit.hold=!reduce;
const mob=()=>innerWidth<=1000;

/* ---------- флэш-эскизы ---------- */
const F=[
 ['Ласточка','s',6500,'img/flash/f01.webp'],
 ['Роза с лентой','m',14000,'img/flash/f02.webp'],
 ['Трайбл','m',12000,'img/flash/f03.webp'],
 ['Весёлый Роджер','m',13000,'img/flash/f04.webp'],
 ['Осьминог','m',18000,'img/flash/f05.webp'],
 ['Неотрайбл','s',7000,'img/flash/f06.webp'],
 ['Калавера','m',16000,'img/flash/f07.webp'],
 ['Ладонь','m',15000,'img/flash/f08.webp'],
 ['Роза','s',8000,'img/flash/f09.webp'],
 ['Трайбл-пламя','s',7500,'img/flash/f10.webp'],
 ['Корона','m',12000,'img/flash/f11.webp'],
 ['Ласточка','s',5500,'img/flash/f12.webp']
];
const sold=new Set([2,7]);
const rub=n=>n.toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
const desk=$('#desk');
F.forEach(([n,sz,p,d],i)=>{const c=document.createElement('button');c.type='button';
  c.className='card'+(sold.has(i)?' sold':'');c.dataset.i=i;c.dataset.c=sz;
  if(!sold.has(i))c.dataset.cur='Взять';
  c.setAttribute('aria-label',`${n}, ${rub(p)}${sold.has(i)?', уже набит':''}`);
  c.innerHTML=`<span class="st">${sold.has(i)?'Набито':'№ '+String(i+1).padStart(2,'0')}</span><span class="fi"><img src="${d}" alt="" loading="lazy"></span><span class="cap"><span>${n}</span><span>${rub(p)}</span></span>`;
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
  $('#msvg').innerHTML=`<img src="${cur[3]}" alt="${cur[0]}">`;$('#mt').textContent=cur[0];
  $('#md').textContent=`${cur[1]==='s'?'малый · до 6 см':'средний · до 12 см'} · ${rub(cur[2])}`;
  mod.hidden=false;Kit.stop&&Kit.stop();$('#mx').focus();
  if(!reduce){const p=$('#msvg img');
    gsap.fromTo('.mbox',{y:60,rotate:-4,opacity:0},{y:0,rotate:0,opacity:1,duration:.8,ease:'expo.out'});
    gsap.fromTo(p,{scale:.85,rotate:-6,opacity:0,filter:'blur(6px)'},{scale:1,rotate:0,opacity:1,filter:'blur(0px)',duration:1.1,ease:'expo.out',delay:.15})}};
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
