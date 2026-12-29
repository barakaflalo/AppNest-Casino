"use strict";
/* =========================================================================
   LIVE TABLES — blackjack and European roulette.
   Rules, odds and payouts are identical to 2.5.0; only the table is new.
   ========================================================================= */

/* ---------------- BLACKJACK ---------------- */
let bjDeck=[],bjPlayer=[],bjDealer=[],bjBet=25,bjState="bet",bjDoubled=false;
let bjBusy=false,bjChip=25,bjRun=0,bjOrder=[];
const BJ_CHIPS=[25,100,500,1000];
function bjValue(hand){
  let total=0,aces=0;
  hand.forEach(c=>{ let v=c.r+1; if(v>10)v=10; if(c.r===0){v=11;aces++;} total+=v; });
  while(total>21&&aces>0){ total-=10; aces--; }
  return total;
}
function bjSoft(hand){ let t=0,a=0; hand.forEach(c=>{t+=Math.min(10,c.r+1); if(c.r===0)a++;}); return a>0&&t+10<=21&&t+10!==21; }
function isBlackjack(hand){ return hand.length===2&&bjValue(hand)===21; }
const bjWait=(ms,fn)=>{ const id=bjRun; setTimeout(()=>{ if(id===bjRun) fn(); },motionMs(ms,20)); };

