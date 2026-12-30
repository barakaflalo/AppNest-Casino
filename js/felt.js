"use strict";
/* =========================================================================
   AppNest Casino 3.3 — baccarat, dragon tiger, casino war, sic bo,
   chuck-a-luck and craps on one live table with real chips and thrown dice.
   Rules and payouts are those of 3.2. The result is fixed when the round
   starts: closing the page never loses a win and never undoes a loss.
   ========================================================================= */
const FT={
 he:{won:"זכית +{a}",lost:"הפסדת {a}",even:"ההימור חזר אליך",half:"תיקו מחזיר חצי הימור",pw:"השחקן ניצח",bw:"הבנקאי ניצח",dw:"הדרקון ניצח",tw:"הטייגר ניצח",tie:"תיקו!",nat:"נטורל!",you:"אתה",dealer:"דילר",place:"הנח ז'יטונים על ההימור שלך",pass:"קו המעבר",pass2:"PASS LINE",sum:"סה\"כ {n}",small:"קטן",big:"גדול",triple:"שלישייה",trip:"שלישייה! {n}",roll:"גלגל",again:"גלגל שוב",bet:"ההימור שלך: {a}",come:"7 או 11 מנצחים · 2, 3, 12 מפסידים",hit:"צריך {n} לפני 7",set:"הנקודה היא {n}",miss:"יצא {n} · ממשיכים",seven:"יצא 7",craps:"קראפס {n}",natural:"{n} בפתיחה!",point:"פגעת בנקודה!",match:"{n} התאמות",one:"התאמה אחת",none:"אין התאמות",war:"מלחמה!",
  hi:["ברוכים הבאים!","בהצלחה","איפה מהמרים היום?"],go:["אין יותר הימורים"],good:["יפה מאוד!","כל הכבוד!"],wow:["איזו פגיעה!","וואו!"],bad:["לא הפעם","סיבוב הבא שלך"],push:["ההימור חוזר אליך"],turn:["מה תרצה לעשות?"],pt:["הנקודה נקבעה","ממשיכים לגלגל"]},
 en:{won:"You win +{a}",lost:"You lose {a}",even:"Your bet is returned",half:"A tie returns half the bet",pw:"Player wins",bw:"Banker wins",dw:"Dragon wins",tw:"Tiger wins",tie:"Tie!",nat:"Natural!",you:"You",dealer:"Dealer",place:"Place chips on your bet",pass:"Pass Line",pass2:"PASS LINE",sum:"Total {n}",small:"Small",big:"Big",triple:"Triple",trip:"Triple! {n}",roll:"Roll",again:"Roll again",bet:"Your bet: {a}",come:"7 or 11 wins · 2, 3, 12 loses",hit:"Roll {n} before a 7",set:"The point is {n}",miss:"Rolled {n} · keep going",seven:"Seven out",craps:"Craps {n}",natural:"{n} on the come-out!",point:"You hit the point!",match:"{n} matches",one:"One match",none:"No matches",war:"War!",
  hi:["Welcome!","Good luck","Where will it be today?"],go:["No more bets"],good:["Very nice!","Well done!"],wow:["What a hit!","Wow!"],bad:["Not this time","Next one is yours"],push:["Your bet comes back"],turn:["What will it be?"],pt:["The point is set","Keep rolling"]},
 ru:{won:"Вы выиграли +{a}",lost:"Проигрыш {a}",even:"Ставка возвращена",half:"Ничья возвращает половину",pw:"Игрок победил",bw:"Банкир победил",dw:"Дракон победил",tw:"Тигр победил",tie:"Ничья!",nat:"Натурал!",you:"Вы",dealer:"Дилер",place:"Поставьте фишки",pass:"Пас-лайн",pass2:"PASS LINE",sum:"Сумма {n}",small:"Малое",big:"Большое",triple:"Тройка",trip:"Тройка! {n}",roll:"Бросок",again:"Ещё бросок",bet:"Ставка: {a}",come:"7 или 11 выигрывают · 2, 3, 12 проигрывают",hit:"Нужно {n} до семёрки",set:"Пойнт: {n}",miss:"Выпало {n} · дальше",seven:"Выпало 7",craps:"Крэпс {n}",natural:"{n} на первом броске!",point:"Пойнт выбит!",match:"Совпадений: {n}",one:"Одно совпадение",none:"Нет совпадений",war:"Война!",
  hi:["Добро пожаловать!","Удачи"],go:["Ставок больше нет"],good:["Отлично!"],wow:["Вот это да!"],bad:["Не в этот раз"],push:["Ставка возвращается"],turn:["Ваше решение?"],pt:["Пойнт определён","Бросаем дальше"]},
 es:{won:"Ganas +{a}",lost:"Pierdes {a}",even:"Tu apuesta vuelve",half:"El empate devuelve la mitad",pw:"Gana el jugador",bw:"Gana la banca",dw:"Gana el dragón",tw:"Gana el tigre",tie:"¡Empate!",nat:"¡Natural!",you:"Tú",dealer:"Crupier",place:"Pon fichas en tu apuesta",pass:"Línea de pase",pass2:"PASS LINE",sum:"Total {n}",small:"Pequeño",big:"Grande",triple:"Triple",trip:"¡Triple! {n}",roll:"Lanzar",again:"Lanzar otra vez",bet:"Tu apuesta: {a}",come:"7 u 11 ganan · 2, 3, 12 pierden",hit:"Saca {n} antes que un 7",set:"El punto es {n}",miss:"Salió {n} · seguimos",seven:"Salió 7",craps:"Craps {n}",natural:"¡{n} de salida!",point:"¡Acertaste el punto!",match:"{n} aciertos",one:"Un acierto",none:"Sin aciertos",war:"¡Guerra!",
  hi:["¡Bienvenido!","¡Suerte!"],go:["No va más"],good:["¡Muy bien!"],wow:["¡Qué acierto!"],bad:["Esta vez no"],push:["Tu apuesta vuelve"],turn:["¿Qué hacemos?"],pt:["Punto fijado","Seguimos"]},
 ar:{won:"ربحت +{a}",lost:"خسرت {a}",even:"عاد رهانك",half:"التعادل يعيد نصف الرهان",pw:"فاز اللاعب",bw:"فاز المصرفي",dw:"فاز التنين",tw:"فاز النمر",tie:"تعادل!",nat:"ناتشورال!",you:"أنت",dealer:"الموزّع",place:"ضع رقائقك على الرهان",pass:"خط المرور",pass2:"PASS LINE",sum:"المجموع {n}",small:"صغير",big:"كبير",triple:"ثلاثية",trip:"ثلاثية! {n}",roll:"ارمِ",again:"ارمِ مجددًا",bet:"رهانك: {a}",come:"٧ أو ١١ يفوزان · ٢ و٣ و١٢ خسارة",hit:"تحتاج {n} قبل ٧",set:"النقطة هي {n}",miss:"خرج {n} · نتابع",seven:"خرج ٧",craps:"كرابس {n}",natural:"{n} من البداية!",point:"أصبت النقطة!",match:"{n} تطابقات",one:"تطابق واحد",none:"لا تطابق",war:"حرب!",
  hi:["أهلًا بك!","حظًا سعيدًا"],go:["لا مزيد من الرهانات"],good:["رائع!"],wow:["إصابة رائعة!"],bad:["ليس هذه المرة"],push:["يعود رهانك إليك"],turn:["ماذا نفعل؟"],pt:["تحددت النقطة","نتابع الرمي"]}
};
const ft=(k,v)=>{ let s=(FT[S.lang]||FT.en)[k]||FT.en[k]; if(v) for(const x in v) s=s.split("{"+x+"}").join(v[x]); return s; };
for(const l in FT) if(LT[l]) LT[l].ft=FT[l];
const warCopy=()=>WAR_I18N[S.lang]||WAR_I18N.en, chuckCopy=()=>CHUCK_I18N[S.lang]||CHUCK_I18N.en;

