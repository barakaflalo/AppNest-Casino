"use strict";
/* =========================================================================
   AppNest Casino 3.1 — slot hall: five games, eight machines, one engine.
   The result of a spin is fixed the moment it starts; the reels only show it.
   ========================================================================= */
const SL_TX = {
 he:{win:"זכייה",ret:"חזר אליך",bet:"הימור",line:"קו",lines:"{n} קווים",spin:"סובב",stop:"עצור",auto:"אוטומטי",autoStop:"עצור",info:"תשלומים",pay:"טבלת תשלומים",atBet:"בהימור {a}",wild:"מחליף כל סמל",ways:"קווי הזכייה",pair:"כל זוג זהה",ltr:"הזכייה נספרת משמאל לימין",luck:"בהצלחה!",none:"לא הפעם",big:"זכייה גדולה!",huge:"זכייה ענקית!",close:"סגור",back:"הסיבוב הסתיים — זכית {a}"},
 en:{win:"Win",ret:"Returned",bet:"Bet",line:"Line",lines:"{n} lines",spin:"Spin",stop:"Stop",auto:"Auto",autoStop:"Stop",info:"Pays",pay:"Paytable",atBet:"At a bet of {a}",wild:"Stands in for any symbol",ways:"Winning lines",pair:"Any pair",ltr:"Wins count from left to right",luck:"Good luck!",none:"Not this time",big:"Big win!",huge:"Huge win!",close:"Close",back:"Your spin finished — you won {a}"},
 ru:{win:"Выигрыш",ret:"Возврат",bet:"Ставка",line:"Линия",lines:"Линий: {n}",spin:"Крутить",stop:"Стоп",auto:"Авто",autoStop:"Стоп",info:"Выплаты",pay:"Таблица выплат",atBet:"При ставке {a}",wild:"Заменяет любой символ",ways:"Линии выигрыша",pair:"Любая пара",ltr:"Выигрыш считается слева направо",luck:"Удачи!",none:"Не в этот раз",big:"Большой выигрыш!",huge:"Огромный выигрыш!",close:"Закрыть",back:"Спин завершён — выигрыш {a}"},
 es:{win:"Premio",ret:"Devuelto",bet:"Apuesta",line:"Línea",lines:"{n} líneas",spin:"Girar",stop:"Parar",auto:"Auto",autoStop:"Parar",info:"Pagos",pay:"Tabla de pagos",atBet:"Con una apuesta de {a}",wild:"Sustituye cualquier símbolo",ways:"Líneas ganadoras",pair:"Cualquier pareja",ltr:"Se cuenta de izquierda a derecha",luck:"¡Suerte!",none:"Esta vez no",big:"¡Gran premio!",huge:"¡Premio enorme!",close:"Cerrar",back:"El giro terminó: ganaste {a}"},
 ar:{win:"الفوز",ret:"عاد إليك",bet:"الرهان",line:"خط",lines:"{n} خطوط",spin:"أدر",stop:"قف",auto:"تلقائي",autoStop:"قف",info:"الدفعات",pay:"جدول الدفعات",atBet:"عند رهان {a}",wild:"بديل عن أي رمز",ways:"خطوط الفوز",pair:"أي زوج متطابق",ltr:"يُحسب الفوز من اليسار إلى اليمين",luck:"حظًا سعيدًا!",none:"ليس هذه المرة",big:"فوز كبير!",huge:"فوز هائل!",close:"إغلاق",back:"انتهت الدورة — ربحت {a}"}
};
const slt=(k,v)=>{ let s=(SL_TX[S.lang]||SL_TX.en)[k]||SL_TX.en[k]; if(v) for(const x in v) s=s.split("{"+x+"}").join(v[x]); return s; };

