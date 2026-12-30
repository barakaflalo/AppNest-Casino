"use strict";
/* =========================================================================
   AppNest Casino 3.4 — scratch card, mines, crash, plinko, keno and the
   wheel of fortune. Odds and payouts are those of 3.3, only the machines
   are new. A drawn result is always paid, even if the page is closed.
   ========================================================================= */
const AT={
 he:{bet:"הימור",start:"התחל",cash:"קח {a}",next:"הבא ×{m}",buy:"קנה כרטיס",another:"כרטיס נוסף",reveal:"חשוף הכול",scr:"גרד עם האצבע",match:"3 סמלים זהים מנצחים",picked:"בחרת {n} מתוך 10",hits:"{n} פגיעות מתוך {k}",draw:"הגרל",fill:"בחר לי",clear:"נקה",drop:"הפל כדור",spin:"סובב",launch:"שגר",auto:"קח לבד ב־",off:"כבוי",flew:"התרסק ב־{m}×",could:"הטיל התרסק ב־{m}×",ready:"מוכן לשיגור",bombs:"פצצות",low:"רגוע",med:"בינוני",high:"נועז",won:"זכית +{a}",back:"חזרו {a}",lost:"הפסדת {a}",even:"ההימור חזר אליך",boom:"פצצה!",safe:"בטוח! ×{m}",pick:"בחר אריח",wh0:"הפעם בלי זכייה",luck:"בהצלחה!",pickk:"בחר עד 10 מספרים",avatar:"הדמות שלך",cback:"גב הקלפים"},
 en:{bet:"Bet",start:"Start",cash:"Take {a}",next:"Next ×{m}",buy:"Buy a card",another:"Another card",reveal:"Reveal all",scr:"Scratch with your finger",match:"3 matching symbols win",picked:"{n} of 10 picked",hits:"{n} hits out of {k}",draw:"Draw",fill:"Pick for me",clear:"Clear",drop:"Drop a ball",spin:"Spin",launch:"Launch",auto:"Auto take at",off:"Off",flew:"Crashed at {m}×",could:"The rocket crashed at {m}×",ready:"Ready for launch",bombs:"Bombs",low:"Calm",med:"Medium",high:"Bold",won:"You win +{a}",back:"{a} returned",lost:"You lose {a}",even:"Your bet is returned",boom:"Bomb!",safe:"Safe! ×{m}",pick:"Pick a tile",wh0:"No win this time",luck:"Good luck!",pickk:"Pick up to 10 numbers",avatar:"Your character",cback:"Card back"},
 ru:{bet:"Ставка",start:"Старт",cash:"Забрать {a}",next:"Далее ×{m}",buy:"Купить билет",another:"Ещё билет",reveal:"Открыть всё",scr:"Стирайте пальцем",match:"3 одинаковых символа выигрывают",picked:"Выбрано {n} из 10",hits:"Совпало {n} из {k}",draw:"Розыгрыш",fill:"Выбрать за меня",clear:"Сброс",drop:"Бросить шар",spin:"Крутить",launch:"Запуск",auto:"Автовывод",off:"Выкл",flew:"Крах на {m}×",could:"Ракета взорвалась на {m}×",ready:"Готов к запуску",bombs:"Бомбы",low:"Спокойно",med:"Средне",high:"Смело",won:"Выигрыш +{a}",back:"Вернулось {a}",lost:"Проигрыш {a}",even:"Ставка возвращена",boom:"Бомба!",safe:"Чисто! ×{m}",pick:"Выберите плитку",wh0:"Без выигрыша",luck:"Удачи!",pickk:"Выберите до 10 чисел",avatar:"Ваш персонаж",cback:"Рубашка карт"},
 es:{bet:"Apuesta",start:"Empezar",cash:"Cobrar {a}",next:"Siguiente ×{m}",buy:"Comprar",another:"Otra tarjeta",reveal:"Mostrar todo",scr:"Rasca con el dedo",match:"3 símbolos iguales ganan",picked:"{n} de 10 elegidos",hits:"{n} aciertos de {k}",draw:"Sortear",fill:"Elige por mí",clear:"Limpiar",drop:"Soltar bola",spin:"Girar",launch:"Despegar",auto:"Cobro auto en",off:"No",flew:"Explotó en {m}×",could:"El cohete explotó en {m}×",ready:"Listo para despegar",bombs:"Bombas",low:"Suave",med:"Medio",high:"Audaz",won:"Ganas +{a}",back:"Vuelven {a}",lost:"Pierdes {a}",even:"Tu apuesta vuelve",boom:"¡Bomba!",safe:"¡A salvo! ×{m}",pick:"Elige una casilla",wh0:"Sin premio esta vez",luck:"¡Suerte!",pickk:"Elige hasta 10 números",avatar:"Tu personaje",cback:"Dorso de cartas"},
 ar:{bet:"الرهان",start:"ابدأ",cash:"خذ {a}",next:"التالي ×{m}",buy:"اشترِ بطاقة",another:"بطاقة أخرى",reveal:"اكشف الكل",scr:"امسح بإصبعك",match:"٣ رموز متطابقة تفوز",picked:"اخترت {n} من 10",hits:"{n} إصابات من {k}",draw:"اسحب",fill:"اختر لي",clear:"مسح",drop:"أسقط كرة",spin:"أدر",launch:"أطلق",auto:"أخذ تلقائي عند",off:"إيقاف",flew:"تحطم عند {m}×",could:"تحطم الصاروخ عند {m}×",ready:"جاهز للإطلاق",bombs:"قنابل",low:"هادئ",med:"متوسط",high:"جريء",won:"ربحت +{a}",back:"عاد {a}",lost:"خسرت {a}",even:"عاد رهانك",boom:"قنبلة!",safe:"آمن! ×{m}",pick:"اختر بلاطة",wh0:"لا فوز هذه المرة",luck:"حظًا سعيدًا!",pickk:"اختر حتى 10 أرقام",avatar:"شخصيتك",cback:"ظهر الأوراق"}
};
const at=(k,v)=>{ let s=(AT[S.lang]||AT.en)[k]||AT.en[k]; if(v) for(const x in v) s=s.split("{"+x+"}").join(v[x]); return s; };

