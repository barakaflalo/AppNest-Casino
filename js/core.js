"use strict";
/* =========================================================================
   AppNest Casino 3.0 — shared core: phone back button, interrupted rounds,
   evening mode, dealers, chips, celebration. Loaded after the main block.
   ========================================================================= */
const LT = {
 he:{exit:"לחץ שוב כדי לצאת",finish:"סיים קודם את היד",refund:"הסיבוב נקטע — {a} ז'יטונים חזרו אליך",resume:"היד שלך חיכתה לך",keep:"צריך להשאיר ז'יטונים להמשך היד",talk:"דילר מדבר",haptic:"רטט",clear:"נקה",x2:"כפול",again:"אותו הימור",undo:"בטל",deal:"חלק",place:"הנח ז'יטונים",yourbet:"ההימור שלך",skip:"הקש לדילוג",
  noa:"נועה",victor:"ויקטור",nums:"מספרים אחרונים",
  bj:{hi:["ברוך הבא לשולחן!","שמחה לראות אותך","מניחים הימור ומתחילים"],good:["יפה מאוד!","כל הכבוד, זכית","היד שלך!"],nat:["בלאק ג'ק! איזו יד!","וואו, 21 ישר מהחלוקה!"],bad:["הפעם הבית לקח","לא נורא, יד הבאה","קורה לכולם"],bust:["אוי, יותר מדי","עברת 21"],dbust:["עברתי 21. זכית!","שברתי, היד שלך"],push:["תיקו, הכסף חוזר","יצאנו שווים"],turn:["מה עושים?","קלף או לעצור?"],s21:["עשרים ואחת!"],me:["עכשיו תורי"]},
  ro:{hi:["נא להמר, בבקשה","הגלגל מחכה לך","איפה המזל היום?"],go:["אין יותר הימורים","הכדור בדרך…"],good:["מזל טוב!","פגעת!"],big:["פגיעה ענקית!","מה זה היה?!"],bad:["לא הפעם","הגלגל עוד יסתובב"]}},
 en:{exit:"Press back again to exit",finish:"Finish this hand first",refund:"Round interrupted — {a} chips returned",resume:"Your hand was waiting for you",keep:"Keep some chips to finish the hand",talk:"Dealer talks",haptic:"Vibration",clear:"Clear",x2:"Double",again:"Same bet",undo:"Undo",deal:"Deal",place:"Place your chips",yourbet:"Your bet",skip:"Tap to skip",
  noa:"Noa",victor:"Victor",nums:"Last numbers",
  bj:{hi:["Welcome to the table!","Good to see you","Place a bet and we begin"],good:["Very nice!","Well played","Your hand!"],nat:["Blackjack! What a hand!","21 right off the deal!"],bad:["House takes this one","Next hand is yours","It happens"],bust:["Too many","Over 21"],dbust:["I went over. You win!","I busted, your hand"],push:["Push, bet returned","We're even"],turn:["What will it be?","Hit or stand?"],s21:["Twenty-one!"],me:["My turn"]},
  ro:{hi:["Place your bets, please","The wheel is waiting","Feeling lucky?"],go:["No more bets","Here it goes…"],good:["Congratulations!","You hit it!"],big:["A huge hit!","What was that?!"],bad:["Not this time","The wheel will turn"]}},
 ru:{exit:"Нажмите ещё раз для выхода",finish:"Сначала закончите раздачу",refund:"Раунд прерван — {a} фишек возвращено",resume:"Ваша раздача ждала вас",keep:"Оставьте фишки, чтобы доиграть",talk:"Реплики дилера",haptic:"Вибрация",clear:"Сброс",x2:"Удвоить",again:"Та же ставка",undo:"Отмена",deal:"Раздать",place:"Сделайте ставку",yourbet:"Ваша ставка",skip:"Нажмите, чтобы пропустить",
  noa:"Ноа",victor:"Виктор",nums:"Последние числа",
  bj:{hi:["Добро пожаловать!","Рада вас видеть","Ставка — и начинаем"],good:["Отлично!","Вы выиграли","Ваша рука!"],nat:["Блэкджек! Вот это рука!"],bad:["В этот раз казино","Повезёт в следующий раз"],bust:["Перебор"],dbust:["У меня перебор. Вы выиграли!"],push:["Ничья, ставка ваша"],turn:["Ваш ход","Ещё или хватит?"],s21:["Двадцать одно!"],me:["Мой ход"]},
  ro:{hi:["Делайте ставки","Колесо ждёт вас"],go:["Ставок больше нет"],good:["Поздравляю!","Попадание!"],big:["Огромный выигрыш!"],bad:["Не в этот раз"]}},
 es:{exit:"Pulsa otra vez para salir",finish:"Termina primero la mano",refund:"Ronda interrumpida: {a} fichas devueltas",resume:"Tu mano te esperaba",keep:"Guarda fichas para terminar la mano",talk:"El crupier habla",haptic:"Vibración",clear:"Limpiar",x2:"Doble",again:"Misma apuesta",undo:"Deshacer",deal:"Repartir",place:"Pon tus fichas",yourbet:"Tu apuesta",skip:"Toca para saltar",
  noa:"Noa",victor:"Víctor",nums:"Últimos números",
  bj:{hi:["¡Bienvenido a la mesa!","Me alegra verte","Apuesta y empezamos"],good:["¡Muy bien!","Bien jugado","¡Tu mano!"],nat:["¡Blackjack! ¡Qué mano!"],bad:["Esta la gana la casa","La próxima es tuya"],bust:["Demasiado","Más de 21"],dbust:["Me pasé. ¡Ganas!"],push:["Empate, apuesta devuelta"],turn:["¿Qué hacemos?","¿Carta o plantarse?"],s21:["¡Veintiuno!"],me:["Mi turno"]},
  ro:{hi:["Hagan sus apuestas","La rueda te espera"],go:["No va más"],good:["¡Enhorabuena!","¡Acertaste!"],big:["¡Un acierto enorme!"],bad:["Esta vez no"]}},
 ar:{exit:"اضغط مرة أخرى للخروج",finish:"أكمل اليد أولًا",refund:"انقطعت الجولة — عادت إليك {a} رقاقة",resume:"يدك كانت بانتظارك",keep:"أبقِ رقائق لإكمال اليد",talk:"الموزّع يتكلم",haptic:"اهتزاز",clear:"مسح",x2:"ضاعف",again:"نفس الرهان",undo:"تراجع",deal:"وزّع",place:"ضع رقائقك",yourbet:"رهانك",skip:"اضغط للتخطي",
  noa:"نوعا",victor:"فيكتور",nums:"آخر الأرقام",
  bj:{hi:["أهلًا بك على الطاولة!","ضع رهانك ونبدأ"],good:["رائع!","لقد فزت"],nat:["بلاك جاك! يا لها من يد!"],bad:["هذه المرة للبيت","اليد القادمة لك"],bust:["تجاوزت ٢١"],dbust:["تجاوزتُ ٢١. فزت!"],push:["تعادل، عاد رهانك"],turn:["ماذا نفعل؟","ورقة أم توقف؟"],s21:["واحد وعشرون!"],me:["دوري الآن"]},
  ro:{hi:["ضعوا رهاناتكم","العجلة بانتظارك"],go:["لا مزيد من الرهانات"],good:["مبروك!","أصبت!"],big:["إصابة ضخمة!"],bad:["ليس هذه المرة"]}}
};
const lt = (k,v)=>{ let s=(LT[S.lang]||LT.en)[k]; if(s===undefined) s=LT.en[k]; if(v) for(const x in v) s=s.split("{"+x+"}").join(v[x]); return s; };
const isGame = id => GAMES.some(g=>g.id===id);
const haptic = p => { if(S.haptic!==false && navigator.vibrate) try{ navigator.vibrate(p); }catch(e){} };

