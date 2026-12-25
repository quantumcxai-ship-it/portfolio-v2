/* Behaviour of the MotionSites "Haldoren" design, with the QuantumCX sites on the laptop. */
(() => {
  const SITES = [
    { id: 'redoq', title: 'REDOQ', key: 'redoq', rows: ['SOFTWARE COMPANY', 'LANDING PAGE', 'LIVE SITE'], text: 'A software company’s landing page, led by a 3D figure that moves as you scroll.', url: 'https://quantumcxai-ship-it.github.io/Redoq/' },
    { id: 'gtech', title: 'GTECH', key: 'gtech web solutions', rows: ['BANKING SOFTWARE', 'COMPANY WEBSITE', 'LIVE SITE'], text: 'A calm, scenic redesign for a company that builds banking and business software.', url: 'https://quantumcxai-ship-it.github.io/GTech-Web-Solutions/' },
    { id: 'vantablack', title: 'VANTABLACK', key: 'vantablack studios', rows: ['INTERIOR ARCHITECTURE', 'STUDIO WEBSITE', 'LIVE SITE'], text: 'An interior architecture studio in black and gold, with project pages and a journal.', url: 'https://quantumcxai-ship-it.github.io/Vantablack-Studios/' },
    { id: 'nocturne', title: 'NOCTURNE', key: 'nocturne', rows: ['ELECTRONIC ARTIST', 'MUSIC WEBSITE', 'LIVE SITE'], text: 'An electronic artist’s site with tour dates, merch and a player that follows you.', url: 'https://quantumcxai-ship-it.github.io/Nocturne/' },
    { id: 'quantumcx', title: 'QUANTUMCX', key: 'quantumcx', rows: ['AI-FIRST SOFTWARE', 'COMPANY WEBSITE', 'LIVE SITE'], text: 'Our own company website, where a human hand and a robot hand reach across the opening screen.', url: 'https://www.quantumcx.net/' },
    { id: 'pseo', title: 'PSEO ENGINE', key: 'pseo engine', rows: ['SEO SOFTWARE', 'PRODUCT WEBSITE', 'LIVE SITE'], text: 'A bright, blocky product site for software that builds search landing pages for agencies.', url: 'https://pseo.quantumcx.net/' },
    { id: 'horizonx', title: 'HORIZONX', key: 'horizonx', rows: ['AI VIDEO EDITOR', 'PRODUCT WEBSITE', 'LIVE SITE'], text: 'A dark, glassy product site for an AI video editor on Windows and Mac.', url: 'https://horizonx.quantumcx.net/' }
  ];
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement, body = document.body;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = $('.stage'), frame = $('.frame'), plate = $('.plate'), cut = $('.cut'), casePlate = $('.caseplate'), trans = $('.trans');
  const screen = $('.screen'), flash = $('.flash'), hit = $('.screen-hit'), ticket = $('.ticket'), desc = $('.desc'), prev = $('.prev');
  const videos = SITES.map(s => { const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'none'; v.poster = `video/${s.id}.webp`; v.src = `video/${s.id}.mp4`; screen.insertBefore(v, flash); return v; });
  const mb = $('.m-badge'); mb.append($('.frame > .badge').cloneNode(true));
  const badges = $$('.badge'), wms = $$('.wm, .m-wm'), scripts = $$('.script');
  const OUT = 'cubic-bezier(.2,.8,.2,1)', IN = 'cubic-bezier(.5,0,.75,0)';
  const DIVE = 2.55;   // seconds into the camera clip where the laptop floats alone, at the angle he holds his
  const wait = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));
  const raf = () => new Promise(r => requestAnimationFrame(r));
  const anim = (el, kf, duration, o = {}) => { const a = el.animate(kf, { duration: RM ? 0 : duration, easing: OUT, fill: 'both', ...o, delay: RM ? 0 : o.delay || 0 }); return a; };
  const clear = el => el.getAnimations().forEach(a => { if (!(a instanceof CSSTransition)) a.cancel(); });
  const small = () => innerWidth <= 820;
  let mode = 'hero', busy = false, cur = 0, transReady = false;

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

  /* ---- the man: a video with his colours on the left half and his outline on the right, joined here ---- */
  const man = (() => {
    const off = { play() {}, stop() {} }; if (RM) return off;
    const cv = $('.cut canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return off;
    const pr = gl.createProgram();
    [[gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'],
     [gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;uniform sampler2D t;void main(){float x=clamp(u.x*.5,.0005,.4995);float a=smoothstep(.03,.97,texture2D(t,vec2(x+.5,u.y)).g);gl_FragColor=vec4(min(texture2D(t,vec2(x,u.y)).rgb,vec3(a)),a);}']
    ].forEach(([k, src]) => { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); });
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return off; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.src = 'video/character.mp4';
    cv.addEventListener('webglcontextlost', () => { cut.classList.remove('live'); v.pause(); });   // the still picture takes over
    // Draw only when the video has a new frame (30 a second), not on every screen refresh.
    const later = v.requestVideoFrameCallback ? f => v.requestVideoFrameCallback(f) : f => setTimeout(f, 33);
    let on = false;
    const draw = () => { if (v.paused || gl.isContextLost()) { on = false; return; } if (v.readyState >= 2) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); gl.drawArrays(gl.TRIANGLES, 0, 3); cut.classList.add('live'); } later(draw); };
    return { play() { v.play().then(() => { if (!on) { on = true; later(draw); } }, () => {}); }, stop() { v.pause(); } };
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
    desc.querySelector('.num').textContent = `0${i + 1} / 0${SITES.length}`;
    const open = desc.querySelector('.open'); open.href = hit.href = s.url; open.setAttribute('aria-label', `Open ${s.key} live site in a new tab`);
    prev.classList.toggle('dim', i === 0);
  }
  const load = i => { const v = videos[i % videos.length]; if (v.preload !== 'auto') { v.preload = 'auto'; v.load(); } };
  function playOnly(i) { videos.forEach((v, k) => { if (k !== i) v.pause(); }); load(i); const v = videos[i]; try { v.currentTime = 0; } catch {} if (RM) return; const go = () => v.play().catch(() => {}); go();
    setTimeout(() => { if (mode === 'case' && cur === i && v.paused && !document.hidden) go(); }, 700); }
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
    heroOut(); await wait(330);
    let played = false;
    if (!RM && transReady) {
      // Move in on his laptop until it sits where the clip's laptop is, then let the clip take over.
      clear(cut); clear(plate);
      anim(cut, [{ transform: 'none' }, { transform: 'translate(-34px,-27px) scale(1.9)' }], 640, { easing: 'cubic-bezier(.6,0,.6,1)' });
      anim(plate, [{ transform: 'none' }, { transform: 'scale(1.5)' }], 640, { easing: 'cubic-bezier(.6,0,.6,1)' });
      await wait(500);
      const ok = await Promise.race([trans.play().then(() => true, () => false), wait(700).then(() => false)]);
      if (ok) {
        played = true;
        trans.playbackRate = .5; trans.style.opacity = 1;
        await anim(trans, [{ opacity: 0 }, { opacity: 1 }], 200, { easing: 'linear', fill: 'none' }).finished;
        plate.style.visibility = 'hidden'; cut.style.opacity = 0;
        root.style.setProperty('--glide', '1.6s'); frame.classList.add('glide'); place('case');
        const t0 = performance.now();
        while (!trans.ended && performance.now() - t0 < 4500) {
          const p = trans.currentTime / trans.duration; if (p >= .995) break;
          trans.playbackRate = Math.max(1.2, 1.2 + 1.7 * Math.sin(Math.PI * Math.min((p - .5) * 2.1, 1)));
          await raf();
        }
      }
      trans.pause();
    }
    clear(casePlate);
    if (played) casePlate.style.opacity = 1;
    else { if (!RM) { root.style.setProperty('--glide', '.6s'); frame.classList.add('glide'); } place('case'); casePlate.style.opacity = 1; anim(casePlate, [{ opacity: 0 }, { opacity: 1 }], 500, { fill: 'none' }); await wait(500); }
    trans.style.opacity = 0; plate.style.visibility = 'hidden'; clear(plate); clear(cut); cut.style.opacity = 0; man.stop(); trans.currentTime = DIVE;
    mode = 'case'; body.classList.add('is-case');
    clear(screen); screen.style.opacity = 1; flashTo(.55, 600);
    videos.forEach(clear); anim(videos[cur], [{ opacity: 0, transform: 'scale(1.06)' }, { opacity: 1, transform: 'none' }], 700);
    playOnly(cur); caseIn(true); load(cur + 1);
    await wait(700); frame.classList.remove('glide'); body.classList.remove('busy'); busy = false;
  }
  async function swapTo(n) {
    if (busy) return; busy = true;
    const old = videos[cur];
    anim(old, [{ opacity: 1 }, { opacity: 0 }], 350); await caseOut(); old.pause();
    cur = n; fill(n); if (small()) place('case');
    flashTo(.35, 420); clear(videos[n]); anim(videos[n], [{ opacity: 0, transform: 'scale(1.04)' }, { opacity: 1, transform: 'none' }], 500);
    playOnly(n); caseIn(false); load(n + 1);
    await wait(520); busy = false;
  }
  async function toHero() {
    if (busy || mode === 'hero') return; busy = true; body.classList.add('busy');
    caseOut(); videos.forEach(v => v.pause()); anim(screen, [{ opacity: 1 }, { opacity: 0 }], 300); screen.style.opacity = 0;
    await wait(300); body.classList.remove('is-case'); mode = 'hero';
    root.style.setProperty('--glide', '.9s'); if (!RM) frame.classList.add('glide'); place('hero');
    man.play(); plate.style.visibility = ''; cut.style.opacity = ''; anim(cut, [{ opacity: 0 }, { opacity: 1 }], 700, { delay: 150, fill: 'backwards' });
    casePlate.style.opacity = 0; anim(casePlate, [{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(12px)' }], 800, { easing: 'cubic-bezier(.65,0,.35,1)', fill: 'none' });
    anim(plate, [{ transform: 'scale(1.12)', filter: 'blur(8px)' }, { transform: 'none', filter: 'blur(0)' }], 900, { fill: 'none' });
    await wait(250); heroIn(); await wait(1000);
    frame.classList.remove('glide'); body.classList.remove('busy'); busy = false;
  }
  const next = () => mode === 'hero' ? toCase() : swapTo((cur + 1) % SITES.length);
  const back = () => { if (mode === 'case') cur ? swapTo(cur - 1) : toHero(); };

  /* ---- input ---- */
  let lock = 0;
  addEventListener('wheel', e => { if (e.ctrlKey) return; e.preventDefault(); const t = performance.now(); if (Math.abs(e.deltaY) < 18 || t < lock || busy) return; lock = t + 900; e.deltaY > 0 ? next() : back(); }, { passive: false });
  let ts = null, swiped = false;
  addEventListener('touchstart', e => { swiped = false; ts = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  addEventListener('touchend', e => {
    if (!ts) return; const dx = e.changedTouches[0].clientX - ts[0], dy = e.changedTouches[0].clientY - ts[1]; ts = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return; swiped = true;
    if (Math.abs(dy) > Math.abs(dx)) dy < 0 ? next() : back(); else if (mode === 'case') dx < 0 ? next() : back();
  }, { passive: true });
  addEventListener('click', e => { if (swiped) { swiped = false; e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || (e.key === ' ' && e.target.closest('a,button'))) return;
    if (['ArrowDown', 'PageDown', ' '].includes(e.key) || (e.key === 'ArrowRight' && mode === 'case')) { e.preventDefault(); next(); }
    else if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); back(); }
    else if (e.key === 'Escape') toHero();
  });
  $('.t1').onclick = $('.logo').onclick = toHero; $('.t2').onclick = () => toCase(); $('.next').onclick = next; prev.onclick = back;
  addEventListener('resize', () => { frame.classList.remove('glide'); place(mode); });
  document.addEventListener('visibilitychange', () => { if (mode === 'hero' && !document.hidden) man.play(); if (mode === 'case' && !RM) document.hidden ? videos[cur].pause() : videos[cur].play().catch(() => {}); });

  /* ---- start ---- */
  fill(0); place('hero'); man.play();
  if (!RM) {   // The move has a single keyframe, so fetch it whole; streaming it would stutter.
    const src = trans.dataset.src; trans.addEventListener('loadeddata', () => { trans.addEventListener('seeked', () => { transReady = true; load(0); }, { once: true }); trans.currentTime = DIVE; }, { once: true });
    fetch(src).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => trans.src = URL.createObjectURL(b)).catch(() => { trans.src = src; }).finally(() => trans.load());
  }
  const pics = $$('.plate img, .cut img').map(i => i.decode().catch(() => {}));
  Promise.race([Promise.all([document.fonts.ready, ...pics]), new Promise(r => setTimeout(r, 2500))]).then(() => requestAnimationFrame(() => { place(mode); enter(); }));
  setTimeout(enter, 4000);
})();