/* ---- odds and payouts ---- */
const SC_SYMBOLS=["🍒","🔔","⭐","💎","7️⃣","👑"],SC_PAY={"🍒":2,"🔔":3,"⭐":4,"💎":6,"7️⃣":12,"👑":25},SC_WEIGHTS=[34,26,18,12,7,3],SC_ART={"🍒":0,"🔔":1,"⭐":2,"💎":3,"7️⃣":4,"👑":5};
function scWeighted(){ let r=randomFloat()*SC_WEIGHTS.reduce((a,b)=>a+b,0); for(let i=0;i<SC_WEIGHTS.length;i++){ r-=SC_WEIGHTS[i]; if(r<=0) return SC_SYMBOLS[i]; } return SC_SYMBOLS[5]; }
/* win rate 20.5%, return about 92%: a win holds exactly one triple, otherwise no symbol reaches 3 */
function scGenerate(){
  const cells=new Array(9).fill(null),counts={},win=randomFloat()<.205; let sym=null,pos=[];
  if(win){ sym=scWeighted(); pos=shuffle([0,1,2,3,4,5,6,7,8]).slice(0,3); counts[sym]=3; }
  for(let i=0;i<9;i++){ if(pos.includes(i)){ cells[i]=sym; continue; } let p; do{ p=scWeighted(); }while(p===sym||(counts[p]||0)>=2); cells[i]=p; counts[p]=(counts[p]||0)+1; }
  return cells;
}
function scFindWin(cells){ const c={}; cells.forEach(s=>c[s]=(c[s]||0)+1); return SC_SYMBOLS.slice().reverse().find(s=>c[s]>=3)||null; }
const MINES_TOTAL=25,MINES_OPTIONS=[3,5,10];
function minesMult(count,safe){ let m=1; for(let i=0;i<safe;i++) m*=(MINES_TOTAL-i)/(MINES_TOTAL-count-i); return m*.97; }
const PLINKO_ROWS=10,PLINKO_MULTS={low:[2.5,1.4,1.1,1,.9,.8,.9,1,1.1,1.4,2.5],med:[10,3,1.4,1,.8,.6,.8,1,1.4,3,10],high:[35,9,2.5,.9,.4,.3,.4,.9,2.5,9,35]};
function crashPickTarget(){ const r=randomFloat(); return r<.03?1:Math.max(1,Math.floor(.97/(1-r)*100)/100); }
const KENO_TOTAL=40,KENO_DRAW=10,KENO_MAX_PICK=10,KENO_RTP_SCALE={1:1.227,2:.920,3:1.094,4:.959,5:1.074,6:1.108,7:1.047,8:1.094,9:1.064,10:1.088};
const KENO_TABLE={1:{1:3},2:{1:2,2:4},3:{2:5,3:13},4:{2:3,3:7,4:18},5:{3:8,4:21,5:54},6:{3:4,4:11,5:29,6:74},7:{4:14,5:35,6:92,7:238},8:{4:7,5:19,6:49,7:128,8:332},9:{5:25,6:64,7:167,8:435,9:1131},10:{5:13,6:35,7:90,8:235,9:611,10:1588}};
const kenoPayout=(p,h)=>((KENO_TABLE[p]||{})[h]||0)*(KENO_RTP_SCALE[p]||1);
const WOF_SEGMENTS=[0,1.3,0,1.1,0,1.6,0,1.1,0,2.2,0,1.3,0,1.1,0,5];