function bjSaveRound(){ S.bjRound={deck:bjDeck,player:bjPlayer,dealer:bjDealer,bet:bjBet,doubled:bjDoubled}; save(); }
function enterBJ(){
  bjRun++; bjBusy=false;
  mountDealer($("bj-dlr"),"noa"); $("bj-name").textContent=lt("noa");
  $("bj-result").textContent=""; $("bj-result").className="lv-result";
  const r=S.bjRound;
  if(r){                                   // a hand in progress always continues where it stopped
    bjDeck=r.deck.slice(); bjPlayer=r.player.slice(); bjDealer=r.dealer.slice(); bjBet=r.bet; bjDoubled=r.doubled; bjState="play";
    $("bj-player").innerHTML=""; $("bj-dealer").innerHTML=""; renderBJ(true); bjPaint(); toast(lt("resume"));
    if(isBlackjack(bjPlayer)||bjDoubled||bjValue(bjPlayer)>=21) bjWait(700,()=>bjValue(bjPlayer)>21?bjFinish():bjStand());
    return;
  }
  bjState="bet"; bjPlayer=[]; bjDealer=[]; bjDoubled=false;
  bjBet=S.chips<25?0:Math.min(Math.max(25,bjBet),S.chips); bjOrder=[];
  $("bj-player").innerHTML=""; $("bj-dealer").innerHTML="";
  renderBJ(true); bjPaint(); bjWait(450,()=>say("bj-bubble","bj","hi")); checkBroke();
}
/* cards are added one by one and never rebuilt, so only new cards move */
function syncHand(el,hand,hideIdx,delay){
  while(el.children.length>hand.length) el.lastChild.remove();
  hand.forEach((c,i)=>{
    const down=i===hideIdx,key=c.r+"-"+c.s+(down?"d":""); let w=el.children[i];
    if(!w){ w=document.createElement("div"); w.className="lcard deal"; w.style.setProperty("--d",(delay?delay(i):0)+"ms"); w.innerHTML=cardHTML(c,down); el.appendChild(w); w.dataset.k=key; }
    else if(w.dataset.k!==key){ w.className="lcard flip"; w.style.setProperty("--d","0ms"); w.dataset.k=key; w.innerHTML=cardHTML(c,down); }
  });
  el.dataset.n=Math.min(9,hand.length);
}
function renderBJ(hide,delays){
  syncHand($("bj-dealer"),bjDealer,hide?1:-1,delays&&(i=>delays*(i*2+1)));
  syncHand($("bj-player"),bjPlayer,-1,delays&&(i=>delays*(i*2)));
  const p=$("bj-ptotal"),d=$("bj-dtotal"),pv=bjValue(bjPlayer);
  p.textContent=bjPlayer.length?(bjState==="play"&&bjSoft(bjPlayer)?(pv-10)+" / "+pv:pv):""; p.classList.toggle("bust",pv>21);
  d.textContent=bjDealer.length?(hide?bjValue([bjDealer[0]]):bjValue(bjDealer)):""; d.classList.toggle("bust",!hide&&bjValue(bjDealer)>21);
}
function bjPaint(){
  const betting=bjState==="bet"||bjState==="done";
  $("s-bj").dataset.phase=bjState;
  $("bj-spot").innerHTML=(bjBet?stackHTML(bjBet):"")+'<b>'+(bjBet?fmt(bjBet):"")+'</b>'; $("bj-spot").classList.toggle("empty",!bjBet);
  $("bj-spot").setAttribute("aria-label",lt("yourbet")+" "+fmt(bjBet));
  $("bj-betdock").classList.toggle("hidden",!betting); $("bj-play-row").classList.toggle("hidden",betting);
  buildTray($("bj-tray"),BJ_CHIPS,bjChip,bjAddChip);
  $("bj-deal").disabled=!bjBet||bjBusy; $("bj-clear").disabled=!bjBet; $("bj-x2").disabled=!bjBet||bjBet*2>S.chips;
  const lock=bjState!=="play"||bjBusy;
  $("bj-hit").disabled=lock; $("bj-stand").disabled=lock; $("bj-double").disabled=lock||bjPlayer.length!==2||bjDoubled||S.chips<bjBet;
  $("bj-clear").textContent=lt("clear"); $("bj-x2").textContent=lt("x2"); $("bj-undo").textContent=lt("undo"); $("bj-undo").disabled=!bjOrder.length;
  $("bj-place").textContent=lt("place");
}
function bjFreshTable(){          // after a finished hand, touching the bet clears the cards
  if(bjState!=="done") return; bjRun++; bjState="bet"; bjPlayer=[]; bjDealer=[]; $("bj-result").textContent=""; $("bj-result").className="lv-result"; renderBJ(true);
}
function bjAddChip(v,btn){
  if(bjBusy||(bjState!=="bet"&&bjState!=="done")) return;
  bjFreshTable(); bjChip=v;
  if(bjBet+v>S.chips){ toast(T("t_toolow")); bjPaint(); return; }
  flyChip(v,btn,$("bj-spot")); bjBet+=v; bjOrder.push(v); sfxClack(); haptic(8); bjPaint();
}
$("bj-undo").onclick=()=>{ const v=bjOrder.pop(); if(!v) return; bjFreshTable(); bjBet=Math.max(0,bjBet-v); sfxClack(); bjPaint(); };
$("bj-clear").onclick=()=>{ bjFreshTable(); bjBet=0; bjOrder=[]; blip(500,.04); bjPaint(); };
$("bj-x2").onclick=()=>{ if(bjBet*2>S.chips) return; bjFreshTable(); bjOrder.push(bjBet); bjBet*=2; sfxClack(); haptic(8); bjPaint(); };

