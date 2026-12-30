"use strict";
/* =========================================================================
   AppNest Casino 3.2 — poker room: five games against the dealer on one live
   table, and the video poker machine. Rules and payouts are those of 3.1.
   A hand in progress is saved card by card and always waits for the player.
   ========================================================================= */
const PT={
 he:{holdT:"הקש על קלפים להחזקה",play_q:"לשחק או לפרוש?",cs_q:"להשוות או לפרוש?",pays:"תשלומים",anteB:"בונוס על האנטה",blindB:"בליינד — כשמנצחים",tripsB:"הימור הבונוס",callB:"הימור ההשוואה",tapB:"הקש להוספת בונוס",call:"קול",sum:"סך הכול",orless:"זוג או קלף גבוה",low:"נמוכה",high:"גבוהה",maya:"מאיה",adam:"אדם",lin:"לין",
  hi:["ברוכים הבאים לשולחן","בהצלחה!","מניחים אנטה ומתחילים"],turn:["מה תרצה לעשות?","ההחלטה שלך","קח את הזמן"],good:["יפה מאוד!","היד שלך!","כל הכבוד!"],wow:["איזו יד!","וואו, מדהים!"],bad:["הפעם הבית לקח","יד הבאה שלך"],push:["תיקו, ההימור חוזר"],fold:["החלטה נבונה","יד הבאה תהיה טובה יותר"]},
 en:{holdT:"Tap cards to hold",play_q:"Play or fold?",cs_q:"Call or fold?",pays:"Pays",anteB:"Ante bonus",blindB:"Blind, when you win",tripsB:"Bonus bet",callB:"Call bet",tapB:"Tap to add the bonus",call:"Call",sum:"Total",orless:"Pair or high card",low:"Low",high:"High",maya:"Maya",adam:"Adam",lin:"Lin",
  hi:["Welcome to the table","Good luck!","Place your ante"],turn:["What will it be?","Your decision","Take your time"],good:["Very nice!","Your hand!","Well played!"],wow:["What a hand!","Wow, amazing!"],bad:["House takes this one","Next one is yours"],push:["Push, bet returned"],fold:["Wise choice","The next hand will be better"]},
 ru:{holdT:"Выберите, что оставить",play_q:"Играть или пас?",cs_q:"Колл или пас?",pays:"Выплаты",anteB:"Бонус анте",blindB:"Блайнд при победе",tripsB:"Бонусная ставка",callB:"Ставка колл",tapB:"Нажмите для бонуса",call:"Колл",sum:"Всего",orless:"Пара или старшая",low:"Младшая",high:"Старшая",maya:"Майя",adam:"Адам",lin:"Лин",
  hi:["Добро пожаловать!","Удачи!","Ставьте анте"],turn:["Ваше решение?","Не спешите"],good:["Отлично!","Ваша рука!"],wow:["Вот это рука!"],bad:["В этот раз казино","Повезёт в следующий раз"],push:["Ничья, ставка возвращена"],fold:["Мудрое решение"]},
 es:{holdT:"Toca las que guardas",play_q:"¿Jugar o retirarse?",cs_q:"¿Igualar o retirarse?",pays:"Pagos",anteB:"Bono del ante",blindB:"Blind, si ganas",tripsB:"Apuesta de bono",callB:"Apuesta de igualar",tapB:"Toca para añadir bono",call:"Igualar",sum:"Total",orless:"Pareja o carta alta",low:"Baja",high:"Alta",maya:"Maya",adam:"Adán",lin:"Lin",
  hi:["¡Bienvenido a la mesa!","¡Suerte!","Pon tu ante"],turn:["¿Qué hacemos?","Tú decides"],good:["¡Muy bien!","¡Tu mano!"],wow:["¡Qué mano!"],bad:["Esta la gana la casa","La próxima es tuya"],push:["Empate, apuesta devuelta"],fold:["Buena decisión"]},
 ar:{holdT:"اضغط لإبقاء الورقة",play_q:"تلعب أم تنسحب؟",cs_q:"تجاري أم تنسحب؟",pays:"الدفعات",anteB:"مكافأة الأنتي",blindB:"البلايند عند الفوز",tripsB:"رهان المكافأة",callB:"رهان المجاراة",tapB:"اضغط لإضافة المكافأة",call:"مجاراة",sum:"المجموع",orless:"زوج أو ورقة عالية",low:"منخفضة",high:"عالية",maya:"مايا",adam:"آدم",lin:"لين",
  hi:["أهلًا بك على الطاولة","حظًا سعيدًا!","ضع الأنتي ونبدأ"],turn:["ماذا نفعل؟","القرار لك"],good:["رائع!","اليد لك!"],wow:["يا لها من يد!"],bad:["هذه المرة للبيت","اليد القادمة لك"],push:["تعادل، عاد رهانك"],fold:["قرار حكيم"]}
};
const pt=k=>(PT[S.lang]||PT.en)[k]||PT.en[k];
for(const l in PT) if(LT[l]) LT[l].pk=PT[l];

