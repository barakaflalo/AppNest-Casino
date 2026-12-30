"use strict";
/* =========================================================================
   AppNest Casino 4.0 — lobby: big picture, continue, growing jackpot,
   three missions a day and a weekly table against the AppNest cast.
   Points never depend on the size of the bet.
   ========================================================================= */
const HT={
 he:{cont:"ממשיכים",wait:"המשחק שלך מחכה",first:"נתחיל כאן?",recent:"שיחקת לאחרונה",jack:"ג'קפוט הבית",jackd:"כל ז'יטון שמהמרים מגדיל אותו, וכל סיבוב יכול לזכות בו",jackt:"ג'קפוט!",jackw:"כל הקופה שלך",ok:"איזה כיף!",mis:"משימות היום",misn:"{n} מתוך 3",claim:"קבל {a}",got:"נאסף",all:"בונוס על שלושתן",mdone:"משימה הושלמה! הפרס מחכה לך",new_:"משימות חדשות מחר",tour:"טורניר השבוע",place:"מקום {n}",pts:"{n} נק'",left:"נשארו {d} ימים ו-{h} שעות",leftd:"נשארו {h} שעות",how:"זכייה: 10 עד 100 נקודות לפי גודל המכפיל. הפסד: 2, תיקו: 3. גודל ההימור לא משנה.",cpu:"היריבים הם שחקני מחשב",prize:"פרסים: מקום 1: {a} · 2: {b} · 3: {c} · 4–6: {d} · שאר המשתתפים: {e}",last:"הטורניר הקודם: סיימת במקום {n}",you:"אתה",rooms:"חדרי הקזינו",
  m:{rounds:"שחק {n} סיבובים",win:"נצח {n} פעמים",kinds:"שחק ב-{n} משחקים שונים",x3:"זכה פי 3 מההימור",poker:"שחק {n} ידיים בחדר הפוקר",slots:"סובב {n} פעמים באולם המכונות",table:"שחק {n} סיבובים במשחקי שולחן",dice:"הטל קוביות {n} פעמים",instant:"שחק {n} משחקים מהירים",arcade:"שחק {n} סיבובים בארקייד",row:"נצח {n} פעמים ברצף"}},
 en:{cont:"Continue",wait:"Your game is waiting",first:"Start here?",recent:"Played recently",jack:"House jackpot",jackd:"Every chip played makes it grow, and any round can win it",jackt:"Jackpot!",jackw:"The whole pot is yours",ok:"Wonderful!",mis:"Today's missions",misn:"{n} of 3",claim:"Collect {a}",got:"Collected",all:"Bonus for all three",mdone:"Mission complete! Your prize is waiting",new_:"New missions tomorrow",tour:"Weekly tournament",place:"Place {n}",pts:"{n} pts",left:"{d} days {h} hours left",leftd:"{h} hours left",how:"A win gives 10 to 100 points by its multiplier. A loss gives 2, a tie 3. Bet size does not matter.",cpu:"Your rivals are computer players",prize:"Prizes: 1st {a} · 2nd {b} · 3rd {c} · 4th–6th {d} · everyone else {e}",last:"Last tournament: you finished in place {n}",you:"You",rooms:"Casino rooms",
  m:{rounds:"Play {n} rounds",win:"Win {n} times",kinds:"Play {n} different games",x3:"Win 3 times your bet",poker:"Play {n} hands in the Poker Room",slots:"Spin {n} times in the Slot Hall",table:"Play {n} rounds of table games",dice:"Roll the dice {n} times",instant:"Play {n} instant games",arcade:"Play {n} arcade rounds",row:"Win {n} times in a row"}},
 ru:{cont:"Продолжить",wait:"Ваша игра ждёт",first:"Начнём здесь?",recent:"Недавние игры",jack:"Джекпот казино",jackd:"Растёт с каждой ставкой, и выиграть его можно в любом раунде",jackt:"Джекпот!",jackw:"Весь банк ваш",ok:"Отлично!",mis:"Задания дня",misn:"{n} из 3",claim:"Забрать {a}",got:"Получено",all:"Бонус за все три",mdone:"Задание выполнено! Приз ждёт",new_:"Новые задания завтра",tour:"Турнир недели",place:"Место {n}",pts:"{n} очк.",left:"Осталось {d} дн. {h} ч.",leftd:"Осталось {h} ч.",how:"Победа даёт от 10 до 100 очков по множителю. Проигрыш 2, ничья 3. Размер ставки не важен.",cpu:"Ваши соперники — компьютерные игроки",prize:"Призы: 1-е {a} · 2-е {b} · 3-е {c} · 4–6 {d} · остальным {e}",last:"Прошлый турнир: место {n}",you:"Вы",rooms:"Залы казино",
  m:{rounds:"Сыграйте {n} раундов",win:"Выиграйте {n} раз",kinds:"Сыграйте в {n} разные игры",x3:"Выиграйте 3 ставки",poker:"Сыграйте {n} раздач в покер",slots:"Сделайте {n} вращений",table:"Сыграйте {n} раундов за столом",dice:"Бросьте кости {n} раз",instant:"Сыграйте {n} быстрых игр",arcade:"Сыграйте {n} раундов аркады",row:"Выиграйте {n} раз подряд"}},
 es:{cont:"Continuar",wait:"Tu partida te espera",first:"¿Empezamos aquí?",recent:"Jugados hace poco",jack:"Bote de la casa",jackd:"Crece con cada ficha apostada y cualquier ronda puede ganarlo",jackt:"¡Bote!",jackw:"Todo el bote es tuyo",ok:"¡Genial!",mis:"Misiones de hoy",misn:"{n} de 3",claim:"Cobrar {a}",got:"Cobrado",all:"Bono por las tres",mdone:"¡Misión cumplida! Tu premio te espera",new_:"Nuevas misiones mañana",tour:"Torneo semanal",place:"Puesto {n}",pts:"{n} pts",left:"Quedan {d} días y {h} h",leftd:"Quedan {h} h",how:"Ganar da de 10 a 100 puntos según el multiplicador. Perder 2, empatar 3. La apuesta no importa.",cpu:"Tus rivales son jugadores del ordenador",prize:"Premios: 1.º {a} · 2.º {b} · 3.º {c} · 4.º–6.º {d} · los demás {e}",last:"Torneo anterior: puesto {n}",you:"Tú",rooms:"Salas del casino",
  m:{rounds:"Juega {n} rondas",win:"Gana {n} veces",kinds:"Juega {n} juegos distintos",x3:"Gana 3 veces tu apuesta",poker:"Juega {n} manos de póker",slots:"Gira {n} veces en las máquinas",table:"Juega {n} rondas de mesa",dice:"Tira los dados {n} veces",instant:"Juega {n} juegos rápidos",arcade:"Juega {n} rondas de arcade",row:"Gana {n} veces seguidas"}},
 ar:{cont:"متابعة",wait:"لعبتك بانتظارك",first:"نبدأ من هنا؟",recent:"لعبت مؤخرًا",jack:"جائزة البيت الكبرى",jackd:"تكبر مع كل رقاقة، ويمكن لأي جولة أن تفوز بها",jackt:"الجائزة الكبرى!",jackw:"كل المبلغ لك",ok:"رائع!",mis:"مهام اليوم",misn:"{n} من 3",claim:"خذ {a}",got:"تم الاستلام",all:"مكافأة على الثلاث",mdone:"اكتملت المهمة! جائزتك بانتظارك",new_:"مهام جديدة غدًا",tour:"بطولة الأسبوع",place:"المركز {n}",pts:"{n} نقطة",left:"بقي {d} أيام و{h} ساعات",leftd:"بقي {h} ساعات",how:"الفوز يمنح 10 إلى 100 نقطة حسب المضاعف. الخسارة 2 والتعادل 3. حجم الرهان لا يهم.",cpu:"منافسوك لاعبو حاسوب",prize:"الجوائز: الأول {a} · الثاني {b} · الثالث {c} · 4–6 {d} · الباقون {e}",last:"البطولة السابقة: المركز {n}",you:"أنت",rooms:"غرف الكازينو",
  m:{rounds:"العب {n} جولات",win:"فز {n} مرات",kinds:"العب {n} ألعاب مختلفة",x3:"اربح 3 أضعاف رهانك",poker:"العب {n} أيدٍ في غرفة البوكر",slots:"أدر الماكينات {n} مرات",table:"العب {n} جولات طاولة",dice:"ارمِ النرد {n} مرات",instant:"العب {n} ألعاب سريعة",arcade:"العب {n} جولات أركيد",row:"فز {n} مرات متتالية"}}
};
const ht=(k,v)=>{ let s=(HT[S.lang]||HT.en)[k]; if(v) for(const x in v) s=s.split("{"+x+"}").join(v[x]); return s; };