/* ---- the maths ---- */
const SLOT_SYMBOLS=["🍒","🍋","🔔","⭐","💎","7️⃣"];
const SLOT_PAY={"🍒":6,"🍋":10,"🔔":16,"⭐":30,"💎":70,"7️⃣":150};       // three in a row, × bet
const SLOT_WEIGHTS=[30,26,20,14,8,4];
function weightedSymbol(){
  const total=SLOT_WEIGHTS.reduce((a,b)=>a+b,0); let r=randomFloat()*total;
  for(let i=0;i<SLOT_WEIGHTS.length;i++){ r-=SLOT_WEIGHTS[i]; if(r<=0) return i; }
  return SLOT_SYMBOLS.length-1;
}
const S5_THEMES={
 egypt:{symbols:[["🐫",5],["🪲",8],["👁️",12],["🏺",18],["🐍",30],["👑",60],["🔺",100]],wild:["🧿",250]},
 inca:{symbols:[["🌿",5],["🦙",8],["🏹",12],["🗿",18],["🐆",30],["☀️",60],["💰",100]],wild:["🎭",250]},
 asia:{symbols:[["🏮",5],["🎋",8],["☯️",12],["🀄",18],["🐯",30],["🪙",60],["🐉",100]],wild:["🧧",250]},
 luxe:{symbols:[["🍒",5],["🍋",8],["🔔",12],["⭐",18],["🅱️",30],["7️⃣",60],["💎",100]],wild:["👑",250]}
};
const S5_ORDER=["egypt","inca","asia","luxe"], S5_WEIGHTS=[30,24,18,13,9,5,3], S5_WILD_WEIGHT=2;
const S5_LINES=[[1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2]];
const SLOT_LAB_LINES={3:[[0,0,0],[1,1,1],[2,2,2],[0,1,2],[2,1,0]],5:[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,0,0],[2,2,1,2,2],[1,0,0,0,1],[1,2,2,2,1],[0,1,1,1,0]]};
/* 3.1: fruits returned only 67% of the bets and treasure 82%; they now return about 97% and 95% */
const SLOT_LAB={
 fruits:{cols:3,min:25,stat:"luckyFruits",pool:["🍒","🍒","🍒","🍋","🍋","🍋","🍊","🍊","🍇","🍇","🔔","7️⃣","⭐"],pay:{"🍒":[7],"🍋":[8],"🍊":[11],"🍇":[15],"🔔":[25],"7️⃣":[40],"⭐":[60]}},
 neon:{cols:5,min:50,stat:"neonSevens",pool:["💠","💠","💠","⚡","⚡","⚡","🔷","🔷","💎","💎","7️⃣","⭐"],pay:{"💠":[4,8,18],"⚡":[5,10,25],"🔷":[6,12,35],"💎":[8,18,60],"7️⃣":[12,30,100],"⭐":[20,70,200]}},
 treasure:{cols:5,min:50,stat:"treasureVault",pool:["🪙","🪙","🪙","🏺","🏺","🏺","🗝️","🗝️","💰","💰","👑","💎","⭐"],pay:{"🪙":[5,9,22],"🏺":[6,11,28],"🗝️":[7,16,45],"💰":[9,22,80],"👑":[14,40,140],"💎":[17,60,200],"⭐":[25,90,250]}}
};
const S5_SCALE=0.81;
/* every evaluator returns {payout, hits:[{line,cells:[[col,row]],sym,amount}]}; grid is [col][row] */
function evalClassic(g,bet){
  const a=[g[0][1],g[1][1],g[2][1]],line=0;
  if(a[0]===a[1]&&a[1]===a[2]){ const w=bet*SLOT_PAY[a[0]]; return {payout:w,hits:[{line,sym:a[0],amount:w,cells:[[0,1],[1,1],[2,1]]}]}; }
  for(const [i,j] of [[0,1],[1,2],[0,2]]) if(a[i]===a[j]){ const w=Math.floor(bet*.75); return {payout:w,hits:[{line,sym:a[i],amount:w,pair:true,cells:[[i,1],[j,1]]}]}; }
  return {payout:0,hits:[]};
}
function evalTheme(g,bet,theme){
  const t=S5_THEMES[theme],wild=t.wild[0],pay=Object.fromEntries([...t.symbols,t.wild]); let total=0; const hits=[];
  S5_LINES.forEach((line,li)=>{
    const seq=line.map((row,c)=>g[c][row]),target=seq.find(s=>s!==wild)||wild; let n=0;
    for(const s of seq){ if(s===target||s===wild) n++; else break; }
    if(n<3) return;
    const w=bet*Math.round(pay[target]*(n===5?1:n===4?.5:.25))/S5_SCALE; total+=w;
    hits.push({line:li,sym:target,amount:Math.round(w),cells:line.slice(0,n).map((row,c)=>[c,row])});
  });
  return {payout:Math.round(total),hits};
}
function evalLab(g,bet,id){
  const cfg=SLOT_LAB[id],lines=SLOT_LAB_LINES[cfg.cols],lineBet=bet/lines.length; let total=0; const hits=[];
  lines.forEach((rows,li)=>{
    const syms=rows.map((r,c)=>g[c][r]); let cand=[...new Set(syms.filter(s=>s!=="⭐"))]; if(!cand.length) cand=["⭐"];
    let best=0,count=0,sym="";
    for(const s of cand){ let n=0; for(const x of syms){ if(x===s||x==="⭐") n++; else break; }
      if(n>=3){ const tb=cfg.pay[s],m=tb[Math.min(n-3,tb.length-1)]; if(m>best){ best=m; count=n; sym=s; } } }
    if(best){ const w=Math.floor(lineBet*best); total+=w; hits.push({line:li,sym,amount:w,cells:rows.slice(0,count).map((r,c)=>[c,r])}); }
  });
  return {payout:total,hits};
}