/* ---- pure rules ---- */
const bacVal=c=>c.r===0?1:c.r>=9?0:c.r+1, bacTotal=h=>h.reduce((a,c)=>a+bacVal(c),0)%10;
function bacDeal(dk){
  const p=[dk.pop(),dk.pop()],b=[dk.pop(),dk.pop()]; let pt=bacTotal(p),bt=bacTotal(b),third=null;
  if(pt<8&&bt<8){
    if(pt<=5){ third=dk.pop(); p.push(third); }
    const t=third&&bacVal(third);
    if(third===null?bt<=5:bt<=2||(bt===3&&t!==8)||(bt===4&&t>=2&&t<=7)||(bt===5&&t>=4&&t<=7)||(bt===6&&(t===6||t===7))) b.push(dk.pop());
  }
  return {a:p,b};
}
const warVal=c=>c.r===0?13:c.r, d6=()=>1+randomInt(6), rollSum=d=>d.reduce((a,b)=>a+b,0);
/* stake -> what comes back (stake included) */
const ftPay={
 baccarat(z,w,n){ return w===z?(z==="banker"?Math.floor(n*1.95):z==="tie"?n*9:n*2):w==="tie"?n:0; },
 dragon(z,w,n){ return w===z?(z==="tie"?n*12:n*2):w==="tie"?Math.floor(n/2):0; },
 sicbo(z,d,n){ const t=rollSum(d),tr=d[0]===d[1]&&d[1]===d[2]; return z==="triple"?(tr?n*31:0):!tr&&(z==="small"?t<=10:t>=11)?n*2:0; },
 chuck(z,d,n){ const m=d.filter(x=>x===+z).length; return m?n*(m+1):0; }
};
const ftSum=()=>Object.values(ftBets()).reduce((a,b)=>a+b,0);
const TG={
 baccarat:{dealer:"noa",stat:"baccarat",cards:1,zones:[["player",()=>T("bac_player"),"1 : 1"],["tie",()=>T("bac_tie"),"8 : 1"],["banker",()=>T("bac_banker"),"0.95 : 1"]],title:()=>T("baccarat"),
  start(b){ const r=bacDeal(freshDeck()),p=bacTotal(r.a),q=bacTotal(r.b); r.win=p>q?"player":q>p?"banker":"tie"; r.hit=[r.win]; r.pay=ftTotal(b,z=>ftPay.baccarat(z,r.win,b[z])); r.msg=ft({player:"pw",banker:"bw",tie:"tie"}[r.win]); return r; },
  sides:()=>[T("bac_player"),T("bac_banker")],score:h=>bacTotal(h)},
 dragon:{dealer:"lin",stat:"dragonTiger",cards:1,zones:[["dragon",()=>T("dt_dragon"),"1 : 1","sym_dragon"],["tie",()=>T("dt_tie"),"11 : 1"],["tiger",()=>T("dt_tiger"),"1 : 1","sym_tiger"]],title:()=>T("dragon"),
  start(b){ const dk=freshDeck(),r={a:[dk.pop()],b:[dk.pop()]},x=r.a[0].r,y=r.b[0].r; r.win=x>y?"dragon":y>x?"tiger":"tie"; r.hit=[r.win]; r.pay=ftTotal(b,z=>ftPay.dragon(z,r.win,b[z])); r.msg=ft({dragon:"dw",tiger:"tw",tie:"tie"}[r.win]); r.half=r.win==="tie"&&!b.tie; return r; },
  sides:()=>[T("dt_dragon"),T("dt_tiger")]},
 war:{dealer:"victor",stat:"casinoWar",cards:1,zones:[["war",()=>ft("place"),""]],title:()=>warCopy().name,hint:()=>warCopy().rule,
  start(b){ const dk=freshDeck(),r={a:[dk.pop()],b:[dk.pop()],bet:b.war},x=warVal(r.a[0]),y=warVal(r.b[0]);
    if(x===y){ for(let i=0;i<3;i++) dk.pop(); r.next=[dk.pop(),dk.pop()]; r.tie=true; r.pay=0; return r; }
    r.pay=x>y?b.war*2:0; r.hit=x>y?["war"]:[]; r.msg=x>y?warCopy().win.replace(/[!¡]?\s*[·]?\s*\+\{a\}/,"!"):warCopy().lose; return r; },
  sides:()=>[ft("you"),ft("dealer")]},
 sicbo:{dealer:"maya",stat:"sicbo",dice:3,sheet:"ivory",zones:[["small",()=>ft("small"),"4–10 · 1 : 1"],["triple",()=>ft("triple"),"30 : 1"],["big",()=>ft("big"),"11–17 · 1 : 1"]],title:()=>T("sicbo"),
  start(b){ const d=[d6(),d6(),d6()],r={d,t:rollSum(d)},tr=d[0]===d[1]&&d[1]===d[2]; r.hit=[tr?"triple":r.t<=10?"small":"big"]; r.pay=ftTotal(b,z=>ftPay.sicbo(z,d,b[z])); r.msg=tr?ft("trip",{n:r.t}):ft("sum",{n:r.t})+" · "+ft(r.hit[0]); return r; }},
 chuck:{dealer:"noa",stat:"chuckALuck",dice:3,sheet:"red",zones:[1,2,3,4,5,6].map(n=>[String(n),()=>"","",n]),title:()=>chuckCopy().name,hint:()=>chuckCopy().note,
  start(b){ const d=[d6(),d6(),d6()],r={d}; r.hit=[...new Set(d.map(String))]; r.pay=ftTotal(b,z=>ftPay.chuck(z,d,b[z])); const m=Object.keys(b).reduce((a,z)=>a+(b[z]?d.filter(x=>x===+z).length:0),0); r.msg=m>1?ft("match",{n:m}):ft(m?"one":"none"); return r; }},
 craps:{dealer:"adam",stat:"craps",dice:2,sheet:"red",zones:[["pass",()=>ft("pass"),"1 : 1"]],title:()=>T("craps"),hint:()=>ftPoint?ft("hit",{n:ftPoint}):ft("come"),
  start(b,point){ const d=[d6(),d6()],t=rollSum(d),r={d,t,pay:0,hit:[]}; 
    if(!point){ if(t===7||t===11){ r.pay=b.pass*2; r.msg=ft("natural",{n:t}); } else if(t===2||t===3||t===12) r.msg=ft("craps",{n:t}); else { r.point=t; r.msg=ft("set",{n:t}); } }
    else if(t===point){ r.pay=b.pass*2; r.msg=ft("point"); } else if(t===7) r.msg=ft("seven"); else { r.point=point; r.msg=ft("miss",{n:t}); }
    if(r.pay) r.hit=["pass"]; return r; }}
};
const FELT_IDS=Object.keys(TG), ftTotal=(b,f)=>Object.keys(b).reduce((a,z)=>a+(b[z]?f(z):0),0);