/* ---- saved values ---- */
const JACK_START=10000, JACK_SHARE=.01, JACK_RETURN=.02;
const HOME_NEW={jackpot:JACK_START,recent:[],missions:{day:"",list:[],bonus:false,games:[],row:0},tour:{week:"",pts:0,last:null}};
Object.assign(DEFAULTS,HOME_NEW); Object.assign(S,JSON.parse(JSON.stringify(HOME_NEW)));
const MIS={rounds:[20,300],win:[8,350],kinds:[4,350],x3:[1,400],poker:[8,350],slots:[15,300],table:[10,300],dice:[8,300],instant:[8,300],arcade:[8,300],row:[3,400]}, MIS_ALL=700, isDay=s=>typeof s==="string"&&/^\d{4}-\d\d-\d\d$/.test(s);
const normalizeHome=normalizeState;
normalizeState=function(input,strict){
  const o=normalizeHome(input,strict),i=input,int=(v,m)=>Number.isInteger(v)&&v>=0&&v<=m;
  o.jackpot=finiteNumber(i.jackpot,JACK_START,JACK_START,1e12);
  o.recent=Array.isArray(i.recent)?[...new Set(i.recent)].filter(isGame).slice(0,8):[];
  const m=i.missions||{}; if(isDay(m.day)&&Array.isArray(m.list)&&m.list.length===3&&m.list.every(x=>x&&Object.hasOwn(MIS,x.id)&&int(x.n,1e6))) o.missions={day:m.day,list:m.list.map(x=>({id:x.id,n:x.n,got:x.got===true})),bonus:m.bonus===true,games:Array.isArray(m.games)?m.games.filter(isGame):[],row:int(m.row,1e6)?m.row:0};
  const t=i.tour||{}; if(isDay(t.week)&&int(t.pts,1e9)) o.tour={week:t.week,pts:t.pts,last:t.last&&int(t.last.rank,12)&&t.last.rank>0&&int(t.last.pay,1e5)?{rank:t.last.rank,pay:t.last.pay}:null};
  return o;
};