/* ---- table screens always stay in evening light; the setting affects menus ---- */
const applyThemeBase = applyTheme;
applyTheme = function(){ applyThemeBase(); if(isGame(current)) document.body.dataset.mode="dark"; };

/* ---- interrupted rounds: a stake is held until the round is settled ----
   Blackjack is saved card by card (S.bjRound); every other game is refunded. */
const wagerBase = wager, recordBase = recordOutcome;
wager = function(n){ if(isGame(current) && current!=="bj" && !SAVED_HANDS.includes(current)) S.pending[current]=(S.pending[current]||0)+n; wagerBase(n); };
recordOutcome = function(g,p){ delete S.pending[current]; recordBase(g,p); };
function settlePending(){
  const sum = Object.values(S.pending).reduce((a,b)=>a+b,0);
  S.pending = {}; const spin=S.pendingSpin; S.pendingSpin=false;
  if(sum>0){ S.chips += sum; save(); setTimeout(()=>toast(spin?slt("back",{a:fmt(sum)}):lt("refund",{a:fmt(sum)})),900); }
}

/* ---- phone back button: one step at a time, never throws you out ---- */
const hist={guard:false,ignore:0}; let exitArm=0;
function syncHistory(){
  const need=!exitArm;
  if(need&&!hist.guard){ history.pushState({g:1},""); hist.guard=true; }
  else if(!need&&hist.guard){ hist.guard=false; hist.ignore++; history.back(); }
}
function backStep(){
  const on=id=>{const e=$(id);return !!e&&e.classList.contains("on");};
  if(on("ov-wheel")) return true;                          // the ball is rolling
  if(on("ov-ask")){ $("ask-no").click(); return true; }
  if(on("ov-game-help")){ $("game-help-close").click(); return true; }
  if(on("ov-tut")){ closeTut(); return true; }
  if(on("ov-broke")){ $("broke-ok").click(); return true; }
  if(isGame(current)){ go(ZONES.some(z=>z.id===activeZone&&z.games.includes(current))?"zone":"home"); return true; }
  if(current!=="home"){ go("home"); return true; }
  return false;
}
addEventListener("popstate",()=>{
  if(hist.ignore>0){ hist.ignore--; return; }
  hist.guard=false;
  if(!backStep()){
    toast(lt("exit")); exitArm=setTimeout(()=>{ exitArm=0; syncHistory(); },2000); return;
  }
  syncHistory();
});

