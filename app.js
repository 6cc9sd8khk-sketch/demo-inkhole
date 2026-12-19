(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(pointer: fine)').matches;
const NS='http://www.w3.org/2000/svg';
const plural=(n,a,b,c)=>{const m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c;};

/* ласточка с флэш-листа (f12), обведена в вектор */
const SW='M464.7 2C464.3 3.4 463.4 8.6 462.5 13.5C460.9 22.3 454.9 47.6 451 61.5C429.8 136.8 398.9 234.5 372.5 309C370.7 314.2 366.1 327.1 362.5 337.5C354.1 361.1 337.8 404.4 331 421C328.2 427.9 325.2 435.3 324.2 437.5C298 501.4 230.6 559.5 169.3 570.9C154.2 573.8 115.3 574.4 117.7 571.8C123.4 565.4 141.6 560.6 153.3 562.2C166.8 564.2 183.8 559.6 208.1 547.5C232.3 535.4 258 516.3 258 510.4C258 508.1 251.8 502.2 248.6 501.4C245.8 500.7 244.3 501.7 216.2 520.9C205.6 528.2 204.2 528.5 211.3 522.1C213.5 520.1 215.8 518 216.4 517.5C217 516.9 222.1 512.3 227.7 507.2L238 497.9 236.5 495C235.7 493.4 234 491.2 232.9 490.1L230.7 488.1 214.1 499.3C192.7 513.8 192.8 513.8 204.5 502.8C210 497.7 216.7 491.4 219.4 488.9L224.2 484.4 222.6 481.3C221.8 479.6 219.7 477.2 218 476L215 473.9 199.4 484.5C190.8 490.4 183.7 495 183.5 494.8C183.3 494.6 189 489 196.3 482.4C210.6 469.5 211.5 467.9 207.5 463.2L204.9 460.1 191.2 469.3C183.7 474.4 176.8 479 176 479.4C174.4 480.3 181.6 473.1 192.3 463.3C199.6 456.5 200.3 454.6 196.7 450.4L194.3 447.7 182.9 455.5C176.6 459.8 170.4 464.2 169.1 465.2C166.1 467.5 164 467.6 166.6 465.3C191.6 442.9 191.5 443.1 188.5 435.7C187.4 433 185.8 433.7 172.2 442.9C165.5 447.4 160 450.7 160.1 450.3C160.1 449.8 165.8 444.4 172.6 438.2C185.6 426.3 186.8 424.2 184 418.9C182.5 416.2 182.2 416.3 171 424C152.8 436.5 152.8 436 170.6 419.9C184.1 407.7 184.2 407.6 183.5 404.1C183.1 402.1 182.7 400.3 182.5 400.2C182.3 400 177.5 402.9 171.8 406.8C157.8 416.2 157.3 416.3 166.5 407.9C185.1 390.8 183.5 392.7 183.5 387.1C183.5 384.4 183.2 381.9 182.8 381.5C182.2 380.9 172.9 386.7 163.8 393.4C157.1 398.3 161 393.5 171.3 384.2L182.6 374.1 183.9 365.8C184.5 361.2 186.9 348.5 189.1 337.5C193 318 194.4 312.1 203.5 274.5C216.7 220.2 222.1 194.5 225 170.9C229.7 133.2 225.8 109.5 212.9 96.9C207.1 91.2 206.4 91.2 207.9 96.7C211.5 109.6 206.4 129.2 191.5 159.5C179 184.9 171.2 197.8 117.6 282.8C63.8 368.1 51.5 397.5 51.5 440.5C51.5 472.1 58 499.6 73.4 532.3C79.9 546.3 95.2 571.8 98.1 573.6C99.9 574.7 98.9 576.8 96.3 577.4C94.7 577.8 89.4 580.1 84.4 582.5C61.1 593.8 48.5 615.1 47.8 644.9L47.5 654.3 33.5 661.7C25.8 665.8 15.3 671.2 10.3 673.8C5.2 676.3 1 678.7 1 679C1 679.3 13.8 681.4 29.5 683.5C57.4 687.4 58 687.5 61.2 690.5C86.7 713.9 116.1 730.5 148 739.5C159.5 742.7 179.7 746 188.2 746L195 746 191.4 741.3C184.8 732.6 177.3 715.3 171.4 694.7C165.7 675 166.9 675.1 175.1 695.1C204.7 767.3 244.3 806 299.1 816.7C310.8 818.9 344.3 819.2 356 817.2C388.5 811.4 431.3 796.9 498.5 769C504 766.7 513.2 762.9 519 760.5C538.2 752.5 548.4 748.3 560.5 743.2C748.2 664.6 841.9 647.3 892.9 681.9C899.8 686.6 900.2 686.3 896 679.6C874.6 645.9 809.4 621.2 721.2 613.4C699.3 611.5 661.2 611.9 648 614.3C639.9 615.7 642.2 614.3 600.6 642.8C587.5 651.8 587.9 650.6 602.5 637.4C623.6 618.4 626.2 615.9 625.5 615.1C625.1 614.8 620.9 614.5 616.2 614.5L607.5 614.5 583.2 631C569.9 640.1 558 648.1 556.7 648.9C554.1 650.4 568.1 637 579.2 627.2C583.4 623.5 586.9 620.2 586.9 619.8C587 618.7 579.9 617 575 617C570.8 617 568.8 618.2 547.2 632.7C510.6 657.5 511.4 657.3 533.4 637.5C541.3 630.4 547.9 624 547.9 623.3C548 622.2 546.3 621.7 538.1 620.6C535.9 620.2 518.9 631 489.2 651.7C485.7 654.2 482.6 656 482.4 655.7C482.2 655.5 489.2 648.8 498 640.9C506.8 633 513.9 626.1 513.7 625.6C513.3 624.3 507.2 622.2 503.7 622.1C501.1 622 482.9 633.6 457.3 651.8C446.9 659.1 450.1 655.3 467.1 640.1C482.7 626.1 483.1 625.6 480.8 624.4C476.5 622 472.3 622.7 466.7 626.8C461.9 630.4 424.6 655.8 419.7 658.9C416.2 661.1 445.7 633.1 452.6 627.8C453.9 626.7 455 625.3 455 624.5C455 623.2 450.1 621 447.3 621C446 621 422.8 636.2 404.5 649C389.7 659.4 390.1 658.8 411.3 639.4C420.7 630.7 428.5 623.1 428.5 622.5C428.5 621.1 422.1 618 419.2 618C417.8 618 416.6 618.7 416.3 619.8C416.1 620.7 411.7 624.3 406.7 627.7C401.6 631.1 390.2 638.8 381.3 644.9C372.3 651 365 655.7 365 655.2C365 654.8 367.8 652 371.2 649C385.3 636.6 403.5 619.5 403.8 618.4C404.2 616.9 398 614 394.3 614C392.2 614 387.6 616.5 379.4 622.1C372.9 626.6 361.3 634.4 353.8 639.6C346.3 644.7 340.3 648.4 340.6 647.7C340.9 647 349 639.5 358.5 631C374.9 616.4 377.9 613 374.6 613C373.8 613 369.1 610.9 364.1 608.4C347.3 600 338.8 589.6 337.4 575.8C336.6 568.2 338 566.6 339.8 572.8C340.9 576.4 346.3 584.4 350.5 588.6C359.6 597.7 382.9 609 386.5 606C393.2 600.4 405.5 579.8 425.2 541C447.4 497.4 460.6 474.5 473.4 457.5C481.9 446.2 515.9 405 520 401C520.3 400.7 523.5 397.1 527.1 393C538.5 380 571.3 342.7 575.1 338.5C579.2 334 589.8 322.1 615.1 294C624.7 283.3 638.4 268 645.6 260C682.3 219.1 715.1 181.9 727 167.5C731.1 162.6 734.7 158.3 735 158C737.4 155.7 750.8 138 753.5 133.4C760 122.7 760.8 122 715.4 164.5C672.3 204.8 651.7 223.6 616.5 254.7C601.6 267.8 583.8 282.8 567 296.3C557.4 304.1 536.9 322.3 521.5 336.9C506.1 351.5 489.9 366.8 485.5 370.9C481.1 375.1 473 382.8 467.5 388.1C429.5 424.5 435.8 417.1 483 369.6C505.8 346.7 524.7 327.7 524.9 327.5C525.1 327.3 522 328.7 518 330.6C511.5 333.9 509.6 334.3 500.5 334.8L490.2 335.3 458 372.1C440.3 392.4 425.6 409 425.3 409C425.1 409 427.7 405.3 431.3 400.8C470.5 350.4 481 336.7 481 335.9C481 335.4 480 335 478.8 335C477.5 335 473.7 334.4 470.2 333.6L463.9 332.3 440.2 365.6C427.2 383.8 416.3 398.6 416.1 398.4C415.9 398.2 425.3 383.2 436.9 365C448.5 346.8 458 331.5 458 331C458 330.6 456.6 329.7 454.9 328.9C453.1 328.2 449.5 325.9 446.7 323.8L441.6 320 439.8 322.8C438.8 324.3 438 325.8 438 326.1C438 326.5 430.8 341.3 422 359.1C402.7 398.2 400.1 402.8 409.3 381C411.7 375.2 417 362.6 421 353C425 343.4 430.2 330.9 432.6 325.3L436.9 315.1 433.4 308.5C429.5 300.9 429 292.6 431.1 271.6C431.7 265.7 432 260.7 431.8 260.5C431.6 260.2 429.9 265.8 428.1 272.8C426.2 279.8 423.9 288.2 422.9 291.5C421.4 296.6 417.2 311.4 407.9 345C406.7 349.1 405.2 354.3 404.5 356.5C403.8 358.7 402.5 363.3 401.5 366.7C397.9 379 398.9 371.8 403.4 353.8C409.2 330.2 415.2 305.4 419.7 286.5C424.1 267.7 427.3 254 430.5 240.3C431.9 234.3 433.9 225.9 434.9 221.5C436 217.1 438.2 207.4 439.9 200C447.6 167 448.8 160.6 456.4 115C466.1 56.8 469.5 21 466.8 7C465.7 1.2 465.2 0.1 464.7 2M70.2 407C67.5 423 69.2 453.4 74 474C81.9 507.6 100.7 542.9 118.4 557.4L122.8 561 125.5 557.4L128.3 553.8 120.6 546.7C103.9 530.9 88.6 504.9 80.2 478C73.1 455.4 71.5 444.5 71.5 420.3C71.5 409.1 71.5 400 71.5 400C71.4 400 70.9 403.2 70.2 407M460 452.1C441.7 462.1 414.7 487.2 379.9 526.5C353.7 556.3 350.8 560.1 351.4 564.4C353.1 575 365.3 586.7 378.7 590.6C388.9 593.6 388.3 594.4 422.5 528.5C442.6 489.8 455.3 467.5 464.5 455.2C470.9 446.4 470.8 446.2 460 452.1M78.5 638.7C65 645.8 61.9 665.8 72.1 680.6C86.3 701.3 139.5 727.9 176.1 732.6C182.5 733.4 182.4 733.3 174.1 728.4C160.3 720.4 150.2 707.6 134.2 678.1C118.5 649 113.2 642.7 101.2 639C93.4 636.6 82.8 636.4 78.5 638.7M82.1 647.8C76.6 652.3 78.3 661.2 85.2 663.8C90 665.6 93.8 663.9 96.3 658.8C100.5 650.2 89.6 641.6 82.1 647.8M192 667.8C192 670.1 203 697.1 209.4 710.5C235.3 764.7 271.2 788.8 329 790.7C375.4 792.3 425.1 780.3 487.5 752.5C515.6 739.9 520.1 738 528.3 734.9C532.8 733.2 538.1 731.2 540 730.4C542.6 729.4 542.9 729.1 541.3 729.1C537.7 729 514.2 736.6 484.6 747.4C431.6 766.9 409.8 773 375.7 778.2C354.8 781.4 313.8 781.5 300 778.3C256.1 768.4 231.6 745.6 202.8 688C196.8 676.2 192 667.1 192 667.8';

/* ---------- сеанс: переводка → контур → закрас → плёнка ---------- */
const svg=$('#tat'),sw=$('#sw'),dz=$('#dz'),stG=$('#stG'),inkG=$('#inkG'),lineG=$('#lineG'),fillC=$('#fillC'),film=$('#film'),needle=$('#needle');
sw.setAttribute('d',SW);
const CX=450,CY=410;
// контуры для иглы
const SUB=SW.split(/(?=M)/).map(d=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);lineG.append(p);const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;return {p,L};});
const LT=SUB.reduce((s,x)=>s+x.L,0);
// точки закраса внутри силуэта
const DOTS=[];{const st=24;for(let y=0;y<=820;y+=st)for(let x=0;x<=900;x+=st){const jx=x+((x*7+y*13)%9)-4,jy=y+((x*11+y*5)%9)-4;let inside=false;try{inside=sw.isPointInFill(new DOMPoint(jx,jy));}catch(e){const pt=svg.createSVGPoint();pt.x=jx;pt.y=jy;inside=sw.isPointInFill(pt);}
  if(inside)DOTS.push({x:jx,y:jy,k:jx+((jx*3+jy*17)%60)});}}