/* ---- the machines ---- */
const SL_ART={
 classic:{"🍒":"cherry","🍋":"lemon","🔔":"bell","⭐":"star","💎":"gem","7️⃣":"seven"},
 egypt:{"🐫":"camel","🪲":"scarab","👁️":"eye","🏺":"vase","🐍":"snake","👑":"crown","🔺":"pyramid","🧿":"wild"},
 inca:{"🌿":"leaf","🦙":"llama","🏹":"bow","🗿":"temple","🐆":"leopard","☀️":"sun","💰":"chest","🎭":"wild"},
 asia:{"🏮":"lantern","🎋":"bamboo","☯️":"yinyang","🀄":"mahjong","🐯":"tiger","🪙":"ccoin","🐉":"dragon","🧧":"wild"},
 luxe:{"🍒":"cherry","🍋":"lemon","🔔":"bell","⭐":"star","🅱️":"bar","7️⃣":"seven","💎":"gem","👑":"wild"},
 fruits:{"🍒":"cherry","🍋":"lemon","🍊":"orange","🍇":"grapes","🔔":"bell","7️⃣":"seven","⭐":"wild"},
 neon:{"💠":"crystal","⚡":"bolt","🔷":"rhomb","💎":"ngem","7️⃣":"nseven","⭐":"wild"},
 treasure:{"🪙":"coin","🏺":"vase","🗝️":"key","💰":"chest","👑":"crown","💎":"ruby","⭐":"wild"}
};
const SL_IDS=["slots","slots5","fruits","neon","treasure"];
const SL_LADDER={10:[10,20,50,100,200,500],25:[25,50,100,250,500],50:[50,100,250,500]};
const slGame=id=>{
  if(id==="slots") return {id,skin:"classic",cols:3,min:10,stat:"slots",lines:[[1,1,1]],syms:SLOT_SYMBOLS,wild:null,name:T("slots"),
    pays:SLOT_SYMBOLS.map(s=>[s,[SLOT_PAY[s]]]),draw:()=>SLOT_SYMBOLS[weightedSymbol()],eval:evalClassic};
  if(id==="slots5"){ const k=S.s5theme,t=S5_THEMES[k],all=[...t.symbols,t.wild],pool=[]; t.symbols.forEach(([s],i)=>{ for(let n=0;n<S5_WEIGHTS[i];n++) pool.push(s); }); for(let n=0;n<S5_WILD_WEIGHT;n++) pool.push(t.wild[0]);
    return {id,skin:k,cols:5,min:50,stat:"slots5",lines:S5_LINES,syms:all.map(a=>a[0]),wild:t.wild[0],name:T("th_"+k),
      pays:all.map(([s,p])=>[s,[.25,.5,1].map(f=>Math.round(p*f)/S5_SCALE)]),draw:()=>pool[randomInt(pool.length)],eval:(g,b)=>evalTheme(g,b,k)}; }
  const cfg=SLOT_LAB[id],lines=SLOT_LAB_LINES[cfg.cols];
  return {id,skin:id,cols:cfg.cols,min:cfg.min,stat:cfg.stat,lines,syms:Object.keys(cfg.pay),wild:"⭐",name:slotLabCopy()[id][0],
    pays:Object.entries(cfg.pay).map(([s,p])=>[s,p.map(m=>m/lines.length)]),draw:()=>cfg.pool[randomInt(cfg.pool.length)],eval:(g,b)=>evalLab(g,b,id)};
};
function slGrid(g){ return Array.from({length:g.cols},()=>[g.draw(),g.draw(),g.draw()]); }
const symHTML=(skin,s,cls)=>{ const names=Object.values(SL_ART[skin]),i=names.indexOf(SL_ART[skin][s]); return '<i class="sy'+(cls||"")+'" style="--n:'+names.length+';--i:'+i+'"></i>'; };