/* ---- shared frame ---- */
let arG=null,arBusy=false,arRun=0; const ARC_IDS=["scratch","mines","crash","plinko","keno","wheel"];
const arBet=()=>S.cardBets[current]||50, arLater=(ms,f)=>{ const id=arRun; return setTimeout(()=>{ if(id===arRun) f(); },motionMs(ms,12)); };
function arMsg(t,sub,cls){ const e=$("ar-msg"); if(!t){ e.className="ar-msg"; return; } e.className="ar-msg on "+(cls||""); e.innerHTML='<span dir="auto">'+esc(t)+'</span>'+(sub?'<small dir="auto">'+esc(sub)+'</small>':""); }
function arPaint(){
  if(!ARC_IDS.includes(current)) return; const G=arG,b=arBet(),lock=G.locked(); $("s-arc").dataset.g=current; $("ar-title").textContent=G.title();
  $("ar-bet").textContent=fmt(b); $("ar-bet-l").textContent=at("bet"); $("ar-minus").disabled=lock||b<=10; $("ar-plus").disabled=lock||!slSteps(10).some(v=>v>b&&v<=S.chips);
  $("ar-opts").innerHTML=G.opts?G.opts():""; $("ar-btns").innerHTML=G.btns().map(([id,l,cls,off])=>'<button class="lbtn '+cls+'" data-a="'+id+'"'+(off?" disabled":"")+'>'+esc(l)+'</button>').join("");
}
$("ar-minus").onclick=()=>arStep(-1); $("ar-plus").onclick=()=>arStep(1);
function arStep(d){ if(arG.locked()) return; const st=slSteps(10),b=arBet(),v=d>0?st.find(x=>x>b&&x<=S.chips):[...st].reverse().find(x=>x<b); if(!v) return; S.cardBets[current]=v; save(); sfxClack(); haptic(8); arPaint(); if(arG.onBet) arG.onBet(); }
$("ar-btns").onclick=e=>{ const b=e.target.closest("[data-a]"); if(b&&!b.disabled) arG.act(b.dataset.a); };
$("ar-opts").onclick=e=>{ const b=e.target.closest("[data-o]"); if(b&&!b.disabled){ blip(700,.03); arG.opt(b.dataset.o); arPaint(); } };
function arPay(){ const b=arBet(); if(S.chips<b){ toast(T("t_toolow")); checkBroke(); return 0; } ac(); addChips(-b); S.stats.spins++; wager(b); return b; }
/* the result is known: hold exactly its win until it has been shown */
function arHold(pay){ delete S.pending[current]; S.pendingSpin=false; if(pay>0){ S.pending[current]=pay; S.pendingSpin=true; } save(); }
function arSettle(stat,bet,pay,quiet){
  const before=S.chips,pf=pay-bet; delete S.pending[current]; S.pendingSpin=false; if(pay) addChips(pay); recordOutcome(stat,pf); if(quiet) return pf; if(pay) countTo($("arcade-bal"),before,S.chips);
  if(pf>0){ const big=pay>=bet*5; big?sfxBigWin():sfxWin(); haptic(big?[40,50,90]:30); if(big) coinRain(Math.min(2.2,.7+pay/bet/20)); } else pay?sfxChip():sfxLose();
  checkBroke(); return pf;
}
const arSub=pf=>pf>0?at("won",{a:fmt(pf)}):pf===0?at("even"):at("lost",{a:fmt(-pf)});
const chipsOpt=(list,sel,lock)=>list.map(([v,l])=>'<button data-o="'+v+'" class="'+(String(v)===String(sel)?"sel":"")+'"'+(lock?" disabled":"")+'>'+l+'</button>').join("");
function cvFit(cv){ const q=Math.min(devicePixelRatio||1,2.5),w=cv.clientWidth,h=cv.clientHeight; cv.width=w*q; cv.height=h*q; const x=cv.getContext("2d"); x.setTransform(q,0,0,q,0,0); return [x,w,h]; }
const arImg={}; function img(n){ if(!arImg[n]){ arImg[n]=new Image(); arImg[n].src="img/"+n+".webp"; } return arImg[n]; }