DOTS.sort((a,b)=>a.k-b.k);
DOTS.forEach(d=>{const c=document.createElementNS(NS,'circle');c.setAttribute('cx',d.x);c.setAttribute('cy',d.y);c.setAttribute('r',0);fillC.append(c);d.c=c;d.r=-1;});

const STG=[
 {n:'1 из 4',h:'Переводка',t:'Клеим эскиз на кожу и смотрим в зеркало. Криво, высоко, мелко — смываем и клеим заново. Пока линии фиолетовые, можно всё.'},
 {n:'2 из 4',h:'Контур',t:'Игла идёт по фиолетовой линии. С этого момента — навсегда, поэтому первый шаг мы никогда не торопим.'},
 {n:'3 из 4',h:'Закрас',t:'Плотный чёрный, без проплешин. Перерыв — когда скажете: кофе и вода на столе.'},
 {n:'4 из 4',h:'Плёнка',t:'Затягиваем плёнкой. Через 3–4 часа снимаете, дальше крем и две недели без бассейна. Через месяц — бесплатная коррекция.'},
 {n:'готово',h:'Навсегда',t:'Свежая и чуть красная — так и должно быть. Фиолетовые линии смыли, остался только чёрный.'}];
const sn=$('#sn'),sh=$('#sh'),stx=$('#stx'),tm=$('#tm'),re=$('#re'),live=$('#live'),hint=$('#hint');
let pos={x:0,y:0,r:0},stage=-1,lastP=-1;
function place(){dz.setAttribute('transform',`translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)}) rotate(${pos.r.toFixed(2)} ${CX} ${CY})`);moleCheck();}
// родинка: мастер её обходит
const mole={x:30,y:70},moleNote=$('#moleNote');
function moleCheck(){const a=-pos.r*Math.PI/180,dx=mole.x-pos.x-CX,dy=mole.y-pos.y-CY;const lx=CX+dx*Math.cos(a)-dy*Math.sin(a),ly=CY+dx*Math.sin(a)+dy*Math.cos(a);
  let hit=false;for(const [ox,oy] of [[0,0],[14,0],[-14,0],[0,14],[0,-14]]){try{if(sw.isPointInFill(new DOMPoint(lx+ox,ly+oy))){hit=true;break;}}catch(e){}}
  moleNote.classList.toggle('on',hit&&stage<1);}