/* carrying on after the "press again" hint cancels the exit */
const disarmExit=()=>{ if(exitArm){ clearTimeout(exitArm); exitArm=0; syncHistory(); } };
addEventListener("pointerdown",disarmExit,true);

const goBase = go;
go = function(name){
  disarmExit();
  const was=current;
  goBase(name);
  if(current!==was){ applyTheme(); document.body.classList.toggle("in-live",current==="bj"||current==="roul"); }
};

/* ---- chips ---- */
const CHIP_SET=[1000,500,100,25,10];
const chipSrc=v=>"img/chip"+v+".webp";
const compact=n=>n>=1e6?(n/1e6).toFixed(n%1e6?1:0)+"M":n>=1e4?Math.floor(n/1e3)+"K":n>=1000?(n%1000?(n/1000).toFixed(1):n/1000)+"K":String(n);
function chipStack(amount,max=7){
  const out=[]; let r=amount;
  for(const v of CHIP_SET){ while(r>=v&&out.length<24){ out.push(v); r-=v; } }
  return out.slice(0,max);
}
function stackHTML(amount,max){
  const st=chipStack(amount,max);
  return st.map((v,i)=>'<img class="stk" alt="" src="'+chipSrc(v)+'" style="--i:'+i+'">').join("");
}
function buildTray(el,values,sel,onPick){
  el.innerHTML="";
  values.forEach(v=>{ const b=document.createElement("button"); b.className="tchip"+(sel===v?" sel":""); b.dataset.v=v;
    b.setAttribute("aria-label",fmt(v)); b.innerHTML='<img alt="" src="'+chipSrc(v)+'">'; b.disabled=S.chips<v; b.onclick=()=>onPick(v,b); el.appendChild(b); });
}
function flyChip(v,from,to,delay=0,done){
  if(!from||!to||prefersReducedMotion()){ done&&done(); return; }
  const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),im=document.createElement("img");
  im.src=chipSrc(v); im.className="flychip"; im.style.left=(a.left+a.width/2-20)+"px"; im.style.top=(a.top+a.height/2-20)+"px";
  document.body.appendChild(im);
  const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;
  const an=im.animate([{transform:"translate(0,0) scale(1.1)"},{transform:"translate("+dx*.5+"px,"+(dy*.5-34)+"px) scale(1.25) rotate(120deg)",offset:.5},{transform:"translate("+dx+"px,"+dy+"px) scale(.85) rotate(240deg)"}],{duration:380,delay,easing:"cubic-bezier(.3,.7,.4,1)",fill:"both"});
  an.onfinish=()=>{ im.remove(); done&&done(); }; an.oncancel=()=>im.remove();
}
const sfxClack=()=>{ tone(2100,.025,"square",.025); setTimeout(()=>tone(1650,.03,"triangle",.05),14); };

