"use strict";
/* =========================================================================
   AppNest Casino 4.2 — Texas Hold'em table: you against four of the cast.
   Rules, side pots and rivals come from the PokerNest engine (js/pkengine.js).
   Chips brought to the table are held in S.rounds.poker3d until you stand up.
   ========================================================================= */
const KT={
 he:{pick:"באיזה שולחן יושבים?",blinds:"בליינדים",buy:"מביאים לשולחן {a}",level:"רמת היריבים",l0:"נינוחים",l1:"רגילים",l2:"קשוחים",sit:"שב לשולחן",fair:"היריבים רואים רק את הקלפים שלהם ואת השולחן",need:"צריך לפחות {a}",fold:"פרוש",check:"צ'ק",call:"קול {a}",bet:"הימור {a}",raise:"העלאה ל-{a}",allin:"הכול · {a}",half:"חצי קופה",pot:"קופה",max:"הכול",next:"יד הבאה",stand:"קום מהשולחן",skip:"דלג לסוף היד",top:"השלם ב-{a}",pots:"קופה",sb:"בליינד קטן",bb:"בליינד גדול",afold:"פרש",acheck:"צ'ק",acall:"קול",abet:"הימור",araise:"העלאה",aall:"הכול!",you:"אתה",turn:"תורך",won:"זכית +{a}",wonn:"{n} לוקח {a}",split:"הקופה מתחלקת",lost:"הפעם {n}",back:"חזרו אליך {a}",mid:"היד מחכה לך. אפשר לחזור מתי שרוצים",table:"על השולחן"},
 en:{pick:"Which table?",blinds:"Blinds",buy:"You bring {a}",level:"Rivals",l0:"Relaxed",l1:"Regular",l2:"Tough",sit:"Take a seat",fair:"Rivals see only their own cards and the board",need:"You need at least {a}",fold:"Fold",check:"Check",call:"Call {a}",bet:"Bet {a}",raise:"Raise to {a}",allin:"All in · {a}",half:"Half pot",pot:"Pot",max:"All in",next:"Next hand",stand:"Leave the table",skip:"Skip to the end",top:"Top up {a}",pots:"Pot",sb:"Small blind",bb:"Big blind",afold:"Fold",acheck:"Check",acall:"Call",abet:"Bet",araise:"Raise",aall:"All in!",you:"You",turn:"Your turn",won:"You win +{a}",wonn:"{n} takes {a}",split:"The pot is split",lost:"{n} wins this one",back:"{a} came back to you",mid:"Your hand is waiting. Come back any time",table:"On the table"},
 ru:{pick:"За какой стол?",blinds:"Блайнды",buy:"Берёте с собой {a}",level:"Соперники",l0:"Спокойные",l1:"Обычные",l2:"Сильные",sit:"Сесть за стол",fair:"Соперники видят только свои карты и стол",need:"Нужно минимум {a}",fold:"Пас",check:"Чек",call:"Колл {a}",bet:"Ставка {a}",raise:"Рейз до {a}",allin:"Ва-банк · {a}",half:"Полбанка",pot:"Банк",max:"Ва-банк",next:"Дальше",stand:"Встать из-за стола",skip:"К концу раздачи",top:"Добавить {a}",pots:"Банк",sb:"Малый блайнд",bb:"Большой блайнд",afold:"Пас",acheck:"Чек",acall:"Колл",abet:"Ставка",araise:"Рейз",aall:"Ва-банк!",you:"Вы",turn:"Ваш ход",won:"Выигрыш +{a}",wonn:"{n} берёт {a}",split:"Банк делится",lost:"Победа: {n}",back:"Вам вернулось {a}",mid:"Раздача ждёт вас. Возвращайтесь",table:"На столе"},
 es:{pick:"¿En qué mesa?",blinds:"Ciegas",buy:"Llevas {a}",level:"Rivales",l0:"Tranquilos",l1:"Normales",l2:"Duros",sit:"Sentarse",fair:"Los rivales solo ven sus cartas y la mesa",need:"Necesitas al menos {a}",fold:"Retirarse",check:"Pasar",call:"Igualar {a}",bet:"Apostar {a}",raise:"Subir a {a}",allin:"Todo · {a}",half:"Medio bote",pot:"Bote",max:"Todo",next:"Siguiente mano",stand:"Dejar la mesa",skip:"Ir al final",top:"Añadir {a}",pots:"Bote",sb:"Ciega pequeña",bb:"Ciega grande",afold:"Se retira",acheck:"Pasa",acall:"Iguala",abet:"Apuesta",araise:"Sube",aall:"¡Todo!",you:"Tú",turn:"Tu turno",won:"Ganas +{a}",wonn:"{n} se lleva {a}",split:"El bote se reparte",lost:"Esta es para {n}",back:"Volvieron {a}",mid:"Tu mano te espera. Vuelve cuando quieras",table:"En la mesa"},
 ar:{pick:"أي طاولة؟",blinds:"الرهان الإجباري",buy:"تحضر معك {a}",level:"المنافسون",l0:"هادئون",l1:"عاديون",l2:"أقوياء",sit:"اجلس",fair:"المنافسون يرون أوراقهم والطاولة فقط",need:"تحتاج إلى {a} على الأقل",fold:"انسحاب",check:"تمرير",call:"مجاراة {a}",bet:"رهان {a}",raise:"رفع إلى {a}",allin:"الكل · {a}",half:"نصف القدر",pot:"القدر",max:"الكل",next:"اليد التالية",stand:"غادر الطاولة",skip:"إلى نهاية اليد",top:"أضف {a}",pots:"القدر",sb:"إجباري صغير",bb:"إجباري كبير",afold:"انسحب",acheck:"تمرير",acall:"جارى",abet:"راهن",araise:"رفع",aall:"الكل!",you:"أنت",turn:"دورك",won:"ربحت +{a}",wonn:"{n} يأخذ {a}",split:"يُقسم القدر",lost:"هذه المرة {n}",back:"عاد إليك {a}",mid:"يدك بانتظارك. عد متى شئت",table:"على الطاولة"}
};
const kt=(k,v)=>{ let s=(KT[S.lang]||KT.en)[k]||KT.en[k]; if(v) for(const x in v) s=s.split("{"+x+"}").join(v[x]); return s; };
const PO_N=5, PO_BB=[10,20,100,500], PO_BUY=100, PO_MIN=20;
/* how each character plays: more careful, bolder, or likely to bluff */
const PO_STYLE={Ruti:{tight:.06,aggr:.75},Beni:{tight:-.04,aggr:1.4,bluff:.13},Shimon:{tight:.03,aggr:.9},Vera:{aggr:1.2,bluff:.05},Marco:{tight:-.02,aggr:1.1,bluff:.08},Leo:{},Nadia:{tight:.02,aggr:1.05}};
let po=null, poD=null, poBusy=false, poRun=0, poFast=false, poPick={bb:20,lvl:1}, poTo=0;
const poPlayed=()=>po&&po.M.H&&po.M.H.phase!=="end";
function poWait(ms,f){ const id=poRun; setTimeout(()=>{ if(id===poRun&&current==="poker3d") f(); },poFast?25:motionMs(ms,20)); }
const poCard=id=>{ const r=id%13; return {r:r===12?0:r+1,s:id/13|0}; };
const poName=s=>s===0?(S.name||kt("you")):pkName(po.M.names[s]);
const poSave=()=>{ if(po) S.rounds.poker3d=po; else delete S.rounds.poker3d; save(); };
SAVED_HANDS.push("poker3d");