/* ---- state ---- */
let SG=null, slBusy=false, slAuto=false, slAutoTimer=0, slRun=null, slBoards={}, slCycle=0, slBigTimer=0;
const slBetOf=()=>S.slotBets[SG.id]||SG.min;
function slSteps(min){ const base=SL_LADDER[min],out=[...base]; for(let k=10;k<=1000;k*=10) for(const v of base.slice(-3)) out.push(v*k); return [...new Set(out)].sort((a,b)=>a-b); }

function stopAllAutoSpins(){ slAuto=false; clearTimeout(slAutoTimer); if(SG) slPaintAuto(); }
document.addEventListener("visibilitychange",()=>{ if(document.hidden){ stopAllAutoSpins(); slSettle(); } });
addEventListener("pagehide",stopAllAutoSpins);

/* ---- drawing ---- */
const slCell=(s,cls)=>'<div class="sc'+(cls||"")+'">'+symHTML(SG.skin,s)+'</div>';
function slRest(col){ const r=$("sl-reels").children[col]; r.className="reel_"; r.innerHTML='<div class="strip_">'+slBoards[SG.skin][col].map(s=>slCell(s)).join("")+'</div>'; }
function slDrawAll(){
  const box=$("sl-reels"); box.innerHTML='<div class="reel_"></div>'.repeat(SG.cols);
  for(let c=0;c<SG.cols;c++) slRest(c);
}
function slPaintAuto(){ const b=$("sl-auto"); b.querySelector("span").textContent=slAuto?slt("autoStop"):slt("auto"); b.classList.toggle("on",slAuto); b.setAttribute("aria-pressed",String(slAuto)); }
function slMeter(label,val,cls){ const m=$("sl-meter"); m.className="cab-meter"+(cls?" "+cls:""); m.innerHTML='<span dir="auto">'+esc(label)+'</span>'+(val===undefined?"":'<b id="sl-amt">'+fmt(val)+'</b>'); }
function slPaint(){
  if(!SG||!SL_IDS.includes(current)) return;
  SG=slGame(current); const sec=$("s-slot"),bet=slBetOf();
  sec.dataset.skin=SG.skin; sec.style.setProperty("--cols",SG.cols);
  $("sl-bg").style.backgroundImage="url(img/bg_"+SG.skin+".webp)"; $("sl-cab").src="img/cab_"+SG.skin+".webp";
  $("slot-title").textContent=current==="slots5"?T("slots5"):SG.name; $("sl-sign").textContent=SG.name;
  $("sl-bet").textContent=fmt(bet); $("sl-bet-l").textContent=slt("bet")+(SG.lines.length>1?" · "+slt("lines",{n:SG.lines.length}):"");
  $("sl-minus").disabled=slBusy||bet<=SG.min; $("sl-plus").disabled=slBusy||!slSteps(SG.min).some(v=>v>bet&&v<=S.chips);
  $("sl-spin").querySelector("span").textContent=slBusy?slt("stop"):slt("spin"); $("sl-spin").classList.toggle("busy",slBusy);
  $("sl-info").querySelector("span").textContent=slt("info"); $("sl-pay-x").textContent=slt("close"); slPaintAuto();
  const tabs=$("sl-tabs"); tabs.classList.toggle("hidden",current!=="slots5");
  if(current==="slots5") tabs.innerHTML=S5_ORDER.map(k=>'<button data-th="'+k+'" class="'+(k===S.s5theme?"sel":"")+'">'+esc(T("th_"+k))+'</button>').join("");
}
function enterSlot(){
  slQuiet(); SG=slGame(current); const bet=slBetOf(); if(bet>S.chips||bet<SG.min) S.slotBets[SG.id]=[...slSteps(SG.min)].reverse().find(v=>v<=S.chips)||SG.min;
  if(!slBoards[SG.skin]) slBoards[SG.skin]=slGrid(SG);
  slPaint(); slDrawAll(); slMeter(slt("luck")); checkBroke();
}
$("sl-tabs").onclick=e=>{ const b=e.target.closest("[data-th]"); if(!b||b.dataset.th===S.s5theme) return; stopAllAutoSpins(); slSettle(); S.s5theme=b.dataset.th; save(); blip(720,.03); enterSlot(); };
function slStep(d){ stopAllAutoSpins(); if(slBusy) return; const st=slSteps(SG.min),bet=slBetOf(); const v=d>0?st.find(x=>x>bet&&x<=S.chips):[...st].reverse().find(x=>x<bet);
  if(v){ S.slotBets[SG.id]=v; save(); sfxClack(); haptic(8); slQuiet(); slMeter(slt("luck")); slPaint(); } }