/* ---- state ---- */
let ftG=null,ftPhase="bet",ftR=null,ftBusy=false,ftRun=0,ftOrder=[],ftChip=100,ftPoint=0,ftStake=0,ftFast=false; const ftHist={};
const FT_CHIPS=[10,25,100,500,1000];
function ftBets(){ return S.tabBets[current]||(S.tabBets[current]={}); }
const ftTimers=new Set();
const ftWait=(ms,fn)=>{ const id=ftRun,o={}; o.go=()=>{ clearTimeout(o.t); ftTimers.delete(o); if(id===ftRun) fn(); }; o.t=setTimeout(o.go,ftFast?15:motionMs(ms,12)); ftTimers.add(o); };

function ftCards(id,hand,delay){ const el=$(id); cdHand(el,hand,()=>false,delay?i=>delay(i):null); }
function ftScore(show){ const s=ftR&&ftR.a&&show; const n=ftG.cards?ftG.sides():["",""]; ["a","b"].forEach((k,i)=>{ $("ft-n"+k).innerHTML=esc(n[i])+(s&&ftG.score&&ftR.shown?'<b>'+ftG.score(ftR.shown[k])+'</b>':""); }); }
function ftPaint(){
  if(!FELT_IDS.includes(current)) return; const G=ftG,b=ftBets(),sec=$("s-felt"),lock=ftBusy||ftPoint>0||ftPhase==="tie",sum=ftSum();
  sec.dataset.g=current; sec.dataset.phase=ftPhase; $("ft-title").textContent=G.title();
  $("ft-zones").innerHTML=G.zones.map(([k,name,odds,art])=>{ const n=b[k]||0,won=ftPhase==="done"&&ftR&&ftR.hit&&ftR.hit.includes(k);
    return '<button class="fz z-'+k+(won?" won":ftPhase==="done"&&n?" lost":"")+(n?" has":"")+'" data-z="'+k+'"'+(lock?" disabled":"")+' aria-label="'+esc((typeof art==="number"?String(art):name())+" "+odds+" "+(n?fmt(n):""))+'">'+
      (typeof art==="number"?'<i class="dface '+G.sheet+'" style="'+faceAt(art-1)+'"></i>':art?'<img alt="" src="img/'+art+'.webp">':"")+(name()?'<span dir="auto">'+esc(name())+'</span>':"")+(odds?'<small dir="ltr">'+odds+'</small>':"")+
      (n?'<div class="fchips">'+stackHTML(n,4)+'<b>'+fmt(n)+'</b></div>':"")+'</button>'; }).join("");
  const war2=current==="war"&&ftPhase==="tie"; $("ft-betdock").classList.toggle("hidden",war2); $("ft-play").classList.toggle("hidden",!war2);
  $("ft-hint").textContent=war2?warCopy().tie:ftBusy?"":(current==="craps"&&ftPoint?G.hint():sum?ft("bet",{a:fmt(sum)}):G.hint?G.hint():ft("place"));
  buildTray($("ft-tray"),FT_CHIPS,ftChip,(v)=>{ ftChip=v; blip(720,.03); ftPaint(); if(ftG.zones.length===1&&!ftBusy&&!ftPoint) ftAdd(ftG.zones[0][0]); }); if(lock) $("ft-tray").querySelectorAll("button").forEach(x=>x.disabled=true);
  $("ft-clear").textContent=lt("clear"); $("ft-undo").textContent=lt("undo"); $("ft-x2").textContent=lt("x2");
  $("ft-go").textContent=ftBusy&&!ftFast?lt("skip"):G.dice?(ftPoint?ft("again"):ft("roll")):lt("deal");
  $("ft-clear").disabled=lock||!sum; $("ft-undo").disabled=lock||!ftOrder.length; $("ft-x2").disabled=lock||!sum||sum*2>S.chips; $("ft-go").disabled=!ftBusy&&!sum;
  if(war2) $("ft-play").innerHTML='<div class="brow_"><button class="lbtn stop" data-w="0">'+esc(warCopy().surrender)+'</button><button class="lbtn go" data-w="1"'+(S.chips<ftStake?" disabled":"")+'>'+esc(warCopy().war)+'<small>'+fmt(ftStake)+'</small></button></div>';
  $("ft-points").innerHTML=current==="craps"?[4,5,6,8,9,10].map(n=>'<div class="'+(n===ftPoint?"on":"")+'">'+n+'</div>').join(""):"";
  const h=ftHist[current]||[]; $("ft-hist").innerHTML=h.slice(-9).map(x=>'<i class="h-'+x[0]+'">'+esc(x[1])+'</i>').join("");
}
function ftClean(){ ftR=null; ["ft-a","ft-b","ft-dice"].forEach(i=>$(i).innerHTML=""); $("ft-res").className="lv-result"; $("ft-res").textContent=""; ftScore(false); if(ftG.dice&&FELT_IDS.includes(current)) ftIdleDice(); }
function ftFresh(){ if(ftPhase!=="done") return; ftRun++; ftPhase="bet"; ftClean(); }

