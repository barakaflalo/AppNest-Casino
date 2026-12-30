"use strict";
/* =========================================================================
   AppNest Casino 4.1 — design shop (virtual chips only) and free slot spins.
   Everything here changes the look only, never the odds.
   ========================================================================= */
const XT={
 he:{shop:"חנות העיצובים",sub:"קונים רק בז'יטונים של המשחק",felt:"לבד השולחן",back:"גב הקלפים",room:"האולם",frame:"מסגרת הדמות",buy:"קנה ב-{a}",use:"השתמש",used:"בשימוש",mine:"שלך",less:"חסרים לך {a}",bought:"העיצוב שלך!",more:"עיצובים נוספים בחנות",freeb:"סיבוב חינם",freel:"נשארו {n} · הימור {a}",freet:"סיבוב חינם",got:"קיבלת {n} סיבובי חינם בסלוטים",info:"5 סיבובי חינם בכל יום עם הבונוס היומי, ועוד 5 כשמסיימים את שלוש המשימות",
  n:{f0:"המקורי",f1:"בורדו",f2:"כחול לילה",f3:"אמרלד",f4:"סגול מלכותי",f5:"אוניקס",f6:"יהלומים אדום",b0:"קלאסי אדום",b1:"שחור וזהב",b2:"כחול וזהב",b3:"אודם",b4:"אמרלד",b5:"ארגמן סגול",b6:"שנהב",r0:"האולם הראשי",r1:"המועדון",r2:"מונטה",r3:"אורות וגאס",a0:"זהב",a1:"כסף",a2:"אש",a3:"קשת"}},
 en:{shop:"Design shop",sub:"Paid only with the game's own chips",felt:"Table felt",back:"Card back",room:"Room",frame:"Character frame",buy:"Buy for {a}",use:"Use",used:"In use",mine:"Yours",less:"You need {a} more",bought:"The design is yours!",more:"More designs in the shop",freeb:"Free spin",freel:"{n} left · bet {a}",freet:"Free spin",got:"You got {n} free slot spins",info:"5 free spins every day with the daily bonus, and 5 more for finishing all three missions",
  n:{f0:"Original",f1:"Burgundy",f2:"Midnight blue",f3:"Emerald",f4:"Royal purple",f5:"Onyx",f6:"Red diamonds",b0:"Classic red",b1:"Black & gold",b2:"Blue & gold",b3:"Ruby",b4:"Emerald",b5:"Violet",b6:"Ivory",r0:"Main hall",r1:"The club",r2:"Monte",r3:"Vegas lights",a0:"Gold",a1:"Silver",a2:"Fire",a3:"Rainbow"}},
 ru:{shop:"Магазин дизайна",sub:"Только за игровые фишки",felt:"Сукно",back:"Рубашка карт",room:"Зал",frame:"Рамка персонажа",buy:"Купить за {a}",use:"Выбрать",used:"Выбрано",mine:"Ваше",less:"Не хватает {a}",bought:"Дизайн ваш!",more:"Больше в магазине",freeb:"Бесплатный спин",freel:"Осталось {n} · ставка {a}",freet:"Бесплатный спин",got:"Получено бесплатных спинов: {n}",info:"5 бесплатных спинов каждый день с бонусом и ещё 5 за все три задания",
  n:{f0:"Исходное",f1:"Бордо",f2:"Синяя ночь",f3:"Изумруд",f4:"Пурпур",f5:"Оникс",f6:"Красные ромбы",b0:"Красная классика",b1:"Чёрная с золотом",b2:"Синяя с золотом",b3:"Рубин",b4:"Изумруд",b5:"Фиолет",b6:"Слоновая кость",r0:"Главный зал",r1:"Клуб",r2:"Монте",r3:"Огни Вегаса",a0:"Золото",a1:"Серебро",a2:"Огонь",a3:"Радуга"}},
 es:{shop:"Tienda de diseños",sub:"Solo con las fichas del juego",felt:"Tapete",back:"Dorso de cartas",room:"Sala",frame:"Marco del personaje",buy:"Comprar por {a}",use:"Usar",used:"En uso",mine:"Tuyo",less:"Te faltan {a}",bought:"¡El diseño es tuyo!",more:"Más diseños en la tienda",freeb:"Giro gratis",freel:"Quedan {n} · apuesta {a}",freet:"Giro gratis",got:"Recibiste {n} giros gratis",info:"5 giros gratis cada día con el bono diario y 5 más por completar las tres misiones",
  n:{f0:"Original",f1:"Burdeos",f2:"Azul noche",f3:"Esmeralda",f4:"Púrpura real",f5:"Ónix",f6:"Rombos rojos",b0:"Rojo clásico",b1:"Negro y oro",b2:"Azul y oro",b3:"Rubí",b4:"Esmeralda",b5:"Violeta",b6:"Marfil",r0:"Sala principal",r1:"El club",r2:"Monte",r3:"Luces de Vegas",a0:"Oro",a1:"Plata",a2:"Fuego",a3:"Arcoíris"}},
 ar:{shop:"متجر التصاميم",sub:"الشراء برقائق اللعبة فقط",felt:"قماش الطاولة",back:"ظهر الأوراق",room:"القاعة",frame:"إطار الشخصية",buy:"اشترِ بـ {a}",use:"استخدم",used:"قيد الاستخدام",mine:"لك",less:"ينقصك {a}",bought:"التصميم لك!",more:"تصاميم أخرى في المتجر",freeb:"دورة مجانية",freel:"بقي {n} · الرهان {a}",freet:"دورة مجانية",got:"حصلت على {n} دورات مجانية",info:"5 دورات مجانية يوميًا مع المكافأة اليومية، و5 أخرى عند إكمال المهام الثلاث",
  n:{f0:"الأصلي",f1:"خمري",f2:"أزرق ليلي",f3:"زمردي",f4:"أرجواني ملكي",f5:"عقيق أسود",f6:"معينات حمراء",b0:"أحمر كلاسيكي",b1:"أسود وذهبي",b2:"أزرق وذهبي",b3:"ياقوتي",b4:"زمردي",b5:"بنفسجي",b6:"عاجي",r0:"القاعة الرئيسية",r1:"النادي",r2:"مونتي",r3:"أضواء فيغاس",a0:"ذهبي",a1:"فضي",a2:"ناري",a3:"قوس قزح"}}
};
const xt=(k,v)=>{ let s=(XT[S.lang]||XT.en)[k]; if(v) for(const x in v) s=s.split("{"+x+"}").join(v[x]); return s; };
const xn=id=>(XT[S.lang]||XT.en).n[id];
/* f felt · b card back · r room · a character frame; price 0 belongs to everyone */
const SHOP={f:[0,1500,2500,2500,4000,6000,9000],b:[0,0,0,3000,3000,5000,8000],r:[0,3000,3000,7500],a:[0,1000,4000,12000]}, SHOP_KEY={f:"felt",b:"back",r:"room",a:"frame"}, FREE_BET=100, FREE_GIFT=5;
{ const add={felt:0,room:0,frame:0,owned:[],free:10}; Object.assign(DEFAULTS,add); Object.assign(S,JSON.parse(JSON.stringify(add))); }
const shopHas=(k,i,s=S)=>SHOP[k][i]===0||s.owned.includes(k+i);
const normalizeShop=normalizeState;
normalizeState=function(input,strict){
  const o=normalizeShop(input,strict); o.owned=Array.isArray(input.owned)?[...new Set(input.owned)].filter(x=>typeof x==="string"&&/^[fbra]\d$/.test(x)&&SHOP[x[0]][+x[1]]>0):[];
  for(const k in SHOP){ const p=SHOP_KEY[k],v=input[p]; o[p]=Number.isInteger(v)&&v>=0&&v<SHOP[k].length&&shopHas(k,v,o)?v:k==="b"?1:0; }
  o.free=Number.isInteger(input.free)&&input.free>=0&&input.free<=999?input.free:10; return o;
};
/* ---- applying a look ---- */
const applyMeShop=applyMe;
applyMe=function(){ applyMeShop(); const d=document.body.dataset; d.felt=S.felt; d.room=S.room; d.frame=S.frame; };
const feltMask=(el,g)=>el.style.setProperty("--m","url("+new URL("shop/m_"+g+".webp",location.href).href+")");
["bj","cd","ft"].forEach(p=>{ const im=p==="bj"?document.querySelector("#bj-tbl .surface"):$(p+"-img"),e=document.createElement("div"); e.className="fl"; e.id=p+"-fl"; im.after(e); });
feltMask($("bj-fl"),"bj");
const goShop=go;
go=function(name){ goShop(name); const s=SCREENS[current]; if(s==="s-card") feltMask($("cd-fl"),current); if(s==="s-felt") feltMask($("ft-fl"),current); };
SCREENS.shop="s-shop";