/* ---- hand evaluation ---- */
const cardVal=r=>r===0?14:r+1;
function rankCounts(cards){ const c={}; cards.forEach(k=>{ c[k.r]=(c[k.r]||0)+1; }); return c; }
function eval5(cards){            // [category, ...tiebreakers], higher wins
  const vals=cards.map(c=>cardVal(c.r)).sort((a,b)=>b-a),flush=cards.every(c=>c.s===cards[0].s);
  const cnt={}; vals.forEach(v=>cnt[v]=(cnt[v]||0)+1);
  const g=Object.entries(cnt).map(([v,n])=>({v:+v,n})).sort((a,b)=>b.n-a.n||b.v-a.v),k=g.map(x=>x.v);
  const st=g.length===5?(vals[0]-vals[4]===4?vals[0]:vals.join()==="14,5,4,3,2"?5:0):0;
  if(flush&&st) return [8,st];
  if(g[0].n===4) return [7,...k];
  if(g[0].n===3&&g[1].n===2) return [6,...k];
  if(flush) return [5,...vals];
  if(st) return [4,st];
  if(g[0].n===3) return [3,...k];
  if(g[0].n===2&&g[1].n===2) return [2,...k];
  if(g[0].n===2) return [1,...k];
  return [0,...vals];
}
function cmpScore(x,y){ for(let i=0;i<Math.max(x.length,y.length);i++){ const a=x[i]||0,b=y[i]||0; if(a!==b) return a-b; } return 0; }
function best5(cards){            // best five of 5–7 cards, with their places
  let best=null,ids=null; const n=cards.length;
  (function pick(start,ch){ if(ch.length===5){ const s=eval5(ch.map(i=>cards[i])); if(!best||cmpScore(s,best)>0){ best=s; ids=ch.slice(); } return; }
    for(let i=start;i<=n-(5-ch.length);i++) pick(i+1,[...ch,i]); })(0,[]);
  return {score:best,ids};
}
function bestOf7(cards){ return cards.length<5||cards.length>7?null:best5(cards).score; }
const HR_KEYS=["hr_hc","hr_pair","hr_2pair","hr_trips","hr_straight","hr_flush","hr_fh","hr_quads","hr_sf"];
function handName(s){ return T(s[0]===8&&s[1]===14?"hr_rf":HR_KEYS[s[0]]); }
function threeScore(cards){
  const vals=cards.map(c=>cardVal(c.r)).sort((a,b)=>b-a),flush=cards.every(c=>c.s===cards[0].s),low=vals.join()==="14,3,2";
  const straight=new Set(vals).size===3&&(vals[0]-vals[2]===2||low),high=low?3:vals[0],cnt={}; vals.forEach(v=>cnt[v]=(cnt[v]||0)+1);
  const g=Object.entries(cnt).map(([v,n])=>({v:+v,n})).sort((a,b)=>b.n-a.n||b.v-a.v);
  if(straight&&flush) return [5,high]; if(g[0].n===3) return [4,g[0].v]; if(straight) return [3,high]; if(flush) return [2,...vals];
  if(g[0].n===2) return [1,g[0].v,g[1].v]; return [0,...vals];
}
const threeName=s=>T(["hr_hc","hr_pair","hr_flush","hr_straight","hr_trips","hr_sf"][s[0]]);
function pgTwoScore(cards){ const v=cards.map(c=>cardVal(c.r)).sort((a,b)=>b-a); return v[0]===v[1]?[1,v[0]]:[0,...v]; }
const pgTwoName=s=>T(s[0]?"hr_pair":"hr_hc");
function pgBestSplit(cards){
  let best=null;
  for(let a=0;a<6;a++) for(let b=a+1;b<7;b++){ const low=[cards[a],cards[b]],high=cards.filter((_,i)=>i!==a&&i!==b),ls=pgTwoScore(low),hs=eval5(high);
    if(cmpScore(hs,ls)<0) continue; const x={ids:[a,b],low,high,ls,hs};
    if(!best||cmpScore(hs,best.hs)>0||(cmpScore(hs,best.hs)===0&&cmpScore(ls,best.ls)>0)) best=x; }
  return best;
}

/* ---- payouts: every settle() is pure and returns {pay, cls, msg} ---- */
const PAY={
 anteHoldem:{4:1,5:2,6:3,7:10,8:20,9:100}, blind:{4:1,5:1.5,6:3,7:10,8:50,9:500}, trips:{3:3,4:4,5:7,6:8,7:30,8:40,9:50},
 three:{3:1,4:4,5:5}, call:{0:1,1:1,2:2,3:3,4:4,5:5,6:7,7:20,8:50,9:100}
};
const royalCat=s=>s[0]===8&&s[1]===14?9:s[0];
function holdemPay(mine,dealer,ante,stake){       // also used for the other players at the table
  const q=dealer[0]>=1,c=cmpScore(mine,dealer);
  return (c>0?(q?stake*2:stake+ante):c===0?stake:0)+ante*(PAY.anteHoldem[royalCat(mine)]||0);
}
const cd={};
cd.poker={dealer:"victor",stat:"casinoHoldem",need:2,min:50,chips:[25,100,500,1000],np:2,nd:2,first:"play",
  deal(r,dk){ r.d=[dk.pop(),dk.pop()]; r.seats.forEach(s=>s.cards=[dk.pop(),dk.pop()]); r.p=r.seats[0].cards; r.c=[1,2,3,4,5].map(()=>dk.pop());
    r.seats.forEach(s=>{ s.folded=false; s.status=""; s.cls=""; if(s.me) return; s.chips-=r.ante; s.bet=r.ante;
      const sc=eval5([...s.cards,...r.c.slice(0,3)]); if(sc[0]>=1||sc[1]>=12||randomFloat()<.25){ s.chips-=r.ante; s.bet*=2; } else { s.folded=true; s.status=T("pk_fold_msg"); s.cls="lose"; } }); },
  open:r=>3, title:()=>T("poker"),
  hint:()=>T("pk_call_q"), acts:r=>[["fold",T("pk_fold"),"stop"],["bet1",T("ante_call")+" "+fmt(r.ante),"go",r.ante]],
  settle(r){ const ds=bestOf7([...r.d,...r.c]),q=ds[0]>=1;
    r.seats.forEach(s=>{ if(s.me||s.folded) return; const sc=bestOf7([...s.cards,...r.c]),c=cmpScore(sc,ds); s.chips+=holdemPay(sc,ds,r.ante,s.bet); s.status=c===0?T("pk_push"):handName(sc); s.cls=c>0?"win":c<0?"lose":""; });
    if(r.folded) return {pay:0,cls:"lose",msg:T("pk_fold_msg")};
    const stake=r.ante+r.play,pay=holdemPay(bestOf7([...r.p,...r.c]),ds,r.ante,stake),pf=pay-stake;
    return {pay,cls:pf>0?"win":pf<0?"lose":"push",msg:pf>0?T("pk_win",{a:fmt(pf)}):pf<0?T("pk_lose"):T("pk_push"),sub:!q&&pf>0?newPokerCopy().noqualify:""}; },
  pays:()=>[[pt("anteB"),PAY.anteHoldem]]};