const AR={};
/* ================= SCRATCH ================= */
let scX=null,scR=null,scDown=false,scLast=null,scTick=0,scDone=false;
AR.scratch={title:()=>T("scratch"),locked:()=>!!scR&&!scDone,
  build(){ $("ar-stage").innerHTML='<div class="ticket"><div class="tk-h">'+esc(T("scratch"))+'<small>'+esc(at("match"))+'</small></div><div class="tk-g"><div class="tk-c" id="sc-grid"></div><canvas id="sc-cv"></canvas></div><div class="tk-p">'+SC_SYMBOLS.slice().reverse().map(s=>'<div>'+this.sym(s)+'<b dir="ltr">×'+SC_PAY[s]+'</b></div>').join("")+'</div></div>';
    const cv=$("sc-cv"),mv=e=>{ if(scDown&&scX&&!scDone) this.rub(e.clientX,e.clientY); };
    cv.onpointerdown=e=>{ if(!scR||scDone) return; scDown=true; scLast=null; cv.setPointerCapture(e.pointerId); mv(e); }; cv.onpointermove=mv; cv.onpointerup=cv.onpointercancel=()=>{ scDown=false; this.check(); };
    scR=S.rounds.scratch||null; scDone=false; this.draw(); if(scR){ toast(lt("resume")); arMsg(at("scr")); } else arMsg(at("luck")); },
  sym:s=>'<i class="sx" style="--i:'+SC_ART[s]+'"></i>',
  draw(){ $("sc-grid").innerHTML=(scR?scR.cells:SC_SYMBOLS.concat(["💎","7️⃣","👑"])).map(s=>'<div>'+this.sym(s)+'</div>').join(""); $("sc-cv").classList.remove("gone"); requestAnimationFrame(()=>this.foil()); },
  foil(){ const cv=$("sc-cv"); if(!cv) return; const [x,w,h]=cvFit(cv); scX=x; const g=x.createLinearGradient(0,0,w,h); [["0","#8b6a22"],["0.22","#e6c765"],["0.4","#b98d34"],["0.6","#f3dc8c"],["0.8","#a77c2a"],["1","#dcb953"]].forEach(([p,c])=>g.addColorStop(+p,c)); x.fillStyle=g; x.fillRect(0,0,w,h);
    x.strokeStyle="rgba(90,58,10,.28)"; x.lineWidth=1; for(let i=-h;i<w;i+=13){ x.beginPath(); x.moveTo(i,0); x.lineTo(i+h,h); x.stroke(); x.beginPath(); x.moveTo(i+h,0); x.lineTo(i,h); x.stroke(); }
    x.fillStyle="rgba(74,44,4,.62)"; x.font="900 "+Math.round(h*.085)+"px Cinzel,serif"; x.textAlign="center"; x.textBaseline="middle"; for(let r=0;r<3;r++) x.fillText("APPNEST",w/2,h*(r+.5)/3); x.globalCompositeOperation="destination-out"; },
  rub(cx,cy){ const r=$("sc-cv").getBoundingClientRect(),p=[cx-r.left,cy-r.top]; scX.lineCap=scX.lineJoin="round"; scX.lineWidth=46; scX.beginPath(); const a=scLast||p; scX.moveTo(a[0],a[1]); scX.lineTo(p[0]+.1,p[1]); scX.stroke(); scLast=p; if(++scTick%5===0){ tone(2400+Math.random()*900,.018,"square",.014); haptic(4); } if(scTick%14===0) this.check(); },
  check(){ if(!scR||scDone||!scX) return; const cv=$("sc-cv"),d=scX.getImageData(0,0,cv.width,cv.height).data; let c=0,n=0; for(let i=3;i<d.length;i+=164){ n++; if(d[i]<40) c++; } if(c/n>.55) this.open(); },
  open(){ if(!scR||scDone) return; scDone=true; const w=scFindWin(scR.cells),pay=w?scR.bet*SC_PAY[w]:0; delete S.rounds.scratch; $("sc-cv").classList.add("gone"); if(w) [...$("sc-grid").children].forEach((e,i)=>e.classList.toggle("hit",scR.cells[i]===w)); const pf=arSettle("scratch",scR.bet,pay); arMsg(w?at("won",{a:fmt(pf)}):T("scratch_lose"),w?"":arSub(pf),w?"win":"lose"); arPaint(); },
  btns:()=>scR&&!scDone?[["open",at("reveal"),"main"]]:[["buy",at(scDone?"another":"buy"),"main"]],
  act(a){ if(a==="open"){ this.open(); return; } const b=arPay(); if(!b) return; scR={bet:b,cells:scGenerate()}; scDone=false; S.rounds.scratch=scR; save(); this.draw(); arMsg(at("scr")); sfxCard(); arPaint(); }
};
/* ================= MINES ================= */
let mnR=null,mnOver=false,mnCount=5;
AR.mines={title:()=>T("mines"),locked:()=>!!mnR&&!mnOver,
  build(){ $("ar-stage").innerHTML='<div class="mn-top"><div><small id="mn-l1"></small><b id="mn-v1"></b></div><div><small id="mn-l2"></small><b id="mn-v2"></b></div></div><div class="mn-g" id="mn-g" dir="ltr">'+'<button class="mt"></button>'.repeat(25)+'</div>'; $("mn-g").onclick=e=>{ const b=e.target.closest(".mt"); if(b) this.tap([...b.parentNode.children].indexOf(b)); };
    mnR=S.rounds.mines||null; mnOver=false; if(mnR){ mnCount=mnR.count; toast(lt("resume")); } this.show(); arMsg(mnR?at("pick"):at("luck")); },
  safe:()=>mnR?mnR.open.length:0,
  show(){ const r=mnR,end=mnOver; [...$("mn-g").children].forEach((b,i)=>{ const o=!!r&&r.open.includes(i),m=!!r&&r.board[i],boom=end&&r.boom===i; b.className="mt"+(o?" o gem":"")+(end&&m?" o bomb":"")+(boom?" hit":"")+(end&&!o&&!m?" rest":""); b.disabled=!r||end||o; b.setAttribute("aria-label",String(i+1)); });
    const s=this.safe(),b=r?r.bet:arBet(),c=r?r.count:mnCount; $("mn-l1").textContent=at("next",{m:""}).replace(/\s*×$/,""); $("mn-v1").textContent="×"+minesMult(c,s+1).toFixed(2); $("mn-l2").textContent=at("bombs"); $("mn-v2").textContent=c; },
  tap(i){ const r=mnR; if(!r||mnOver||r.open.includes(i)) return; if(r.board[i]){ r.boom=i; mnOver=true; delete S.rounds.mines; this.show(); tone(70,.5,"sawtooth",.16); tone(140,.3,"square",.08); haptic([80,40,120]); $("ar-stage").classList.add("shake"); setTimeout(()=>$("ar-stage").classList.remove("shake"),420); const pf=arSettle("mines",r.bet,0); arMsg(at("boom"),arSub(pf),"lose"); arPaint(); return; }
    r.open.push(i); save(); this.show(); tone(620+r.open.length*70,.12,"sine",.09); haptic(12); arMsg(at("safe",{m:minesMult(r.count,r.open.length).toFixed(2)})); if(r.open.length===25-r.count) this.cash(); else arPaint(); },
  cash(quiet){ const r=mnR; if(!r||mnOver||!r.open.length) return; mnOver=true; delete S.rounds.mines; this.show(); const pf=arSettle("mines",r.bet,Math.floor(r.bet*minesMult(r.count,r.open.length)),quiet); arMsg(at("won",{a:fmt(pf)}).replace("+-","-"),"×"+minesMult(r.count,r.open.length).toFixed(2),pf>=0?"win":""); arPaint(); },
  opts:()=>'<span>'+esc(at("bombs"))+'</span>'+chipsOpt(MINES_OPTIONS.map(n=>[n,n]),mnR&&!mnOver?mnR.count:mnCount,!!mnR&&!mnOver), opt(v){ mnCount=+v; mnR=null; mnOver=false; this.show(); arMsg(at("luck")); }, onBet(){ if(mnOver){ mnR=null; mnOver=false; this.show(); arMsg(at("luck")); } },
  btns(){ const r=mnR; return r&&!mnOver?[["cash",r.open.length?at("cash",{a:fmt(Math.floor(r.bet*minesMult(r.count,r.open.length)))}):at("pick"),"main go",!r.open.length]]:[["start",at("start"),"main"]]; },
  act(a){ if(a==="cash"){ this.cash(); return; } const b=arPay(); if(!b) return; const board=new Array(25).fill(false); let n=0; while(n<mnCount){ const k=randomInt(25); if(!board[k]){ board[k]=true; n++; } } mnR={bet:b,count:mnCount,board,open:[]}; mnOver=false; S.rounds.mines=mnR; save(); this.show(); arMsg(at("pick")); sfxChip(); arPaint(); }
};
/* ================= CRASH ================= */
let crS="idle",crM=1,crT=1,crT0=0,crB=0,crRAF=0,crAuto=0,crHist=[],crCv=null,crBoom=0,crStars=null;
AR.crash={title:()=>T("crash"),locked:()=>crS==="rising",
  build(){ $("ar-stage").innerHTML='<div class="cr-box"><canvas id="cr-cv"></canvas><div class="cr-m" id="cr-m" dir="ltr">1.00×</div></div><div class="cr-h" id="cr-h" dir="ltr"></div>'; crS="idle"; crM=1; crCv=null; this.hist(); arMsg(at("ready")); requestAnimationFrame(()=>{ if(!$("cr-cv")) return; crCv=cvFit($("cr-cv")); crStars=Array.from({length:70},()=>[Math.random(),Math.random(),Math.random()]); this.draw(0); }); },
  hist(){ $("cr-h").innerHTML=crHist.slice(0,8).map(m=>'<i class="'+(m<1.5?"l":m<3?"m":"h")+'">'+m.toFixed(2)+'×</i>').join(""); },
  draw(t){ if(!crCv) return; const [x,w,h]=crCv; const alt=Math.min(1,t/14),g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,"#05061a"); g.addColorStop(.6,"#1a1446"); g.addColorStop(1,alt<.35?"#6a2a5a":"#241a55"); x.fillStyle=g; x.fillRect(0,0,w,h);
    (crStars||[]).forEach(([a,b,c])=>{ const y=((b+t*(.03+c*.10))%1)*h; x.fillStyle="rgba(255,255,255,"+(.25+c*.7)+")"; x.beginPath(); x.arc(a*w,y,.5+c*1.1,0,7); x.fill(); });
    x.fillStyle="#140c2e"; const hy=h*(.94+t*.05); if(hy<h+40){ x.beginPath(); x.moveTo(0,h+2); [[0,.02],[.08,.10],[.14,.10],[.14,.04],[.24,.04],[.24,.16],[.31,.16],[.31,.06],[.44,.06],[.44,.12],[.52,.12],[.52,.03],[.66,.03],[.66,.18],[.72,.18],[.72,.07],[.86,.07],[.86,.13],[1,.13]].forEach(([a,b])=>x.lineTo(a*w,hy-b*h*.6)); x.lineTo(w,h+2); x.fill(); }
    const p=1-Math.exp(-t/2.3),pt=k=>{ const q=k*p; return [w*(.10+.66*q),h*(.86-.62*Math.pow(q,1.7))]; },end=pt(1);
    x.lineCap="round"; for(const [lw,c] of [[13,"rgba(255,170,60,.16)"],[7,"rgba(255,190,80,.4)"],[3,"#ffe08a"]]){ x.strokeStyle=crS==="crashed"?c.replace("255,170,60","255,60,50").replace("255,190,80","255,80,60").replace("#ffe08a","#ff8a70"):c; x.lineWidth=lw; x.beginPath(); for(let i=0;i<=30;i++){ const q=pt(i/30); i?x.lineTo(...q):x.moveTo(...q); } x.stroke(); }
    if(crS!=="crashed"){ const a=pt(.985),ang=t<.05?.55:Math.atan2(end[0]-a[0],a[1]-end[1]),R=Math.min(w,h)*.27,im=img("ar_rocket"); x.save(); x.translate(...end); x.rotate(ang); if(crS==="rising"){ const f=R*(.42+Math.random()*.2),fg=x.createLinearGradient(0,R*.38,0,R*.38+f); fg.addColorStop(0,"#fff6c8"); fg.addColorStop(.35,"#ffb02e"); fg.addColorStop(1,"rgba(255,60,20,0)"); x.fillStyle=fg; x.beginPath(); x.moveTo(-R*.11,R*.38); x.quadraticCurveTo(0,R*.38+f*1.9,R*.11,R*.38); x.fill(); } if(im.complete) x.drawImage(im,-R/2,-R/2,R,R); else im.onload=()=>this.draw(t); x.restore(); }
    else { const k=Math.min(1,(performance.now()-crBoom)/650); const fl=Math.max(0,1-k*1.6); if(fl){ const fg=x.createRadialGradient(...end,0,...end,w*.3); fg.addColorStop(0,'rgba(255,250,210,'+fl+')'); fg.addColorStop(.4,'rgba(255,140,40,'+fl*.7+')'); fg.addColorStop(1,'rgba(255,60,20,0)'); x.fillStyle=fg; x.fillRect(0,0,w,h); } for(let i=0;i<46;i++){ const a=i*2.4,d=(1-Math.pow(1-k,2.4))*w*(.07+(i%9)*.026); x.fillStyle=["#fff2b0","#ffb02e","#ff5a2e","#8a8a96"][i%4]; x.globalAlpha=1-k*.6; x.beginPath(); x.arc(end[0]+Math.cos(a)*d,end[1]+Math.sin(a)*d+k*k*26,(1-k*.45)*(4+i%5*2.6),0,7); x.fill(); } x.globalAlpha=1; if(k<1) requestAnimationFrame(()=>{ if(crS==="crashed"&&current==="crash") this.draw(t); }); } },
  loop(){ const t=(performance.now()-crT0)/1000; crM=Math.floor(Math.exp(.48*t)*100)/100;
    if(crAuto&&crM>=crAuto&&crAuto<crT){ crM=crAuto; this.take(); return; }
    if(crM>=crT){ crM=crT; crS="crashed"; crBoom=performance.now(); crT0=t; $("cr-m").textContent=crM.toFixed(2)+"×"; $("cr-m").className="cr-m bad"; this.draw(t); this.log(); tone(80,.45,"sawtooth",.15); haptic([60,30,90]); const pf=arSettle("crash",crB,0); arMsg(at("flew",{m:crM.toFixed(2)}),arSub(pf),"lose"); arPaint(); return; }
    $("cr-m").textContent=crM.toFixed(2)+"×"; const c=$("ar-btns").firstChild; if(c) c.textContent=at("cash",{a:fmt(Math.floor(crB*crM))}); this.draw(t); if(Math.random()<.22) tone(300+crM*60,.03,"triangle",.02); crRAF=requestAnimationFrame(()=>this.loop()); },
  log(){ crHist.unshift(crT); crHist.length=Math.min(crHist.length,12); this.hist(); },
  take(quiet){ if(crS!=="rising") return; cancelAnimationFrame(crRAF); crS="idle"; const pf=arSettle("crash",crB,Math.floor(crB*crM),quiet); if(quiet) return; $("cr-m").className="cr-m good"; this.log(); arMsg(arSub(pf),at("could",{m:crT.toFixed(2)}),pf>0?"win":""); arPaint(); },
  opts:()=>'<span>'+esc(at("auto"))+'</span>'+chipsOpt([[0,at("off")],[1.5,"1.5×"],[2,"2×"],[5,"5×"]],crAuto,crS==="rising"), opt(v){ crAuto=+v; },
  btns:()=>crS==="rising"?[["take",at("cash",{a:fmt(Math.floor(crB*crM))}),"main go"]]:[["go",at("launch"),"main"]],
  act(a){ if(a==="take"){ this.take(); return; } const b=arPay(); if(!b) return; save(); crB=b; crT=crashPickTarget(); crM=1; crS="rising"; crT0=performance.now(); $("cr-m").className="cr-m"; arMsg(""); arPaint(); this.loop(); },
  leave(){ this.take(true); cancelAnimationFrame(crRAF); crS="idle"; }
};
/* ================= PLINKO ================= */
let plK="med",plB=[],plRAF=0,plCv=null;
const plHold=()=>arHold(plB.reduce((a,b)=>a+b.pay,0));
AR.plinko={title:()=>T("plinko"),locked:()=>false,
  build(){ $("ar-stage").innerHTML='<div class="pl-box"><canvas id="pl-cv"></canvas><div class="pl-s" id="pl-s" dir="ltr"></div></div>'; plB=[]; plCv=null; this.slots(); arMsg(at("luck")); requestAnimationFrame(()=>{ if(!$("pl-cv")) return; plCv=cvFit($("pl-cv")); this.draw(); ["ar_peg","ar_pball"].forEach(n=>{ if(!img(n).complete) img(n).onload=()=>this.draw(); }); }); },
  slots(){ $("pl-s").innerHTML=PLINKO_MULTS[plK].map(m=>'<b class="'+(m>=5?"x":m>=1.4?"g":m>=1?"e":"r")+'">'+m+'</b>').join(""); },
  geo(){ const [,w,h]=plCv,u=w/(PLINKO_ROWS+1),top=h*.10,gap=(h*.97-top)/PLINKO_ROWS; return {w,h,u,top,gap}; },
  draw(){ if(!plCv) return; const [x,w,h]=plCv,{u,top,gap}=this.geo(),peg=img("ar_peg"),ball=img("ar_pball"),r=Math.max(4,u*.15); x.clearRect(0,0,w,h);
    for(let i=0;i<PLINKO_ROWS;i++) for(let c=0;c<i+3;c++){ const px=w/2+(c-(i+2)/2)*u,py=top+i*gap; if(px<r||px>w-r) continue; const hit=plB.some(b=>b.lit===i+"_"+c&&performance.now()-b.lt<170); if(hit){ x.fillStyle="rgba(255,220,120,.55)"; x.beginPath(); x.arc(px,py,r*2.3,0,7); x.fill(); } if(peg.complete) x.drawImage(peg,px-r,py-r,r*2,r*2); }
    plB.forEach(b=>{ const R=u*.27; if(ball.complete) x.drawImage(ball,b.x-R,b.y-R,R*2,R*2); }); },
  step(){ if(!plCv) plCv=cvFit($("pl-cv")); const now=performance.now(),{w,u,top,gap,h}=this.geo(),D=150;
    for(const b of [...plB]){ const t=(now-b.t0)/D,i=Math.floor(t);
      if(i>PLINKO_ROWS){ this.land(b); continue; }
      const at0=k=>{ const s=b.path.slice(0,k).reduce((a,v)=>a+v,0); return w/2+(s-k/2)*u; },f=t-i;
      if(i===0){ b.x=w/2; b.y=-10+(top-gap*.32+10)*f*f; } else { const k=i-1,x0=at0(k),x1=at0(k+1),y0=top+k*gap-gap*.32,y1=k===PLINKO_ROWS-1?h-4:top+(k+1)*gap-gap*.32; b.x=x0+(x1-x0)*f; b.y=y0+(y1-y0)*f*f-Math.sin(f*Math.PI)*gap*.30; if(b.row!==k){ b.row=k; const s=b.path.slice(0,k).reduce((a,v)=>a+v,0); b.lit=k+"_"+(s+1); b.lt=now; tone(700+k*55,.03,"sine",.05); if(k%3===0) haptic(3); } } }
    if(current!=="plinko") return; this.draw(); plRAF=plB.length?requestAnimationFrame(()=>this.step()):0; },
  land(b,quiet){ plB.splice(plB.indexOf(b),1); const rest=plB.reduce((a,q)=>a+q.pay,0),pf=arSettle("plinko",b.bet,b.pay,quiet); if(rest){ S.pending.plinko=rest; S.pendingSpin=true; save(); } if(quiet) return; const e=$("pl-s").children[b.slot]; if(e){ e.classList.remove("hit"); void e.offsetWidth; e.classList.add("hit"); } arMsg("×"+b.m,arSub(pf),pf>0?"win":pf<0?"lose":""); arPaint(); },
  opts:()=>chipsOpt([["low",esc(at("low"))],["med",esc(at("med"))],["high",esc(at("high"))]],plK,plB.length>0), opt(v){ plK=v; this.slots(); },
  btns:()=>[["drop",at("drop"),"main",plB.length>=6]],
  act(){ if(plB.length>=6) return; const b=arPay(); if(!b) return; const path=Array.from({length:PLINKO_ROWS},()=>randomFloat()<.5?1:0),slot=path.reduce((a,v)=>a+v,0),m=PLINKO_MULTS[plK][slot],o={bet:b,path,slot,m,pay:Math.floor(b*m),t0:performance.now(),row:-1,x:0,y:-10}; plB.push(o); plHold(); sfxClack(); haptic(8);
    if(prefersReducedMotion()){ this.land(o); return; } arPaint(); if(!plRAF) this.step(); },
  leave(){ cancelAnimationFrame(plRAF); plRAF=0; while(plB.length) this.land(plB[0],true); }
};
/* ================= KENO ================= */
let knP=[],knR=null,knN=0,knT=0;
AR.keno={title:()=>T("keno"),locked:()=>arBusy,
  build(){ $("ar-stage").innerHTML='<div class="kn-tube" id="kn-t" dir="ltr"></div><div class="kn-pay" id="kn-p" dir="ltr"></div><div class="kn-g" id="kn-g" dir="ltr">'+Array.from({length:40},(_,i)=>'<button class="kb"><b>'+(i+1)+'</b></button>').join("")+'</div>'; $("kn-g").onclick=e=>{ const b=e.target.closest(".kb"); if(!b) return; if(arBusy){ this.hurry(); return; } const n=[...b.parentNode.children].indexOf(b)+1,k=knP.indexOf(n); if(knR) knR=null; if(k>=0) knP.splice(k,1); else if(knP.length>=10){ toast(at("pickk")); return; } else knP.push(n); blip(700,.03); haptic(6); this.show(); arPaint(); }; knR=null; arBusy=false; this.show(); },
  show(){ const d=knR?knR.drawn.slice(0,knN):[],h=knP.filter(n=>d.includes(n)).length; [...$("kn-g").children].forEach((b,i)=>{ const n=i+1,p=knP.includes(n),o=d.includes(n); b.className="kb"+(p&&o?" hit":o?" out":p?" sel":""); b.setAttribute("aria-pressed",String(p)); });
    $("kn-t").innerHTML=Array.from({length:10},(_,i)=>d[i]?'<i class="'+(knP.includes(d[i])?"hit":"out")+'"><b>'+d[i]+'</b></i>':'<i class="no"></i>').join("");
    const tb=KENO_TABLE[knP.length]||{}; $("kn-p").innerHTML=Object.keys(tb).map(k=>'<div class="'+(knR&&+k===h?"on":"")+'"><small>'+k+'/'+knP.length+'</small>×'+(+kenoPayout(knP.length,+k).toFixed(kenoPayout(knP.length,+k)<100?1:0))+'</div>').join("")||'<span dir="auto">'+esc(at("pickk"))+'</span>'; if(!knR) arMsg(knP.length?at("picked",{n:knP.length}):at("pickk")); },
  opts:()=>chipsOpt([["fill",esc(at("fill"))],["clear",esc(at("clear"))]],"",arBusy), opt(v){ knR=null; knP=v==="fill"?shuffle(Array.from({length:40},(_,i)=>i+1)).slice(0,10):[]; this.show(); },
  btns:()=>[["draw",arBusy?lt("skip"):at("draw"),"main",!arBusy&&!knP.length]],
  act(){ if(arBusy){ this.hurry(); return; } if(!knP.length) return; const b=arPay(); if(!b) return; const drawn=shuffle(Array.from({length:40},(_,i)=>i+1)).slice(0,10),hits=knP.filter(n=>drawn.includes(n)).length; knR={bet:b,drawn,hits,pay:Math.floor(b*kenoPayout(knP.length,hits))}; arHold(knR.pay); arBusy=true; knN=0; arRun++; arMsg(""); this.show(); arPaint(); this.next(); },
  next(){ if(knN>=10){ this.end(); return; } knT=arLater(knN?290:120,()=>{ knN++; const n=knR.drawn[knN-1],hit=knP.includes(n); this.show(); tone(hit?980:440,hit?.12:.05,"sine",hit?.09:.05); if(hit) haptic(14); this.next(); }); },
  hurry(){ if(!arBusy) return; clearTimeout(knT); arRun++; knN=10; this.end(); },
  end(quiet){ const r=knR; arBusy=false; knN=10; const pf=arSettle("keno",r.bet,r.pay,quiet); if(quiet) return; this.show(); arMsg(at("hits",{n:r.hits,k:knP.length}),arSub(pf),pf>0?"win":pf<0?"lose":""); arPaint(); },
  leave(){ if(arBusy&&knR){ clearTimeout(knT); this.end(true); } }
};
/* ================= WHEEL OF FORTUNE ================= */
let wfA=0,wfR=null,wfRAF=0;
AR.wheel={title:()=>T("wheel"),locked:()=>arBusy,
  build(){ $("ar-stage").innerHTML='<div class="wf"><img id="wf-r" src="img/wof_rotor.webp" alt=""><img src="img/wof_ring.webp" alt=""></div>'; $("wf-r").style.transform="rotate("+wfA+"deg)"; $("ar-stage").onclick=()=>{ if(current==="wheel"&&arBusy) this.end(); }; arBusy=false; arMsg(at("luck")); },
  btns:()=>[["spin",arBusy?lt("skip"):at("spin"),"main"]],
  act(){ if(arBusy){ this.end(); return; } const b=arPay(); if(!b) return; const seg=randomInt(16),m=WOF_SEGMENTS[seg]; wfR={bet:b,seg,m,pay:Math.floor(b*m)}; arHold(wfR.pay); arBusy=true; arMsg(""); $("ar-stage").firstChild.classList.remove("win"); arPaint();
    const to=-(seg+.5)*22.5+(Math.random()-.5)*15,from=wfA%360,end=from+360*6+((to-from)%360+360)%360,t0=performance.now(),D=motionMs(4600,20); wfR.end=end; let last=0;
    const f=n=>{ if(!arBusy||current!=="wheel") return; const k=Math.min(1,(n-t0)/D),a=from+(end-from)*(1-Math.pow(1-k,3.4)); $("wf-r").style.transform="rotate("+a+"deg)"; const c=Math.floor(a/22.5); if(c!==last){ last=c; tone(1300,.02,"square",.035); if(k>.6) haptic(3); } if(k<1) wfRAF=requestAnimationFrame(f); else this.end(); }; wfRAF=requestAnimationFrame(f); },
  end(quiet){ if(!arBusy||!wfR) return; cancelAnimationFrame(wfRAF); arBusy=false; const r=wfR; wfA=r.end%360; const pf=arSettle("wheel",r.bet,r.pay,quiet); if(quiet) return; $("wf-r").style.transform="rotate("+wfA+"deg)"; if(pf>0) $("ar-stage").firstChild.classList.add("win"); arMsg(r.m?"×"+r.m:at("wh0"),arSub(pf),pf>0?"win":"lose"); arPaint(); },
  leave(){ this.end(true); }
};
SAVED_HANDS.push("scratch","mines");
const arcLive=()=>ARC_IDS.includes(current)&&!!arG&&(arBusy||crS==="rising"||plB.length>0);
const checkBrokeArc=checkBroke; checkBroke=function(){ if(!arcLive()) checkBrokeArc(); };
const showBrokeArc=showBroke; showBroke=function(){ if(!arcLive()) showBrokeArc(); };
function enterArc(){ arG=AR[current]; arRun++; arBusy=false; $("ar-stage").onclick=null; $("ar-stage").className="ar-stage g-"+current; const st=slSteps(10); if(!S.rounds[current]){ const b=arBet(); if(b>S.chips||!st.includes(b)) S.cardBets[current]=[...st].reverse().find(v=>v<=Math.min(S.chips,b))||10; } arG.build(); arPaint(); checkBroke(); }
const goArc=go;
go=function(name){ if(ARC_IDS.includes(current)&&name!==current){ if(arG.leave) arG.leave(); arRun++; arBusy=false; const f=document.querySelector(".coinfx"); if(f) f.remove(); } goArc(name); document.body.classList.toggle("in-arc",ARC_IDS.includes(current)); };
addEventListener("pagehide",()=>{ if(current==="crash") AR.crash.take(true); });
let arRz=0; addEventListener("resize",()=>{ clearTimeout(arRz); arRz=setTimeout(()=>{ if(current==="plinko"&&$("pl-cv")){ plCv=cvFit($("pl-cv")); AR.plinko.draw(); } if(current==="crash"&&crS!=="rising"&&$("cr-cv")){ crCv=cvFit($("cr-cv")); AR.crash.draw(0); } },120); });
const applyLangArc=applyLang;
applyLang=function(){ const r=applyLangArc.apply(this,arguments); if(ARC_IDS.includes(current)&&arG&&!arG.locked()) arPaint(); return r; };
const makeGameCardArc=makeGameCard;
makeGameCard=function(g){ const c=makeGameCardArc(g); if(ARC_IDS.includes(g.id)){ c.classList.add("mach"); c.querySelector(".em").innerHTML='<img alt="" src="img/th_'+g.id+'.webp">'; } return c; };