/* ---- three missions a day, the same draw all day ---- */
function seeded(str){ let h=2166136261; for(let i=0;i<str.length;i++) h=Math.imul(h^str.charCodeAt(i),16777619); return ()=>{ h=Math.imul(h^h>>>15,2246822507); h=Math.imul(h^h>>>13,3266489909); h^=h>>>16; h=(h+0x6D2B79F5)|0; return ((h^h>>>14)>>>0)/4294967296; }; }
function misToday(){
  const d=todayStr(); if(S.missions.day>=d&&S.missions.list.length) return S.missions;
  const r=seeded("m"+d),pick=a=>a[Math.floor(r()*a.length)],rooms=["poker","slots","table","dice","instant","arcade"];
  S.missions={day:d,list:[pick(["rounds","win"]),pick(rooms),pick(["kinds","x3","row"])].map(id=>({id,n:0,got:false})),bonus:false,games:[],row:0}; save(); return S.missions;
}
const misDone=x=>x.n>=MIS[x.id][0], misOpen=()=>{ const m=misToday(); return m.list.some(x=>misDone(x)&&!x.got)||(!m.bonus&&m.list.every(x=>x.got)); };
function misTrack(game,rounds,profit,bet){
  const m=misToday(),zone=(ZONES.find(z=>z.games.includes(game))||{}).id,before=m.list.map(misDone);
  if(!m.games.includes(game)) m.games.push(game); if(profit>0) m.row++; else if(profit<0) m.row=0;
  m.list.forEach(x=>{ if(misDone(x)) return; if(x.id==="rounds"||x.id===zone) x.n+=rounds; else if(x.id==="win"&&profit>0) x.n++; else if(x.id==="kinds") x.n=m.games.length; else if(x.id==="x3"&&bet&&profit>=bet*2) x.n=1; else if(x.id==="row") x.n=m.row; x.n=Math.min(x.n,MIS[x.id][0]); });
  if(m.list.some((x,i)=>misDone(x)&&!before[i])) setTimeout(()=>{ toast(ht("mdone")); sfxWin(); },1700);
}