/* ---- a saved table is used only when it is complete ---- */
function poValid(x){
  try{ const M=x.M,n=PO_N,int=v=>Number.isInteger(v)&&v>=0&&v<=1e10,arr=(a,f)=>Array.isArray(a)&&a.length===n&&a.every(f),cid=c=>Number.isInteger(c)&&c>=0&&c<52;
    if(!PO_BB.includes(M.bb)||M.var!=="holdem"||M.n!==n||M.structure!=="cash"||![0,1,2].includes(x.lvl)||!arr(M.stacks,int)||!arr(M.names,s=>typeof s==="string"&&(s==="me"||Object.hasOwn(PK_CAST,s)))||M.names[0]!=="me") return false;
    if(!arr(M.out,v=>v===false)||!int(M.dealer)||M.dealer>=n||!arr(M.rebuys,int)) return false;
    const H=M.H; if(!H) return true; const all=[...H.deck,...H.board,...H.hole.flat().filter(c=>c!==null)]; if(!all.every(cid)||new Set(all).size!==all.length) return false;
    if(!["bet","end"].includes(H.phase)||!arr(H.bet,int)||!arr(H.contrib,int)||!arr(H.start,int)||!arr(H.st,s=>["in","fold","allin","none"].includes(s))||!Array.isArray(H.log)||!H.log.every(Array.isArray)) return false;
    if(H.phase==="bet"&&(!int(H.turn)||H.turn>=n)) return false; PK.view(M,0); return true;
  }catch(e){ return false; }
}
const normalizePo=normalizeState;
normalizeState=function(i,strict){ const o=normalizePo(i,strict),x=i.rounds&&i.rounds.poker3d; if(x){ if(poValid(x)) o.rounds.poker3d=x; else if(x.M&&x.M.stacks&&Number.isInteger(x.M.stacks[0])&&x.M.stacks[0]>0&&x.M.stacks[0]<=1e9) o.chips+=x.M.stacks[0]; } return o; };