/* ---- betting ---- */
function ftAdd(z,el){
  if(ftBusy||ftPoint||ftPhase==="tie") return; const v=ftChip; if(ftSum()+v>S.chips){ toast(T("t_toolow")); return; }
  ftFresh(); const b=ftBets(); b[z]=(b[z]||0)+v; ftOrder.push([z,v]); save(); sfxClack(); haptic(8);
  const from=$("ft-tray").querySelector('[data-v="'+v+'"]'); ftPaint(); flyChip(v,from,$("ft-zones").querySelector('[data-z="'+z+'"]'));
}
$("ft-zones").onclick=e=>{ const b=e.target.closest("[data-z]"); if(b&&!b.disabled) ftAdd(b.dataset.z); };
$("ft-undo").onclick=()=>{ const o=ftOrder.pop(); if(!o) return; ftFresh(); const b=ftBets(); b[o[0]]=Math.max(0,(b[o[0]]||0)-o[1]); if(!b[o[0]]) delete b[o[0]]; save(); sfxClack(); ftPaint(); };
$("ft-clear").onclick=()=>{ ftFresh(); S.tabBets[current]={}; ftOrder=[]; save(); blip(500,.04); ftPaint(); };
$("ft-x2").onclick=()=>{ const s=ftSum(); if(!s||s*2>S.chips) return; ftFresh(); const b=ftBets(); for(const z in b){ ftOrder.push([z,b[z]]); b[z]*=2; } save(); sfxClack(); haptic(8); ftPaint(); };