function setStage(i){if(i===stage)return;stage=i;const s=STG[i];sn.textContent=s.n;sh.textContent=s.h;stx.textContent=s.t;live.textContent=`${s.h}. ${s.t}`;
  re.classList.toggle('off',i>0);re.inert=i>0;dz.classList.toggle('lock',i>0);if(i>0){hint.classList.add('off');moleNote.classList.remove('on');}}
function clock(m){const h=Math.floor(m/60),mm=Math.floor(m%60);return `${h}:${String(mm).padStart(2,'0')}`;}
function ssUpdate(){
  const sec=$('#top'),r=sec.getBoundingClientRect(),tot=sec.offsetHeight-innerHeight,p=clamp(-r.top/tot,0,1);
  if(Math.abs(p-lastP)<.0004)return;lastP=p;
  const f1=clamp((p-.1)/.4,0,1),f2=clamp((p-.5)/.28,0,1),f3=clamp((p-.78)/.14,0,1);
  setStage(p<.1?0:p<.5?1:p<.78?2:p<.92?3:4);
  tm.textContent=clock(p<.1?0:p<.5?f1*70:p<.78?70+f2*70:140+f3*20);
  // контур
  let acc=0,np=null;const want=f1*LT;
  for(const s of SUB){const v=clamp(want-acc,0,s.L);s.p.style.strokeDashoffset=(s.L-v).toFixed(1);s.p.style.visibility=v>0?'visible':'hidden';if(v>0&&v<s.L)np=s.p.getPointAtLength(v);acc+=s.L;}
  // закрас
  const N=DOTS.length,K=24,front=f2*(N+K);let last=null;
  for(let i=0;i<N;i++){const d=DOTS[i];const rr=f2>=1?30:Math.round(30*clamp((front-i)/K,0,1)*10)/10;if(rr!==d.r){d.c.setAttribute('r',rr);d.r=rr;}if(rr>0&&rr<30)last=d;}
  if(stage===2&&last)np={x:last.x,y:last.y};
  if(np&&(stage===1||stage===2)){needle.setAttribute('transform',`translate(${np.x.toFixed(1)} ${np.y.toFixed(1)})`);needle.classList.add('on');}else needle.classList.remove('on');
  // свежесть и плёнка
  const h=clamp(f1*.45+f2*.55,0,1)*(1-f3*.35);inkG.style.filter=h>.02?`drop-shadow(0 0 ${(5+h*9).toFixed(1)}px rgba(200,48,36,${(h*.8).toFixed(2)}))`:'none';
  stG.style.opacity=(loaded?.9:0)*(1-f3);film.style.opacity=(f3*(p>.95?.5:.85)).toFixed(2);
}
// переклеить
let n=0,loaded=false;const cnt=$('#cnt');
$('#again').addEventListener('click',()=>{if(stage>0)return;n++;
  const go=()=>{pos={x:(Math.random()-.5)*110,y:(Math.random()-.5)*80,r:(Math.random()-.5)*16};place();stG.style.opacity=.9;};
  if(RM)go();else{stG.style.transition='opacity .35s';stG.style.opacity=0;setTimeout(go,380);}
  cnt.textContent=n<3?`Переклеено: ${n} ${plural(n,'раз','раза','раз')}`:`Переклеено: ${n} ${plural(n,'раз','раза','раз')}. Это нормально — бывает и восемь`;
});
// тянуть мышкой
if(FINE){let drag=null;
  dz.addEventListener('pointerdown',e=>{if(stage>0)return;const m=svg.getScreenCTM().inverse();drag={sx:e.clientX,sy:e.clientY,x:pos.x,y:pos.y,a:m.a,d:m.d};dz.setPointerCapture(e.pointerId);dz.classList.add('drag');hint.classList.add('off');e.preventDefault();});
  dz.addEventListener('pointermove',e=>{if(!drag)return;pos.x=clamp(drag.x+(e.clientX-drag.sx)*drag.a,-180,180);pos.y=clamp(drag.y+(e.clientY-drag.sy)*drag.d,-150,150);place();});
  const end=()=>{if(drag){drag=null;dz.classList.remove('drag');}};dz.addEventListener('pointerup',end);dz.addEventListener('pointercancel',end);
}else hint.classList.add('off');
// лист переводки снимают
function peel(){const sheet=$('#sheet');stG.style.transition='opacity .9s .9s';
  if(RM){loaded=true;stG.style.opacity=.9;return;}
  const sr=$('#skin').getBoundingClientRect(),b=$('#stLine').getBoundingClientRect();
  Object.assign(sheet.style,{left:(b.left-sr.left-24)+'px',top:(b.top-sr.top-24)+'px',width:(b.width+48)+'px',height:(b.height+48)+'px'});
  sheet.classList.add('go');sheet.addEventListener('animationend',()=>sheet.remove(),{once:true});
  loaded=true;if(scrollY<40)stG.style.opacity=.9;lastP=-1;ssUpdate();
}