cd.ultimate={dealer:"maya",stat:"ultimate",need:3,min:50,chips:[10,100,500,1000],np:2,nd:2,first:"pre",blind:true,
  deal(r,dk){ r.p=[dk.pop(),dk.pop()]; r.d=[dk.pop(),dk.pop()]; r.c=[1,2,3,4,5].map(()=>dk.pop()); },
  open:r=>({pre:0,flop:3})[r.stage]??5, title:()=>T("ultimate"),
  hint:r=>T({pre:"ut_pre",flop:"ut_flop",river:"ut_turn"}[r.stage]),
  acts:r=>{ const b=(m)=>["bet"+m,T("ut_bet"+m),"go",r.ante*m]; return r.stage==="pre"?[["check",T("ut_check"),""],b(3),b(4)]:r.stage==="flop"?[["check",T("ut_check"),""],b(2)]:[["fold",T("ut_fold"),"stop"],b(1)]; },
  settle(r){ const ps=bestOf7([...r.p,...r.c]),ds=bestOf7([...r.d,...r.c]),q=ds[0]>=1,c=cmpScore(ps,ds),sub=[]; let pay=0,cls="lose",msg;
    if(r.trips){ const m=PAY.trips[royalCat(ps)]; if(m){ pay+=r.trips*(m+1); sub.push(T("ut_trips_win",{h:handName(ps),a:fmt(r.trips*m)})); } }
    if(r.folded) msg=T("ut_fold_msg");
    else if(c>0){ pay+=r.play*2+(q?r.ante*2:r.ante)+r.ante+r.ante*(PAY.blind[royalCat(ps)]||0); if(!q) sub.push(T("ut_dnq")); cls="win"; msg=T("ut_win",{a:fmt(pay-r.ante*2-r.trips-r.play)}); }
    else if(c===0){ pay+=r.play+r.ante*2; cls="push"; msg=T("ut_push"); }
    else msg=T("ut_lose");
    return {pay,cls,msg,sub:sub.join(" · ")}; },
  pays:()=>[[pt("blindB"),PAY.blind],[pt("tripsB"),PAY.trips]]};
cd.threecard={dealer:"noa",stat:"threeCardPoker",need:2,min:10,chips:[10,25,100,500,1000],np:3,nd:3,first:"play",
  deal(r,dk){ r.p=[dk.pop(),dk.pop(),dk.pop()]; r.d=[dk.pop(),dk.pop(),dk.pop()]; }, title:()=>newPokerCopy().threecard[0],
  hint:()=>pt("play_q"), acts:r=>[["fold",newPokerCopy().fold,"stop"],["bet1",newPokerCopy().play+" "+fmt(r.ante),"go",r.ante]],
  settle(r){ const n=newPokerCopy(),ps=threeScore(r.p),ds=threeScore(r.d),q=ds[0]>0||ds[1]>=12,c=cmpScore(ps,ds),b=r.ante*(PAY.three[ps[0]]||0);
    if(r.folded) return {pay:0,cls:"lose",msg:n.folded};
    const pay=(!q?r.ante*3:c>0?r.ante*4:c===0?r.ante*2:0)+b; 
    return {pay,cls:!q||c>0?"win":c===0||b?"push":"lose",msg:!q||c>0?n.win.replace("{a}",fmt(pay-r.ante*2)):c===0?n.push:n.lose,sub:[q?"":n.noqualify,b?pt("anteB")+" +"+fmt(b):""].filter(Boolean).join(" · ")}; },
  pays:()=>[[pt("anteB"),PAY.three,k=>T(["","","","hr_straight","hr_trips","hr_sf"][k])]]};
cd.caribbean={dealer:"adam",stat:"caribbeanStud",need:3,min:10,chips:[10,25,100,500,1000],np:5,nd:5,first:"play",upcard:4,
  deal(r,dk){ r.p=[1,2,3,4,5].map(()=>dk.pop()); r.d=[1,2,3,4,5].map(()=>dk.pop()); }, title:()=>newPokerCopy().caribbean[0],
  hint:()=>pt("cs_q"), acts:r=>[["fold",newPokerCopy().fold,"stop"],["bet2",pt("call")+" "+fmt(r.ante*2),"go",r.ante*2]],
  settle(r){ const n=newPokerCopy(),ps=eval5(r.p),ds=eval5(r.d),q=ds[0]>0||(ds[1]===14&&ds[2]>=13),c=cmpScore(ps,ds);
    if(r.folded) return {pay:0,cls:"lose",msg:n.folded};
    const pay=!q?r.ante*4:c>0?r.ante*2+r.ante*2*(PAY.call[royalCat(ps)]+1):c===0?r.ante*3:0;
    return {pay,cls:!q||c>0?"win":c===0?"push":"lose",msg:!q||c>0?n.win.replace("{a}",fmt(pay-r.ante*3)):c===0?n.push:n.lose,sub:q?"":n.noqualify}; },
  pays:()=>[[pt("callB"),PAY.call,k=>k==="0"?null:k==="1"?pt("orless"):k==="9"?T("hr_rf"):T(HR_KEYS[k])]]};
cd.paigow={dealer:"lin",stat:"paiGowPoker",need:1,min:10,chips:[10,25,100,500,1000],np:7,nd:7,first:"split",
  deal(r,dk){ r.p=[1,2,3,4,5,6,7].map(()=>dk.pop()).sort((a,b)=>cardVal(b.r)-cardVal(a.r)); const d=[1,2,3,4,5,6,7].map(()=>dk.pop()),b=pgBestSplit(d); r.d=[...b.high,...b.low]; r.low=[]; },
  title:()=>newPokerCopy().paigow[0],
  hint(r){ const n=newPokerCopy(); if(r.low.length!==2) return n.pgPick; const s=pgMine(r); return cmpScore(s.hs,s.ls)<0?n.pgFoul:pt("high")+": "+handName(s.hs)+" · "+pt("low")+": "+pgTwoName(s.ls); },
  acts:r=>[["auto",newPokerCopy().pgAuto,""],["set",newPokerCopy().pgSet,"go"]],
  settle(r){ const n=newPokerCopy(),m=pgMine(r),h=cmpScore(m.hs,eval5(r.d.slice(0,5)))>0,l=cmpScore(m.ls,pgTwoScore(r.d.slice(5)))>0,pay=h&&l?Math.floor(r.ante*1.95):h||l?r.ante:0;
    return {pay,cls:h&&l?"win":h||l?"push":"lose",msg:h&&l?n.pgWin.replace("{a}",fmt(pay-r.ante)):h||l?n.pgPush:n.pgLose}; },
  rule:()=>newPokerCopy().pgRule};