/* ---- dice ---- */
const DSPOT={3:[[30,20],[50,33],[70,18]],2:[[38,21],[62,28]]};
const faceAt=f=>"--fx:"+(f%6)+";--fy:"+Math.floor(f/6), setFace=(e,f)=>{ e.style.setProperty("--fx",f%6); e.style.setProperty("--fy",Math.floor(f/6)); };
const dieHTML=(sheet,f,x,y,a)=>'<div class="die3" style="left:'+x+'%;top:'+y+'%"><i class="dface '+sheet+'" style="'+faceAt(f)+';--a:'+a+'deg"></i></div>';
function ftIdleDice(){ const G=ftG,last=G.last||(G.dice===3?[6,3,5]:[4,3]); $("ft-dice").innerHTML=last.map((n,i)=>dieHTML(G.sheet,n-1,...DSPOT[G.dice][i],[-8,14,3][i])).join(""); }
function ftThrow(d,done){
  const G=ftG,box=$("ft-dice"),run=ftRun; G.last=d; box.innerHTML=d.map((n,i)=>dieHTML(G.sheet,6+i*4,...DSPOT[G.dice][i],0)).join(""); let left=d.length;
  if(prefersReducedMotion()||ftFast){ ftIdleDice(); ftWait(20,done); return; }
  [...box.children].forEach((el,i)=>{ const f=el.firstChild,D=880+i*150,w=box.clientWidth; let k=i*3; const spin=setInterval(()=>{ k++; setFace(f,6+k%12); },46);
    const jx=(i-(d.length-1)/2)*w*.08;
    f.animate([{transform:"translateY(0) scale(1.35)"},{transform:"translateY(-46px) scale(1.5)",offset:.22,easing:"ease-in"},{transform:"translateY(0) scale(1)",offset:.46,easing:"ease-out"},{transform:"translateY(-20px) scale(1.1)",offset:.6,easing:"ease-in"},{transform:"translateY(0) scale(1)",offset:.76,easing:"ease-out"},{transform:"translateY(-6px)",offset:.86},{transform:"none"}],{duration:D});
    const a=el.animate([{transform:"translate("+(w*.32+jx)+"px,"+w*.62+"px)"},{transform:"translate("+(-w*.05+jx)+"px,"+(-w*.04)+"px)",offset:.55,easing:"ease-out"},{transform:"none"}],{duration:D,easing:"cubic-bezier(.25,.6,.4,1)"});
    [.46,.76].forEach(p=>setTimeout(()=>{ if(run===ftRun&&!ftFast){ tone(1500-p*700,.03,"square",.05); tone(240,.05,"triangle",.09); haptic(6); } },D*p));
    a.onfinish=()=>{ clearInterval(spin); setFace(f,d[i]-1); f.style.setProperty("--a",[-8,14,3][i]+"deg"); if(run!==ftRun) return; if(--left===0) ftWait(260,done); };
    a.oncancel=()=>clearInterval(spin); el._a=a; });
}