/* ---------- заголовки забиваются при чтении ---------- */
const IH=$$('.ih');
function ihUpdate(){const vh=innerHeight;IH.forEach(h=>{const r=h.getBoundingClientRect();const p=RM?1:clamp((vh*.92-r.top)/(vh*.42),0,1);h.style.setProperty('--p',p.toFixed(3));h.classList.toggle('done',p>=1);});}

/* ---------- флэш-лист ---------- */
const F=[
 {id:'f01',n:'Ласточка-гравюра',s:'s',p:6500,t:'около часа',tk:'6 декабря'},
 {id:'f02',n:'Роза с лентой',s:'m',p:14000,t:'2–3 часа'},
 {id:'f03',n:'Трайбл',s:'m',p:12000,t:'около 2 часов'},
 {id:'f04',n:'Весёлый Роджер',s:'m',p:13000,t:'около 2 часов',tk:'29 ноября'},
 {id:'f05',n:'Осьминог',s:'m',p:18000,t:'3–4 часа'},
 {id:'f06',n:'Неотрайбл',s:'s',p:7000,t:'около часа'},
 {id:'f07',n:'Калавера',s:'m',p:16000,t:'около 3 часов',tk:'13 декабря'},
 {id:'f08',n:'Ладонь',s:'m',p:15000,t:'2–3 часа'},
 {id:'f09',n:'Роза',s:'s',p:8000,t:'полтора часа'},
 {id:'f10',n:'Трайбл-пламя',s:'s',p:7500,t:'около часа',tk:'17 декабря'},
 {id:'f11',n:'Корона и звезда',s:'m',p:12000,t:'около 2 часов'},
 {id:'f12',n:'Ласточка',s:'s',p:5500,t:'около часа'}];