const pgMine=r=>({ls:pgTwoScore(r.low.map(i=>r.p[i])),hs:eval5(r.p.filter((_,i)=>!r.low.includes(i)))});
const CARD_IDS=Object.keys(cd), SAVED_HANDS=[...CARD_IDS,"videopoker"];

/* ---- more dealers, and faces for the players at the hold'em table ---- */
Object.assign(DEALERS,{
 maya:{skin:["#e8b48a","#b97a50"],hair:["#1c1416","#060405"],vest:["#1d3a78","#0b1a3c"],tie:"#d9b24a",lip:"#a8343f",female:true},
 adam:{skin:["#a9704a","#74452a"],hair:["#1d1512","#080505"],vest:["#0d5a5c","#04292b"],tie:"#e6c254",lip:"#7a3a30",female:false},
 lin:{skin:["#fbdcbd","#e0a982"],hair:["#8a4526","#4d2010"],vest:["#4c1d66","#220a32"],tie:"#e6c254",lip:"#c04a5a",female:true}
});
const PK_FACES={Vera:[1,"#c98a3a","#8a5a1c",0],Marco:[0,"#2a1a12","#120a06",1],Sasha:[1,"#a63d22","#6b2110",0],Nadia:[1,"#1a1214","#060404",1],Leo:[0,"#b07a34","#6e4818",0],Rin:[1,"#26202c","#0c0a10",0],Omar:[0,"#141010","#050303",2],Bea:[1,"#5a3320","#2c160b",0],Kai:[0,"#3a2a20","#1a100a",0],Tariq:[0,"#1c1412","#080504",1],Mia:[1,"#e0b85a","#a87c28",0],Yon:[0,"#777374","#454142",0]};
const PK_SKIN=[["#f8d3b2","#dd9f78"],["#dda476","#ae7248"],["#8f5b3b","#5f3822"]],PK_VEST=[["#7a2a34","#3c1016"],["#25506e","#0e2636"],["#3d6b3a","#183416"],["#6b4a8a","#301c44"]];
const PK_NAMES=Object.keys(PK_FACES);
PK_NAMES.forEach((n,i)=>{ const f=PK_FACES[n]; DEALERS["p"+n]={skin:PK_SKIN[f[3]],hair:[f[1],f[2]],vest:PK_VEST[i%4],tie:"#d9c49a",lip:f[3]===2?"#6d352c":"#b04a4c",female:!!f[0]}; });
for(const l in LT) ["maya","adam","lin"].forEach(k=>LT[l][k]=(PT[l]||PT.en)[k]);

/* players come and go between hands, as before */
let pkSeats=[]; const PK_MAX_BOTS=3;
function makeBot(){ const used=pkSeats.map(s=>s.name),pool=PK_NAMES.filter(n=>!used.includes(n)); return {name:pool[randomInt(pool.length)],chips:800+randomInt(2200)}; }
function refillSeats(ante){
  if(!pkSeats.length){ const n=1+randomInt(PK_MAX_BOTS); pkSeats=[]; for(let i=0;i<n;i++) pkSeats.push(makeBot()); return; }
  for(let i=pkSeats.length-1;i>=0;i--) if(pkSeats[i].chips<ante*2){ if(pkSeats[i].chips<50) toast(T("leaves",{n:pkSeats[i].name})); else { pkSeats[i].chips+=ante*(4+randomInt(8)); continue; } pkSeats.splice(i,1); }
  if(pkSeats.length<PK_MAX_BOTS&&randomFloat()<.7){ const b=makeBot(); pkSeats.push(b); toast(T("joins",{n:b.name})); }
}

/* ---- table state ---- */
let CG_=null, cdPhase="bet", cdR=null, cdRun=0, cdBusy=false, cdOrder=[], cdShown={c:0,d:false}, cdTrips=false, cdChip=100;
const cdWait=(ms,fn)=>{ const id=cdRun; setTimeout(()=>{ if(id===cdRun) fn(); },motionMs(ms,15)); };
const cdAnte=()=>S.cardBets[current]||0;
const cdNeed=a=>a*(cd[current].need+(cd[current].blind&&cdTrips?1:0));
const cdSave=()=>{ if(cdR) S.rounds[current]=cdR; else delete S.rounds[current]; save(); };

