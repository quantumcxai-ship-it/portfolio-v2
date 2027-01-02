/* Behaviour of the MotionSites "Haldoren" design, with the QuantumCX sites on the laptop. */
(() => {
  const SITES = [
    { id: 'aurelith', night: true, av1: true, premium: true, title: 'AURELITH', key: 'aurelith', rows: ['LAKESIDE HOUSE', 'CONCEPT WEBSITE', 'LIVE SITE'], text: 'A Nordic lake house with a 3D floor plan you can turn and rooms you can walk, day or night.', url: 'https://aurelith-7zo.pages.dev/' },
    { id: 'redoq', title: 'REDOQ', key: 'redoq', rows: ['SOFTWARE COMPANY', 'LANDING PAGE', 'LIVE SITE'], text: 'A software company’s landing page, led by a 3D figure that moves as you scroll.', url: 'https://quantumcxai-ship-it.github.io/Redoq/' },
    { id: 'gtech', title: 'GTECH', key: 'gtech web solutions', rows: ['BANKING SOFTWARE', 'COMPANY WEBSITE', 'LIVE SITE'], text: 'A calm, scenic redesign for a company that builds banking and business software.', url: 'https://quantumcxai-ship-it.github.io/GTech-Web-Solutions/' },
    { id: 'vantablack', title: 'VANTABLACK', key: 'vantablack studios', rows: ['INTERIOR ARCHITECTURE', 'STUDIO WEBSITE', 'LIVE SITE'], text: 'An interior architecture studio in black and gold, with project pages and a journal.', url: 'https://quantumcxai-ship-it.github.io/Vantablack-Studios/' },
    { id: 'nocturne', title: 'NOCTURNE', key: 'nocturne', rows: ['ELECTRONIC ARTIST', 'MUSIC WEBSITE', 'LIVE SITE'], text: 'An electronic artist’s site with tour dates, merch and a player that follows you.', url: 'https://quantumcxai-ship-it.github.io/Nocturne/' },
    { id: 'quantumcx', title: 'QUANTUMCX', key: 'quantumcx', rows: ['AI-FIRST SOFTWARE', 'COMPANY WEBSITE', 'LIVE SITE'], text: 'Our own company website, where a human hand and a robot hand reach across the opening screen.', url: 'https://www.quantumcx.net/' },
    { id: 'pseo', title: 'PSEO ENGINE', key: 'pseo engine', rows: ['SEO SOFTWARE', 'PRODUCT WEBSITE', 'LIVE SITE'], text: 'A bright, blocky product site for software that builds search landing pages for agencies.', url: 'https://pseo.quantumcx.net/' },
    { id: 'horizonx', title: 'HORIZONX', key: 'horizonx', rows: ['AI VIDEO EDITOR', 'PRODUCT WEBSITE', 'LIVE SITE'], text: 'A dark, glassy product site for an AI video editor on Windows and Mac.', url: 'https://horizonx.quantumcx.net/' },
    { id: 'orsevelle', title: 'ORSEVELLE', key: 'orsevelle', rows: ['COUTURE HOUSE', 'CONCEPT WEBSITE', 'LIVE SITE'], text: 'An imagined couture house with six collections and a curved 3D gallery you walk through.', url: 'https://quantumcxai-ship-it.github.io/orsevelle/' },
    { id: 'varelle', title: 'VARELLE', key: 'maison varelle', rows: ['PALACE HOTEL', 'CONCEPT WEBSITE', 'LIVE SITE'], text: 'An imagined palace hotel. Step into its rooms, then fly over its courts.', url: 'https://quantumcxai-ship-it.github.io/maison-varelle/' }
  ];
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement, body = document.body;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = $('.stage'), frame = $('.frame'), plate = $('.plate'), cut = $('.cut'), casePlate = $('.caseplate'), trans = $('.trans');
  const screen = $('.screen'), flash = $('.flash'), hit = $('.screen-hit'), ticket = $('.ticket'), desc = $('.desc'), prev = $('.prev');
  const file = s => s.id + (s.dark ? '-night' : '');   // a site with a night version has a second recording that matches the first picture for picture
  const AV1 = !!document.createElement('video').canPlayType('video/mp4; codecs="av01.0.08M.08"');
  const clip = s => `video/${file(s)}${s.av1 && AV1 ? '.av1' : ''}.mp4`;   // AV1 is about half the size; browsers that cannot play it get the ordinary file
  const videos = SITES.map(s => { const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'none'; v.poster = `video/${file(s)}.webp`; v.src = clip(s); screen.insertBefore(v, flash); return v; });
  const modes = $('.modes'), mark = s => modes.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', String(!!s.dark === !!k)));
  const mb = $('.m-badge'); mb.append($('.frame > .badge').cloneNode(true));
  const badges = $$('.badge'), wms = $$('.wm, .m-wm'), scripts = $$('.script');
  const OUT = 'cubic-bezier(.2,.8,.2,1)', IN = 'cubic-bezier(.5,0,.75,0)';
  const wait = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));
  const raf = () => new Promise(r => requestAnimationFrame(r));
  const anim = (el, kf, duration, o = {}) => { const a = el.animate(kf, { duration: RM ? 0 : duration, easing: OUT, fill: 'both', ...o, delay: RM ? 0 : o.delay || 0 }); return a; };
  const clear = el => el.getAnimations().forEach(a => { if (!(a instanceof CSSTransition)) a.cancel(); });
  const small = () => innerWidth <= 820;
  let mode = 'hero', busy = false, cur = 0;
  /* The opening screen's pictures stop downloading while a site is open, so its video gets the whole line. */
  const turnFree = async () => { while (busy || mode === 'case') await new Promise(r => setTimeout(r, 300)); };

  /* ---- fitting the 1440x810 scene to the window ---- */
  function place(m) {
    const W = innerWidth, H = innerHeight, mob = small();
    const n = mob ? W / 430 : Math.max(Math.min(W / 1440, H / 900), .68);
    root.style.setProperty('--n', n + 'px');
    let s, x, y;
    if (!mob) {
      const cover = Math.max(W / 1440, H / 810), u = Math.min(W / 1440, H / 900);
      if (m === 'hero') { s = cover; y = 0; }
      else {
        const short = H <= 600, top = short ? 50 : 66 * u, fit = (H - top - (short ? 8 : 28 * u)) / 683, side = (W / 2 - 212 * n) / 447.2;   // side: keep the screen clear of the text
        s = Math.min(cover, fit, side);
        y = s === cover ? Math.min(0, Math.max(H - 810 * s, top - 79 * s)) : top - 79 * s + (H - top - 683 * s) * .35;
      }
      x = (W - 1440 * s) / 2;
      if (m === 'hero') {
        const vl = Math.max(0, -x / s), vr = Math.min(1440, (W - x) / s), pad = 18 / s, wm = $('.frame > .wm'), bd = $('.frame > .badge');
        wm.style.left = vl + .6 * pad + 'px'; wm.style.width = vr - vl - 1.2 * pad + 'px';
        bd.style.left = Math.min(986, vr - pad - 417) + 'px';
        bd.style.top = Math.min(-165, Math.min(810, H / s) - 56 / s - 935) + 'px';
        $('.frame > .script').style.left = vl + pad + 70 + 'px';
      }
    } else {
      root.style.setProperty('--mbs', W * .27 / 582); root.style.setProperty('--th', ticket.offsetHeight + 'px');
      if (m === 'hero') { s = Math.min(W / 650, .62 * H / 810); x = W / 2 - 805 * s; y = H - 790 * s; }
      else {
        const nav = .022 * H + 64, ui = 62 + ticket.offsetHeight + 16 + Math.max(60, desc.offsetHeight) + 14;
        s = Math.min((W - 28) / 905, Math.max(.2, (H - nav - ui) / 667)); x = W / 2 - 720 * s;
        y = Math.min(H - nav - 762 * s, ui - 95 * s + (H - nav - ui - 667 * s) * .55);
      }
    }
    frame.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    frame.classList.toggle('d-fade', !mob); frame.classList.toggle('m-fade', mob);
    frame.classList.toggle('m-case', m === 'case'); stage.classList.toggle('m-case', m === 'case');
  }

  /* ---- the man: 49 frames, moved by scrolling. First: looking up to the right. Last: looking at the laptop. ---- */
  /* The camera move into the laptop, drawn picture by picture. This is a fifth of the size of the
     original video and needs no second player on the page. Only a few pictures are unpacked at a time. */
  const dive = (() => {
    const N = 61, FPS = 24, FROM = 2.5, LEN = 5.04, files = [], pics = [], ctx = trans.getContext('2d'); let ready = false;
    const unpack = async k => { if (k < N && !pics[k]) { pics[k] = 1; try { pics[k] = await createImageBitmap(files[k]); } catch { pics[k] = 0; } } };
    const drop = k => { const p = pics[k]; pics[k] = 0; p?.close?.(); };
    const show = k => { const p = pics[k]; if (!p?.close) return false; ctx.drawImage(p, 0, 0, trans.width, trans.height); return true; };
    return {
      get ready() { return ready; },
      async fetch() {
        const todo = Array.from({ length: N }, (_, k) => k);
        const lane = async () => { while (todo.length) { await turnFree(); if (!todo.length) return; const k = todo.shift(), r = await fetch(`img/dive/${String(k).padStart(2, '0')}.webp`); if (!r.ok) throw 0; files[k] = await r.blob(); } };
        await Promise.all(Array.from({ length: 6 }, lane)); ready = !!self.createImageBitmap;
      },
      async cue() { await Promise.all(Array.from({ length: 10 }, (_, k) => unpack(k))); return show(0); },
      async play(shown) {   // slow while it fades in, then a push that eases at both ends
        let at = 0, last = performance.now(), drawn = 0, full = false; const t0 = last; shown.then(() => full = true);
        while (at < N - 1 && performance.now() - t0 < 4500) {
          await raf(); const now = performance.now(), p = (FROM + at / FPS) / LEN;
          const rate = full ? Math.max(1.2, 1.2 + 1.7 * Math.sin(Math.PI * Math.min((p - .5) * 2.1, 1))) : .5;
          at = Math.min(N - 1, at + Math.max(0, Math.min(60, now - last)) / 1000 * rate * FPS); last = now;
          const k = Math.round(at); for (let a = k; a < k + 10; a++) unpack(a);
          if (k !== drawn && show(k)) { for (let a = drawn; a < k; a++) drop(a); drawn = k; }
        }
      },
      clear() { for (let k = 0; k < N; k++) drop(k); }
    };
  })();
  const man = (() => {
    const N = 49, X = 256, W = 528, H = 592;               // only his head moves, so each frame is just that part of the picture
    const MIXED = [[6, 9], [29, 34]];                       // in-between frames that are fine in motion but not to stop on
    let loaded; const all = new Promise(r => loaded = r);   // the site videos wait for this, so he never competes with them
    const still = $('.cut img'), ctx = $('.cut canvas').getContext('2d'), pics = [];
    let ready = false, goal = 0, now = 0, last = -1, id = 0, t0 = 0, rest = 0, down = true;
    const draw = () => {
      if (!ready) return; const want = Math.round(now * (N - 1)); let k = -1;
      for (let d = 0; d < N && k < 0; d++) k = pics[want - d] ? want - d : pics[want + d] ? want + d : -1;   // nearest one that has arrived
      if (k < 0 || k === last) return; last = k;
      ctx.clearRect(X, 0, W, H); ctx.drawImage(pics[k], X, 0, W, H); cut.classList.add('live');
    };
    const tick = t => {
      now += (goal - now) * (1 - Math.exp(-Math.max(0, Math.min(50, t - t0)) / 90)); t0 = t;
      if (Math.abs(goal - now) < .002) now = goal;
      draw(); id = now === goal ? 0 : requestAnimationFrame(tick);
    };
    const run = () => { if (!id) { t0 = performance.now(); id = requestAnimationFrame(tick); } };
    const settle = () => { const k = goal * (N - 1), z = MIXED.find(([a, b]) => k > a - 1 && k < b + 1); if (z) { goal = (down ? z[1] + 1 : z[0] - 1) / (N - 1); run(); } };
    const get = k => { const i = new Image(); i.src = `img/turn/${String(k).padStart(2, '0')}.webp`; return i.decode().then(() => self.createImageBitmap ? createImageBitmap(i) : i).then(p => { pics[k] = p; last = -1; draw(); }).catch(() => {}); };
    if (!RM) still.decode().then(async () => {
      ctx.drawImage(still, 0, 0, 1152, 1728); ready = true;
      const order = [0, N - 1]; for (let s = 16; s; s >>= 1) for (let k = 0; k < N; k += s) if (!order.includes(k)) order.push(k);   // spread out first, then fill the gaps
      const lane = async () => { while (order.length) { await turnFree(); if (order.length) await get(order.shift()); } }; await get(order.shift()); await Promise.all(Array.from({ length: 6 }, lane));
    }).catch(() => {}).finally(loaded);
    if (RM) loaded();
    return {
      all,
      get usable() { return !RM && ready && pics.some(Boolean); },
      get atEnd() { return goal === 1 && now > .97; },
      to(p, jump) { down = p >= goal; goal = Math.max(0, Math.min(1, p)); if (jump) now = goal; clearTimeout(rest); rest = setTimeout(settle, 160); run(); },
      by(d) { this.to(goal + d); }
    };
  })();

  /* ---- hero ---- */
  const sway = () => { if (!RM) badges.forEach(b => b.animate([{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }], { duration: 3200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' })); };
  let entered = false;
  function enter() {
    if (entered) return; entered = true;
    root.classList.remove('js'); if (RM) return;
    const o = { fill: 'backwards' };
    $$('.tag.pre').forEach((t, i) => anim(t, [{ opacity: 0, transform: 'translateY(-40px) rotate(-4deg)' }, { opacity: 1, transform: 'none' }], 700, { ...o, delay: 120 + i * 80, easing: 'cubic-bezier(.3,1.5,.5,1)' }));
    wms.forEach(w => anim(w, [{ opacity: 0, transform: 'translateY(60px)', clipPath: 'inset(100% 0 0 0)' }, { opacity: 1, transform: 'none', clipPath: 'inset(0)' }], 1100, { ...o, delay: 260 }));
    scripts.forEach(s => anim(s, [{ opacity: 0, clipPath: 'inset(-20% 100% -20% 0)' }, { opacity: 1, clipPath: 'inset(-20% -5% -20% 0)' }], 900, { ...o, delay: 1050, easing: 'cubic-bezier(.5,0,.3,1)' }));
    let a; badges.forEach(b => a = anim(b, [{ opacity: 0, transform: 'translateY(-120%) rotate(8deg)' }, { opacity: 1, transform: 'translateY(0) rotate(-3deg)', offset: .6 }, { transform: 'rotate(1.6deg)', offset: .8 }, { opacity: 1, transform: 'rotate(0)' }], 1500, { ...o, delay: 700 }));
    a.finished.then(() => mode === 'hero' && !busy && sway(), () => {});
    anim($('.hint'), [{ opacity: 0 }, { opacity: .9 }], 600, { ...o, delay: 1800 });
  }
  $('.frame > .badge .hit').addEventListener('pointerenter', e => { if (mode === 'hero' && !RM) e.currentTarget.parentNode.animate(['rotate(0deg)', 'rotate(-6deg)', 'rotate(4deg)', 'rotate(-2deg)', 'rotate(0deg)'].map(transform => ({ transform })), { duration: 1400, easing: 'ease-out', composite: 'add' }); });
  function heroOut() {
    wms.forEach(w => { clear(w); anim(w, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-40px)' }], 380, { easing: IN }); });
    scripts.forEach(s => { clear(s); anim(s, [{ opacity: 1 }, { opacity: 0 }], 380, { easing: IN }); });
    badges.forEach(b => { clear(b); anim(b, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-110%) rotate(-6deg)' }], 380, { easing: IN }); });
  }
  function heroIn() {
    wms.forEach(w => { clear(w); anim(w, [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], 700); });
    scripts.forEach(s => { clear(s); anim(s, [{ opacity: 0, clipPath: 'inset(-20% 100% -20% 0)' }, { opacity: 1, clipPath: 'inset(-20% -5% -20% 0)' }], 700, { delay: 250 }); });
    let a; badges.forEach(b => { clear(b); a = anim(b, [{ opacity: 0, transform: 'translateY(-110%) rotate(6deg)' }, { opacity: 1, transform: 'translateY(0) rotate(-2deg)', offset: .7 }, { opacity: 1, transform: 'rotate(0)' }], 1100); });
    a.finished.then(() => mode === 'hero' && !busy && sway(), () => {});
  }

  /* ---- the sites ---- */
  function fill(i) {
    const s = SITES[i];
    ticket.querySelector('h1').textContent = s.title;
    ticket.querySelector('.rows').replaceChildren(...s.rows.map(r => Object.assign(document.createElement('div'), { textContent: r })));
    desc.querySelector('.k').textContent = '// ' + s.key; desc.querySelector('p').textContent = '— ' + s.text;
    desc.querySelector('.num').textContent = [i + 1, SITES.length].map(n => String(n).padStart(2, '0')).join(' / ');
    const open = desc.querySelector('.open'); open.href = hit.href = s.url; open.setAttribute('aria-label', `Open ${s.key} live site in a new tab`);
    ticket.classList.toggle('premium', !!s.premium); modes.hidden = !s.night; mark(s);
    prev.classList.toggle('dim', i === 0);
  }
  /* Light and dark: the other recording carries on from the same moment, fading in over the one on screen. */
  let asked = 0;
  async function setNight(on) {
    const i = cur, s = SITES[i], old = videos[i], mine = ++asked; if (mode !== 'case' || busy || !s.night) return;
    $$('.screen video.wait').forEach(v => v.remove()); modes.classList.remove('loading'); s.dark = on; mark(s);
    if (old.src.endsWith('/' + clip(s))) return;   // pressed back before the other one had come in
    const v = document.createElement('video'); v.className = 'wait'; v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.poster = `video/${file(s)}.webp`; v.src = clip(s);
    screen.insertBefore(v, flash); modes.classList.add('loading');
    const t0 = performance.now(), here = () => mine === asked && cur === i && mode === 'case' && !busy, until = async (ok, ms) => { while (here() && !ok() && performance.now() - t0 < ms) await wait(50); };
    const has = t => { for (let k = 0; k < v.buffered.length; k++) if (v.buffered.start(k) <= t + .1 && v.buffered.end(k) >= Math.min(v.duration - .2, t + 2.5)) return true; return false; };
    if (!RM) {
      await until(() => v.readyState > 0, 8000); if (here() && v.readyState) v.currentTime = old.currentTime;
      await until(() => v.readyState > 2 && has(v.currentTime), 12000);
      if (here() && v.readyState) { v.currentTime = Math.min(v.duration - .1, old.currentTime + .05); await v.play().catch(() => {}); }
    }
    if (mine === asked) modes.classList.remove('loading');
    if (!here()) { v.remove(); if (mine === asked) s.dark = old.src.includes('-night.'); return; }
    v.className = ''; videos[i] = v; hold++;
    await anim(v, [{ opacity: 0 }, { opacity: 1 }], 700, { easing: 'ease-in-out' }).finished.catch(() => {});
    old.pause(); old.remove(); if (videos[i] === v && cur === i && mode === 'case' && !RM) playWhenLoaded(i);
  }
  modes.querySelectorAll('button').forEach((b, k) => b.onclick = () => setNight(!!k));
  /* On the front page the first clip is only downloaded, not opened. The player then finds the file in the browser's cache. */
  let early = null;
  const warm = i => { if (mode !== 'hero' || busy || early) return; early = new AbortController(); fetch(clip(SITES[i]), { signal: early.signal, priority: 'low' }).then(r => r.blob()).catch(() => {}); };
  const load = i => { early?.abort(); const v = videos[i % videos.length]; if (v.preload !== 'auto') { v.preload = 'auto'; v.load(); } };
  /* One download at a time: the video on screen gets the whole connection, the next one starts once it is in,
     and half-loaded ones nobody is watching are let go. */
  const whole = v => v.buffered.length > 0 && v.buffered.start(0) < .2 && v.buffered.end(v.buffered.length - 1) >= v.duration - .3;
  let turn = 0;
  function queue(i) {
    const mine = ++turn, next = (i + 1) % videos.length;
    setTimeout(() => { if (mine === turn) videos.forEach((v, k) => { if (k !== i && v.preload === 'auto' && !whole(v)) { v.preload = 'none'; v.removeAttribute('src'); v.load(); v.src = clip(SITES[k]); } }); }, 450);
    const look = () => { if (mine !== turn || mode !== 'case') return; whole(videos[i]) || (videos[i].readyState > 2 && videos[i].networkState === 1) ? load(next) : setTimeout(look, 250); };
    setTimeout(look, 600);
  }
  function playOnly(i) { videos.forEach((v, k) => { if (k !== i) v.pause(); }); load(i); const v = videos[i]; try { v.currentTime = 0; } catch {} if (!RM) playWhenLoaded(i); }
  /* A video holds on its still picture until enough has arrived to play through. If it runs dry later, it waits once
     and refills, instead of stopping every moment. Some phones load nothing until asked to play, hence the time limits. */
  let hold = 0;
  function playWhenLoaded(i) {
    const v = videos[i], mine = ++hold, t0 = performance.now(); let got = -1, since = t0, first = -1;
    const ahead = () => { for (let k = 0; k < v.buffered.length; k++) if (v.buffered.start(k) <= v.currentTime + .1 && v.buffered.end(k) > v.currentTime) return v.buffered.end(k) - v.currentTime; return 0; };
    const check = () => {
      if (mine !== hold || mode !== 'case' || cur !== i) return;
      const now = performance.now(), a = ahead(), left = (v.duration || 1e9) - v.currentTime; if (first < 0) first = a; if (a > got + .05) { got = a; since = now; }
      const rate = now - t0 < 700 ? 0 : (a - first) / ((now - t0) / 1000);   // seconds of video arriving each second, not counting what was already here
      const full = v.networkState === 1 && v.readyState > 2 && a >= 2;   // the browser has all it wants for now and stopped asking
      const enough = full || a >= left - .2 || (a >= 2 && a + rate * a * .8 >= left) || (a >= 3 && a + rate * left * .5 >= left);   // last one: the rest arrives in time even at half this speed
      if (!document.hidden && (enough || (now - since > 2500 && v.networkState !== 2) || now - t0 > 12000)) { v.play().then(() => { if (v.paused) setTimeout(check, 300); }, () => setTimeout(check, 700)); return; }
      setTimeout(check, 120);
    };
    v.onwaiting = () => { if (mine === hold && !v.paused && !v.seeking && v.readyState < 3 && ahead() < .3 && performance.now() - t0 > 500 && v.currentTime < v.duration - .5) { v.pause(); playWhenLoaded(i); } };
    check();
  }
  function caseIn(first) {
    clear(ticket); anim(ticket, [{ opacity: 0, transform: 'translateY(-60px) rotate(-6deg)' }, { opacity: 1, transform: 'translateY(6px) rotate(1.2deg)', offset: .7 }, { opacity: 1, transform: 'none' }], 800, { delay: first ? 150 : 0 });
    [...desc.children].forEach((c, k) => { clear(c); anim(c, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], 600, { delay: (first ? 250 : 80) + k * 70 }).finished.then(a => { c.style.opacity = 1; a.cancel(); }, () => {}); });
  }
  function caseOut() {
    clear(ticket); anim(ticket, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' }], 380, { easing: IN });
    [...desc.children].forEach((c, k) => { clear(c); c.style.opacity = ''; anim(c, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-10px)' }], 300, { delay: k * 40 }); });
    return wait(400);
  }
  const flashTo = (o, d) => anim(flash, [{ opacity: 0 }, { opacity: o }, { opacity: 0 }], d, { easing: 'ease-out' });

  async function toCase(i = 0) {
    if (busy || mode === 'case') return;
    enter(); busy = true; body.classList.add('busy'); cur = i; fill(i); load(i);
    man.to(1); heroOut(); await wait(330);
    let played = false;
    if (!RM && dive.ready) {
      const cued = dive.cue();
      // Move in on his laptop until it sits where the clip's laptop is, then let the clip take over.
      clear(cut); clear(plate);
      anim(cut, [{ transform: 'none' }, { transform: 'translate(-34px,-27px) scale(1.9)' }], 640, { easing: 'cubic-bezier(.6,0,.6,1)' });
      anim(plate, [{ transform: 'none' }, { transform: 'scale(1.5)' }], 640, { easing: 'cubic-bezier(.6,0,.6,1)' });
      await wait(500);
      const ok = await Promise.race([cued.catch(() => false), wait(700).then(() => false)]);
      if (ok) {
        played = true;
        trans.style.opacity = 1; const shown = anim(trans, [{ opacity: 0 }, { opacity: 1 }], 200, { easing: 'linear', fill: 'none' }).finished, move = dive.play(shown);
        await shown;
        plate.style.visibility = 'hidden'; cut.style.opacity = 0;
        root.style.setProperty('--glide', '1.6s'); frame.classList.add('glide'); place('case');
        await move;
      }
    }
    clear(casePlate);
    if (played) casePlate.style.opacity = 1;
    else { if (!RM) { root.style.setProperty('--glide', '.6s'); frame.classList.add('glide'); } place('case'); casePlate.style.opacity = 1; anim(casePlate, [{ opacity: 0 }, { opacity: 1 }], 500, { fill: 'none' }); await wait(500); }
    trans.style.opacity = 0; plate.style.visibility = 'hidden'; clear(plate); clear(cut); cut.style.opacity = 0; man.to(1, true); dive.clear();
    mode = 'case'; body.classList.add('is-case');
    clear(screen); screen.style.opacity = 1; flashTo(.55, 600);
    videos.forEach(clear); anim(videos[cur], [{ opacity: 0, transform: 'scale(1.06)' }, { opacity: 1, transform: 'none' }], 700);
    playOnly(cur); caseIn(true); queue(cur);
    await wait(700); frame.classList.remove('glide'); body.classList.remove('busy'); busy = false;
  }
  async function swapTo(n) {
    if (busy) return; busy = true;
    const old = videos[cur]; $$('.screen video').forEach(v => { if (!videos.includes(v)) v.remove(); }); modes.classList.remove('loading');
    anim(old, [{ opacity: 1 }, { opacity: 0 }], 350); await caseOut(); old.pause();
    cur = n; fill(n); if (small()) place('case');
    flashTo(.35, 420); clear(videos[n]); anim(videos[n], [{ opacity: 0, transform: 'scale(1.04)' }, { opacity: 1, transform: 'none' }], 500);
    playOnly(n); caseIn(false); queue(n);
    await wait(520); busy = false;
  }
  async function toHero(end) {   // end: scrolled back up, so he is still looking at the laptop
    if (busy) return; if (mode === 'hero') { man.to(0); return; }
    man.to(end === true ? 1 : 0, true); busy = true; body.classList.add('busy');
    caseOut(); videos.forEach(v => v.pause()); anim(screen, [{ opacity: 1 }, { opacity: 0 }], 300); screen.style.opacity = 0;
    await wait(300); body.classList.remove('is-case'); mode = 'hero';
    root.style.setProperty('--glide', '.9s'); if (!RM) frame.classList.add('glide'); place('hero');
    plate.style.visibility = ''; cut.style.opacity = ''; anim(cut, [{ opacity: 0 }, { opacity: 1 }], 700, { delay: 150, fill: 'backwards' });
    casePlate.style.opacity = 0; anim(casePlate, [{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(12px)' }], 800, { easing: 'cubic-bezier(.65,0,.35,1)', fill: 'none' });
    anim(plate, [{ transform: 'scale(1.12)', filter: 'blur(8px)' }, { transform: 'none', filter: 'blur(0)' }], 900, { fill: 'none' });
    await wait(250); heroIn(); await wait(1000);
    frame.classList.remove('glide'); body.classList.remove('busy'); busy = false;
  }
  const next = () => mode === 'hero' ? toCase() : swapTo((cur + 1) % SITES.length);
  const back = () => { if (mode === 'case') cur ? swapTo(cur - 1) : toHero(true); };

  /* On the opening screen, scrolling turns his head. Once he is looking at the laptop, a bit more scrolling opens it. */
  let extra = 0;
  function scrub(px, travel, more) {
    if (busy) return false;
    if (!man.usable) { if (px > 0) toCase(); return px > 0; }
    if (px > 0 && man.atEnd) { extra += px; if (extra >= more) { extra = 0; toCase(); return true; } }
    else { extra = 0; man.by(px / travel); }
    return false;
  }

  /* ---- input ---- */
  let lock = 0;
  addEventListener('wheel', e => { if (e.ctrlKey) return; e.preventDefault(); const t = performance.now();
    if (mode === 'hero') { if (t > lock && scrub(e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1), 700, 150)) lock = t + 900; return; }
    if (Math.abs(e.deltaY) < 18 || t < lock || busy) return; lock = t + 900; e.deltaY > 0 ? next() : back(); }, { passive: false });
  let ts = null, swiped = false, ty = 0, tt = 0, speed = 0;
  addEventListener('touchstart', e => { swiped = false; ts = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; ty = e.touches[0].clientY; tt = e.timeStamp; speed = 0; }, { passive: true });
  addEventListener('touchmove', e => {
    if (!ts || mode !== 'hero' || busy) return; const y = e.touches[0].clientY, d = ty - y, dt = Math.max(1, e.timeStamp - tt); ty = y; tt = e.timeStamp;
    speed = speed * .4 + d / dt * .6; if (Math.abs(y - ts[1]) > 10) swiped = true;
    if (man.usable && scrub(d, innerHeight * .55, 50)) ts = null;
  }, { passive: true });
  addEventListener('touchend', e => {
    if (!ts) return; const dx = e.changedTouches[0].clientX - ts[0], dy = e.changedTouches[0].clientY - ts[1]; ts = null;
    if (mode === 'hero' && man.usable) { if (e.timeStamp - tt < 80 && !man.atEnd) man.by(speed * 220 / (innerHeight * .55)); return; }   // a flick carries on a little
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return; swiped = true;
    if (Math.abs(dy) > Math.abs(dx)) dy < 0 ? next() : back(); else if (mode === 'case') dx < 0 ? next() : back();
  }, { passive: true });
  addEventListener('click', e => { if (swiped) { swiped = false; e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || (e.key === ' ' && e.target.closest('a,button'))) return;
    if (mode === 'hero' && man.usable && ['ArrowDown', 'PageDown', ' ', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); const up = /Up/.test(e.key); if (!up && man.atEnd) toCase(); else man.by((up ? -1 : 1) * (/Arrow/.test(e.key) ? .25 : .5)); return; }
    if (['ArrowDown', 'PageDown', ' '].includes(e.key) || (e.key === 'ArrowRight' && mode === 'case')) { e.preventDefault(); next(); }
    else if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); back(); }
    else if (e.key === 'Escape') toHero();
  });
  $('.t1').onclick = $('.logo').onclick = () => toHero(); $('.t2').onclick = () => toCase(); $('.next').onclick = next; prev.onclick = back;
  addEventListener('resize', () => { frame.classList.remove('glide'); place(mode); });
  document.addEventListener('visibilitychange', () => { if (mode === 'case' && !RM) document.hidden ? videos[cur].pause() : playWhenLoaded(cur); });

  /* ---- start ---- */
  fill(0); place('hero');
  if (!RM) man.all.then(() => dive.fetch()).catch(() => {}).then(() => warm(0));   // one after another: his head, the camera move, the first clip
  const pics = $$('.plate img, .cut img').map(i => i.decode().catch(() => {}));
  Promise.race([Promise.all([document.fonts.ready, ...pics]), new Promise(r => setTimeout(r, 2500))]).then(() => requestAnimationFrame(() => { place(mode); enter(); }));
  setTimeout(enter, 4000);
})();