const SZ={s:'до 8 см',m:'до 15 см'},rub=v=>v.toLocaleString('ru-RU').replace(/ /g,' ')+' ₽';
let ff='all',mine=null;
const fl=$('#fl');
function drawF(){const L=F.filter(f=>ff==='all'||(ff==='free'?!f.tk:f.s===ff));
  fl.innerHTML=L.length?L.map(f=>`<button type="button" class="fc${f.tk?' taken':''}${mine===f.id?' yours':''}" data-f="${f.id}" aria-label="${esc(f.n)}, ${SZ[f.s]}, ${f.tk?'уже набит':rub(f.p)}"><span class="art" style="--m:url(img/flash/${f.id}${f.tk?'m':'s'}.webp)"></span>${f.tk?`<span class="taken-n">набит ${f.tk}</span>`:mine===f.id?'<span class="taken-n">за вами</span>':''}<h3>${esc(f.n)}</h3><span class="meta"><span>${SZ[f.s]}</span><b>${f.tk?'занят':rub(f.p)}</b></span></button>`).join(''):'<p class="fl-empty">Свободных сейчас нет. Напишите — нарисую эскиз под вас.</p>';}
$('.seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ff=b.dataset.f;$$('.seg button').forEach(x=>x.setAttribute('aria-checked',String(x===b)));drawF();});
fl.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b)openF(b.dataset.f);});
drawF();