$("sl-minus").onclick=()=>slStep(-1); $("sl-plus").onclick=()=>slStep(1);

/* ---- win show ---- */
const SL_COL=["#ffe04a","#ff5d6c","#4fd2ff","#7dff7a","#ff8bf0","#ffa13d","#b79bff","#3dffd0","#fff","#ff7ab0"];
function slQuiet(){ clearInterval(slCycle); clearTimeout(slBigTimer); slCycle=0; $("sl-lines").innerHTML=""; $("sl-reels").classList.remove("lit"); $("s-slot").classList.remove("won"); $("sl-big").classList.remove("on"); $("sl-tag").classList.remove("on"); }
function slLight(hits){
  const reels=$("sl-reels"); reels.classList.add("lit"); reels.querySelectorAll(".sc.hit").forEach(e=>e.classList.remove("hit"));
  hits.forEach(h=>h.cells.forEach(([c,r])=>{ const e=reels.children[c]?.firstElementChild.children[r]; if(e) e.classList.add("hit"); }));
  const w=100/SG.cols; $("sl-lines").innerHTML=hits.filter(h=>!h.pair).map(h=>{ const p=SG.lines[h.line].map((r,c)=>((c+.5)*w).toFixed(1)+","+((r+.5)*100/3).toFixed(1)).join(" ");
    return '<polyline points="'+p+'" class="ln0"/><polyline points="'+p+'" style="stroke:'+SL_COL[h.line%10]+'"/>'; }).join("");
}
function slShow(res){
  $("s-slot").classList.add("won"); slLight(res.hits);
  if(res.hits.length>1&&!prefersReducedMotion()){ let i=-1; slCycle=setInterval(()=>{ i=(i+1)%(res.hits.length+1); const tag=$("sl-tag");
    if(i===res.hits.length){ slLight(res.hits); tag.classList.remove("on"); return; }
    const h=res.hits[i]; slLight([h]); tag.textContent="+"+fmt(h.amount); tag.style.left=((h.cells[1][0]+.5)*100/SG.cols)+"%"; tag.style.top=((h.cells[1][1]+.86)*100/3)+"%"; tag.classList.add("on"); },1250); }
}
function slBig(amount,mult){
  const b=$("sl-big"); b.innerHTML='<span dir="auto">'+esc(slt(mult>=25?"huge":"big"))+'</span><b>0</b>'; b.classList.add("on"); countTo2(b.lastChild,amount,1300);
  coinRain(Math.min(2.4,.7+mult/25)); haptic([40,50,40,50,90]); slBigTimer=setTimeout(()=>b.classList.remove("on"),2900);
}
$("sl-big").onclick=()=>$("sl-big").classList.remove("on");
function countTo2(el,to,d){ if(!el) return; if(prefersReducedMotion()){ el.textContent=fmt(to); return; } const t0=performance.now(); (function f(n){ const k=Math.min(1,(n-t0)/d); el.textContent=fmt(Math.round(to*(1-Math.pow(1-k,2)))); if(k<1&&el.isConnected) requestAnimationFrame(f); })(t0); }