$("bj-deal").onclick=()=>{
  if(bjBusy||(bjState!=="bet"&&bjState!=="done")) return;
  if(!bjBet){ toast(T("place_bet")); return; }
  if(S.chips<bjBet){ toast(T("t_toolow")); checkBroke(); return; }
  ac(); bjRun++; bjBusy=true; bjOrder=[];
  addChips(-bjBet); S.stats.hands++; wager(bjBet);
  bjDeck=freshDeck(); bjDoubled=false; bjPlayer=[bjDeck.pop()]; bjDealer=[bjDeck.pop()]; bjPlayer.push(bjDeck.pop()); bjDealer.push(bjDeck.pop());
  bjState="play"; bjSaveRound();
  $("bj-player").innerHTML=""; $("bj-dealer").innerHTML=""; $("bj-result").textContent=""; $("bj-result").className="lv-result";
  $("bj-bubble").classList.remove("on"); mood($("bj-dlr"),"idle");
  const gap=motionMs(230,0); renderBJ(true,gap); $("bj-ptotal").textContent=""; $("bj-dtotal").textContent=""; bjPaint();
  for(let i=0;i<4;i++) bjWait(gap*i+80,()=>{ sfxCard(); haptic(6); });
  bjWait(gap*4+260,()=>{ bjBusy=false; renderBJ(true); bjPaint(); if(isBlackjack(bjPlayer)){ mood($("bj-dlr"),"wow"); bjWait(500,bjStand); } else say("bj-bubble","bj","turn",1800); });
};
function bjDraw(){ bjPlayer.push(bjDeck.pop()); bjSaveRound(); sfxCard(); haptic(8); renderBJ(true); }
$("bj-hit").onclick=()=>{
  if(bjState!=="play"||bjBusy) return; $("bj-bubble").classList.remove("on"); bjDraw();
  const v=bjValue(bjPlayer);
  if(v>21){ bjBusy=true; bjPaint(); bjWait(620,()=>{bjBusy=false;bjFinish();}); }
  else if(v===21){ say("bj-bubble","bj","s21",1300); bjPaint(); }
  else bjPaint();
};
$("bj-double").onclick=()=>{
  if(bjState!=="play"||bjBusy||S.chips<bjBet||bjPlayer.length!==2) return;
  addChips(-bjBet); wager(bjBet); flyChip(chipStack(bjBet)[0]||25,$("bj-bal"),$("bj-spot"));
  bjBet*=2; bjDoubled=true; bjBusy=true; bjDraw(); bjPaint();
  bjWait(700,()=>{ bjBusy=false; bjValue(bjPlayer)>21?bjFinish():bjStand(); });
};
$("bj-stand").onclick=()=>bjStand();
function bjStand(){
  if(bjState!=="play"||bjBusy) return;
  bjState="dealer"; bjPaint(); if(!isBlackjack(bjPlayer)) say("bj-bubble","bj","me",1200);
  bjWait(420,()=>{ sfxCard(); renderBJ(false);
    const step=()=>{ if(bjValue(bjDealer)<17){ bjDealer.push(bjDeck.pop()); sfxCard(); renderBJ(false); bjWait(780,step); } else bjFinish(); };
    bjWait(720,step); });
}
function bjFinish(){
  bjState="done"; S.bjRound=null; renderBJ(false);
  const pv=bjValue(bjPlayer),dv=bjValue(bjDealer),res=$("bj-result"),dl=$("bj-dlr"),before=S.chips,stake=bjBet;
  let payout=0,cls="lose",msg=T("lose"),line="bad",nat=false;
  if(pv>21){ msg=T("bust"); line="bust"; }
  else if(isBlackjack(bjPlayer)&&!isBlackjack(bjDealer)){ payout=Math.floor(bjBet*2.5); cls="win"; nat=true; line="nat"; msg=T("blackjack",{a:fmt(payout-bjBet)}); }
  else if(dv>21){ payout=bjBet*2; cls="win"; line="dbust"; msg=T("dealer_bust",{a:fmt(payout-bjBet)}); }
  else if(pv>dv){ payout=bjBet*2; cls="win"; line="good"; msg=T("win",{a:fmt(payout-bjBet)}); }
  else if(pv===dv){ payout=bjBet; cls="push"; line="push"; msg=T("push"); }
  const profit=payout-stake;
  if(payout>0) addChips(payout);
  recordOutcome("blackjack",profit); if(payout>0) countTo($("bj-bal"),before,S.chips);
  res.className="lv-result show "+cls+(nat?" nat":""); res.textContent=msg;
  mood(dl,cls==="win"?(nat?"wow":"happy"):cls==="push"?"idle":pv>21?"sad":"idle",2600); say("bj-bubble","bj",line);
  if(cls==="win"){ nat||profit>=1000?sfxBigWin():sfxWin(); haptic(nat?[30,40,30,40,80]:[25,40,45]); coinRain(nat||profit>=1000?1.3:.35);
    chipStack(profit,5).forEach((v,i)=>flyChip(v,$("bj-dealer"),$("bj-spot"),i*70)); }
  else if(cls==="push") sfxChip(); else { sfxLose(); haptic(60); chipStack(stake,5).forEach((v,i)=>flyChip(v,$("bj-spot"),$("bj-dlr"),i*60)); }
  if(bjDoubled) bjBet=Math.floor(bjBet/2);
  bjDoubled=false; bjBet=S.chips<25?0:Math.min(bjBet,S.chips); bjOrder=[];
  bjBusy=true; bjPaint(); bjWait(500,()=>{ bjBusy=false; bjPaint(); }); checkBroke();
}