/* ---- weekly table: rivals advance through the week by a fixed plan ---- */
const TOUR_CAST={1:"noa",2:"Beni",3:"Ruti",4:"Leo",5:"Nadia",6:"victor",7:"lin",8:"Marco",9:"adam",10:"Vera",11:"Shimon",12:"maya"}, TOUR_PAY=[0,5000,3000,2000,800,800,800,200,200,200,200,200,200], TOUR_TOP=[2600,2100,1700,1350,1050,800,600,430,290,180,90];
const castName=n=>{ const k=TOUR_CAST[n]; return PK_CAST[k]?pkName(k):lt(k); };
function weekStart(){ const d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()-d.getDay()); return d; }
const dayKey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function tourRows(week,part,pts){
  const r=seeded("t"+week),ids=[]; for(let n=1;n<=12;n++) if(n!==S.avatar) ids.push([n,r()]); ids.sort((a,b)=>a[1]-b[1]);
  const rows=ids.map(([n],i)=>{ const pace=.75+r()*.6,top=TOUR_TOP[i]*(.88+r()*.24); return {n,pts:Math.floor(top*Math.pow(part,pace))}; });
  rows.push({n:S.avatar,me:true,pts}); rows.sort((a,b)=>b.pts-a.pts||(a.me?-1:b.me?1:0)); return rows;
}
function tourNow(){
  const w=weekStart(),k=dayKey(w);
  if(S.tour.week<k){ const t=S.tour; let last=t.last; if(t.week&&t.pts>0){ const rank=tourRows(t.week,1,t.pts).findIndex(x=>x.me)+1; last={rank,pay:TOUR_PAY[rank]+(last?last.pay:0)}; } S.tour={week:k,pts:0,last}; save(); }
  const end=new Date(w); end.setDate(end.getDate()+7); const part=Math.min(1,Math.max(0,(Date.now()-w)/(end-w))),rows=tourRows(S.tour.week,part,S.tour.pts);
  return {rows,rank:rows.findIndex(x=>x.me)+1,hours:Math.max(1,Math.ceil((end-Date.now())/36e5))};
}
const tourPoints=(profit,bet)=>profit<0?2:profit===0?3:Math.min(100,10+(bet?Math.round(profit/bet*5):0));

/* ---- every finished round passes here ---- */
const staked={}, wagerHome=wager, recordHome=recordOutcome;
wager=function(n){ if(isGame(current)){ staked[current]=(staked[current]||0)+n; S.jackpot+=n*JACK_SHARE; } wagerHome(n); };
recordOutcome=function(g,p){ recordHome(g,p); const b=staked[current]||0; delete staked[current]; if(isGame(current)){ roundOver(current,1,p,b); jackTry(b); save(); } };
function roundOver(game,rounds,profit,bet){ tourNow(); S.tour.pts+=tourPoints(profit,bet)*(rounds===1?1:0)+(rounds>1?rounds*2:0); misTrack(game,rounds,profit,bet); }
/* chance is proportional to the bet, so on average 2% of every bet comes back through the jackpot */
const jackRoll=()=>randomUint32()/4294967296;
function jackTry(bet){
  if(!bet||jackRoll()>=Math.min(.02,bet*JACK_RETURN/S.jackpot)) return; const a=Math.floor(S.jackpot); S.jackpot=JACK_START; S.chips+=a; if(S.chips>S.stats.peak) S.stats.peak=S.chips; save();
  setTimeout(()=>{ refreshChips(); $("jk-t").textContent=ht("jackt"); $("jk-s").textContent=ht("jackw"); $("jk-ok").textContent=ht("ok"); $("ov-jack").classList.add("on"); countTo2($("jk-a"),a,1800); sfxBigWin(); haptic([60,50,60,50,140]); coinRain(2.4); },900);
}
$("jk-ok").onclick=()=>$("ov-jack").classList.remove("on");
const backHome=backStep; backStep=function(){ if($("ov-jack").classList.contains("on")){ $("jk-ok").click(); return true; } return backHome(); };

