(() => {
  'use strict';

  const CFG = window.CONFIG;
  const Q = window.QUESTIONS;
  const N = Q.length;
  const KEY = 'uao-millonario-v1';
  const PREF = 'uao-millonario-prefs';
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const SUSPENSE_MS = 1600;
  const CALL_S = 20; // duración de los comodines compañero y público

  const $ = (s) => document.querySelector(s);
  const pts = (n) => n.toLocaleString('es-CO') + ' Jimepuntos'; // la moneda de la profe

  /* ---------- premios y puntos seguros ---------- */
  const CLASSIC = [100, 200, 300, 500, 1000, 2000, 4000, 8000, 16000, 32000, 64000, 125000, 250000, 500000, 1000000];
  function buildPrizes(n) {
    if (n === CLASSIC.length) return CLASSIC.slice();
    const out = [];
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 1 : i / (n - 1);
      const raw = 100 * Math.pow(10000, t);
      const step = Math.pow(10, Math.floor(Math.log10(raw))) / 2;
      out.push(Math.round(raw / step) * step);
    }
    return out;
  }
  const PRIZES = buildPrizes(N);
  // puntos seguros: números de pregunta (1-based) tras los cuales el premio queda asegurado
  const SAFE = (() => {
    const s = new Set();
    if (N >= 3) { s.add(Math.round(N / 3)); s.add(Math.round((2 * N) / 3)); }
    else if (N === 2) s.add(1);
    return [...s].filter((k) => k >= 1 && k < N);
  })();

  /* ---------- almacenamiento (tolerante a fallos) ---------- */
  const mem = {};
  const store = {
    get(k) { try { const v = localStorage.getItem(k); return v === null ? (mem[k] ?? null) : v; } catch { return mem[k] ?? null; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch { /* sin caché: sigue en memoria */ } },
    del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch { /* noop */ } },
  };

  // firma: si cambian las preguntas, el progreso viejo se descarta
  const SIG = (() => {
    const s = Q.map((q) => q.pregunta + '|' + q.opciones.join('|') + '|' + q.correcta).join('#');
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return h + ':' + N;
  })();

  const fresh = () => ({ sig: SIG, status: 'idle', i: 0, used: {}, hist: [], removed: [], sel: null, answered: null, aid: null, prize: 0 });
  function load() {
    try {
      const o = JSON.parse(store.get(KEY));
      if (o && o.sig === SIG && Array.isArray(o.hist)) return o;
    } catch { /* ignorar */ }
    return fresh();
  }
  let S = load();
  const save = () => store.set(KEY, JSON.stringify(S));

  let prefs = { muted: false, present: false };
  try { prefs = { ...prefs, ...JSON.parse(store.get(PREF)) }; } catch { /* ignorar */ }
  const savePrefs = () => store.set(PREF, JSON.stringify(prefs));

  let busy = false; // suspenso entre "respuesta final" y la revelación
  let confirming = false; // primer clic en "Respuesta final": pide confirmar

  /* ---------- sonido ---------- */
  let actx = null;
  function tone(freq, dur, type = 'sine', vol = 0.07, delay = 0) {
    if (prefs.muted) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = actx.currentTime + delay;
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(actx.destination);
      o.start(t0); o.stop(t0 + dur);
    } catch { /* sin audio */ }
  }
  const sfx = {
    click: () => tone(520, 0.08, 'triangle'),
    tension: () => { for (let k = 0; k < 6; k++) tone(110, 0.22, 'sawtooth', 0.04, k * 0.26); },
    right: () => [523, 659, 784, 1046].forEach((f, k) => tone(f, 0.25, 'triangle', 0.08, k * 0.12)),
    wrong: () => [330, 262, 196, 147].forEach((f, k) => tone(f, 0.3, 'sawtooth', 0.06, k * 0.16)),
    life: () => tone(880, 0.15, 'square', 0.04),
    tick: () => tone(1000, 0.05, 'square', 0.03),
    timeUp: () => tone(180, 0.7, 'sawtooth', 0.07),
  };

  /* ---------- vistas ---------- */
  function showView(id) {
    ['start', 'game', 'end'].forEach((v) => { $('#' + v).hidden = v !== id; });
  }

  function renderStart() {
    const playing = S.status === 'playing';
    $('#btnPlay').textContent = playing ? 'Continuar partida' : 'Jugar';
    $('#btnResetStart').hidden = !playing;
    $('#draftBanner').hidden = !CFG.borrador;
    const chips = $('#topicChips');
    chips.replaceChildren(...CFG.temas.map((t) => {
      const c = document.createElement('span');
      c.className = 'chip'; c.textContent = `${t.emoji} ${t.nombre}`;
      return c;
    }));
    showView('start');
  }

  function renderLadder() {
    const ol = $('#ladder');
    const lis = PRIZES.map((p, k) => {
      const li = document.createElement('li');
      const done = k < S.i || (k === S.i && S.answered !== null && S.answered === Q[k].correcta);
      if (SAFE.includes(k + 1)) li.classList.add('safe');
      if (done) li.classList.add('done');
      if (k === S.i && !done) li.classList.add('current');
      const n = document.createElement('span'); n.className = 'n'; n.textContent = String(k + 1);
      const v = document.createElement('span'); v.textContent = p.toLocaleString('es-CO'); // la unidad va en el título de la escalera
      li.append(n, v);
      return li;
    });
    ol.replaceChildren(...lis);
  }

  function renderAid() {
    const box = $('#aid');
    const a = S.aid;
    if (!a) { box.hidden = true; return; }
    box.replaceChildren();
    const who = document.createElement('div');
    who.className = 'who';
    const friend = a.kind === 'friend';
    who.textContent = friend ? '📞 Llamada con tu compañero' : '👥 Pregunta al público';
    const msg = document.createElement('div');
    msg.textContent = friend ? 'Tu compañero tiene 20 segundos para ayudarte.' : `Escriban en el chat la letra de su respuesta (${available().map((k) => LETTERS[k]).join(', ')}).`;
    const t = document.createElement('div'); t.id = 'callTimer'; t.className = 'call-timer';
    box.append(who, msg, t);
    tickCall();
    box.hidden = false;
  }

  function renderGame() {
    const q = Q[S.i];
    const revealed = S.answered !== null;
    const tema = CFG.temas[q.tema] || { nombre: '', emoji: '' };

    $('#qNum').textContent = `Pregunta ${S.i + 1} de ${N}`;
    $('#qTema').textContent = `${tema.emoji} ${tema.nombre}`;
    $('#qPrize').textContent = `Vale ${pts(PRIZES[S.i])}`;
    $('#qText').textContent = q.pregunta;

    const opts = q.opciones.map((txt, k) => {
      const b = document.createElement('button');
      b.className = 'opt'; b.type = 'button'; b.dataset.k = k;
      const l = document.createElement('span'); l.className = 'l'; l.textContent = LETTERS[k] + ':';
      const t = document.createElement('span'); t.textContent = txt;
      b.append(l, t);
      if (S.removed.includes(k)) { b.classList.add('gone'); b.disabled = true; }
      if (S.sel === k && !revealed) b.classList.add(busy ? 'locked' : 'selected');
      if (revealed) {
        b.disabled = true;
        if (k === q.correcta) b.classList.add('right');
        else if (k === S.answered) b.classList.add('wrong');
      }
      if (busy) b.disabled = true;
      b.addEventListener('click', () => choose(k));
      return b;
    });
    $('#options').replaceChildren(...opts);

    renderAid();

    const ex = $('#explain');
    ex.hidden = !revealed;
    if (revealed) {
      const ok = S.answered === q.correcta;
      ex.className = 'explain ' + (ok ? 'ok' : 'bad');
      $('#verdict').textContent = ok
        ? '✅ ¡Correcto!'
        : `❌ Incorrecta. La respuesta era ${LETTERS[q.correcta]}: ${q.opciones[q.correcta]}`;
      $('#explainText').textContent = q.explicacion || '';
      $('#explainText').hidden = !q.explicacion;
      $('#btnNext').textContent = ok && S.i < N - 1 ? 'Siguiente pregunta →' : 'Ver resultado';
    }

    $('#controls').hidden = revealed;
    const lock = revealed || busy;
    $('#btnLock').disabled = lock || S.sel === null;
    if (S.sel === null) confirming = false; // p. ej. el 50:50 quitó la opción elegida
    $('#btnLock').textContent = confirming ? `¿${LETTERS[S.sel]} es tu respuesta final? ¡Sí!` : 'Respuesta final';
    $('#btnLock').classList.toggle('confirm', confirming);
    $('#btnRetire').disabled = lock;
    $('#lifeFifty').disabled = lock || !!S.used.fifty;
    $('#lifeFriend').disabled = lock || !!S.used.friend;
    $('#lifePublic').disabled = lock || !!S.used.public;

    renderLadder();
    showView('game');
  }

  /* ---------- acciones de juego ---------- */
  function choose(k) {
    if (busy || S.answered !== null || S.removed.includes(k)) return;
    confirming = false; S.sel = k; save(); sfx.click(); renderGame();
  }

  function lockAnswer() {
    if (busy || S.sel === null || S.answered !== null) return;
    if (!confirming) { confirming = true; sfx.tick(); renderGame(); return; }
    confirming = false; busy = true; sfx.tension(); renderGame();
    setTimeout(() => {
      busy = false;
      const q = Q[S.i];
      S.answered = S.sel;
      const ok = S.answered === q.correcta;
      S.hist.push({ tema: q.tema, ok });
      save();
      (ok ? sfx.right : sfx.wrong)();
      renderGame();
    }, SUSPENSE_MS);
  }

  function nextStep() {
    const ok = S.answered === Q[S.i].correcta;
    if (!ok) return finish('over');
    if (S.i === N - 1) return finish('won');
    S.i++; S.sel = null; S.answered = null; S.removed = []; S.aid = null;
    save(); renderGame();
  }

  function guaranteed() {
    // premio asegurado: último punto seguro ya superado (S.i = preguntas correctas antes de la actual)
    const passed = SAFE.filter((k) => k <= S.i);
    return passed.length ? PRIZES[Math.max(...passed) - 1] : 0;
  }

  function finish(status) {
    if (status === 'won') S.prize = PRIZES[N - 1];
    else if (status === 'retired') S.prize = S.i > 0 ? PRIZES[S.i - 1] : 0;
    else S.prize = guaranteed();
    S.status = status; save(); renderEnd();
  }

  function retire() {
    if (busy || S.answered !== null) return;
    const gain = S.i > 0 ? PRIZES[S.i - 1] : 0;
    if (window.confirm(`¿Retirarte con ${pts(gain)}?`)) finish('retired');
  }

  const rnd = (n) => Math.floor(Math.random() * n);
  const available = () => Q[S.i].opciones.map((_, k) => k).filter((k) => !S.removed.includes(k));

  function useFifty() {
    if (S.used.fifty || busy || S.answered !== null) return;
    const q = Q[S.i];
    const wrongs = available().filter((k) => k !== q.correcta);
    if (wrongs.length < 2) return; // nada que quitar sin dejar solo la correcta
    const keep = wrongs[rnd(wrongs.length)];
    S.removed.push(...wrongs.filter((k) => k !== keep));
    if (S.removed.includes(S.sel)) S.sel = null;
    S.used.fifty = true; save(); sfx.life(); renderGame();
  }

  // compañero y público responden en vivo (llamada / chat): la app solo cuenta 20 s
  let callTimer = null;
  let callLast = null; // último segundo mostrado: evita repetir sonidos al re-renderizar
  function tickCall() {
    clearInterval(callTimer);
    const el = $('#callTimer');
    const end = S.aid ? S.aid.end : 0;
    if (!el || !end) return;
    const step = () => {
      if (!S.aid || S.aid.end !== end) return clearInterval(callTimer); // cambió de pregunta
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      const changed = left !== callLast;
      callLast = left;
      el.textContent = left > 0 ? `⏱️ ${left} s` : '⏰ ¡Se acabó el tiempo!';
      el.classList.toggle('low', left <= 5);
      if (left === 0) clearInterval(callTimer);
      if (!changed) return;
      if (left === 0) { if (Date.now() - end < 1000) sfx.timeUp(); }
      else if (left <= 5) sfx.tick();
    };
    step();
    if (callLast > 0) callTimer = setInterval(step, 200);
  }

  function useFriend() {
    if (S.used.friend || busy || S.answered !== null) return;
    S.used.friend = true; S.aid = { kind: 'friend', end: Date.now() + CALL_S * 1000 }; save(); sfx.life(); renderGame();
  }

  function usePublic() {
    if (S.used.public || busy || S.answered !== null) return;
    S.used.public = true; S.aid = { kind: 'public', end: Date.now() + CALL_S * 1000 }; save(); sfx.life(); renderGame();
  }


  /* ---------- final ---------- */
  function confetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#e4002b', '#ffc83d', '#1fb86a', '#4db2ff', '#fff'];
    for (let k = 0; k < 70; k++) {
      const d = document.createElement('div');
      d.className = 'confetti';
      d.style.left = Math.random() * 100 + 'vw';
      d.style.background = colors[rnd(colors.length)];
      d.style.animationDuration = 2.5 + Math.random() * 2.5 + 's';
      d.style.animationDelay = Math.random() * 0.8 + 's';
      document.body.append(d);
      setTimeout(() => d.remove(), 6500);
    }
  }

  function renderEnd() {
    const won = S.status === 'won';
    $('#endEmoji').textContent = won ? '🏆' : S.status === 'retired' ? '🤝' : '🎓';
    $('#endTitle').textContent = won ? '¡Eres UAOmillonario!' : S.status === 'retired' ? 'Buena decisión: te retiraste a tiempo' : 'Esta vez no fue, ¡pero aprendiste algo!';
    $('#endPrize').textContent = pts(S.prize);
    $('#endMsg').textContent = won ? 'Respondiste todas las preguntas.' : `Llegaste a la pregunta ${S.i + 1} de ${N}.`;

    const rows = CFG.temas.map((t, idx) => {
      const total = Q.filter((q) => q.tema === idx).length;
      const good = S.hist.filter((h) => h.tema === idx && h.ok).length;
      const asked = S.hist.filter((h) => h.tema === idx).length;
      const div = document.createElement('div'); div.className = 'bk';
      const top = document.createElement('div'); top.className = 'top2';
      const a = document.createElement('span'); a.textContent = `${t.emoji} ${t.nombre}`;
      const b = document.createElement('span'); b.textContent = `${good}/${total}` + (asked < total ? ' (sin llegar)' : '');
      top.append(a, b);
      const track = document.createElement('div'); track.className = 'track';
      const fill = document.createElement('i'); fill.style.width = (total ? (good / total) * 100 : 0) + '%';
      track.append(fill); div.append(top, track);
      return total ? div : null;
    }).filter(Boolean);
    $('#breakdown').replaceChildren(...rows);
    showView('end');
    if (won) { confetti(); sfx.right(); }
  }

  /* ---------- reinicio ---------- */
  function resetAll(askConfirm = true) {
    if (askConfirm && !window.confirm('¿Reiniciar el progreso? Se borrará tu avance y recuperarás los comodines.')) return;
    S = fresh(); busy = false; store.del(KEY);
    document.querySelectorAll('.confetti').forEach((c) => c.remove());
    renderStart();
  }

  /* ---------- eventos ---------- */
  $('#btnPlay').addEventListener('click', () => {
    if (S.status === 'idle') { S.status = 'playing'; save(); }
    sfx.click(); renderGame();
  });
  $('#btnResetStart').addEventListener('click', () => resetAll());
  $('#btnResetGame').addEventListener('click', () => resetAll());
  $('#btnAgain').addEventListener('click', () => resetAll(false));
  $('#btnLock').addEventListener('click', lockAnswer);
  $('#btnNext').addEventListener('click', nextStep);
  $('#btnRetire').addEventListener('click', retire);
  $('#lifeFifty').addEventListener('click', useFifty);
  $('#lifeFriend').addEventListener('click', useFriend);
  $('#lifePublic').addEventListener('click', usePublic);

  function applyPrefs() {
    document.body.classList.toggle('present', prefs.present);
    $('#btnSound').textContent = prefs.muted ? '🔇' : '🔊';
  }
  $('#btnSound').addEventListener('click', () => { prefs.muted = !prefs.muted; savePrefs(); applyPrefs(); });
  $('#btnPresent').addEventListener('click', () => { prefs.present = !prefs.present; savePrefs(); applyPrefs(); });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if ($('#game').hidden) return;
    const k = e.key.toLowerCase();
    const idx = LETTERS.map((l) => l.toLowerCase()).indexOf(k);
    if (idx >= 0 && idx < Q[S.i].opciones.length) choose(idx);
    else if (e.key === 'Enter' && document.activeElement && document.activeElement.tagName === 'BUTTON') return;
    else if (e.key === 'Enter') { S.answered !== null ? nextStep() : lockAnswer(); }
  });

  /* ---------- arranque ---------- */
  $('#title').textContent = CFG.titulo;
  $('#subtitle').textContent = CFG.subtitulo;
  document.title = CFG.titulo;
  applyPrefs();

  if (S.status === 'over' || S.status === 'won' || S.status === 'retired') renderEnd();
  else renderStart();
})();