const md=$('#md'),mdIn=$('#mdIn');
function openF(id){const f=F.find(x=>x.id===id);
  mdIn.innerHTML=`<div class="md-art${f.tk?' taken':''}"><i style="--m:url(img/flash/${f.id}${f.tk?'m':'s'}.webp)"></i></div><div class="md-b"><button type="button" class="md-x" aria-label="Закрыть">×</button>
   <h2 id="mdH">${esc(f.n)}</h2><p class="p">${f.tk?'Уже набит':rub(f.p)}</p>
   <dl><dt>Размер</dt><dd>${SZ[f.s]}</dd><dt>Время</dt><dd>${f.t}</dd><dt>Пятница</dt><dd>${f.tk?'—':rub(Math.round(f.p*.8/100)*100)+' во флэш-день'}</dd></dl>
   <p class="hand">${f.tk?`Набит ${f.tk}. Повторять не будем — это чей-то эскиз навсегда. Похожий нарисую с нуля.`:'Свободен. Бьётся один раз: после сеанса он станет на этом листе чёрным.'}</p>
   <button type="button" class="btn" data-go="${f.id}">${f.tk?'Хочу похожий':'Забронировать этот эскиз'}</button></div>`;
  md.showModal();$('.md-x',md).focus();}
md.addEventListener('click',e=>{if(e.target===md||e.target.closest('.md-x')){md.close();return;}const b=e.target.closest('[data-go]');if(!b)return;const f=F.find(x=>x.id===b.dataset.go);md.close();
  if(f.tk){setType('own');$('#fI').value=`Похожее на «${f.n}», но своё`;}else{setType('flash');fF.value=f.id;fS.value=f.s==='s'?6:12;sizeUp();}
  toBook();});