/* ---------------- ROULETTE — European, single zero ---------------- */
const ROU_ORDER=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const RED=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const colorOf=n=>n===0?"green":(RED.has(n)?"red":"black");
let roulHistory=[],roulChip=25,roulBets={},roulBetOrder=[],roulLast=null,spinningWheel=false;
const ROU_CHIPS=[10,25,100,500,1000];
const OUTSIDE={
  red:{pay:2,test:n=>colorOf(n)==="red"},black:{pay:2,test:n=>colorOf(n)==="black"},
  even:{pay:2,test:n=>n!==0&&n%2===0},odd:{pay:2,test:n=>n%2===1},
  low:{pay:2,test:n=>n>=1&&n<=18},high:{pay:2,test:n=>n>=19&&n<=36},
  d1:{pay:3,test:n=>n>=1&&n<=12},d2:{pay:3,test:n=>n>=13&&n<=24},d3:{pay:3,test:n=>n>=25&&n<=36},
  c1:{pay:3,test:n=>n>=1&&n%3===1},c2:{pay:3,test:n=>n>=1&&n%3===2},c3:{pay:3,test:n=>n>=1&&n%3===0}
};
const betDef=key=>key[0]==="n"?{pay:36,test:x=>x===parseInt(key.slice(1),10)}:OUTSIDE[key];
const roulStake=()=>Object.values(roulBets).reduce((a,b)=>a+b,0);
function enterRoulette(){
  roulBets={}; roulBetOrder=[];
  mountDealer($("roul-dlr"),"victor"); mountDealer($("rw-dlr"),"victor"); $("roul-result").textContent="";
  buildRouletteTable(); renderRoulHistory(); roulPaint(); setTimeout(()=>{ if(current==="roul") say("roul-bubble","ro","hi"); },450); checkBroke();
}
/* upright layout: every number is a wide, easy-to-touch cell and the whole table fits the phone */
function buildRouletteTable(){
  const w=$("roul-table"); w.innerHTML="";
  const add=(key,label,cls,up,side)=>{ const d=document.createElement("div"); d.className="rc "+cls; d.dataset.key=key; d.style.setProperty("--p",up); d.style.setProperty("--l",side);
    d.innerHTML='<i>'+label+'</i>'; d.onclick=()=>placeRouletteBet(key); buttonize(d,key==="red"||key==="black"?key:label.replace(/<[^>]+>/g,"")); w.appendChild(d); };
  add("n0","0","green zero","1/3/2/6","1/1/4/2");
  for(let r=0;r<12;r++) for(let c=0;c<3;c++){ const n=r*3+c+1; add("n"+n,String(n),colorOf(n),(r+2)+"/"+(c+3),(3-c)+"/"+(r+2)); }
  [["low","1–18",2],["even","EVEN",4],["red",'<em class="dia r"></em>',6],["black",'<em class="dia b"></em>',8],["odd","ODD",10],["high","19–36",12]].forEach(([k,l,r])=>add(k,l,"out v",r+"/1/"+(r+2)+"/2","5/"+r+"/6/"+(r+2)));
  [["d1","1st 12",2],["d2","2nd 12",6],["d3","3rd 12",10]].forEach(([k,l,r])=>add(k,l,"out v",r+"/2/"+(r+4)+"/3","4/"+r+"/5/"+(r+4)));
  ["c1","c2","c3"].forEach((k,i)=>add(k,"2:1","out","14/"+(i+3),(3-i)+"/14"));
}
function placeRouletteBet(key){
  if(spinningWheel) return;
  clearRoulWin();
  if(S.chips-roulStake()<roulChip){ toast(T("t_toolow")); return; }
  const btn=document.querySelector('#roul-chips .tchip.sel'); flyChip(roulChip,btn,document.querySelector('#roul-table .rc[data-key="'+key+'"]'));
  roulBets[key]=(roulBets[key]||0)+roulChip; roulBetOrder.push({key,amount:roulChip}); sfxClack(); haptic(8); roulPaint();
}
function clearRoulWin(){ document.querySelectorAll("#roul-table .win,#roul-table .hit").forEach(c=>c.classList.remove("win","hit")); $("roul-table").classList.remove("settled"); }
function refreshRouletteChips(){
  document.querySelectorAll("#roul-table .rc").forEach(c=>{
    const v=roulBets[c.dataset.key]; let e=c.querySelector(".pchip");
    if(v){ if(!e){ e=document.createElement("span"); e.className="pchip"; c.appendChild(e); }
      const t=CHIP_SET.find(x=>x<=v)||10; e.style.backgroundImage="url("+chipSrc(t)+")"; e.innerHTML="<b>"+compact(v)+"</b>"; }
    else if(e) e.remove();
  });
}
function updateRoulTotal(){ $("roul-totalbet").textContent=fmt(roulStake()); }
function roulPaint(){
  refreshRouletteChips(); updateRoulTotal();
  buildTray($("roul-chips"),ROU_CHIPS,roulChip,v=>{ roulChip=v; blip(700,.03); roulPaint(); });
  const st=roulStake(),has=st>0,again=!has&&roulLast,ls=again?Object.values(roulLast).reduce((a,b)=>a+b,0):0;
  $("roul-clear").disabled=!has||spinningWheel; $("roul-undo").disabled=!roulBetOrder.length||spinningWheel;
  $("roul-again").textContent=again?lt("again"):lt("x2"); $("roul-again").disabled=spinningWheel||(again?ls>S.chips:!has||st*2>S.chips);
  $("roul-spin").disabled=!has||spinningWheel;
}
$("roul-clear").onclick=()=>{ if(spinningWheel) return; roulBets={}; roulBetOrder=[]; blip(500,.04); roulPaint(); };
$("roul-undo").onclick=()=>{
  if(spinningWheel||!roulBetOrder.length) return;
  const l=roulBetOrder.pop();
  if(l.prev) roulBets=l.prev; else { roulBets[l.key]-=l.amount; if(roulBets[l.key]<=0) delete roulBets[l.key]; }
  sfxClack(); roulPaint();
};
$("roul-again").onclick=()=>{
  if(spinningWheel) return; clearRoulWin(); const prev={...roulBets};
  if(!roulStake()){ if(!roulLast) return; roulBets={...roulLast}; } else for(const k in roulBets) roulBets[k]*=2;
  if(roulStake()>S.chips){ roulBets=prev; toast(T("t_toolow")); return; }
  roulBetOrder.push({prev}); sfxClack(); haptic(8); roulPaint();
};