/* ---- choosing a table ---- */
const poBuyIn=bb=>Math.min(S.chips,bb*PO_BUY);
function poLobby(){
  if(!PO_BB.includes(poPick.bb)||S.chips<poPick.bb*PO_MIN) poPick.bb=[...PO_BB].reverse().find(b=>S.chips>=b*PO_MIN*2.5)||PO_BB[0];
  const ok=S.chips>=poPick.bb*PO_MIN;
  $("po-lobby").classList.remove("hidden"); $("po-dock").classList.add("hidden"); $("s-poker3d").classList.add("lob");
  $("po-lobby").innerHTML='<h3>'+esc(kt("pick"))+'</h3><div class="po-bl">'+PO_BB.map(b=>'<button data-bb="'+b+'" class="'+(b===poPick.bb?"sel":"")+'"'+(S.chips<b*PO_MIN?" disabled":"")+'><b dir="ltr">'+fmt(b/2)+" / "+fmt(b)+'</b><small>'+esc(kt("blinds"))+'</small></button>').join("")+'</div><p class="big">'+esc(ok?kt("buy",{a:fmt(poBuyIn(poPick.bb))}):kt("need",{a:fmt(PO_BB[0]*PO_MIN)}))+'</p>'+
    '<div class="po-lv"><span>'+esc(kt("level"))+'</span>'+[0,1,2].map(l=>'<button data-lv="'+l+'" class="'+(l===poPick.lvl?"sel":"")+'">'+esc(kt("l"+l))+'</button>').join("")+'</div><button class="lbtn main" data-sit="1"'+(ok?"":" disabled")+'>'+esc(kt("sit"))+'</button><p>'+esc(kt("fair"))+'</p>';
}
$("po-lobby").onclick=e=>{ const b=e.target.closest("button"); if(!b||b.disabled) return; const d=b.dataset; if(d.bb) poPick.bb=+d.bb; else if(d.lv) poPick.lvl=+d.lv; else if(d.sit){ poSit(); return; } blip(700,.03); poLobby(); };
function poSit(){
  const bb=poPick.bb,buy=poBuyIn(bb); if(buy<bb*PO_MIN) return; ac();
  const names=shuffle(PK_NAMES.filter(n=>PK_CAST[n]!==S.avatar)).slice(0,PO_N-1);
  const M=PK.newMatch({names:["me",...names],stack:bb*PO_BUY,stacks:[buy,...names.map(()=>bb*(60+randomInt(80)))],sb:bb/2,bb,structure:"cash",dealer:randomInt(PO_N),noStart:true});
  addChips(-buy); po={M,lvl:poPick.lvl,paid:false}; poDeal();
}
/* ---- hands ---- */
function poDeal(){
  const M=po.M; for(let s=1;s<PO_N;s++) if(M.stacks[s]<M.bb*4){ const pool=PK_NAMES.filter(n=>!M.names.includes(n)&&PK_CAST[n]!==S.avatar); if(pool.length){ toast(T("joins",{n:pkName(M.names[s]=pool[randomInt(pool.length)])})); } M.stacks[s]=M.bb*(60+randomInt(80)); }
  const seed=randomUint32(); if(!M.H) PK.startHand(M,seed); else PK.nextHand(M,seed);
  po.paid=false; poFast=false; poRun++; poBusy=true; poSave(); poFresh(); poPaint(true); sfxCard(); haptic(12); poWait(1050,poFlow);
}
function poFresh(){ const H=po.M.H; poD={i:0,bet:Array(PO_N).fill(0),put:Array(PO_N).fill(0),st:H.st.map(x=>x==="none"?"none":"in"),lab:Array(PO_N).fill(""),n:0,end:false}; }
/* one line of the hand's record, shown on the table */
function poEvent(quiet){
  const H=po.M.H,D=poD,e=H.log[D.i++],[s,k,v,w]=e; if(!quiet) poBusy=true;
  if(k==="street"){ const had=D.bet.some(Boolean); D.bet.fill(0); D.lab=D.lab.map((x,i)=>D.st[i]==="fold"?x:""); D.n=v===1?3:v+2; if(!quiet){ if(had) sfxChip(); poPaint(); for(let i=0;i<(v===1?3:1);i++) setTimeout(sfxCard,i*120); } return v===1?900:750; }
  if(k==="fold"){ D.st[s]="fold"; D.lab[s]=kt("afold"); } else if(k==="check") D.lab[s]=kt("acheck");
  else { const to=k==="sb"||k==="bb"?v:k==="call"?w:v; D.put[s]+=to-D.bet[s]; D.bet[s]=to; const all=D.put[s]>=H.start[s]; D.lab[s]=k==="sb"||k==="bb"?"":all?kt("aall"):kt("a"+k); if(!quiet){ sfxClack(); if(s) setTimeout(sfxClack,60); } }
  if(!quiet) poPaint(); return k==="sb"||k==="bb"?90:k==="fold"?430:620;
}
function poFlow(){
  if(!po) return; const H=po.M.H;
  if(poD.i<H.log.length){ poWait(poEvent(),poFlow); return; }
  if(H.phase==="end"){ poEnd(); return; }
  if(H.turn===0){ poBusy=false; poFast=false; poTo=0; poPaint(); haptic([14,40,14]); tone(740,.09,"sine",.05); return; }
  poBusy=true; poPaint(); const s=H.turn; poWait(520+Math.random()*750,()=>{ poBot(s); poFlow(); });
}
function poBot(s){ const M=po.M,v=PK.view(M,s); let a=null; try{ a=PKAI.act(v,po.lvl,randomFloat,PO_STYLE[M.names[s]]); }catch(e){} if(!a||!PK.apply(M,s,a)) PK.apply(M,s,PK.autoAct(M,s)); poSave(); }
function poMe(a){ if(poBusy||!po||po.M.H.turn!==0) return; if(!PK.apply(po.M,0,a)) return; poBusy=true; haptic(12); poSave(); poPaint(); poFlow(); }
/* the result is written once, whatever happens to the page */
function poBook(){
  if(po.paid) return; po.paid=true; const H=po.M.H,R=H.res,put=H.contrib[0],net=R.net[0],p=S.poker3d,h=R.hands[0]; poSave();
  p.played++; if(net>0) p.won++; const pot=H.contrib.reduce((a,b)=>a+b,0); if(pot>p.biggestPot) p.biggestPot=pot; if(h) p.bestHand=Math.max(p.bestHand,+h.k.slice(1)); p.peak=Math.max(p.peak,S.chips+po.M.stacks[0]); S.stats.hands++;
  if(put>0){ wager(put); recordOutcome("poker3d",net); } save();
}
function poEnd(){
  const H=po.M.H,R=H.res; poBook(); poD.end=true; poBusy=false; poFast=false; poD.bet.fill(0); poPaint();
  const net=R.net[0],w=R.won.map((x,i)=>x>H.contrib[i]?i:-1).filter(i=>i>=0),lead=w.length?w:R.won.map((x,i)=>x>0?i:-1).filter(i=>i>=0);
  if(net>0){ const big=net>=po.M.bb*30; big?sfxBigWin():sfxWin(); haptic(30); if(big) coinRain(1.2); } else if(H.contrib[0]) sfxLose();
  const m=$("po-msg"),k=R.hands[lead[0]],nm=k?" · "+T(k.k==="h9"?"hr_rf":HR_KEYS[+k.k.slice(1)]):""; m.className="po-msg on "+(net>0?"win":""); m.textContent=(lead.length>1?kt("split"):lead[0]===0?kt("won",{a:fmt(net)}):kt("wonn",{n:poName(lead[0]),a:fmt(R.won[lead[0]])}))+(lead.length===1&&lead[0]===0?nm:"");
}
function poStand(quiet){ if(!po||poPlayed()) return; const a=po.M.stacks[0]; po=null; poRun++; poBusy=false; poSave(); if(a){ addChips(a); if(!quiet) toast(kt("back",{a:fmt(a)})); } checkBroke(); }