function toBook(){$('#book').scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>$('#fN').focus({preventScroll:true}),RM?0:700);}

/* ---------- силуэт ---------- */
const body=$('#body');
{const L=[[93,49],[92,60],[80,66],[64,70],[56,78],[52,96],[50,130],[47,160],[45,192],[43,206],[40,222],[44,232],[52,232],[58,220],[60,204],[61,190],[63,160],[66,130],[70,110],[74,104],[76,130],[78,160],[77,185],[79,200],[78,230],[79,270],[80,300],[81,340],[82,380],[82,402],[76,412],[78,418],[96,418],[96,404],[95,380],[95,340],[96,300],[97,250],[99,212],[100,208]];
 const P=[...L,...L.slice(0,-1).reverse().map(([x,y])=>[200-x,y])];
 let d=`M${P[0][0]} ${P[0][1]}`;for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
   d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0]} ${p2[1]}`;}
 $('#bdO').setAttribute('d',d+'Z');}
body.insertAdjacentHTML('afterbegin',`<defs><filter id="bdS"><feGaussianBlur stdDeviation=".35"/></filter><pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="rgba(75,57,168,.08)"/><line x1="0" y1="0" x2="0" y2="5" stroke="#4b39a8" stroke-width="1.3" opacity=".55"/></pattern><mask id="mkM" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="430"><image id="mkI" href="img/flash/f12s.webp" width="40" height="40"/></mask></defs>`);
const Z=[
 {n:'Шея',sh:['<rect x="88" y="50" width="24" height="16" rx="5"/>']},
 {n:'Плечо',d:'M56 78 Q66 68 84 68 L84 100 L70 110 L66 130 L51 130Z'},
 {n:'Грудь',sh:['<path d="M86 70 H114 L116 128 H84Z"/>']},
 {n:'Живот',sh:['<path d="M84 131 H116 L118 200 H82Z"/>']},
 {n:'Предплечье',d:'M50 133 L65 133 L61 196 L45 194Z'},
 {n:'Кисть',d:'M44 200 L60 202 L58 230 L42 226Z'},
 {n:'Бедро',d:'M80 206 H98 L96 300 H80Z'},
 {n:'Голень',d:'M81 304 H96 L95 402 H82Z'}];
const mirPath=d=>d.replace(/([A-Z])\s*([^A-Z]*)/g,(m,c,args)=>{const a=args.trim().split(/[\s,]+/).filter(Boolean).map(Number);if(c==='H')return `H${a.map(x=>200-x).join(' ')} `;if(c==='V'||c==='Z')return c+args;for(let i=0;i<a.length;i+=2)a[i]=200-a[i];return `${c}${a.join(' ')} `;});
$('#zones').innerHTML=Z.map((z,i)=>`<g class="zn" data-z="${i}" role="button" tabindex="0" aria-pressed="false" aria-label="${z.n}">${z.sh?z.sh.join(''):`<path d="${z.d}"/><path d="${mirPath(z.d)}"/>`}</g>`).join('');
const fZ=$('#fZ');fZ.insertAdjacentHTML('beforeend',[...Z.map((z,i)=>`<option value="${i}">${z.n}</option>`),'<option value="b">Спина</option>','<option value="o">Другое — опишу ниже</option>'].join(''));
let zone=null;const bdMark=$('#bdMark'),bkZ=$('#bkZ');
function pickZone(v){zone=v;fZ.value=v===null?'':String(v);$$('.zn').forEach(g=>g.setAttribute('aria-pressed',String(g.dataset.z===String(v))));drawMark();
  bkZ.textContent=v===null||v===''?'Место не выбрано':v==='b'?'Спина — покажете на сеансе':v==='o'?'Опишите место в идее':`${Z[v].n}, ${fS.value} см`;}
function drawMark(){bdMark.innerHTML='';if(zone===null||zone===''||isNaN(+zone))return;const g=$(`.zn[data-z="${zone}"]`);const bb=g.firstElementChild.getBBox();
  const s=Math.max(6,+fS.value*2.45),f=fT()==='flash'?fF.value:'f12';$('#mkI').setAttribute('href',`img/flash/${f}s.webp`);
  const cx=bb.x+bb.width/2,cy=bb.y+bb.height/2;$('#mkI').setAttribute('x',cx-s/2);$('#mkI').setAttribute('y',cy-s/2);$('#mkI').setAttribute('width',s);$('#mkI').setAttribute('height',s);
  bdMark.innerHTML=`<rect x="0" y="0" width="200" height="430" fill="#4b39a8" mask="url(#mkM)"/>`;}
$('#zones').addEventListener('click',e=>{const g=e.target.closest('.zn');if(g)pickZone(+g.dataset.z);});
$('#zones').addEventListener('keydown',e=>{const g=e.target.closest('.zn');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pickZone(+g.dataset.z);}});
fZ.addEventListener('change',()=>pickZone(fZ.value===''?null:isNaN(+fZ.value)?fZ.value:+fZ.value));

/* ---------- форма ---------- */
const fm=$('#fm'),fF=$('#fF'),fS=$('#fS'),fSv=$('#fSv'),fFw=$('#fFw');
fF.innerHTML=F.filter(f=>!f.tk).map(f=>`<option value="${f.id}">${esc(f.n)} — ${SZ[f.s]}, ${rub(f.p)}</option>`).join('');
const fT=()=>fm.elements.t.value;
function setType(t){fm.elements.t.value=t;$$('#fT input').forEach(i=>i.checked=i.value===t);fFw.hidden=t!=='flash';drawMark();}
$('#fT').addEventListener('change',()=>{fFw.hidden=fT()!=='flash';drawMark();});
fF.addEventListener('change',drawMark);
function sizeUp(){fSv.textContent=`${fS.value} см`;drawMark();if(zone!==null&&!isNaN(+zone))bkZ.textContent=`${Z[zone].n}, ${fS.value} см`;}
fS.addEventListener('input',sizeUp);
$$('.pr [data-size]').forEach(a=>a.addEventListener('click',()=>{fS.value=a.dataset.size;sizeUp();}));
$('#fR').addEventListener('change',e=>{const f=e.target.files[0];$('#fRn').textContent=f?f.name:'';});
const ok=$('#ok');
fm.addEventListener('submit',e=>{e.preventDefault();const n=fm.elements.n,c=fm.elements.c,er=$('#fe');
  n.classList.toggle('bad',!n.value.trim());c.classList.toggle('bad',c.value.trim().length<4);
  if(!n.value.trim()){er.textContent='Напишите, как к вам обращаться.';n.focus();return;}
  if(c.value.trim().length<4){er.textContent='Оставьте Telegram или телефон — иначе не смогу ответить.';c.focus();return;}
  er.textContent='';const name=n.value.trim().split(/\s+/)[0],t=fT();
  if(t==='flash'){mine=fF.value;drawF();}
  const zn=zone===null||zone===''?'':zone==='b'?'на спине':zone==='o'?'':`, место — ${Z[zone].n.toLowerCase()}`;
  $('#okH').textContent=`Принято, ${name}`;
  $('#okT').textContent=`${t==='flash'?`Эскиз «${F.find(f=>f.id===fF.value).n}» теперь за вами — на флэш-листе он помечен. `:''}Отвечу в течение суток: предложу время и спрошу про эскиз${zn}. Переводку приклеим на сеансе и будем переклеивать, пока не скажете «да».`;
  fm.hidden=true;ok.hidden=false;ok.focus();});
$('#okR').addEventListener('click',()=>{fm.reset();setType('own');fS.value=8;sizeUp();pickZone(null);$('#fRn').textContent='';ok.hidden=true;fm.hidden=false;$('#fN').focus();});

/* ---------- скролл ---------- */
const hd=$('#hd');let tk=false;
function onScroll(){hd.classList.toggle('sc',scrollY>innerHeight*.5);ssUpdate();ihUpdate();}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tk=false;onScroll();});}},{passive:true});
addEventListener('resize',()=>{lastP=-1;onScroll();});
place();setStage(0);onScroll();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(peel,150));else setTimeout(peel,300);
})();