function cdHand(el,hand,hidden,delay){       // adds or turns only the cards that changed
  while(el.children.length>hand.length) el.lastChild.remove();
  hand.forEach((c,i)=>{ const down=hidden(i),key=c.r+"-"+c.s+(down?"d":""); let w=el.children[i];
    if(!w){ w=document.createElement("div"); w.className="lcard deal"; w.style.setProperty("--d",(delay?delay(i):0)+"ms"); el.appendChild(w); }
    else if(w.dataset.k!==key){ w.className="lcard flip"; w.style.setProperty("--d",(w.dataset.k.endsWith("d")?i*45:0)+"ms"); } else return;
    w.dataset.k=key; w.innerHTML=cardHTML(c,down); });
  el.dataset.n=hand.length;
}
function cdCards(gap){
  const r=cdR,G=CG_,pg=current==="paigow",d=r?r.d:[],n=G.np;
  cdHand($("cd-p"),r?r.p:[],()=>false,gap&&(i=>gap*i));
  cdHand($("cd-d"),pg?d.slice(0,5):d,i=>!cdShown.d&&i!==G.upcard,gap&&(i=>gap*(n+i)));
  cdHand($("cd-d2"),pg?d.slice(5):[],()=>!cdShown.d,gap&&(i=>gap*(n+5+i)));
  cdHand($("cd-c"),r&&r.c?r.c.slice(0,current==="poker"?cdShown.c:5):[],i=>i>=cdShown.c,gap&&(i=>gap*(n+2+i)));
}
function cdLabels(){
  const r=cdR,p=$("cd-pt"),d=$("cd-dt"); p.textContent=""; d.textContent=""; if(!r) return;
  if(r.c){ if(cdShown.c>=3) p.textContent=handName(bestOf7([...r.p,...r.c.slice(0,cdShown.c)])); if(cdShown.d&&cdShown.c===5) d.textContent=handName(bestOf7([...r.d,...r.c])); }
  else if(current==="threecard"){ p.textContent=threeName(threeScore(r.p)); if(cdShown.d) d.textContent=threeName(threeScore(r.d)); }
  else if(current==="caribbean"){ p.textContent=handName(eval5(r.p)); if(cdShown.d) d.textContent=handName(eval5(r.d)); }
  else { if(r.low.length===2){ const m=pgMine(r); p.textContent=handName(m.hs)+" + "+pgTwoName(m.ls); } if(cdShown.d) d.textContent=handName(eval5(r.d.slice(0,5)))+" + "+pgTwoName(pgTwoScore(r.d.slice(5))); }
}
function cdBots(){
  const box=$("cd-bots"); if(current!=="poker"){ box.innerHTML=""; return; }
  const list=(cdR&&cdR.seats?cdR.seats.filter(s=>!s.me):pkSeats).slice(0,3);
  box.innerHTML=list.map((s,i)=>'<div class="bot b'+i+(s.folded?" fold":"")+(s.cls?" "+s.cls:"")+'"><div class="bf">'+dealerSVG("p"+s.name)+'</div>'+
    (s.cards&&s.cards.length?'<div class="bc">'+s.cards.map(c=>'<div class="lcard">'+cardHTML(c,!cdShown.d||s.folded)+'</div>').join("")+'</div>':"")+
    '<div class="bn"><b>'+esc(s.name)+'</b>'+(s.status?'<em dir="auto">'+esc(s.status)+'</em>':'<span>'+fmt(s.chips)+'</span>')+'</div></div>').join("");
}
function cdPaint(){
  if(!CARD_IDS.includes(current)) return;
  const G=CG_,r=cdR,bet=cdPhase!=="play",a=r?r.ante:cdAnte(),sec=$("s-card");
  sec.dataset.g=current; sec.dataset.phase=cdPhase; $("cd-title").textContent=G.title();
  const spot=$("cd-spot"); spot.innerHTML=a?stackHTML(a)+'<b>'+fmt(a)+'</b>':"<b></b>"; spot.classList.toggle("empty",!a); $("cd-place").textContent=lt("place");
  const tr=$("cd-trips"),ton=r?r.trips>0:cdTrips; tr.classList.toggle("hidden",!G.blind||!bet||cdPhase==="done"); tr.classList.toggle("on",ton); tr.innerHTML=ton?stackHTML(a,4)+'<b>'+esc(T("ut_trips"))+" "+fmt(a)+'</b>':'<span>'+esc(pt("tapB"))+'</span>'; tr.setAttribute("aria-pressed",String(ton));
  const rows=r?(G.blind?[[T("ut_ante"),r.ante],[T("ut_blind"),r.ante],[T("ut_trips"),r.trips],[T("ut_play"),r.play]]:[[T("ut_ante"),r.ante],[current==="caribbean"?pt("call"):current==="poker"?T("ante_call"):newPokerCopy().play,r.play]]).filter(x=>x[1]):[];
  $("cd-bets").innerHTML=rows.map(([k,v])=>'<div><img alt="" src="'+chipSrc(chipStack(v)[0]||10)+'"><span>'+esc(k)+'<b>'+fmt(v)+'</b></span></div>').join("");
  $("cd-betdock").classList.toggle("hidden",!bet); $("cd-play").classList.toggle("hidden",bet);
  const hint=$("cd-hint"); hint.querySelector("span").textContent=!bet&&!cdBusy?G.hint(r):bet?(G.rule?G.rule():lt("yourbet")+(cdNeed(a)&&G.need>1?" · "+(G.blind?T("ut_ante")+" + "+T("ut_blind")+(cdTrips?" + "+T("ut_trips"):""):T("ut_ante")):"")):""; hint.querySelector("b").textContent=pt("pays"); hint.querySelector("b").classList.toggle("hidden",!G.pays);
  buildTray($("cd-tray"),G.chips,cdChip,cdAdd);
  $("cd-clear").textContent=lt("clear"); $("cd-undo").textContent=lt("undo"); $("cd-x2").textContent=lt("x2"); $("cd-deal").textContent=cdPhase==="done"?T("pk_next"):lt("deal");
  $("cd-clear").disabled=!a||cdBusy; $("cd-undo").disabled=!cdOrder.length||cdBusy; $("cd-x2").disabled=!a||cdBusy||cdNeed(a*2)>S.chips; $("cd-deal").disabled=!a||cdBusy;
  if(!bet) $("cd-acts").innerHTML=(cdBusy||r.stage==="show"?[]:G.acts(r)).map(([id,label,cls,cost])=>'<button class="lbtn '+cls+'" data-a="'+id+'"'+(cost>S.chips?" disabled":"")+'>'+esc(label)+(G.blind&&cost?'<small>'+fmt(cost)+'</small>':"")+'</button>').join("");
  $("cd-p").querySelectorAll(".lcard").forEach((e,i)=>e.classList.toggle("low",!!r&&!!r.low&&r.low.includes(i)));
}
function cdClean(){ cdR=null; cdShown={c:0,d:false}; $("cd-res").className="lv-result"; $("cd-res").textContent=""; ["cd-p","cd-d","cd-d2","cd-c"].forEach(i=>$(i).innerHTML=""); $("s-card").classList.remove("fin"); cdLabels(); }