/* ---- one spin ---- */
const sfxStop=()=>{ tone(150,.09,"triangle",.13); tone(420,.03,"square",.03); };
/* a reel is held back only while a strong line is still really possible */
function slTease(grid,upto){
  const top=SG.pays.filter(p=>p[0]!==SG.wild).slice(-(SG.id==="slots"?3:2)).map(p=>p[0]);
  return upto>=(SG.cols===3?2:3)&&SG.lines.some(l=>{ const q=l.slice(0,upto).map((r,c)=>grid[c][r]),t=q.find(s=>s!==SG.wild)||SG.wild; return (top.includes(t)||t===SG.wild)&&q.every(s=>s===t||s===SG.wild); });
}
function slSpin(auto,free){
  if(slBusy){ if(!auto){ stopAllAutoSpins(); slHurry(); } return; }
  if(!auto) stopAllAutoSpins();
  const bet=free?slFreeBet():slBetOf(); if(!free&&S.chips<bet){ stopAllAutoSpins(); toast(T("t_toolow")); checkBroke(); return; }
  slQuiet(); ac(); S.stats.spins++; if(free) S.free--; else { addChips(-bet); wager(bet); }
  const grid=slGrid(SG),res=SG.eval(grid,bet),old=slBoards[SG.skin];
  /* the spin is already decided: if the page closes now, exactly its win is paid next time */
  if(res.payout) S.pending[current]=res.payout; else delete S.pending[current]; S.pendingSpin=!!res.payout; save();
  slBusy=true; slBoards[SG.skin]=grid; slRun={bet,free:!!free,res,anims:[],left:SG.cols,tick:0}; slPaint(); refreshChips(); slMeter(free?xt("freet"):slt("bet"),bet); haptic(18);
  if(prefersReducedMotion()){ slSettle(); return; }
  const run=slRun; let total=0,extra=0;
  run.tick=setInterval(()=>tone(520+Math.random()*90,.018,"square",.012),68);
  for(let c=0;c<SG.cols;c++){
    const reel=$("sl-reels").children[c],tease=slTease(grid,c); if(tease) extra+=850;
    const D=720+c*190+extra,N=Math.round(D/46),n=N+7,h=100/n; total=D;
    let html=slCell(SG.draw()); grid[c].forEach(s=>html+=slCell(s)); for(let i=0;i<N;i++) html+=slCell(SG.draw()," bl"); old[c].forEach(s=>html+=slCell(s));
    reel.className="reel_ run"; reel.innerHTML='<div class="strip_">'+html+'</div>'; const st=reel.firstChild,y=k=>"translate3d(0,"+(-k*h).toFixed(4)+"%,0)";
    const a=st.animate([{transform:y(N+4),easing:"cubic-bezier(.45,0,.9,.55)"},{transform:y(N+3.1),offset:Math.min(.2,130/D),easing:"linear"},{transform:y(.78),offset:1-150/D,easing:"cubic-bezier(.2,.7,.3,1)"},{transform:y(1)}],{duration:D,fill:"both"});
    run.anims.push(a); if(tease) run.tease=setTimeout(()=>{ if(slRun===run&&!run.fast){ reel.classList.add("tease"); tone(660,.25,"sine",.05); } },D-extra-190+(extra-850));
    a.onfinish=()=>{ if(slRun!==run) return; slRest(c); sfxStop(); haptic(6); if(--run.left===0) slEnd(); };
  }
}
function slHurry(){ if(!slRun||slRun.fast) return; slRun.fast=true; slRun.anims.forEach((a,i)=>{ if(a.playState==="running") a.updatePlaybackRate(5-i*.4); }); }
function slSettle(){ if(!slRun) return; slRun.anims.forEach(a=>{ a.onfinish=null; a.cancel(); }); for(let c=0;c<SG.cols;c++) slRest(c); slEnd(); }
function slEnd(){
  const {bet,res,tick,free}=slRun; clearInterval(tick); slRun=null; slBusy=false; S.pendingSpin=false;
  if(res.payout) addChips(res.payout);
  recordOutcome(SG.stat,res.payout-(free?0:bet));
  if(res.payout){ const m=res.payout/bet; slShow(res); slMeter(slt(m<1?"ret":"win"),res.payout,m<1?"":"win"); countTo2($("sl-amt"),res.payout,m>=10?1300:450);
    if(m>=10){ slBig(res.payout,m); sfxBigWin(); } else if(m>=1){ sfxWin(); haptic(30); } else sfxChip(); }
  else slMeter(slt("none"));
  slPaint(); refreshChips(); checkBroke();
  clearTimeout(slAutoTimer); if(slAuto){ if(S.chips<bet){ stopAllAutoSpins(); toast(T("t_toolow")); } else slAutoTimer=setTimeout(()=>{ if(slAuto&&SL_IDS.includes(current)&&!slBusy) slSpin(true); },res.payout>=bet*10?3000:res.payout?1300:600); }
}
$("sl-spin").onclick=()=>slSpin(false);
$("sl-win").onclick=()=>{ if(slBusy) slHurry(); };
$("sl-auto").onclick=()=>{ if(slAuto){ stopAllAutoSpins(); return; } slAuto=true; slPaintAuto(); blip(700,.03); if(!slBusy) slSpin(true); };