/* the winning number is drawn first; the wheel only acts it out */
let wheelAngle=0,wheelSkip=null;
function wheelPose(rotor,ball,rad){
  $("rw-rotor").style.transform="rotate("+rotor+"deg)";
  const a=ball*Math.PI/180; $("rw-ball").style.transform="translate(-50%,-50%) translate("+(Math.sin(a)*rad*50)+"cqw,"+(-Math.cos(a)*rad*50)+"cqw)";
}
$("roul-spin").onclick=()=>{
  if(spinningWheel) return;
  const staked=roulStake();
  if(staked<=0){ toast(T("place_bet")); return; }
  if(staked>S.chips){ toast(T("t_toolow")); return; }
  ac(); spinningWheel=true; clearRoulWin(); addChips(-staked); S.stats.spins++; wager(staked); save(); roulPaint();
  const win=randomInt(37),seg=360/37,pocket=ROU_ORDER.indexOf(win)*seg,dur=motionMs(5400,60),r0=wheelAngle%360,t0=performance.now();
  const num=$("rw-num"); num.className="rw-num"; num.textContent=""; $("roul-result").textContent=lt("skip"); $("roul-result").className="rw-msg";
  mood($("rw-dlr"),"idle"); $("ov-wheel").classList.add("on"); say("rw-bubble","ro","go",2200);
  const LAND=.80; let lastPin=0,done=false,skip=false; wheelSkip=()=>{skip=true;};
  const settle=()=>{
    if(done) return; done=true; wheelSkip=null;
    const rot=r0-330; wheelAngle=rot; wheelPose(rot,rot+pocket,.472);
    num.textContent=win; num.className="rw-num on "+colorOf(win); sfxClack(); haptic([20,30,50]);
    const pay=roulPay(win); $("roul-result").textContent=pay>0?T("roul_win",{n:win,a:fmt(pay)}):T("roul_lose",{n:win}); $("roul-result").className="rw-msg "+(pay>0?"win":"lose");
    mood($("rw-dlr"),pay>staked*5?"wow":pay>0?"happy":"sad"); say("rw-bubble","ro",pay>staked*5?"big":pay>0?"good":"bad",2200);
    if(pay>0) coinRain(pay>staked*5?1.4:.4);
    setTimeout(()=>{ $("ov-wheel").classList.remove("on"); resolveRoulette(win); },motionMs(1900,40));
  };
  (function f(now){
    if(done) return; const k=Math.min(1,(now-t0)/dur);
    if(k>=1||skip){ settle(); return; }
    const rot=r0-330*(1-Math.pow(1-k,1.8)),q=Math.min(1,k/LAND),off=-2340*Math.pow(1-q,2.3);
    let rad=.80; if(q>.60){ const z=(q-.60)/.40; rad=.80-.328*Math.min(1,z*1.12)+(z>.45?Math.abs(Math.sin((z-.45)*17))*.055*(1-z):0); }
    if(q>=1) rad=.472;
    wheelPose(rot,rot+pocket+(q>=1?0:off),rad);
    const pin=Math.floor(Math.abs(off)/45); if(pin!==lastPin&&q<1){ lastPin=pin; tone(q>.6?1500:700+Math.random()*120,.02,"triangle",q>.6?.05:.016); }
    requestAnimationFrame(f);
  })(t0);
};
$("ov-wheel").addEventListener("click",()=>{ if(wheelSkip) wheelSkip(); });
function roulPay(n){ let p=0; for(const k in roulBets){ const d=betDef(k); if(roulBets[k]&&d&&d.test(n)) p+=roulBets[k]*d.pay; } return p; }
function resolveRoulette(winNum){
  const staked=roulStake(),payout=roulPay(winNum),before=S.chips;
  roulHistory.unshift(winNum); if(roulHistory.length>14) roulHistory.pop(); renderRoulHistory();
  if(payout>0) addChips(payout);
  recordOutcome("roulette",payout-staked);
  document.querySelectorAll("#roul-table .rc").forEach(c=>{ const k=c.dataset.key; if(k==="n"+winNum) c.classList.add("win"); if(roulBets[k]&&betDef(k).test(winNum)) c.classList.add("hit"); });
  $("roul-table").classList.add("settled");
  if(payout>0){ toast(T("roul_win",{n:winNum,a:fmt(payout)})); payout>=500?sfxBigWin():sfxWin(); haptic([25,40,45]); countTo($("roul-bal"),before,S.chips); mood($("roul-dlr"),"happy",2600); }
  else { toast(T("roul_lose",{n:winNum})); sfxLose(); }
  roulLast={...roulBets}; roulBets={}; roulBetOrder=[]; spinningWheel=false; roulPaint(); refreshChips(); if(payout>0) $("roul-bal").textContent=fmt(before); checkBroke();
}
function renderRoulHistory(){
  $("roul-history").innerHTML=roulHistory.length?roulHistory.map(n=>'<span class="hn '+colorOf(n)+'">'+n+'</span>').join(""):'<small>'+esc(lt("nums"))+'</small>';
}