/* ---- betting ---- */
function cdFresh(){ if(cdPhase!=="done") return; cdRun++; cdPhase="bet"; cdClean(); cdBots(); }
function cdSetAnte(v){ S.cardBets[current]=v; save(); }
function cdAdd(v,btn){
  if(cdBusy||cdPhase==="play") return; cdFresh(); cdChip=v; const a=cdAnte()+v;
  if(cdNeed(a)>S.chips){ toast(a>S.chips?T("t_toolow"):lt("keep")); cdPaint(); return; }
  flyChip(v,btn,$("cd-spot")); cdOrder.push(v); cdSetAnte(a); sfxClack(); haptic(8); cdPaint();
}
$("cd-undo").onclick=()=>{ const v=cdOrder.pop(); if(!v) return; cdFresh(); cdSetAnte(Math.max(0,cdAnte()-v)); sfxClack(); cdPaint(); };
$("cd-clear").onclick=()=>{ cdFresh(); cdOrder=[]; cdSetAnte(0); blip(500,.04); cdPaint(); };
$("cd-x2").onclick=()=>{ const a=cdAnte(); if(cdNeed(a*2)>S.chips) return; cdFresh(); cdOrder.push(a); cdSetAnte(a*2); sfxClack(); haptic(8); cdPaint(); };
$("cd-trips").onclick=()=>{ if(cdPhase==="play"||cdBusy) return; cdFresh(); cdTrips=!cdTrips; if(cdNeed(cdAnte())>S.chips){ cdTrips=false; toast(lt("keep")); } sfxClack(); haptic(8); cdPaint(); };

/* ---- entering: a saved hand continues exactly where it stopped ---- */
function enterCards(){
  CG_=cd[current]; cdRun++; cdBusy=false; cdOrder=[]; cdClean();
  $("cd-img").src="img/pt_"+current+".webp"; mountDealer($("cd-dlr"),CG_.dealer); $("cd-name").textContent=lt(CG_.dealer); $("cd-bubble").classList.remove("on");
  let a=cdAnte(); const most=Math.floor(S.chips/CG_.need/10)*10; if(CG_.blind&&a%10) a-=a%10; if(!S.rounds[current]) S.cardBets[current]=Math.max(0,Math.min(a||CG_.min,most));
  if(current==="poker"&&!pkSeats.length) refillSeats(0);
  const r=S.rounds[current];
  if(r){
    cdR=r; cdPhase="play"; if(r.seats) pkSeats=r.seats.filter(s=>!s.me);
    if(r.stage==="show"){ cdEnd(true); return; }
    cdShown={c:CG_.open?CG_.open(r):0,d:false}; cdCards(); cdLabels(); toast(lt("resume"));
  }else{ cdPhase="bet"; cdTrips=cdTrips&&cdNeed(cdAnte())<=S.chips; cdWait(450,()=>say("cd-bubble","pk","hi")); }
  cdBots(); cdPaint(); checkBroke();
}
$("cd-deal").onclick=()=>{
  if(cdBusy||cdPhase==="play") return; const a=cdAnte(),G=CG_; if(!a){ toast(T("place_bet")); return; }
  if(S.chips<cdNeed(a)){ toast(S.chips<a?T("t_toolow"):lt("keep")); checkBroke(); return; }
  ac(); cdRun++; cdClean(); cdOrder=[]; cdBusy=true; cdPhase="play";
  const r={g:current,ante:a,trips:G.blind&&cdTrips?a:0,play:0,stage:G.first,folded:false};
  if(current==="poker"){ refillSeats(a); r.seats=[{me:true,name:"",chips:0},...pkSeats]; }
  const up=a*(G.blind?2:1)+r.trips; G.deal(r,freshDeck()); cdR=r;
  S.rounds[current]=r; addChips(-up); S.stats.hands++; wager(up); cdSave();
  cdShown={c:G.open?G.open(r):0,d:false}; $("cd-bubble").classList.remove("on"); mood($("cd-dlr"),"idle");
  const gap=motionMs(95,0),n=G.np+G.nd+(current==="poker"?3:r.c?5:0); cdCards(gap); cdBots(); cdPaint(); for(let i=0;i<Math.min(n,8);i++) cdWait(gap*i+40,()=>sfxCard()); haptic(10);
  cdWait(gap*n+300,()=>{ cdBusy=false; cdLabels(); cdPaint(); say("cd-bubble","pk","turn",1700); });
};

/* ---- decisions ---- */
$("cd-acts").onclick=e=>{ const b=e.target.closest("[data-a]"); if(b&&!b.disabled) cdAct(b.dataset.a); };
function cdAct(a){
  const r=cdR; if(cdPhase!=="play"||cdBusy||!r||r.stage==="show"||!CG_.acts(r).some(x=>x[0]===a)) return; $("cd-bubble").classList.remove("on"); haptic(10);
  if(a==="check"){ r.stage=r.stage==="pre"?"flop":"river"; cdSave(); cdShown.c=CG_.open(r); sfxCard(); cdCards(); cdBusy=true; cdPaint(); cdWait(420,()=>{ cdBusy=false; cdLabels(); cdPaint(); }); return; }
  if(a==="auto"){ r.low=pgBestSplit(r.p).ids; cdSave(); sfxCard(); cdLabels(); cdPaint(); return; }
  if(a==="set"){ if(r.low.length!==2){ toast(newPokerCopy().pgNeed); return; } const m=pgMine(r); if(cmpScore(m.hs,m.ls)<0){ toast(newPokerCopy().pgFoul); return; } }
  if(a==="fold") r.folded=true;
  if(a.startsWith("bet")){ const n=r.ante*a[3]; if(S.chips<n){ toast(T("t_toolow")); return; } r.play=n; r.stage="show"; addChips(-n); wager(n); flyChip(chipStack(n)[0]||10,$("card-bal"),$("cd-bets")); sfxClack(); }
  r.stage="show"; cdSave(); cdBusy=true; cdPaint(); cdReveal();
}
$("cd-p").onclick=e=>{ const r=cdR,w=e.target.closest(".lcard"); if(!w||cdBusy||cdPhase!=="play"||!r||!r.low||r.stage!=="split") return;
  const i=[...w.parentNode.children].indexOf(w),k=r.low.indexOf(i); if(k>=0) r.low.splice(k,1); else { if(r.low.length===2) r.low.shift(); r.low.push(i); } cdSave(); sfxCard(); haptic(6); cdLabels(); cdPaint(); };