/* ---- drawing ---- */
function poPaint(deal){
  if(current!=="poker3d"||!po||!poD) return; const M=po.M,H=M.H,D=poD,R=D.end?H.res:null,me=PK.view(M,0),best=R?[].concat(...R.won.map((x,s)=>x>H.contrib[s]&&R.hands[s]?R.hands[s].best:[])):[];
  $("po-lobby").classList.add("hidden"); $("po-dock").classList.remove("hidden"); $("s-poker3d").classList.remove("lob"); if(!D.end) $("po-msg").className="po-msg";
  const pot=D.put.reduce((a,b)=>a+b,0)-D.bet.reduce((a,b)=>a+b,0); $("po-pot").innerHTML=(pot&&!D.end?stackHTML(pot,5):"")+'<b><small>'+esc(kt("pots"))+'</small> '+fmt(D.put.reduce((a,b)=>a+b,0))+'</b>';
  const bd=$("po-board"); while(bd.children.length>D.n) bd.lastChild.remove(); for(let i=0;i<D.n;i++){ let e=bd.children[i]; if(!e){ e=document.createElement("div"); e.className="lcard deal"; e.style.setProperty("--d",(D.n===3?i*120:0)+"ms"); e.innerHTML=cardHTML(poCard(H.board[i])); bd.appendChild(e); } e.classList.toggle("best",best.includes(H.board[i])); e.classList.toggle("dim",!!best.length&&!best.includes(H.board[i])); }
  const open=H.log.slice(D.i).every(x=>x[1]==="street"),turn=D.i>=H.log.length&&!D.end?H.turn:-1;
  for(let s=0;s<PO_N;s++){ const e=$("po-s"+s),fold=D.st[s]==="fold",show=H.shown[s]&&(D.end||(H.allinRun&&open)),won=R&&R.won[s]>H.contrib[s],stack=D.end?M.stacks[s]:H.start[s]-D.put[s];
    e.className="po-seat s"+s+(fold?" fold":"")+(turn===s?" turn":"")+(won?" won":"");
    const face=won?"happy":R&&H.contrib[s]>=M.bb*8&&!won?"upset":"";
    const hd=e.querySelector(".hc"),key=(s===0||show?"u":"d")+H.no+(fold&&s?"f":"");
    if(hd.dataset.k!==key){ hd.dataset.k=key; hd.innerHTML=fold&&s?"":H.hole[s].map((c,i)=>'<div class="lcard'+(deal?" deal":show?" flip":"")+'" style="--d:'+(deal?(i*PO_N+(s+PO_N-H.dealer-1)%PO_N)*75:i*80)+'ms" data-c="'+c+'">'+cardHTML(poCard(c),s!==0&&!show)+'</div>').join(""); }
    hd.querySelectorAll(".lcard").forEach(c=>{ const id=+c.dataset.c; c.classList.toggle("best",best.includes(id)); });
    const src=avSrc(s?PK_CAST[M.names[s]]:S.avatar,face),im=e.querySelector("img.av"); if(im.getAttribute("src")!==src) im.src=src;
    const nm=R&&R.hands[s]&&show?T(R.hands[s].k==="h9"?"hr_rf":HR_KEYS[+R.hands[s].k.slice(1)]):D.lab[s];
    e.querySelector(".nm").innerHTML='<b dir="auto">'+esc(poName(s))+'</b><span>'+fmt(stack)+'</span>'; const l=e.querySelector(".lb"); l.textContent=s||D.end?nm:""; l.classList.toggle("on",!!l.textContent);
    const bt=$("po-b"+s); bt.innerHTML=D.bet[s]?stackHTML(D.bet[s],4)+'<b>'+fmt(D.bet[s])+'</b>':""; bt.classList.toggle("on",!!D.bet[s]); }
  $("po-btn").className="po-d d"+H.dealer;
  let hn=""; if(D.st[0]!=="fold"&&H.hole[0]){ const c=H.hole[0].concat(H.board.slice(0,D.n)); if(c.length>=5){ const z=PK.cat(PK.evalN(c)); hn=T(HR_KEYS[z]); } else if(c[0]%13===c[1]%13) hn=T("hr_pair"); } $("po-hand").textContent=D.end?"":hn;
  poDock(me);
}
function poDock(v){
  const M=po.M,H=M.H,D=poD,o=!poBusy&&!D.end&&H.turn===0?v.opts:null,A=$("po-acts"),Z=$("po-size");
  Z.classList.toggle("hidden",!o||!o.raise||o.minTo>=o.maxTo);
  if(D.end){ const full=M.bb*PO_BUY,st=M.stacks[0],add=Math.min(S.chips,full-st),low=st<M.bb,need=low&&S.chips+st<M.bb*PO_MIN;
    A.innerHTML='<button class="lbtn sm" data-a="stand">'+esc(kt("stand"))+'</button>'+(add>0&&st<M.bb*40?'<button class="lbtn" data-a="top">'+esc(kt("top",{a:fmt(add)}))+'</button>':"")+(low?"":'<button class="lbtn main" data-a="next">'+esc(kt("next"))+'</button>'); return; }
  if(!o){ A.innerHTML=D.st[0]==="fold"||H.st[0]==="allin"?'<button class="lbtn" data-a="skip">'+esc(kt("skip"))+'</button>':'<button class="lbtn stop" disabled>'+esc(kt("fold"))+'</button><button class="lbtn go" disabled>'+esc(kt("check"))+'</button><button class="lbtn main" disabled>…</button>'; return; }
  if(!poTo) poTo=o.minTo; poTo=Math.max(o.minTo,Math.min(o.maxTo,poTo)); const all=poTo>=o.allTo;
  A.innerHTML='<button class="lbtn stop" data-a="fold">'+esc(kt("fold"))+'</button><button class="lbtn go" data-a="'+(o.check?"check":"call")+'">'+esc(o.check?kt("check"):o.toCall>=o.stack?kt("allin",{a:fmt(o.stack)}):kt("call",{a:fmt(o.toCall)}))+'</button>'+(o.raise?'<button class="lbtn main" data-a="raise">'+esc(all?kt("allin",{a:fmt(o.allTo)}):kt(o.isBet?"bet":"raise",{a:fmt(poTo)}))+'</button>':"");
  if(o.raise){ const pot=o.pot,to=f=>Math.max(o.minTo,Math.min(o.maxTo,Math.round((o.cur+(pot+o.toCall)*f)/(M.bb/2))*(M.bb/2)));
    $("po-pre").innerHTML=[[to(.5),kt("half")],[to(1),kt("pot")],[o.maxTo,kt("max")]].map(([t,l])=>'<button data-to="'+t+'" class="'+(t===poTo?"sel":"")+'">'+esc(l)+'</button>').join("");
    const r=$("po-r"); r.min=0; r.max=1000; if(document.activeElement!==r||!poDrag) r.value=o.maxTo>o.minTo?Math.round(1000*Math.sqrt((poTo-o.minTo)/(o.maxTo-o.minTo))):0; }
}
let poDrag=false;
$("po-acts").onclick=e=>{ const b=e.target.closest("[data-a]"); if(!b||b.disabled) return; const a=b.dataset.a;
  if(a==="fold"||a==="check"||a==="call") poMe({a}); else if(a==="raise"){ const o=PK.options(po.M,0); if(o) poMe({a:"raise",to:poTo}); }
  else if(a==="skip"){ poFast=true; poRun++; poFlow(); } else if(a==="next") poDeal();
  else if(a==="top"){ const M=po.M,add=Math.min(S.chips,M.bb*PO_BUY-M.stacks[0]); if(add>0&&poD.end){ M.stacks[0]+=add; addChips(-add); poSave(); sfxChip(); poPaint(); } }
  else if(a==="stand"){ poStand(); poEnter(); } };