/* ================= YOUR CHARACTER AND CARD BACK ================= */
function applyMe(){ document.body.dataset.av=S.avatar; document.body.dataset.back=S.back; }
{ const st=document.createElement("style"); st.textContent=Array.from({length:12},(_,i)=>'body[data-av="'+(i+1)+'"] .bal::before,body[data-av="'+(i+1)+'"] #home-chips::before{background-image:url(cast/av-'+String(i+1).padStart(2,"0")+'.webp)}').join(""); document.head.appendChild(st); }
const buildSettingsMe=buildSettings;
buildSettings=function(){ buildSettingsMe(); applyMe(); let c=$("me-card"); if(!c){ c=document.createElement("div"); c.className="card"; c.id="me-card"; $("i-name").closest(".card").after(c); c.onclick=e=>{ const a=e.target.closest("[data-av]"),b=e.target.closest("[data-bk]"); if(a) S.avatar=+a.dataset.av; else if(b) S.back=+b.dataset.bk; else return; save(); blip(760,.04); buildSettings(); }; }
  c.innerHTML='<h3>'+esc(at("avatar"))+'</h3><div class="av-grid">'+Array.from({length:12},(_,i)=>'<button data-av="'+(i+1)+'" class="'+(S.avatar===i+1?"sel":"")+'" aria-label="'+esc(at("avatar"))+' '+(i+1)+'"><img alt="" src="cast/av-'+String(i+1).padStart(2,"0")+'.webp"></button>').join("")+'</div><h3>'+esc(at("cback"))+'</h3><div class="bk-row">'+[1,2,0].map(i=>'<button data-bk="'+i+'" class="'+(S.back===i?"sel":"")+'" aria-label="'+esc(at("cback"))+' '+(i+1)+'"><div class="pcard back bk'+i+'"></div></button>').join("")+'</div>'; };