/* ---- showdown ---- */
function cdReveal(){
  const r=cdR,steps=[];
  if(r.c) for(let k=Math.max(cdShown.c,3);k<=5;k++) if(k>cdShown.c) steps.push(()=>{ cdShown.c=k; });
  steps.push(()=>{ cdShown.d=true; });
  let t=r.folded?120:380; steps.forEach((f,i)=>{ cdWait(t,()=>{ f(); sfxCard(); cdCards(); if(cdShown.d) cdBots(); cdWait(260,cdLabels); }); t+=r.folded?260:i===steps.length-1?900:640; });
  cdWait(t,()=>cdEnd(false));
}
function cdEnd(quiet){
  const r=cdR,G=CG_; if(!r) return; cdRun++; cdShown={c:r.c?5:0,d:true}; cdCards(); cdLabels();
  const res=G.settle(r),stake=r.ante*(G.blind?2:1)+r.trips+r.play,profit=res.pay-stake,before=S.chips; r.stage="show";
  delete S.rounds[current]; if(res.pay) addChips(res.pay); recordOutcome(G.stat,profit); if(res.pay) countTo($("card-bal"),before,S.chips);
  cdPhase="done"; cdBusy=false; save(); cdBots(); cdPaint();
  if(r.c&&!r.folded){ const b=best5([...r.p,...r.c]).ids; $("s-card").classList.add("fin"); [...$("cd-p").children,...$("cd-c").children].forEach((e,i)=>e.classList.toggle("best",b.includes(i))); }
  const el=$("cd-res"),big=profit>=r.ante*8; el.className="lv-result show "+res.cls+(big?" nat":""); el.innerHTML='<span dir="auto">'+esc(res.msg)+'</span>'+(res.sub?'<small dir="auto">'+esc(res.sub)+'</small>':"");
  if(quiet){ checkBroke(); return; }
  mood($("cd-dlr"),res.cls==="win"?(big?"wow":"happy"):"idle",2600); say("cd-bubble","pk",r.folded?"fold":res.cls==="win"?(big?"wow":"good"):res.cls==="push"?"push":"bad");
  if(res.cls==="win"){ big?sfxBigWin():sfxWin(); haptic(big?[40,50,90]:30); if(big) coinRain(1.2); chipStack(res.pay).slice(0,4).forEach((v,i)=>flyChip(v,$("cd-img"),$("card-bal"),i*80)); } else res.cls==="push"?sfxChip():sfxLose();
  checkBroke();
}

/* ---- what each hand pays ---- */
$("cd-hint").onclick=()=>{ const G=CG_; if(!G.pays||cdBusy) return; blip(620,.03);
  $("sl-pay-t").textContent=G.title(); $("sl-pay-s").textContent=slt("pay"); $("ov-pay").dataset.skin="cards"; $("sl-pay-x").textContent=slt("close");
  $("sl-pay-b").innerHTML=G.pays().map(([t,tab,name])=>'<h4>'+esc(t)+'</h4><div class="ptab">'+Object.keys(tab).sort((a,b)=>b-a).map(k=>{ const n=name?name(k):k==="9"?T("hr_rf"):T(HR_KEYS[k]); return n?'<div><span>'+esc(n)+'</span><b dir="ltr">'+tab[k]+' : 1</b></div>':""; }).join("")+'</div>').join("");
  $("ov-pay").classList.add("on"); $("sl-pay-b").scrollTop=0; };