/* ---- paytable ---- */
function slOpenPay(){
  const bet=slBetOf(),sk=SG.skin,rows=[...SG.pays].reverse(),k=SG.pays[0][1].length;
  $("sl-pay-t").textContent=slt("pay"); $("sl-pay-s").textContent=slt("atBet",{a:fmt(bet)})+(SG.id==="slots"?"":" · "+slt("ltr"));
  $("sl-pay-b").innerHTML='<div class="pays k'+k+'">'+rows.map(([s,p])=>'<div class="pr'+(s===SG.wild?" w":"")+'">'+symHTML(sk,s)+'<div>'+p.map((m,i)=>'<span><small>×'+(3+i)+'</small> <b>'+fmt(Math.floor(bet*m+1e-6))+'</b></span>').join("")+(s===SG.wild?'<em>'+esc(slt("wild"))+'</em>':"")+'</div></div>').join("")+
    (SG.id==="slots"?'<div class="pr"><i class="pairic">2</i><div><span><small>'+esc(slt("pair"))+'</small> <b>'+fmt(Math.floor(bet*.75))+'</b></span></div></div>':"")+'</div>'+
    (SG.lines.length>1?'<h4>'+esc(slt("ways"))+'</h4><div class="ways">'+SG.lines.map((l,i)=>'<div class="wy" style="--c:'+SG.cols+';--w:'+SL_COL[i%10]+'">'+[0,1,2].map(r=>l.map(x=>'<u'+(x===r?' class="on"':"")+'></u>').join("")).join("")+'</div>').join("")+'</div>':"");
  $("ov-pay").dataset.skin=sk; $("ov-pay").classList.add("on"); $("sl-pay-b").scrollTop=0;
}
$("sl-info").onclick=()=>{ if(!slBusy){ stopAllAutoSpins(); blip(620,.03); slOpenPay(); } };
$("sl-pay-x").onclick=()=>$("ov-pay").classList.remove("on");
$("ov-pay").addEventListener("click",e=>{ if(e.target===$("ov-pay")) $("ov-pay").classList.remove("on"); });
const backStepSlots=backStep;
backStep=function(){ if($("ov-pay").classList.contains("on")){ $("ov-pay").classList.remove("on"); return true; } return backStepSlots(); };

/* ---- leaving mid-spin: the machine stops at once and pays ---- */
const goSlots=go;
go=function(name){
  if(SL_IDS.includes(current)&&name!==current){ stopAllAutoSpins(); slSettle(); slQuiet(); const f=document.querySelector(".coinfx"); if(f) f.remove(); }
  goSlots(name); document.body.classList.toggle("in-slot",SL_IDS.includes(current));
};

/* ---- machine pictures on the hall cards ---- */
const makeGameCardSlots=makeGameCard;
makeGameCard=function(game){ const c=makeGameCardSlots(game); if(SL_IDS.includes(game.id)){ c.classList.add("mach"); c.querySelector(".em").innerHTML='<img alt="" src="img/th_'+game.id+'.webp">'; } return c; };
const applyLangSlots=applyLang;
applyLang=function(){ const r=applyLangSlots.apply(this,arguments); if(SG&&SL_IDS.includes(current)){ slPaint(); if(!slBusy) slMeter(slt("luck")); } return r; };