/* ---- a round ---- */
$("ft-go").onclick=()=>{ if(ftBusy){ ftHurry(); return; } ftStart(); };
function ftHurry(){ if(ftFast) return; ftFast=true; [...$("ft-dice").children].forEach(e=>{ if(e._a) e._a.finish(); }); [...ftTimers].forEach(o=>o.go()); }
document.querySelector("#s-felt .lv-stage").addEventListener("click",e=>{ if(ftBusy&&!e.target.closest("button")) ftHurry(); });
function ftStart(){
  const G=ftG,b=ftBets(),rolling=ftPoint>0,sum=ftSum(); if(!sum||ftPhase==="tie") return;
  if(!rolling&&S.chips<sum){ toast(T("t_toolow")); checkBroke(); return; }
  ac(); ftRun++; ftFast=false; const keep=ftPhase==="done"||ftPhase==="point"; ftBusy=true; ftOrder=[]; if(keep||!G.dice) ftClean(); $("ft-res").className="lv-result"; $("ft-bubble").classList.remove("on"); mood($("ft-dlr"),"idle");
  if(!rolling){ ftStake=sum; addChips(-sum); G.dice?S.stats.spins++:S.stats.hands++; wager(sum); }
  const r=ftR=G.start(b,ftPoint); delete S.rounds[current];
  if(r.point) S.rounds.craps={bet:b.pass,point:r.point}; else if(r.tie) S.rounds.war={bet:r.bet,a:r.a[0],b:r.b[0],next:r.next}; 
  delete S.pending[current]; S.pendingSpin=false; if(r.pay){ S.pending[current]=r.pay; S.pendingSpin=true; } save();
  ftPhase="play"; ftPaint(); say("ft-bubble","ft","go",900); haptic(14);
  if(G.dice) ftThrow(r.d,ftDone); else ftDealCards(r,ftDone);
}
function ftDealCards(r,done){
  const n=Math.max(r.a.length,r.b.length); r.shown={a:[],b:[]}; let t=60; const step=(k,i,ms)=>{ ftWait(t,()=>{ r.shown[k].push(r[k][i]); ftCards("ft-"+k,r.shown[k]); sfxCard(); haptic(6); ftScore(true); }); t+=ms; };
  if(current==="baccarat"){ step("a",0,330); step("b",0,330); step("a",1,330); step("b",1,r.a.length+r.b.length>4?760:300); if(r.a[2]) step("a",2,r.b[2]?760:300); if(r.b[2]) step("b",2,300); }
  else { step("a",0,620); step("b",0,300); }
  ftWait(t+260,done);
}
function ftDone(){
  const r=ftR,G=ftG; if(!r) return; if(G.dice) ftIdleDice(); else { ftRun++; if(r.shown){ r.shown={a:r.a,b:r.b}; ftCards("ft-a",r.a); ftCards("ft-b",r.b); ftScore(true); } }
  ftBusy=false; ftFast=false;
  if(r.point){ const first=!ftPoint; ftPoint=r.point; ftPhase="point"; ftShow(r.msg,"",""); if(first) say("ft-bubble","ft","pt"); sfxChip(); ftPush("n",rollSum(r.d)); ftPaint(); return; }
  if(r.tie){ ftPhase="tie"; ftShow(ft("tie"),"","push"); say("ft-bubble","ft","turn"); sfxChip(); ftPaint(); return; }
  ftSettle(r);
}
function ftPush(k,t){ (ftHist[current]=ftHist[current]||[]).push([k,String(t)]); }
function ftShow(msg,sub,cls){ const e=$("ft-res"); e.className="lv-result show "+cls; e.innerHTML='<span dir="auto">'+esc(msg)+'</span>'+(sub?'<small dir="auto">'+esc(sub)+'</small>':""); }
function ftSettle(r,quiet){
  const G=ftG,before=S.chips,profit=r.pay-ftStake; delete S.pending[current]; delete S.rounds[current]; S.pendingSpin=false;
  if(r.pay) addChips(r.pay); recordOutcome(G.stat,profit); if(r.pay&&!quiet) countTo($("felt-bal"),before,S.chips); ftPoint=0; ftPhase="done"; save();
  if(G.cards&&current!=="war") ftPush(r.win==="tie"?"t":r.win===G.zones[0][0]?"a":"b",current==="baccarat"?bacTotal(r.win==="banker"?r.b:r.a):["A",2,3,4,5,6,7,8,9,10,"J","Q","K"][(r.win==="tiger"?r.b:r.a)[0].r]);
  else if(current==="war") ftPush(profit>0?"w":"l",profit>0?"✓":"✕"); else if(current==="chuck") ftPush("n",r.d.join("")); else ftPush(current==="craps"?(profit>0?"w":"l"):r.hit[0]==="triple"?"t":r.hit[0]==="small"?"a":"b",r.t);
  const big=profit>=ftStake*3&&profit>0,cls=profit>0?"win":profit===0?"push":"lose";
  ftShow(r.msg,profit>0?ft("won",{a:fmt(profit)}):profit===0?ft("even"):r.half?ft("half"):ft("lost",{a:fmt(-profit)}),cls+(big?" nat":""));
  if(S.chips<ftSum()){ S.tabBets[current]={}; }
  ftPaint(); if(quiet) return;
  mood($("ft-dlr"),profit>0?(big?"wow":"happy"):"idle",2600); say("ft-bubble","ft",profit>0?(big?"wow":"good"):profit===0?"push":"bad");
  if(profit>0){ big?sfxBigWin():sfxWin(); haptic(big?[40,50,90]:30); if(big) coinRain(1.2); chipStack(r.pay).slice(0,4).forEach((v,i)=>flyChip(v,$("ft-img"),$("felt-bal"),i*80)); } else profit===0?sfxChip():sfxLose();
  checkBroke();
}
/* casino war: give up half, or match the bet and turn one more card each */
$("ft-play").onclick=e=>{ const b=e.target.closest("[data-w]"); if(!b||b.disabled||ftPhase!=="tie"||ftBusy) return; const r=ftR,c=warCopy(); r.tie=false;
  if(b.dataset.w==="0"){ r.pay=Math.floor(r.bet/2); r.msg=T("pk_fold_msg"); r.hit=[]; ftSettle(r); return; }
  if(S.chips<r.bet){ r.tie=true; toast(T("t_toolow")); return; }
  ftRun++; ftBusy=true; ftFast=false; addChips(-r.bet); wager(r.bet); ftStake=r.bet*2; const [p,d]=r.next,x=warVal(p),y=warVal(d); r.pay=x>=y?r.bet*3:0; r.hit=x>=y?["war"]:[]; r.msg=(x===y?c.secondtie:x>y?c.warwin:c.warlose).replace(/\s*[·]?\s*\+\{a\}/,"");
  delete S.rounds.war; delete S.pending.war; S.pendingSpin=false; if(r.pay){ S.pending.war=r.pay; S.pendingSpin=true; } save(); $("ft-res").className="lv-result"; ftPhase="play"; ftPaint(); toast(ft("war"));
  r.a=[r.a[0],p]; r.b=[r.b[0],d]; r.shown={a:[r.a[0]],b:[r.b[0]]}; ftWait(420,()=>{ r.shown.a=r.a; ftCards("ft-a",r.a); sfxCard(); }); ftWait(1080,()=>{ r.shown.b=r.b; ftCards("ft-b",r.b); sfxCard(); }); ftWait(1640,ftDone);
};