/* ---- balance that counts up ---- */
function countTo(el,from,to){
  if(!el) return; if(prefersReducedMotion()||from===to){ el.textContent=fmt(to); return; }
  const t0=performance.now(),d=700; el.classList.add("bump");
  (function f(n){ const k=Math.min(1,(n-t0)/d); el.textContent=fmt(from+(to-from)*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(f); else { el.textContent=fmt(S.chips); el.classList.remove("bump"); } })(t0);
}

/* ---- coin shower ---- */
function coinRain(power=1){
  if(prefersReducedMotion()) return;
  const old=document.querySelector(".coinfx"); if(old) old.remove();
  const cv=document.createElement("canvas"),W=innerWidth,H=innerHeight,q=Math.min(devicePixelRatio||1,2);
  cv.className="coinfx"; cv.width=W*q; cv.height=H*q; document.body.appendChild(cv);
  const x=cv.getContext("2d"); x.scale(q,q);
  const N=Math.round(34+46*power),P=Array.from({length:N},()=>({x:W/2+(Math.random()-.5)*W*.35,y:H*.46,vx:(Math.random()-.5)*W*.022,vy:-(7+Math.random()*9),r:7+Math.random()*7,a:Math.random()*6,w:.14+Math.random()*.22,d:Math.random()*14}));
  let last=performance.now(),t=0;
  (function f(now){
    const dt=Math.min(2.4,(now-last)/16.7); last=now; t+=dt; x.clearRect(0,0,W,H); let live=false;
    for(const p of P){ if(t<p.d){live=true;continue;} p.vy+=.38*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.a+=p.w*dt; if(p.y>H+20) continue; live=true;
      const s=Math.abs(Math.cos(p.a))*.92+.08; x.save(); x.translate(p.x,p.y); x.scale(s,1);
      x.fillStyle="#8d5f12"; x.beginPath(); x.arc(1.6/s,1,p.r,0,7); x.fill();
      x.fillStyle=Math.cos(p.a)>0?"#f3cd5b":"#dca832"; x.beginPath(); x.arc(0,0,p.r,0,7); x.fill();
      x.strokeStyle="#fff0b8"; x.lineWidth=1.1; x.beginPath(); x.arc(0,0,p.r*.68,0,7); x.stroke(); x.restore(); }
    if(live&&t<240) requestAnimationFrame(f); else cv.remove();
  })(last);
}

/* ---- the AppNest cast: the same twelve people in every AppNest game ---- */
const DEALERS={noa:"01",victor:"06",maya:"12",adam:"09",lin:"07"};
const avSrc=(n,m)=>"cast/av-"+String(n).padStart(2,"0")+(m?"-"+m:"")+".webp";
const talkers={};
function mountDealer(el,id){ el.innerHTML='<div class="ph">'+["","-happy","-upset"].map((m,i)=>'<img alt="" class="m'+i+'" src="cast/dl-'+DEALERS[id]+m+'.webp">').join("")+'</div>'; el.dataset.who=id; el.classList.add("dlr"); mood(el,"idle"); }
function mood(el,m,ms){ if(!el) return; clearTimeout(el._mt); el.dataset.mood=m; if(ms) el._mt=setTimeout(()=>{el.dataset.mood="idle";},ms); }
function say(bubble,set,key,ms=2600){
  const el=$(bubble); if(!el) return; clearTimeout(talkers[bubble]);
  if(S.talk===false){ el.classList.remove("on"); return; }
  const L=(LT[S.lang]||LT.en)[set][key]||LT.en[set][key]; el.textContent=L[Math.floor(Math.random()*L.length)];
  el.classList.add("on"); talkers[bubble]=setTimeout(()=>el.classList.remove("on"),ms);
}

/* ---- settings: dealer talk + vibration ---- */
const buildSettingsBase=buildSettings;
buildSettings=function(){
  buildSettingsBase();
  [["talk","sw-talk"],["haptic","sw-haptic"]].forEach(([k,id])=>{
    let b=$(id);
    if(!b){ const r=document.createElement("div"); r.className="toggle"; r.innerHTML='<span id="t-'+k+'"></span><button class="sw" id="'+id+'"></button>'; $("sw-sound").closest(".card").appendChild(r); b=$(id);
      b.onclick=()=>{ S[k]=S[k]===false; save(); buildSettings(); if(k==="haptic") haptic(30); blip(760); }; }
    b.classList.toggle("on",S[k]!==false); b.setAttribute("aria-pressed",String(S[k]!==false)); $("t-"+k).textContent=lt(k); b.setAttribute("aria-label",lt(k));
  });
};