/* ================= VIDEO POKER (full-pay 9/6 Jacks or Better) ================= */
const VP_PAY=[["royal",800,"hr_rf"],["straightFlush",50,"hr_sf"],["quads",25,"hr_quads"],["fullHouse",9,"hr_fh"],["flush",6,"hr_flush"],["straight",4,"hr_straight"],["trips",3,"hr_trips"],["twoPair",2,"hr_2pair"],["jacks",1,"vp_jacks"]];
const VP_STEPS=[5,10,25,50,100,250,500,1000,2500,5000,10000,25000,50000,100000];
let vpR=null,vpState="ready",vpLast=null,vpBusy=false,vpRun=0; const vpBetOf=()=>S.cardBets.videopoker||25;
function vpCopy(){ return VIDEO_POKER_I18N[S.lang]||VIDEO_POKER_I18N.en; }
function vpHandResult(hand){
  const s=eval5(hand),k=["","",7,6,5,4,3,2,1][s[0]],i=s[0]===8&&s[1]===14?0:s[0]===1&&s[1]>=11?8:k; if(i===""||i===undefined) return {key:"none",mult:0,row:-1,name:""};
  const [key,mult,label]=VP_PAY[i]; return {key,mult,row:i,name:label==="vp_jacks"?vpCopy().title:T(label)};
}
function vpCards(delay){
  const box=$("vp-hand"),hand=vpR?vpR.hand:null; if(box.children.length!==5) box.innerHTML='<button class="vp-c"><div class="lcard"></div><i></i></button>'.repeat(5);
  [...box.children].forEach((b,i)=>{ const w=b.firstChild,c=hand&&hand[i],key=c?c.r+"-"+c.s:"back"; b.lastChild.textContent=vpCopy().hold; b.lastChild.className=vpCopy().hold.length>6?"long":""; const held=!!vpR&&vpR.held.includes(i);
    b.classList.toggle("held",held); b.setAttribute("aria-pressed",String(held)); b.setAttribute("aria-label",vpCopy().hold+" "+(i+1)); b.disabled=vpState!=="dealt"||vpBusy;
    if(w.dataset.k!==key){ w.dataset.k=key; w.className="lcard"; void w.offsetWidth; w.className="lcard flip"; w.style.setProperty("--d",(delay?i*delay:0)+"ms"); w.innerHTML=c?cardHTML(c,false):'<div class="pcard back"></div>'; } });
}
function renderVideoPoker(delay){
  if(!$("vp-hand")) return; const c=vpCopy(),bet=vpR?vpR.bet:vpBetOf(),now=vpR&&!vpBusy?vpHandResult(vpR.hand).row:-1;
  $("vp-title").textContent=c.name; $("vp-sign").textContent=c.title;
  $("vp-pays").innerHTML=VP_PAY.map(([,m,l],i)=>'<div class="'+(i===now?"now":"")+'"><span>'+esc(l==="vp_jacks"?c.title:T(l))+'</span><b>'+fmt(m*bet)+'</b></div>').join("");
  vpCards(delay); $("vp-bet-l").textContent=c.bet; $("vp-bet").textContent=fmt(bet);
  const lock=vpState==="dealt"||vpBusy; $("vp-minus").disabled=lock||bet<=5; $("vp-plus").disabled=lock||!VP_STEPS.some(v=>v>bet&&v<=S.chips);
  $("vp-action").textContent=vpState==="dealt"?c.draw:vpState==="done"?c.next:c.deal; $("vp-action").disabled=vpBusy;
  $("s-videopoker").classList.toggle("won",vpState==="done"&&now>=0);
}
const vpMeter=(t,v,cls)=>{ const m=$("vp-meter"); m.className="cab-meter"+(cls?" win":""); m.innerHTML='<span dir="auto">'+esc(t)+'</span>'+(v?'<b>'+fmt(v)+'</b>':""); };
function enterVideoPoker(){
  vpRun++; vpBusy=false; vpR=S.rounds.videopoker||null; vpState=vpR?"dealt":"ready"; if(vpR){ toast(lt("resume")); vpMeter(pt("holdT")); } else { if(vpBetOf()>S.chips) S.cardBets.videopoker=[...VP_STEPS].reverse().find(v=>v<=S.chips)||5; vpMeter(slt("luck")); }
  renderVideoPoker(); checkBroke();
}
function vpStep(d){ if(vpState==="dealt"||vpBusy) return; const b=vpBetOf(),v=d>0?VP_STEPS.find(x=>x>b&&x<=S.chips):[...VP_STEPS].reverse().find(x=>x<b); if(!v) return; S.cardBets.videopoker=v; save(); if(vpState==="done"){ vpState="ready"; vpR=null; vpMeter(slt("luck")); } sfxClack(); haptic(8); renderVideoPoker(); }
$("vp-minus").onclick=()=>vpStep(-1); $("vp-plus").onclick=()=>vpStep(1);
$("vp-hand").onclick=e=>{ const b=e.target.closest(".vp-c"); if(!b||vpState!=="dealt"||vpBusy) return; const i=[...b.parentNode.children].indexOf(b),k=vpR.held.indexOf(i); k>=0?vpR.held.splice(k,1):vpR.held.push(i); save(); sfxCard(); haptic(8); renderVideoPoker(); };
$("vp-action").onclick=()=>{
  if(vpBusy) return; const run=++vpRun,later=(ms,f)=>setTimeout(()=>{ if(run===vpRun) f(); },motionMs(ms,10));
  if(vpState!=="dealt"){
    const bet=vpBetOf(); if(S.chips<bet){ toast(T("t_toolow")); checkBroke(); return; }
    ac(); const dk=freshDeck(); vpR={g:"videopoker",bet,hand:[1,2,3,4,5].map(()=>dk.pop()),next:[1,2,3,4,5].map(()=>dk.pop()),held:[]}; S.rounds.videopoker=vpR; addChips(-bet); wager(bet); S.stats.hands++; save();
    vpState="dealt"; vpBusy=true; vpMeter(pt("holdT")); renderVideoPoker(motionMs(80,0)); for(let i=0;i<5;i++) later(80*i,sfxCard); later(620,()=>{ vpBusy=false; renderVideoPoker(); }); return;
  }
  const r=vpR; let n=0; r.hand=r.hand.map((c,i)=>r.held.includes(i)?c:r.next[n++]);
  const res=vpHandResult(r.hand),pay=r.bet*res.mult; delete S.rounds.videopoker;
  vpState="done"; vpBusy=true; if(pay) addChips(pay); recordOutcome("videoPoker",pay-r.bet); r.held=[]; renderVideoPoker(motionMs(80,0)); for(let i=0;i<n;i++) later(80*i,sfxCard);
  later(n?620:60,()=>{ vpBusy=false; renderVideoPoker();
    if(pay){ vpMeter(res.name,pay,1); countTo2($("vp-meter").querySelector("b"),pay,pay>=r.bet*9?1200:450); haptic(30); if(pay>=r.bet*9){ sfxBigWin(); coinRain(1.3); } else sfxWin(); } else { vpMeter(vpCopy().lose); sfxLose(); }
    refreshChips(); checkBroke(); });
};

/* ---- leaving during the showdown settles at once; everything else waits ---- */
const goCards=go;
go=function(name){
  if(CARD_IDS.includes(current)&&name!==current){ if(cdR&&cdPhase==="play"&&cdR.stage==="show") cdEnd(true); cdRun++; const f=document.querySelector(".coinfx"); if(f) f.remove(); }
  if(current==="videopoker"&&name!==current) vpRun++;
  goCards(name); document.body.classList.toggle("in-cards",CARD_IDS.includes(current)||current==="videopoker");
};
const applyLangCards=applyLang;
applyLang=function(){ const r=applyLangCards.apply(this,arguments); if(CARD_IDS.includes(current)){ cdPaint(); cdLabels(); $("cd-name").textContent=lt(CG_.dealer); } if(current==="videopoker") renderVideoPoker(); return r; };
const makeGameCardCards=makeGameCard;
makeGameCard=function(game){ const c=makeGameCardCards(game); if(SAVED_HANDS.includes(game.id)||game.id==="poker3d"){ c.classList.add("mach"); c.querySelector(".em").innerHTML='<img alt="" src="img/th_'+game.id+'.webp">'; } return c; };

/* ---- "out of chips" waits until the open round is really over ---- */
checkBroke=function(){ setTimeout(()=>{ if(S.chips<5&&current!=="home"&&!S.bjRound&&!S.rounds[current]&&!S.pending[current]&&!slBusy&&!cdBusy&&!vpBusy) showBroke(); },350); };
const recordCards=recordOutcome;
recordOutcome=function(g,p){ recordCards(g,p); checkBroke(); };