/* ---- the lobby ---- */
const goHome=go;
go=function(name){ const was=current; goHome(name); if(current===was) return; if(isGame(current)){ S.recent=[current,...S.recent.filter(x=>x!==current)].slice(0,8); save(); } if(current==="home") homePaint(); };
const gameName=id=>{ const c=makeGameCard(GAMES.find(g=>g.id===id)); return c.querySelector(".nm").textContent; }, openGame=id=>{ activeZone=ZONES.find(z=>z.games.includes(id)).id; blip(620,.04); go(id); };
const meterHTML=(n,max)=>'<div class="hm-bar"><i style="width:'+Math.round(100*n/max)+'%"></i></div>';
buildGames=function(){
  const g=$("games-grid"); if(!g) return; g.innerHTML="";
  ZONES.forEach(z=>{ const t=zoneCopy(z.id),b=document.createElement("button"); b.className="rm"; b.dataset.zone=z.id; b.style.backgroundImage="url(home/zn_"+z.id+".webp)"; b.innerHTML='<span><b>'+esc(t[0])+'</b><small>'+esc(zoneCount(z.games.length))+'</small></span>'; b.onclick=()=>openZone(z.id); g.appendChild(b); });
  if(current==="zone") buildZoneScreen(activeZone); homePaint();
};
function homePaint(){
  if(!$("hm-cont")||current!=="home") return;
  const wait=(S.bjRound?["bj"]:[]).concat(Object.keys(S.rounds)).filter(isGame),id=wait.includes(S.recent[0])?S.recent[0]:wait[0]||S.recent[0]||"bj",c=$("hm-cont");
  c.innerHTML='<img alt="" src="img/th_'+id+'.webp"><span><small>'+esc(ht(wait.length?"wait":S.recent.length?"cont":"first"))+'</small><b>'+esc(gameName(id))+'</b></span><i class="pl">▶</i>'; c.onclick=()=>openGame(id);
  $("hm-jl").textContent=ht("jack"); $("hm-ja").textContent=fmt(Math.floor(S.jackpot)); $("hm-jd").textContent=ht("jackd");
  const m=misToday(),n=m.list.filter(misDone).length,t=tourNow();
  $("hm-mis").innerHTML='<b>'+esc(ht("mis"))+'</b><span class="hm-dots">'+m.list.map(x=>'<i class="'+(misDone(x)?"on":"")+'">'+(misDone(x)?"✓":"")+'</i>').join("")+'</span><small>'+esc(ht("misn",{n}))+'</small>'; $("hm-mis").classList.toggle("due",misOpen());
  $("hm-tour").innerHTML='<b>'+esc(ht("tour"))+'</b><span class="hm-faces">'+t.rows.slice(0,3).map(x=>'<img alt="" src="'+avSrc(x.n)+'">').join("")+'</span><small>'+esc(ht("place",{n:t.rank}))+' · '+esc(ht("pts",{n:fmt(S.tour.pts)}))+'</small>'; $("hm-tour").classList.toggle("due",!!S.tour.last);
  const rec=S.recent.filter(x=>x!==id).slice(0,6); $("hm-rec").classList.toggle("hidden",!rec.length); $("hm-rect").classList.toggle("hidden",!rec.length); $("hm-rect").textContent=ht("recent"); $("hm-rooms").textContent=ht("rooms");
  $("hm-rec").innerHTML=rec.map(x=>'<button data-id="'+x+'"><img alt="" src="img/th_'+x+'.webp"><small>'+esc(gameName(x))+'</small></button>').join("");
}
$("hm-rec").onclick=e=>{ const b=e.target.closest("[data-id]"); if(b) openGame(b.dataset.id); };
$("hm-mis").onclick=()=>{ blip(620,.04); go("rewards"); $("mis-box").scrollIntoView(); }; $("hm-tour").onclick=()=>{ blip(620,.04); go("rewards"); $("tour-box").scrollIntoView(); };