$("po-pre").onclick=e=>{ const b=e.target.closest("[data-to]"); if(b){ poTo=+b.dataset.to; sfxClack(); haptic(6); poDock(PK.view(po.M,0)); } };
$("po-r").oninput=e=>{ const o=PK.options(po.M,0); if(!o) return; poDrag=true; const f=e.target.value/1000,q=po.M.bb/2; poTo=f>=1?o.maxTo:Math.max(o.minTo,Math.min(o.maxTo,Math.round((o.minTo+(o.maxTo-o.minTo)*f*f)/q)*q)); poDock(PK.view(po.M,0)); };
$("po-r").onchange=()=>{ poDrag=false; };
const poBump=d=>{ if(poBusy||!po||!poD||poD.end) return; poTo+=d*po.M.bb; blip(700+d*90,.03); poDock(PK.view(po.M,0)); };
$("po-m").onclick=()=>poBump(-1); $("po-p").onclick=()=>poBump(1);
$("po-seats").innerHTML=[1,2,3,4,0].map(s=>'<div class="po-seat s'+s+'" id="po-s'+s+'"><div class="hc"></div><div class="bf"><img class="av" alt=""></div><div class="nm"></div><i class="lb" dir="auto"></i></div>').join("")+[0,1,2,3,4].map(s=>'<div class="po-bet b'+s+'" id="po-b'+s+'"></div>').join("")+'<div class="po-d" id="po-btn">D</div>';

