"use strict";
/* AppNest PokerNest engine and computer players (AppNest, 2026). The computer decides only from what its own seat may see. */
/* =====================================================================
   PokerNest — pure engine (no DOM). One betting core, one rules entry per variant.
   Card id 0..51: rank = id % 13 (0 = 2 … 12 = A), suit = id / 13 | 0 (♠ ♥ ♦ ♣).
   Variants: holdem · omaha (pot-limit by default) · draw5 · three · carib (vs the dealer).
   The match (M) holds everything; view(M, seat) is all a seat may know.
   ===================================================================== */
const PK = (() => {
  const VAR = {
    holdem: { hole: 2, board: 1, limit: 'nl' },
    omaha: { hole: 4, board: 1, limit: 'pl' },
    draw5: { hole: 5, draw: 1, limit: 'nl' },
    three: { hole: 3, limit: 'nl' },
    carib: { hole: 5, casino: 1 }
  };
  const STEPS = [1, 1.5, 2, 3, 4, 6, 8, 10, 15, 20, 30, 40, 60, 80, 100, 150, 200, 300, 400, 600, 800, 1000];
  const CARIB_PAY = [0, 1, 2, 3, 4, 5, 7, 20, 50, 100];   // by category; 9 = royal
  const rank = c => c % 13, suit = c => (c / 13) | 0;

  /* ---------- seeded shuffle ---------- */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function deck(seed) { const r = rng(seed), d = Array.from({ length: 52 }, (_, i) => i); for (let i = 51; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; }
  const newSeed = () => (Math.random() * 4294967296) >>> 0;

  /* ---------- hand evaluation ----------
     score = category << 20 | up to five 4-bit kickers. Categories:
     0 high · 1 pair · 2 two pair · 3 trips · 4 straight · 5 flush · 6 full house · 7 quads · 8 straight flush (9 = royal, display only) */
  function stHigh(m) { for (let r = 12; r >= 3; r--) if (((m >> (r - 4)) & 31) === 31 && r >= 4) return r; if ((m & 0b1000000001111) === 0b1000000001111) return 3; return -1; }
  function topBits(m, k, skip) { const o = []; for (let r = 12; r >= 0 && o.length < k; r--) if ((m >> r) & 1 && r !== skip) o.push(r); return o; }
  const pack = (cat, ks) => { let s = cat; for (let i = 0; i < 5; i++) s = s * 16 + (ks[i] || 0); return s; };
  const BUF5 = [0, 0, 0, 0, 0];
  const CNT = new Int8Array(13), SC = new Int8Array(4), SM = new Int32Array(4);
  function evalN(cs) {                         // best five out of 5..7 cards, score only
    const cnt = CNT, sc = SC, sm = SM; cnt.fill(0); sc.fill(0); sm.fill(0); let all = 0;
    for (const c of cs) { const r = c % 13, s = (c / 13) | 0; cnt[r]++; sc[s]++; sm[s] |= 1 << r; all |= 1 << r; }
    let f = -1; for (let s = 0; s < 4; s++) if (sc[s] >= 5) f = s;
    if (f >= 0) { const h = stHigh(sm[f]); if (h >= 0) return pack(8, [h]); }
    let q = -1, t = [], p = [];
    for (let r = 12; r >= 0; r--) { if (cnt[r] === 4) q = r; else if (cnt[r] === 3) t.push(r); else if (cnt[r] === 2) p.push(r); }
    if (q >= 0) return pack(7, [q, topBits(all, 1, q)[0]]);
    if (t.length && (t.length > 1 || p.length)) return pack(6, [t[0], t.length > 1 ? Math.max(t[1], p[0] == null ? -1 : p[0]) : p[0]]);
    if (f >= 0) return pack(5, topBits(sm[f], 5));
    const h = stHigh(all); if (h >= 0) return pack(4, [h]);
    if (t.length) { const k = topBits(all, 3, t[0]); return pack(3, [t[0], k[0], k[1]]); }
    if (p.length >= 2) { const m = all & ~(1 << p[0]) & ~(1 << p[1]); return pack(2, [p[0], p[1], topBits(m, 1)[0]]); }
    if (p.length) { const k = topBits(all, 4, p[0]); return pack(1, [p[0], k[0], k[1], k[2]]); }
    return pack(0, topBits(all, 5));
  }
  /* three-card poker: 0 high · 1 pair · 2 flush · 3 straight · 4 trips · 5 straight flush (A-2-3 lowest straight, Q-K-A highest) */
  function eval3(cs) {
    const r = cs.map(rank).sort((a, b) => b - a), fl = suit(cs[0]) === suit(cs[1]) && suit(cs[1]) === suit(cs[2]);
    let st = -1; if (r[0] - r[1] === 1 && r[1] - r[2] === 1) st = r[0]; else if (r[0] === 12 && r[1] === 1 && r[2] === 0) st = 1;
    const p3 = s => s;
    if (st >= 0 && fl) return pack(5, [st]);
    if (r[0] === r[2]) return pack(4, [r[0]]);
    if (st >= 0) return pack(3, [st]);
    if (fl) return pack(2, r);
    if (r[0] === r[1]) return pack(1, [r[0], r[2]]);
    if (r[1] === r[2]) return pack(1, [r[1], r[0]]);
    return p3(pack(0, r));
  }
  const cat = s => Math.floor(s / 1048576);
  function combos(a, k) { const out = []; const rec = (i, cur) => { if (cur.length === k) { out.push(cur.slice()); return; } for (let j = i; j < a.length; j++) { cur.push(a[j]); rec(j + 1, cur); cur.pop(); } }; rec(0, []); return out; }
  /* score of a seat's hand for the variant (board may be partial during play) */
  function score(v, hole, board) {
    if (v === 'three') return eval3(hole);
    if (v === 'omaha') {
      if (board.length < 3) return evalN(hole.slice(0, 2).concat(board));   // only for hints before the flop
      const B = board.length, H = hole.length, f = BUF5; let best = -1;
      for (let i = 0; i < H; i++) for (let j = i + 1; j < H; j++) { f[0] = hole[i]; f[1] = hole[j];
        for (let a = 0; a < B; a++) for (let b = a + 1; b < B; b++) for (let c = b + 1; c < B; c++) { f[2] = board[a]; f[3] = board[b]; f[4] = board[c]; const s = evalN(f); if (s > best) best = s; } }
      return best;
    }
    return evalN(hole.concat(board || []));
  }
  /* the five (or three) cards that make the hand — for highlighting at showdown */
  function bestCards(v, hole, board) {
    if (v === 'three') return hole.slice();
    let pool;
    if (v === 'omaha') { let best = -1, bc = null; for (const h of combos(hole, 2)) for (const b of combos(board, 3)) { const s = evalN(h.concat(b)); if (s > best) { best = s; bc = h.concat(b); } } return bc || []; }
    pool = hole.concat(board || []); if (pool.length <= 5) return pool;
    let best = -1, bc = null; for (const c of combos(pool, 5)) { const s = evalN(c); if (s > best) { best = s; bc = c; } } return bc;
  }
  function handCat(v, s) { const c = cat(s); if (v === 'three') return 't' + c; if (c === 8 && (s >> 16 & 15) === 12) return 'h9'; return 'h' + c; }

  /* ---------- match ---------- */
  function newMatch(cfg) {
    const n = cfg.names.length, v = cfg.var || 'holdem';
    const M = {
      v: 1, var: v, n, names: cfg.names.slice(), start: cfg.stack || 1000, stacks: cfg.stacks ? cfg.stacks.slice() : Array(n).fill(cfg.stack || 1000),
      sb0: cfg.sb || 10, bb0: cfg.bb || 20, ante0: cfg.ante || cfg.bb || 20, structure: cfg.structure || 'tour', every: cfg.every || 10,
      limit: cfg.limit || VAR[v].limit || 'nl', drawMax: cfg.drawMax || 3, caribHands: cfg.caribHands || 20,
      level: 0, handNo: 0, dealer: cfg.dealer != null ? cfg.dealer : 0, rebuys: Array(n).fill(0), out: Array(n).fill(false),
      place: Array(n).fill(0), over: false, winner: null, H: null, sitout: Array(n).fill(false)
    };
    setBlinds(M);
    if (!cfg.noStart) startHand(M, cfg.seed);
    return M;
  }
  function setBlinds(M) {
    const f = M.structure === 'tour' ? STEPS[Math.min(M.level, STEPS.length - 1)] : 1, rnd = x => x >= 100 ? Math.round(x / 10) * 10 : Math.round(x);
    M.sb = rnd(M.sb0 * f); M.bb = rnd(M.bb0 * f); M.ante = rnd(M.ante0 * f);
  }
  const casino = M => M.var === 'carib';
  const minStack = M => casino(M) ? 3 * M.ante : 1;
  function seatsIn(M) { const a = []; for (let s = 0; s < M.n; s++) if (!M.out[s] && M.stacks[s] >= minStack(M)) a.push(s); return a; }
  function nextAfter(A, s, n) { for (let k = 1; k <= n; k++) { const x = (s + k) % n; if (A.includes(x)) return x; } return s; }

  function startHand(M, seed) {
    const A = seatsIn(M);
    seed = seed != null ? seed >>> 0 : newSeed();
    const n = M.n, z = () => Array(n).fill(0);
    const H = M.H = { seed, no: M.handNo + 1, seats: A, phase: 'bet', street: 0, board: [], hole: Array(n).fill(null), bet: z(), contrib: z(), st: Array(n).fill('none'),
      acted: Array(n).fill(false), seen: z(), cur: 0, minR: M.bb, full: 0, turn: null, log: [], res: null, drew: Array(n).fill(null), shown: Array(n).fill(false), start: M.stacks.slice(), sb: M.sb, bb: M.bb, ante: M.ante };
    if (A.length < (casino(M) ? 1 : 2)) { H.phase = 'wait'; return H; }
    if (!A.includes(M.dealer)) M.dealer = nextAfter(A, M.dealer, n);
    H.dealer = M.dealer;
    const D = deck(seed); H.deck = D;
    for (const s of A) H.st[s] = 'in';
    const hole = casino(M) ? 5 : VAR[M.var].hole;
    for (let k = 0; k < hole; k++) for (const s of order(A, H.dealer, n)) (H.hole[s] = H.hole[s] || []).push(D.pop());
    if (casino(M)) {
      H.dealerCards = [D.pop(), D.pop(), D.pop(), D.pop(), D.pop()];
      for (const s of A) post(M, s, M.ante);
      H.phase = 'decide'; H.decided = Array(n).fill(null); H.turn = order(A, H.dealer, n)[0];
      return H;
    }
    let sbS, bbS;
    if (A.length === 2) { sbS = H.dealer; bbS = nextAfter(A, sbS, n); } else { sbS = nextAfter(A, H.dealer, n); bbS = nextAfter(A, sbS, n); }
    H.sbS = sbS; H.bbS = bbS;
    post(M, sbS, M.sb); post(M, bbS, M.bb);
    H.log.push([sbS, 'sb', H.bet[sbS]], [bbS, 'bb', H.bet[bbS]]);
    H.cur = M.bb; H.minR = M.bb;
    H.turn = firstToAct(M);
    if (H.turn == null || roundDone(M)) endRound(M);
    return H;
  }
  function order(A, dealer, n) { const o = []; let s = dealer; for (let i = 0; i < A.length; i++) { s = nextAfter(A, s, n); o.push(s); } return o; }   // left of the button, clockwise
  function post(M, s, amt) { const H = M.H, a = Math.min(amt, M.stacks[s]); M.stacks[s] -= a; H.bet[s] += a; H.contrib[s] += a; if (M.stacks[s] === 0 && !casino(M)) H.st[s] = 'allin'; return a; }
  function firstToAct(M) {                     // pre-flop: the first seat after the big blind that still has to act
    const H = M.H; let s = H.bbS;
    for (let k = 0; k < M.n; k++) { s = nextAfter(H.seats, s, M.n); if (needs(M, s)) return s; }
    return null;
  }
  // a seat must act if it owes chips, or hasn't acted yet and someone else can still answer it
  const needs = (M, s) => { const H = M.H; return H.st[s] === 'in' && (H.bet[s] < H.cur || (!H.acted[s] && othersCanAct(H, s))); };
  const live = H => H.seats.filter(s => H.st[s] === 'in' || H.st[s] === 'allin');
  function roundDone(M) { const H = M.H; return H.seats.every(s => !needs(M, s)); }
  function othersCanAct(H, s) { return H.seats.some(x => x !== s && H.st[x] === 'in'); }

  /* ---------- what a seat may do now ---------- */
  function options(M, s) {
    const H = M.H; if (!H || H.turn !== s) return null;
    if (H.phase === 'decide') return { decide: true, callAmt: 2 * M.ante, can: M.stacks[s] >= 2 * M.ante };
    if (H.phase === 'draw') return { draw: true, max: M.drawMax };
    if (H.phase !== 'bet' || H.st[s] !== 'in') return null;
    const stack = M.stacks[s], toCall = Math.max(0, H.cur - H.bet[s]), pot = H.contrib.reduce((a, b) => a + b, 0);
    const reopen = (!H.acted[s] || H.seen[s] < H.full) && othersCanAct(H, s) && stack > toCall;
    const allTo = H.bet[s] + stack;
    let minTo = H.cur === 0 ? Math.min(M.bb, allTo) : Math.min(H.cur + H.minR, allTo);
    let maxTo = allTo;
    if (M.limit === 'pl') maxTo = Math.min(allTo, H.cur + pot + toCall);
    if (minTo > maxTo) minTo = maxTo;
    return { toCall: Math.min(toCall, stack), check: toCall === 0, call: toCall > 0, raise: reopen, minTo, maxTo, allTo, pot, stack, cur: H.cur, bet: H.bet[s], isBet: H.cur === 0 };
  }

  /* ---------- legality + applying ---------- */
  function norm(M, s, a) {                       // 'allin' → call or raise; returns a concrete action or null
    if (!a) return null;
    if (a.a !== 'allin') return a;
    const o = options(M, s); if (!o || o.decide || o.draw) return null;
    if (M.stacks[s] <= o.toCall || !o.raise) return o.toCall ? { a: 'call' } : (o.raise ? null : { a: 'check' });
    if (M.limit === 'pl' && o.maxTo < o.allTo) return { a: 'raise', to: o.maxTo };
    return { a: 'raise', to: o.allTo };
  }
  function legal(M, s, a) {
    const H = M.H; if (!H || H.phase === 'end' || H.phase === 'wait' || H.turn !== s) return false;
    a = norm(M, s, a); if (!a) return false;
    if (H.phase === 'decide') return a.a === 'fold' || (a.a === 'call' && M.stacks[s] >= 2 * M.ante);
    if (H.phase === 'draw') return a.a === 'draw' && Array.isArray(a.d) && a.d.length <= M.drawMax && new Set(a.d).size === a.d.length && a.d.every(c => H.hole[s].includes(c)) && H.deck.length >= a.d.length;
    const o = options(M, s); if (!o) return false;
    if (a.a === 'fold') return true;
    if (a.a === 'check') return o.check;
    if (a.a === 'call') return o.call;
    if (a.a === 'raise') { const to = a.to; return o.raise && Number.isInteger(to) && to > o.cur && to <= o.maxTo && (to >= o.minTo || to === o.allTo && o.allTo <= o.maxTo); }
    return false;
  }
  function apply(M, s, a) {
    if (!legal(M, s, a)) return false;
    a = norm(M, s, a); const H = M.H;
    if (H.phase === 'decide') {
      H.decided[s] = a.a;
      if (a.a === 'call') post(M, s, 2 * M.ante); else H.st[s] = 'fold';
      H.log.push([s, a.a, a.a === 'call' ? 2 * M.ante : 0]);
      const o = order(H.seats, H.dealer, M.n), nx = o.find(x => H.decided[x] == null);
      if (nx == null) caribEnd(M); else H.turn = nx;
      return true;
    }
    if (H.phase === 'draw') {
      const hand = H.hole[s];
      for (const c of a.d) hand[hand.indexOf(c)] = H.deck.pop();
      H.drew[s] = a.d.length; H.log.push([s, 'draw', a.d.length, a.d.slice()]);
      const o = order(H.seats, H.dealer, M.n).filter(x => H.st[x] !== 'fold' && H.st[x] !== 'none'), nx = o.find(x => H.drew[x] == null);
      if (nx != null) H.turn = nx; else { H.phase = 'bet'; H.street = 2; H.log.push([-1, 'street', 2]); startStreet(M); }
      return true;
    }
    if (a.a === 'fold') { H.st[s] = 'fold'; H.log.push([s, 'fold', 0]); }
    else if (a.a === 'check') H.log.push([s, 'check', 0]);
    else if (a.a === 'call') { const amt = post(M, s, H.cur - H.bet[s]); H.log.push([s, 'call', amt, H.bet[s]]); }
    else if (a.a === 'raise') {
      const prev = H.cur, inc = a.to - prev; post(M, s, a.to - H.bet[s]);
      const full = prev === 0 ? a.to >= M.bb : inc >= H.minR;
      if (full) { H.minR = prev === 0 ? Math.max(a.to, M.bb) : inc; H.full++; }
      H.cur = Math.max(H.cur, a.to);
      H.log.push([s, prev === 0 ? 'bet' : 'raise', H.bet[s], M.stacks[s] === 0 ? 1 : 0]);
    }
    H.acted[s] = true; H.seen[s] = H.full;
    advance(M, s);
    return true;
  }
  function advance(M, from) {
    const H = M.H;
    if (live(H).length === 1) { H.turn = null; return showdown(M, true); }
    if (roundDone(M)) return endRound(M);
    let s = from; for (let k = 0; k < M.n; k++) { s = nextAfter(H.seats, s, M.n); if (needs(M, s)) { H.turn = s; return; } }
    endRound(M);
  }
  function endRound(M) {
    const H = M.H, V = VAR[M.var];
    if (live(H).length === 1) return showdown(M, true);
    H.bet = H.bet.map(() => 0); H.acted = H.acted.map(() => false); H.seen = H.seen.map(() => 0); H.cur = 0; H.minR = M.bb; H.full = 0;
    const canBet = H.seats.filter(s => H.st[s] === 'in').length >= 2;
    if (!canBet) { H.allinRun = true; for (const s of live(H)) H.shown[s] = true; }   // all-in and called: hands are turned up
    if (V.board) {
      if (H.street >= 3) return showdown(M);
      H.street++; H.deck.pop(); H.board.push(...Array.from({ length: H.street === 1 ? 3 : 1 }, () => H.deck.pop())); H.log.push([-1, 'street', H.street]);
      if (!canBet) return endRound(M);
      return startStreet(M, true);
    }
    if (V.draw) {
      if (H.street === 0) {
        H.phase = 'draw'; H.street = 1; H.log.push([-1, 'street', 1]);
        H.turn = order(H.seats, H.dealer, M.n).filter(x => H.st[x] === 'in' || H.st[x] === 'allin')[0];
        return;
      }
      return showdown(M);
    }
    return showdown(M);                       // three-card: one round
  }
  function startStreet(M, fresh) {
    const H = M.H;
    H.bet = H.bet.map(() => 0); H.acted = H.acted.map(() => false); H.seen = H.seen.map(() => 0); H.cur = 0; H.minR = M.bb; H.full = 0;
    if (H.seats.filter(s => H.st[s] === 'in').length < 2) { H.allinRun = true; return showdown(M); }
    const o = order(H.seats, H.dealer, M.n); H.turn = o.find(s => H.st[s] === 'in');
  }

  /* ---------- pots and showdown ---------- */
  function pots(H) {
    const rem = H.contrib.slice(), out = [];
    const isLive = s => H.st[s] === 'in' || H.st[s] === 'allin';
    for (let guard = 0; guard < 20; guard++) {
      const L = H.seats.filter(s => isLive(s) && rem[s] > 0); if (!L.length) break;
      const lvl = Math.min(...L.map(s => rem[s])); let amt = 0;
      for (let s = 0; s < rem.length; s++) { const t = Math.min(rem[s], lvl); amt += t; rem[s] -= t; }
      out.push({ amt, elig: L.slice() });
    }
    const left = rem.reduce((a, b) => a + b, 0); if (left && out.length) out[out.length - 1].amt += left;
    const merged = []; for (const p of out) { const q = merged[merged.length - 1]; if (q && q.elig.join() === p.elig.join()) q.amt += p.amt; else merged.push(p); }
    return merged;
  }
  function showdown(M, byFold) {
    const H = M.H, V = M.var, n = M.n; H.phase = 'end'; H.turn = null;
    const P = pots(H), won = Array(n).fill(0), sc = Array(n).fill(null);
    const L = live(H);
    if (!byFold) for (const s of L) { sc[s] = score(V, H.hole[s], H.board); H.shown[s] = true; }
    const o = order(H.seats, H.dealer, n);
    for (const p of P) {
      let w;
      if (p.elig.length === 1) w = p.elig.slice();
      else { const best = Math.max(...p.elig.map(s => sc[s])); w = o.filter(s => p.elig.includes(s) && sc[s] === best); }
      const share = Math.floor(p.amt / w.length); let odd = p.amt - share * w.length;
      for (const s of w) { won[s] += share + (odd > 0 ? 1 : 0); odd--; }
      p.win = w; p.ret = p.elig.length === 1 && !byFold && P.length > 1;
    }
    for (let s = 0; s < n; s++) M.stacks[s] += won[s];
    const hands = {}; for (const s of L) if (sc[s] != null) hands[s] = { sc: sc[s], k: handCat(V, sc[s]), best: bestCards(V, H.hole[s], H.board) };
    H.res = { type: byFold ? 'fold' : 'show', pots: P, won, net: won.map((w, s) => w - H.contrib[s]), hands };
    finishHand(M);
  }
  function caribEnd(M) {
    const H = M.H, n = M.n, a = M.ante; H.phase = 'end'; H.turn = null;
    const ds = evalN(H.dealerCards), dc = cat(ds), dr = H.dealerCards.map(rank).sort((x, y) => y - x);
    const qual = dc >= 1 || (dr[0] === 12 && dr[1] === 11);
    const won = Array(n).fill(0), out = {}, hands = {};
    for (const s of H.seats) {
      const ps = evalN(H.hole[s]), pc = cat(ps), k = handCat('carib', ps);
      if (H.decided[s] !== 'call') { out[s] = 'fold'; continue; }
      H.shown[s] = true; hands[s] = { sc: ps, k, best: H.hole[s].slice() };
      if (!qual) { won[s] = a * 2 + 2 * a; out[s] = 'nq'; }
      else if (ps > ds) { const mult = CARIB_PAY[k === 'h9' ? 9 : pc]; won[s] = 2 * a + 2 * a * (1 + mult); out[s] = 'win'; hands[s].mult = mult; }
      else if (ps === ds) { won[s] = 3 * a; out[s] = 'push'; }
      else { won[s] = 0; out[s] = 'lose'; }
    }
    for (let s = 0; s < n; s++) M.stacks[s] += won[s];
    H.res = { type: 'carib', qual, dealer: { sc: ds, k: handCat('carib', ds) }, out, won, net: won.map((w, s) => w - H.contrib[s]), hands, pots: [] };
    finishHand(M);
  }
  function finishHand(M) {
    const H = M.H; M.handNo++;
    if (M.structure !== 'tour') return;
    const alive = () => { const a = []; for (let s = 0; s < M.n; s++) if (!M.out[s]) a.push(s); return a; };
    // busted together: the smaller stack at the start of the hand finishes lower
    const busted = H.seats.filter(s => !M.out[s] && M.stacks[s] < minStack(M)).sort((x, y) => H.start[x] - H.start[y]);
    let p = alive().length;
    for (const s of busted) { M.place[s] = p--; M.out[s] = true; }
    const A = alive();
    if (casino(M)) {
      if (!A.length || M.handNo >= M.caribHands) {
        M.over = true; const rank = Array.from({ length: M.n }, (_, i) => i).filter(s => !M.out[s]).sort((x, y) => M.stacks[y] - M.stacks[x]);
        rank.forEach((s, i) => M.place[s] = i + 1); M.winner = rank.length ? rank[0] : null;
        if (M.winner == null) { const all = Array.from({ length: M.n }, (_, i) => i).sort((x, y) => M.place[x] - M.place[y]); M.winner = all[0]; }
      }
      return;
    }
    if (A.length <= 1) { M.over = true; M.winner = A[0] != null ? A[0] : null; if (M.winner != null) M.place[M.winner] = 1; }
  }
  function nextHand(M, seed) {
    if (M.over || !M.H || M.H.phase !== 'end' && M.H.phase !== 'wait') return false;
    const A = seatsIn(M);
    if (A.length) M.dealer = nextAfter(A.length ? A : [M.dealer], M.dealer, M.n);
    if (M.structure === 'tour' && M.handNo > 0 && M.handNo % M.every === 0 && M.H.phase === 'end') { M.level++; setBlinds(M); M.leveled = M.handNo; }
    startHand(M, seed);
    return true;
  }
  function rebuy(M, s) {                       // cash games only, between hands
    if (M.structure === 'tour' || M.stacks[s] >= minStack(M)) return false;
    M.stacks[s] += M.start; M.rebuys[s]++; return true;
  }
  function addPlayer(M, name) {                // cash game: a friend who arrives sits in from the next hand
    if (M.n >= 6) return -1;
    const s = M.n; M.n++; M.names.push(name); M.stacks.push(M.structure === 'tour' ? 0 : M.start); M.rebuys.push(0); M.out.push(M.structure === 'tour'); M.place.push(0); M.sitout.push(false);
    const H = M.H; if (H) { for (const k of ['hole', 'bet', 'contrib', 'st', 'acted', 'seen', 'drew', 'shown', 'start']) if (H[k]) H[k].push(k === 'st' ? 'none' : k === 'hole' || k === 'drew' ? null : k === 'acted' || k === 'shown' ? false : 0); if (H.decided) H.decided.push(null); if (H.res) { H.res.won.push(0); H.res.net.push(0); } }
    return s;
  }

  /* ---------- what one seat may see ---------- */
  function view(M, s) {
    const H = M.H || {}, n = M.n, end = H.phase === 'end';
    const cards = []; for (let x = 0; x < n; x++) {
      if (!H.hole || !H.hole[x]) cards.push(null);
      else if (x === s || (end && H.shown[x]) || (H.allinRun && H.shown[x])) cards.push(H.hole[x].slice());
      else cards.push(H.st[x] === 'fold' ? [] : H.hole[x].map(() => -1));
    }
    const pot = H.contrib ? H.contrib.reduce((a, b) => a + b, 0) : 0;
    const v = {
      g: M.var, seat: s, n, names: M.names.slice(), stacks: M.stacks.slice(), sb: M.sb, bb: M.bb, ante: M.ante, level: M.level, every: M.every, handNo: M.handNo, no: H.no,
      structure: M.structure, limit: M.limit, start: M.start, out: M.out.slice(), place: M.place.slice(), rebuys: M.rebuys.slice(), over: M.over, winner: M.winner, drawMax: M.drawMax, caribHands: M.caribHands,
      phase: H.phase || 'wait', street: H.street || 0, dealer: H.dealer, board: (H.board || []).slice(), bet: (H.bet || []).slice(), contrib: (H.contrib || []).slice(), st: (H.st || []).slice(),
      cur: H.cur || 0, minR: H.minR || M.bb, pot, turn: H.turn, cards, drew: (H.drew || []).slice(), log: (H.log || []).map(e => e.slice(0, 3)),
      sbS: H.sbS, bbS: H.bbS, allinRun: !!H.allinRun, opts: s >= 0 ? options(M, s) : null, res: H.res ? JSON.parse(JSON.stringify(H.res)) : null
    };
    if (M.var === 'carib' && H.dealerCards) { v.dealerCards = end ? H.dealerCards.slice() : [H.dealerCards[0], -1, -1, -1, -1]; v.decided = H.decided ? H.decided.slice() : []; }
    if (s >= 0 && H.st) v.inHand = H.st[s] !== 'none';
    return v;
  }
  const toAct = M => M.H && M.H.phase !== 'end' && M.H.phase !== 'wait' ? M.H.turn : null;
  /* a safe default when the clock runs out or a seat sits out */
  function autoAct(M, s) {
    const o = options(M, s); if (!o) return null;
    if (o.decide) return { a: 'fold' };
    if (o.draw) return { a: 'draw', d: [] };
    return o.check ? { a: 'check' } : { a: 'fold' };
  }
  return { VAR, STEPS, CARIB_PAY, rank, suit, deck, rng, newSeed, evalN, eval3, score, bestCards, handCat, cat, combos, newMatch, startHand, nextHand, legal, apply, options, view, toAct, autoAct, rebuy, addPlayer, pots, seatsIn, setBlinds, order, nextAfter };
})();
/* =====================================================================
   PokerNest — computer players. They decide only from view(M, seat): the same
   picture a friend gets online (fair). Strength = Monte-Carlo equity against the
   players still in the hand; "hard" also narrows the hands of players who raised.
   ===================================================================== */
const PKAI = (() => {
  const E = typeof PK !== 'undefined' ? PK : require('./engine.js');
  const R = c => c % 13, S = c => (c / 13) | 0;

  /* ---------- draw poker: which cards to throw ---------- */
  function drawPlan(hand, max) {
    max = max || 3;
    const cnt = {}; hand.forEach(c => cnt[R(c)] = (cnt[R(c)] || 0) + 1);
    const sc = E.evalN(hand), cat = E.cat(sc);
    if (cat >= 4 && cat !== 7) return [];                                   // straight, flush, full house, straight flush: stand pat
    if (cat === 7) return [];                                               // quads: keep everything
    if (cat === 3) return hand.filter(c => cnt[R(c)] === 1).slice(0, max);
    if (cat === 2) return hand.filter(c => cnt[R(c)] === 1).slice(0, max);
    // four to a flush
    const bySuit = [0, 1, 2, 3].map(s => hand.filter(c => S(c) === s));
    const f4 = bySuit.find(x => x.length === 4);
    if (cat === 1) {
      const pr = +Object.keys(cnt).find(r => cnt[r] === 2);
      if (f4 && pr < 7) return hand.filter(c => !f4.includes(c));
      return hand.filter(c => R(c) !== pr).sort((a, b) => R(a) - R(b)).slice(0, max);
    }
    if (f4) return hand.filter(c => !f4.includes(c));
    // open-ended four to a straight
    const rs = [...new Set(hand.map(R))].sort((a, b) => a - b);
    for (let i = 0; i + 3 < rs.length; i++) if (rs[i + 3] - rs[i] === 3 && rs[i + 3] < 12) { const keep = rs.slice(i, i + 4); return hand.filter(c => !keep.includes(R(c))); }
    // nothing: keep the two highest (or the ace)
    const sorted = hand.slice().sort((a, b) => R(b) - R(a));
    return sorted.slice(R(sorted[0]) === 12 && max >= 4 ? 1 : 2).slice(0, max);
  }

  /* ---------- quick strength of a random hand (used to narrow raisers' hands) ---------- */
  function preStrength(g, h) {                 // 0..1-ish before any board
    const r = h.map(R).sort((a, b) => b - a);
    if (g === 'holdem') { let v = (r[0] + r[1]) / 24; if (r[0] === r[1]) v += .35 + r[0] / 40; if (S(h[0]) === S(h[1])) v += .06; if (r[0] - r[1] === 1) v += .04; return v; }
    if (g === 'omaha') { const suits = {}; h.forEach(c => suits[S(c)] = (suits[S(c)] || 0) + 1); let v = r.reduce((a, b) => a + b, 0) / 48; if (new Set(r).size < 4) v += .15; if (Object.values(suits).some(x => x >= 2)) v += .08; const span = r[0] - r[3]; if (span <= 4) v += .1; return v; }
    if (g === 'three') return E.cat(E.eval3(h)) * .25 + r[0] / 30;
    return E.cat(E.evalN(h)) * .2 + r[0] / 40;
  }

  /* ---------- Monte-Carlo equity ---------- */
  function equity(v, samples, narrow) {
    const me = v.seat, g = v.g, mine = v.cards[me];
    const known = new Set(mine.concat(v.board));
    v.cards.forEach((cs, s) => { if (s !== me && cs) cs.forEach(c => { if (c >= 0) known.add(c); }); });
    const opps = []; for (let s = 0; s < v.n; s++) if (s !== me && (v.st[s] === 'in' || v.st[s] === 'allin')) opps.push(s);
    if (!opps.length) return { eq: 1, opps: 0 };
    const unk = []; for (let c = 0; c < 52; c++) if (!known.has(c)) unk.push(c);
    const holeN = { holdem: 2, omaha: 4, three: 3, draw5: 5 }[g] || 2;
    const needBoard = g === 'holdem' || g === 'omaha' ? 5 - v.board.length : 0;
    const raisers = new Set(); if (narrow) for (const e of v.log) if ((e[1] === 'raise' || e[1] === 'bet') && e[0] !== me) raisers.add(e[0]);
    const preDraw = g === 'draw5' && v.street === 0;
    const drewN = v.drew || [];
    let win = 0, tot = 0;
    for (let i = 0; i < samples; i++) {
      const d = unk.slice(); let p = d.length;
      const take = () => { const j = Math.floor(Math.random() * p); const c = d[j]; d[j] = d[--p]; return c; };
      const hands = [];
      let rej = 0;
      for (const s of opps) {
        let h;
        const vis = v.cards[s] && v.cards[s].length && v.cards[s][0] >= 0 ? v.cards[s] : null;
        if (vis) h = vis.slice();
        else for (; ;) {
          const save = p; h = []; for (let k = 0; k < holeN; k++) h.push(take());
          const dk = g === 'draw5' && v.street === 2 && narrow ? drewN[s] : null;
          const need = raisers.has(s) ? .55 : (dk === 0 ? .9 : 0);
          const ok = dk != null ? drawOk(h, dk, raisers.has(s)) : (!need || narrowOk(g, h, v.board, need));
          if (ok || rej > 12) break;
          for (let k = 0; k < holeN; k++) { d[p++] = h[k]; } rej++;          // put back and redraw
          void save;
        }
        hands.push(h);
      }
      const board = v.board.slice(); for (let k = 0; k < needBoard; k++) board.push(take());
      let my = mine.slice();
      if (preDraw) { const dp = drawPlan(my, v.drawMax); my = my.filter(c => !dp.includes(c)); while (my.length < 5) my.push(take()); }
      const ms = E.score(g, my, board);
      let best = 0, ties = 1, beaten = false;
      for (let k = 0; k < hands.length; k++) {
        let h = hands[k];
        if (preDraw) { const dp = drawPlan(h, v.drawMax); h = h.filter(c => !dp.includes(c)); while (h.length < 5) h.push(take()); }
        const os = E.score(g, h, board);
        if (os > ms) { beaten = true; break; }
        if (os === ms) ties++;
      }
      if (!beaten) win += 1 / ties;
      tot++; void best;
    }
    return { eq: win / tot, opps: opps.length };
  }
  /* after the draw, what a player kept tells a lot: 0 = made hand, 1 = two pair or a missed draw, 2 = trips, 3 = a pair */
  function drawOk(h, k, raised) {
    const c = E.cat(E.evalN(h)), r = Math.random();
    if (k === 0) return c >= 4 || r < .12;
    if (k === 1) return c >= 2 || r < (raised ? .15 : .55);
    if (k === 2) return c >= 3 || r < .1;
    return raised ? c >= 2 || r < .25 : c >= 1 || r < .35;
  }
  function narrowOk(g, h, board, need) {
    if (g === 'three') { const c = E.cat(E.eval3(h)); return c >= 1 || Math.random() > need; }
    if (g === 'draw5') { const c = E.cat(E.evalN(h)); return need >= .9 ? c >= 2 || Math.random() > .85 : c >= 1 || Math.random() > need; }
    if (!board.length) return Math.random() > need || preStrength(g, h) > .62;
    const c = E.cat(E.score(g, h, board));
    if (c >= 2) return true;
    if (c === 1) return Math.random() > need * .5;
    return Math.random() > need * 1.4;
  }

  /* ---------- decide ---------- */
  const SAMPLES = [70, 140, 220];
  /* a personality bends the measured logic a little; the neutral style ({}) is exactly what was measured.
     tight: added to every threshold (+ plays fewer hands) · aggr: multiplies how often it bets/raises · bluff: chance to bet with nothing */
  function act(v, level, rnd, style) {
    rnd = rnd || Math.random; level = Math.max(0, Math.min(2, level == null ? 1 : level));
    const ST_ = style || {}, tight = ST_.tight || 0, aggr = ST_.aggr || 1, bluff = ST_.bluff || 0, pr = p => Math.min(.95, p * aggr);
    const o = v.opts; if (!o) return null;
    const me = v.seat, mine = v.cards[me];
    if (o.decide) return caribDecide(v, level, rnd);
    if (o.draw) {
      let d = drawPlan(mine, o.max);
      if (level === 0 && rnd() < .3) d = mine.slice().sort((a, b) => R(a) - R(b)).slice(0, Math.floor(rnd() * (o.max + 1)));
      return { a: 'draw', d };
    }
    const { eq, opps } = equity(v, SAMPLES[level], level === 2);
    const pot = o.pot, call = o.toCall, po = call ? call / (pot + call) : 0, bb = v.bb;
    const stackBB = (o.stack + o.bet) / bb, mult = Math.max(1, opps);
    const clampTo = to => { to = Math.round(to / Math.max(1, Math.round(bb / 2))) * Math.max(1, Math.round(bb / 2)); return Math.max(o.minTo, Math.min(o.maxTo, to)); };
    const raiseTo = frac => clampTo(o.cur + call + Math.max(bb, Math.round((pot + call) * frac)));
    const lastStreet = v.g === 'three' || (v.g === 'draw5' && v.street === 2) || ((v.g === 'holdem' || v.g === 'omaha') && v.board.length === 5);
    const fair = 1 / (mult + 1);                    // equity of an average hand at this table

    if (level === 0) {                               // easy: plays too many hands and rarely raises
      if (o.raise && eq > .72 && rnd() < .6) return { a: 'raise', to: raiseTo(.6) };
      if (o.check) return rnd() < .08 && o.raise ? { a: 'raise', to: raiseTo(.4) } : { a: 'check' };
      if (eq > po * .75 || rnd() < .25) return { a: 'call' };
      return { a: 'fold' };
    }
    // short stack: push or fold
    if (level === 2 && stackBB < 11 && o.raise && v.board.length === 0) {
      const need = fair + .06 - (o.check ? .04 : 0);
      if (eq > need) return { a: 'allin' };
      return o.check ? { a: 'check' } : (eq > po + .02 ? { a: 'call' } : { a: 'fold' });
    }
    const strong = fair + (level === 2 ? .22 : .26) + tight, good = fair + (level === 2 ? .06 : .1) + tight;
    if (o.check) {
      if (o.raise && eq > strong) return { a: 'raise', to: raiseTo(level === 2 ? .55 + rnd() * .3 : .6) };
      if (o.raise && eq > good && rnd() < pr(level === 2 ? .55 : .35)) return { a: 'raise', to: raiseTo(.45) };
      if (bluff && o.raise && opps <= 2 && rnd() < bluff) return { a: 'raise', to: raiseTo(.5 + rnd() * .3) };           // a bluffer's bet
      if (level === 2 && o.raise && !lastStreet && opps === 1 && rnd() < pr(.14)) return { a: 'raise', to: raiseTo(.5) };     // a little pressure heads-up
      return { a: 'check' };
    }
    const margin = (level === 2 ? .02 : .05) + tight;
    if (o.raise && eq > strong + .08 && rnd() < pr(.75)) return { a: 'raise', to: raiseTo(level === 2 ? .8 : .7) };
    const implied = !lastStreet && level === 2 ? .03 : 0;
    if (eq + implied > po + margin) return { a: 'call' };
    return { a: 'fold' };
  }
  function caribDecide(v, level, rnd) {
    const h = v.cards[v.seat], sc = E.evalN(h), c = E.cat(sc), up = v.dealerCards ? v.dealerCards[0] : -1;
    if (!v.opts.can) return { a: 'fold' };
    if (c >= 1) return { a: 'call' };
    const r = h.map(R).sort((a, b) => b - a);
    if (level === 0) return rnd() < .35 ? { a: 'call' } : { a: 'fold' };
    if (r[0] === 12 && r[1] === 11) {
      if (level === 1) return { a: 'call' };
      if (h.some(x => R(x) === R(up)) || r[2] >= 9) return { a: 'call' };      // A-K plus a jack or a match with the dealer's card
      return { a: 'fold' };
    }
    return { a: 'fold' };
  }

  /* ---------- hint: the "hard" logic from your own seat, plus the numbers behind it ---------- */
  function hint(v) {
    const o = v.opts; if (!o) return null;
    if (o.decide) { const a = caribDecide(v, 2, () => .5); return { a, eq: null }; }
    if (o.draw) return { a: { a: 'draw', d: drawPlan(v.cards[v.seat], o.max) } };
    const { eq, opps } = equity(v, 400, true), call = o.toCall, po = call ? call / (o.pot + call) : 0;
    const a = act(v, 2, () => .99);
    return { a, eq, po, opps };
  }
  return { act, equity, hint, drawPlan, preStrength };
})();