/* ---- rewards page ---- */
const buildRewardsHome=buildRewards;
buildRewards=function(){
  buildRewardsHome(); const m=misToday(),t=tourNow(),all=m.list.every(x=>x.got),L=S.tour.last;
  $("mis-box").innerHTML='<h3>'+esc(ht("mis"))+'</h3>'+m.list.map((x,i)=>{ const [max,pay]=MIS[x.id],d=misDone(x); return '<div class="mi'+(x.got?" got":"")+'"><div><b dir="auto">'+esc((HT[S.lang]||HT.en).m[x.id].replace("{n}",max))+'</b>'+meterHTML(x.n,max)+'</div>'+(d&&!x.got?'<button class="lbtn main" data-mi="'+i+'">'+esc(ht("claim",{a:fmt(pay)}))+'</button>':'<span>'+(x.got?'✓ '+esc(ht("got")):x.n+'/'+max+'<small>+'+fmt(pay)+'</small>')+'</span>')+'</div>'; }).join("")+
    '<div class="mi all'+(m.bonus?" got":"")+'"><div><b>'+esc(ht("all"))+'</b></div>'+(all&&!m.bonus?'<button class="lbtn main" data-mi="all">'+esc(ht("claim",{a:fmt(MIS_ALL)}))+'</button>':'<span>'+(m.bonus?'✓ '+esc(ht("got")):'+'+fmt(MIS_ALL))+'</span>')+'</div>'+(m.bonus?'<p>'+esc(ht("new_"))+'</p>':'');
  const h=t.hours,p=TOUR_PAY.map(fmt);
  $("tour-box").innerHTML='<h3>'+esc(ht("tour"))+'</h3>'+(L?'<div class="mi all"><div><b>'+esc(ht("last",{n:L.rank}))+'</b></div><button class="lbtn main" data-mi="tour">'+esc(ht("claim",{a:fmt(L.pay)}))+'</button></div>':"")+'<p>'+esc(h>=24?ht("left",{d:Math.floor(h/24),h:h%24}):ht("leftd",{h}))+' · '+esc(ht("cpu"))+'</p>'+
    '<div class="tb">'+t.rows.map((x,i)=>'<div class="'+(x.me?"me":"")+(i<3?" top":"")+'"><i>'+(i+1)+'</i><img alt="" src="'+avSrc(x.n)+'"><b dir="auto">'+esc(x.me?S.name||ht("you"):castName(x.n))+'</b><span>'+fmt(x.pts)+'</span></div>').join("")+'</div><p>'+esc(ht("how"))+'</p><p>'+esc(ht("prize",{a:p[1],b:p[2],c:p[3],d:p[4],e:p[7]}))+'</p>';
};
$("s-rewards").addEventListener("click",e=>{ const b=e.target.closest("[data-mi]"); if(!b) return; const k=b.dataset.mi,m=S.missions; let a=0;
  if(k==="tour"){ if(S.tour.last){ a=S.tour.last.pay; S.tour.last=null; } } else if(k==="all"){ if(!m.bonus&&m.list.every(x=>x.got)){ m.bonus=true; a=MIS_ALL; } } else { const x=m.list[k]; if(x&&misDone(x)&&!x.got){ x.got=true; a=MIS[x.id][1]; } }
  if(a){ addChips(a); sfxWin(); haptic(30); coinRain(.8); toast("+"+fmt(a)); buildRewards(); } });
const refreshVipHome4=refreshVipHome; refreshVipHome=function(){ refreshVipHome4(); homePaint(); };