/* ---- the shop page ---- */
let shTab="f", shPick={};
const shopIds=k=>SHOP[k].map((_,i)=>i);
function shopSwatch(k,i){ return k==="f"?'<i class="sw-f fx'+i+'"></i>':k==="b"?'<i class="pcard back bk'+i+'"></i>':k==="r"?'<i class="sw-r rx'+i+'"></i>':'<i class="sw-a ax'+i+'" style="background-image:url('+avSrc(S.avatar)+')"></i>'; }
function shopPaint(){
  const at_=k=>shPick[k]===undefined?S[SHOP_KEY[k]]:shPick[k],k=shTab,i=at_(k),own=shopHas(k,i),on=S[SHOP_KEY[k]]===i,price=SHOP[k][i],short=price-S.chips,L=document.querySelector("#s-shop");
  $("sh-title").textContent=xt("shop"); $("sh-sub").textContent=xt("sub"); $("shop-bal").textContent=fmt(S.chips);
  $("sh-room").className="rx"+at_("r"); $("sh-fl").className="fl fx"+at_("f"); $("sh-av").className="sw-a ax"+at_("a"); $("sh-av").style.backgroundImage="url("+avSrc(S.avatar)+")";
  $("sh-cards").innerHTML='<div class="pcard back bk'+at_("b")+'"></div><div class="pcard back bk'+at_("b")+'"></div>'+cardHTML({r:12,s:1})+cardHTML({r:0,s:0});
  $("sh-tabs").innerHTML=Object.keys(SHOP).map(t=>'<button data-t="'+t+'" class="'+(t===k?"sel":"")+'">'+esc(xt(SHOP_KEY[t]))+'</button>').join("");
  $("sh-items").innerHTML=shopIds(k).map(n=>{ const o=shopHas(k,n),u=S[SHOP_KEY[k]]===n; return '<button data-n="'+n+'" class="'+(n===i?"sel":"")+'">'+shopSwatch(k,n)+'<b>'+esc(xn(k+n))+'</b><small>'+(u?"✓ "+esc(xt("used")):o?esc(xt("mine")):fmt(SHOP[k][n]))+'</small></button>'; }).join("");
  const b=$("sh-go"); b.textContent=on?xt("used"):own?xt("use"):short>0?xt("less",{a:fmt(short)}):xt("buy",{a:fmt(price)}); b.disabled=on||(!own&&short>0);
}
$("sh-tabs").onclick=e=>{ const b=e.target.closest("[data-t]"); if(b){ shTab=b.dataset.t; blip(680,.03); shopPaint(); $("sh-items").scrollTop=0; } };
$("sh-items").onclick=e=>{ const b=e.target.closest("[data-n]"); if(b){ shPick[shTab]=+b.dataset.n; blip(760,.03); haptic(6); shopPaint(); } };
$("sh-go").onclick=()=>{ const k=shTab,p=SHOP_KEY[k],i=shPick[k]; if(i===undefined||i===S[p]) return;
  if(!shopHas(k,i)){ const c=SHOP[k][i]; if(S.chips<c) return; S.owned.push(k+i); S[p]=i; addChips(-c); sfxWin(); haptic(30); coinRain(.6); toast(xt("bought")); } else { S[p]=i; sfxClack(); }
  save(); applyMe(); shopPaint(); };