/* ---- coming and going ---- */
function poEnter(){
  poRun++; poBusy=false; poFast=false; po=S.rounds.poker3d||null; feltMask($("po-fl"),"poker3d"); $("po-title").textContent=(SPECIAL_GAME_I18N[S.lang]||SPECIAL_GAME_I18N.en).poker3d; $("po-msg").className="po-msg"; $("po-board").innerHTML=""; document.querySelectorAll("#po-seats .hc").forEach(e=>{ e.innerHTML=""; e.dataset.k=""; });
  if(!po||!po.M.H){ if(po){ addChips(po.M.stacks[0]); po=null; poSave(); } poD=null; ["po-pot"].forEach(i=>$(i).innerHTML=""); poLobby(); checkBroke(); return; }
  poFresh(); const H=po.M.H; while(poD.i<H.log.length) poEvent(true);
  if(H.phase==="end"){ poPaint(); poEnd(); } else { toast(lt("resume")); poBusy=true; poPaint(); poWait(500,poFlow); }
}
const goPo=go;
go=function(name){
  const was=current; if(was==="poker3d"&&name!==was&&po){ poRun++; if(poPlayed()){ poSave(); setTimeout(()=>toast(kt("mid")),350); } else { poBook(); poStand(); } }
  goPo(name); if(current===was) return; document.body.classList.toggle("in-po",current==="poker3d"); if(current==="poker3d") poEnter();
};
const applyLangPo=applyLang; applyLang=function(){ const r=applyLangPo.apply(this,arguments); if(current==="poker3d"){ $("po-title").textContent=(SPECIAL_GAME_I18N[S.lang]||SPECIAL_GAME_I18N.en).poker3d; po?poPaint():poLobby(); } return r; };