function enterFelt(){
  ftG=TG[current]; ftRun++; ftBusy=false; ftFast=false; ftOrder=[]; ftPoint=0; ftPhase="bet"; ftClean();
  $("ft-img").src="img/pt_"+current+".webp"; mountDealer($("ft-dlr"),ftG.dealer); $("ft-name").textContent=lt(ftG.dealer); $("ft-bubble").classList.remove("on");
  const r=S.rounds[current];
  if(r&&current==="craps"){ S.tabBets.craps={pass:r.bet}; ftStake=r.bet; ftPoint=r.point; ftPhase="point"; toast(lt("resume")); }
  else if(r&&current==="war"){ S.tabBets.war={war:r.bet}; ftStake=r.bet; ftR={a:[r.a],b:[r.b],bet:r.bet,next:r.next,tie:true}; ftPhase="tie"; ftCards("ft-a",ftR.a); ftCards("ft-b",ftR.b); ftShow(ft("tie"),"","push"); toast(lt("resume")); }
  else { if(ftSum()>S.chips) S.tabBets[current]={}; ftWait(450,()=>say("ft-bubble","ft","hi")); }
  ftScore(false); ftPaint(); checkBroke();
}
/* leaving in the middle: the result that was already drawn is paid at once */
const goFelt=go;
go=function(name){
  if(FELT_IDS.includes(current)&&name!==current){
    if(ftBusy&&ftR){ ftRun++; ftBusy=false; if(ftR.point) ftPoint=ftR.point; else if(!ftR.tie) ftSettle(ftR,true); }
    ftRun++; [...ftTimers].forEach(o=>clearTimeout(o.t)); ftTimers.clear(); const f=document.querySelector(".coinfx"); if(f) f.remove();
  }
  goFelt(name); document.body.classList.toggle("in-felt",FELT_IDS.includes(current));
};
const applyLangFelt=applyLang;
applyLang=function(){ const r=applyLangFelt.apply(this,arguments); if(FELT_IDS.includes(current)&&!ftBusy){ ftPaint(); ftScore(!!ftR); $("ft-name").textContent=lt(ftG.dealer); } return r; };
const makeGameCardFelt=makeGameCard;
makeGameCard=function(game){ const c=makeGameCardFelt(game); if(FELT_IDS.includes(game.id)||game.id==="bj"||game.id==="roul"){ c.classList.add("mach"); c.querySelector(".em").innerHTML='<img alt="" src="img/th_'+game.id+'.webp">'; } return c; };
const checkBrokeFelt=checkBroke;
checkBroke=function(){ if(ftBusy||ftPhase==="point"||ftPhase==="tie") { if(FELT_IDS.includes(current)) return; } checkBrokeFelt(); };