const goShop2=go;
go=function(name){ goShop2(name); if(name==="shop"){ shPick={}; shopPaint(); } };
const applyLangShop=applyLang;
applyLang=function(){ const r=applyLangShop.apply(this,arguments); $("t-shop").textContent=xt("shop"); if(current==="shop") shopPaint(); slFreePaint(); return r; };

/* settings show only backs that are already yours */
const buildSettingsShop=buildSettings;
buildSettings=function(){ buildSettingsShop(); const row=document.querySelector("#me-card .bk-row"); if(!row) return;
  row.innerHTML=[1,2,0,3,4,5,6].filter(i=>shopHas("b",i)).map(i=>'<button data-bk="'+i+'" class="'+(S.back===i?"sel":"")+'" aria-label="'+esc(xn("b"+i))+'"><div class="pcard back bk'+i+'"></div></button>').join("");
  const m=document.createElement("button"); m.className="btn"; m.style.marginTop="12px"; m.innerHTML='<span>🛍️ '+esc(xt("more"))+'</span>'; m.onclick=e=>{ e.stopPropagation(); go("shop"); }; row.after(m); };

/* ---- free slot spins: the drawn result is paid in full and nothing is taken ---- */
const slFreeBet=()=>slSteps(SG.min).find(v=>v>=FREE_BET);
function slFreePaint(){ const b=$("sl-free"); if(!b) return; const on=!!SG&&SL_IDS.includes(current)&&S.free>0&&!(slRun&&!slRun.free); b.classList.toggle("hidden",!on); if(!on) return; b.disabled=slBusy||slAuto; b.innerHTML='<b>🎁 '+esc(xt("freeb"))+'</b><span>'+esc(xt("freel",{n:S.free,a:fmt(slFreeBet())}))+'</span>'; }
$("sl-free").onclick=()=>{ if(!slBusy&&S.free>0) slSpin(false,true); };
const slPaintShop=slPaint; slPaint=function(){ slPaintShop(); slFreePaint(); };
const slPaintAutoShop=slPaintAuto; slPaintAuto=function(){ slPaintAutoShop(); slFreePaint(); };
function giveFree(n){ S.free=Math.min(999,S.free+n); save(); setTimeout(()=>toast("🎁 "+xt("got",{n})),2500); }
const claimDailyShop=claimDaily; claimDaily=function(){ const a=claimDailyShop(); if(a) giveFree(FREE_GIFT); return a; };
$("s-rewards").addEventListener("click",e=>{ const b=e.target.closest('[data-mi="all"]'); if(b&&!S.missions.bonus&&S.missions.list.every(x=>x.got)) giveFree(FREE_GIFT); },true);
const buildRewardsShop=buildRewards; buildRewards=function(){ buildRewardsShop(); const p=document.createElement("p"); p.className="fr-info"; p.textContent="🎁 "+xt("info"); $("daily-box").appendChild(p); };
