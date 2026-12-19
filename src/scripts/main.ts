// Client-side behaviour. Plain TS, no frameworks.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const GLYPHS = '01<>/\\{}[]#$%&*+=?ABCDEFabcdef';

/* ───────────── Loader ───────────── */
async function loader(onDone: () => void) {
  const el = $('#loader');
  if (!el) return onDone();
  const seen = document.documentElement.classList.contains('seen');
  const finish = async () => {
    el.classList.add('grant');
    await sleep(seen ? 120 : 380);
    el.classList.add('done');
    document.body.classList.remove('locked');
    onDone();
    await sleep(1100);
    el.classList.add('gone');
    try { sessionStorage.setItem('ss-seen', '1'); } catch {}
  };
  if (reduce) { el.classList.add('gone'); document.body.classList.remove('locked'); return onDone(); }

  const log = $('#ldLog')!, name = $('#ldName')!, bar = $('#ldBar')!, pct = $('#ldPct')!;
  const final = name.dataset.final || name.textContent || '';
  const total = seen ? 900 : 2600;
  const lines = [
    ['$ handshake --host drshraddhasuratkar.com', ''],
    ['  negotiating TLS 1.3 · x25519', 'ok'],
    ['  verifying identity · deepfake-score 0.002', 'authentic'],
  ];
  if (!seen) {
    (async () => {
      for (const [l, ok] of lines) {
        const row = document.createElement('div');
        log.appendChild(row);
        for (let i = 1; i <= l.length; i += 2) { row.textContent = l.slice(0, i); await sleep(12); }
        row.textContent = l;
        if (ok) { await sleep(140); const s = document.createElement('span'); s.className = 'ok'; s.textContent = '  ✓ ' + ok; row.appendChild(s); }
        await sleep(160);
      }
    })();
  }
  const t0 = performance.now();
  await new Promise<void>((res) => {
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / total);
      const e = 1 - Math.pow(1 - p, 3);
      bar.style.transform = `scaleX(${e})`;
      pct.textContent = String(Math.round(e * 100)).padStart(3, '0') + '%';
      // decrypt name: chars resolve left → right
      const solved = Math.floor(e * 1.15 * final.length);
      let out = '';
      for (let i = 0; i < final.length; i++) {
        const c = final[i];
        if (i < solved || c === ' ') out += c;
        else out += `<span class="g">${GLYPHS[(Math.random() * GLYPHS.length) | 0]}</span>`;
      }
      name.innerHTML = out;
      p < 1 ? requestAnimationFrame(tick) : res();
    };
    requestAnimationFrame(tick);
  });
  name.textContent = final;
  finish();
}

/* ───────────── Reveal + counters ───────────── */
function reveals() {
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('.count', e.target).forEach(count);
      if (e.target.classList.contains('count')) count(e.target as HTMLElement);
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('.rv, .h2, .sec-head, .stat, .guide, .threads').filter((el) => !el.closest('#hero')).forEach((el) => io.observe(el));
}
function count(el: HTMLElement) {
  if (el.dataset.done) return; el.dataset.done = '1';
  const to = +(el.dataset.to || 0);
  if (reduce) { el.textContent = String(to); return; }
  const t0 = performance.now(), d = 1600;
  const step = (t: number) => {
    const p = Math.min(1, (t - t0) / d);
    el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 4)))).padStart(to >= 10 ? 2 : 1, '0');
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ───────────── Hero ───────────── */
function heroIntro() {
  $$('#hero .rv, #hero .rv-mask').forEach((e) => e.classList.add('in'));
  const p = $('#portrait');
  if (!p) return;
  p.classList.add('in');
  setTimeout(() => p.classList.add('scanning'), 500);
  setTimeout(() => p.classList.add('verified'), reduce ? 0 : 2300);
}
function typer() {
  const el = $('#typer');
  if (!el || reduce) return;
  const words: string[] = JSON.parse(el.dataset.words || '[]');
  let wi = 0;
  const run = async () => {
    for (;;) {
      await sleep(2400);
      const w = words[wi];
      for (let i = w.length; i >= 0; i--) { el.textContent = w.slice(0, i); await sleep(28); }
      wi = (wi + 1) % words.length;
      const n = words[wi];
      for (let i = 1; i <= n.length; i++) { el.textContent = n.slice(0, i); await sleep(55); }
    }
  };
  run();
}
function network() {
  const c = $<HTMLCanvasElement>('#net');
  if (!c) return;
  const ctx = c.getContext('2d')!;
  let w = 0, h = 0, dpr = Math.min(2, devicePixelRatio || 1), pts: { x: number; y: number; vx: number; vy: number }[] = [];
  const m = { x: -999, y: -999 };
  const size = () => {
    const r = c.getBoundingClientRect(); w = r.width; h = r.height;
    c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, (w * h) / 16000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 }));
  };
  size(); addEventListener('resize', size);
  c.parentElement!.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; });
  c.parentElement!.addEventListener('pointerleave', () => { m.x = m.y = -999; });
  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(c);
  const L = 130;
  const draw = () => {
    if (visible) {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy);
        if (d < 180) { p.x += dx * .006; p.y += dy * .006; }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < L) { ctx.strokeStyle = `rgba(120,200,190,${(1 - d / L) * .22})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dm = Math.hypot(a.x - m.x, a.y - m.y);
        if (dm < 200) { ctx.strokeStyle = `rgba(61,227,181,${(1 - dm / 200) * .55})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(m.x, m.y); ctx.stroke(); }
        ctx.fillStyle = dm < 200 ? 'rgba(61,227,181,.9)' : 'rgba(200,210,230,.45)';
        ctx.beginPath(); ctx.arc(a.x, a.y, dm < 200 ? 2 : 1.4, 0, 6.283); ctx.fill();
      }
    }
    requestAnimationFrame(draw);
  };
  draw();
}
function tilt() {
  const f = $('#pframe'), p = $('#portrait');
  if (!f || !p || !fine || reduce) return;
  p.addEventListener('pointermove', (e) => {
    const r = p.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    f.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  p.addEventListener('pointerleave', () => (f.style.transform = ''));
}

/* ───────────── Chrome: nav, progress, menu, to-top, spotlight ───────────── */
function chrome() {
  const nav = $('#nav')!, prog = $('#progress')!, top = $('#totop')!;
  let last = scrollY;
  const onScroll = () => {
    const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hide', y > 500 && y > last && !document.body.classList.contains('menu-open'));
    last = y;
    const p = H > 0 ? y / H : 0;
    prog.style.transform = `scaleX(${p})`;
    top.classList.toggle('on', y > 900);
    top.style.setProperty('--o', String(151 - 151 * p));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  // active link
  const links = $$<HTMLAnchorElement>('[data-nav]');
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.classList.toggle('active', l.dataset.nav === e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((l) => { const s = document.getElementById(l.dataset.nav!); if (s) io.observe(s); });

  // mobile menu
  const burger = $('#burger')!, mm = $('#mmenu')!;
  const setMenu = (on: boolean) => {
    document.body.classList.toggle('menu-open', on);
    document.body.classList.toggle('locked', on);
    burger.setAttribute('aria-expanded', String(on));
    mm.setAttribute('aria-hidden', String(!on));
  };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('a', mm).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // spotlight cursor in dark sections + card glow
  const spot = $('#spot')!;
  if (fine && !reduce) {
    addEventListener('pointermove', (e) => {
      spot.style.transform = `translate(${e.clientX - 210}px, ${e.clientY - 210}px)`;
      const t = (e.target as HTMLElement).closest?.('.sec--dark');
      spot.style.opacity = t ? '1' : '0';
    }, { passive: true });
    $$('.spotlight').forEach((c) => c.addEventListener('pointermove', (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
    }));
    $$('.magnet').forEach((b) => {
      b.addEventListener('pointermove', (e: PointerEvent) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      b.addEventListener('pointerleave', () => (b.style.transform = ''));
    });
  }
  spot.style.left = '0'; spot.style.top = '0';

  // credit card toggles on tap
  const cr = $('#credit');
  cr?.querySelector('button')?.addEventListener('click', (e) => { e.stopPropagation(); cr.classList.toggle('open'); });
  document.addEventListener('click', () => cr?.classList.remove('open'));
}

/* ───────────── Lens tabs ───────────── */
function lens() {
  const tabs = $$<HTMLButtonElement>('.lens__tab');
  tabs.forEach((t) => t.addEventListener('click', () => {
    tabs.forEach((x) => x.setAttribute('aria-selected', String(x === t)));
    $$('.lens__panel').forEach((p) => p.classList.toggle('on', p.id === 'lp-' + t.dataset.lens));
  }));
}

/* ───────────── Publications ───────────── */
function pubs() {
  const items = $$('.pub'), q = $<HTMLInputElement>('#pubSearch'), cnt = $('#pubCount')!, empty = $('#pubEmpty')!;
  let type = 'all', thread = 'all', term = '', expanded = false;
  const more = $('#pubMore')!, LIMIT = 8;
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const apply = () => {
    let n = 0;
    items.forEach((li) => {
      const ok = (type === 'all' || li.dataset.type === type) && (thread === 'all' || (li.dataset.threads || '').split(' ').includes(thread)) && (!term || (li.dataset.text || '').includes(term));
      li.classList.toggle('hidden', !ok);
      const filtered = type !== 'all' || thread !== 'all' || !!term;
      if (ok) { n++; li.classList.add('in'); }
      li.classList.toggle('clip', ok && !expanded && !filtered && n > LIMIT);
      const h = $('h3', li)!; const t = h.dataset.title!;
      h.innerHTML = term ? t.replace(new RegExp('(' + esc(term) + ')', 'ig'), '<mark>$1</mark>') : t;
    });
    const clipped = $$('.pub.clip').length;
    more.hidden = clipped === 0;
    cnt.textContent = `Showing ${n - clipped} of ${items.length}`;
    empty.style.display = n ? 'none' : 'block';
  };
  $$<HTMLButtonElement>('.seg button').forEach((b) => b.addEventListener('click', () => {
    $$('.seg button').forEach((x) => x.classList.toggle('on', x === b)); type = b.dataset.type!; apply();
  }));
  const setThread = (k: string) => {
    thread = k; $$<HTMLButtonElement>('.chips .chip').forEach((x) => x.classList.toggle('on', x.dataset.thread === k)); apply();
  };
  $$<HTMLButtonElement>('.chips .chip').forEach((b) => b.addEventListener('click', () => setThread(b.dataset.thread!)));
  $$<HTMLButtonElement>('.thread').forEach((b) => b.addEventListener('click', () => {
    setThread(b.dataset.thread!);
    document.getElementById('publications')!.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));
  more.addEventListener('click', () => { expanded = true; apply(); });
  // jumping to a specific paper (e.g. from search) reveals the full list
  document.addEventListener('click', (e) => {
    if (!(e.target as HTMLElement).closest?.('a[href^="#pub-"]')) return;
    expanded = true; type = 'all'; term = ''; if (q) q.value = '';
    $$('.seg button').forEach((x, i) => x.classList.toggle('on', i === 0));
    setThread('all');
  }, true);
  q?.addEventListener('input', () => { term = q.value.trim().toLowerCase(); apply(); });
  apply();

  $$<HTMLButtonElement>('.cite').forEach((b) => b.addEventListener('click', async () => {
    const txt = b.dataset.cite || '';
    try { await navigator.clipboard.writeText(txt); }
    catch { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    b.classList.add('done'); toast('Citation copied to clipboard');
    setTimeout(() => b.classList.remove('done'), 1600);
  }));
}

let toastT: number | undefined;
function toast(msg: string) {
  const t = $('#toast')!; $('span', t)!.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = window.setTimeout(() => t.classList.remove('on'), 2200);
}

/* ───────────── Lightbox ───────────── */
function lightbox() {
  const its = $$<HTMLButtonElement>('.gal__it'), lb = $('#lb')!, img = $<HTMLImageElement>('#lbImg')!;
  let i = 0, opener: HTMLElement | null = null;
  const show = (k: number) => {
    i = (k + its.length) % its.length; const d = its[i].dataset;
    img.src = d.src!; img.alt = d.title!; $('#lbT')!.textContent = d.title!; $('#lbC')!.textContent = d.cap!;
    img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
  };
  const open = (k: number) => { opener = its[k]; show(k); lb.classList.add('on'); document.body.classList.add('locked'); $('#lbX')!.focus(); };
  const close = () => { lb.classList.remove('on'); document.body.classList.remove('locked'); opener?.focus(); };
  its.forEach((b, k) => b.addEventListener('click', () => open(k)));
  $('#lbX')!.addEventListener('click', close);
  $('#lbP')!.addEventListener('click', () => show(i - 1));
  $('#lbN')!.addEventListener('click', () => show(i + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  addEventListener('keydown', (e) => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1);
  });
  let sx = 0;
  lb.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
}

/* ───────────── Command palette ───────────── */
function cmdk() {
  const box = $('#cmdk')!, inp = $<HTMLInputElement>('#cmdIn')!, list = $('#cmdList')!;
  const data: { g: string; t: string; h: string; k: string }[] = JSON.parse($('#cmdData')!.textContent || '[]');
  let sel = 0, shown: typeof data = [];
  const render = () => {
    const q = inp.value.trim().toLowerCase();
    shown = data.filter((d) => !q || (d.t + ' ' + d.g + ' ' + d.k).toLowerCase().includes(q)).slice(0, 40);
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    let g = '', html = '';
    shown.forEach((d, i) => {
      if (d.g !== g) { g = d.g; html += `<li class="cmdk__grp">${g}</li>`; }
      const ext = d.h.startsWith('http') || d.h.endsWith('.pdf');
      html += `<li class="${i === sel ? 'sel' : ''}" data-i="${i}"><a href="${d.h}"${ext ? ' target="_blank" rel="noopener"' : ''}>${d.t.replace(/</g, '&lt;')}<small>${d.k}</small></a></li>`;
    });
    list.innerHTML = html || '<li class="cmdk__grp">No results</li>';
  };
  const open = () => { box.classList.add('on'); inp.value = ''; sel = 0; render(); setTimeout(() => inp.focus(), 20); };
  const close = () => box.classList.remove('on');
  $('#cmdOpen')!.addEventListener('click', open);
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  list.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) close(); });
  list.addEventListener('mousemove', (e) => {
    const li = (e.target as HTMLElement).closest('li[data-i]') as HTMLElement | null;
    if (li && +li.dataset.i! !== sel) { sel = +li.dataset.i!; $$('li[data-i]', list).forEach((x) => x.classList.toggle('sel', x === li)); }
  });
  inp.addEventListener('input', () => { sel = 0; render(); });
  addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if ((e.metaKey || e.ctrlKey) && k === 'k') { e.preventDefault(); box.classList.contains('on') ? close() : open(); return; }
    if (k === '/' && !box.classList.contains('on') && !(e.target as HTMLElement).matches('input, textarea, select')) { e.preventDefault(); open(); return; }
    if (!box.classList.contains('on')) return;
    if (k === 'escape') close();
    if (k === 'arrowdown' || k === 'arrowup') {
      e.preventDefault(); sel = (sel + (k === 'arrowdown' ? 1 : -1) + shown.length) % Math.max(1, shown.length); render();
      $('li.sel', list)?.scrollIntoView({ block: 'nearest' });
    }
    if (k === 'enter') { e.preventDefault(); const a = $<HTMLAnchorElement>('li.sel a', list); if (a) { close(); a.click(); } }
  });
}

/* ───────────── Mail composer (no backend) ───────────── */
function mailForm() {
  const f = $<HTMLFormElement>('#mailForm');
  if (!f) return;
  const panel = $('#sendVia')!;
  const to = ($('.contact__mail') as HTMLAnchorElement).href.replace('mailto:', '');
  let full = '';
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(f);
    const name = String(d.get('name') || '').trim(), msg = String(d.get('msg') || '').trim();
    if (!name || !msg) { toast('Please add your name and a message'); (name ? $('#fMsg') : $('#fName'))?.focus(); return; }
    const org = String(d.get('org') || '').trim(), type = String(d.get('type'));
    const subject = `${type} — ${name}${org ? ', ' + org : ''}`;
    const body = `Dear Dr. Suratkar,\n\n${msg}\n\nRegards,\n${name}${org ? '\n' + org : ''}`;
    const su = encodeURIComponent(subject), bo = encodeURIComponent(body), t = encodeURIComponent(to);
    $<HTMLAnchorElement>('#svGmail')!.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${t}&su=${su}&body=${bo}`;
    $<HTMLAnchorElement>('#svOutlook')!.href = `https://outlook.office.com/mail/deeplink/compose?to=${t}&subject=${su}&body=${bo}`;
    $<HTMLAnchorElement>('#svApp')!.href = `mailto:${to}?subject=${su}&body=${bo}`;
    full = `To: ${to}\nSubject: ${subject}\n\n${body}`;
    f.classList.add('sent'); panel.hidden = false;
    $<HTMLElement>('#svGmail')!.focus();
  });
  $('#svBack')!.addEventListener('click', () => { panel.hidden = true; f.classList.remove('sent'); $<HTMLElement>('#fMsg')!.focus(); });
  $('#svCopy')!.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(full); }
    catch { const ta = document.createElement('textarea'); ta.value = full; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    $('#svCopy')!.classList.add('done'); toast('Message and address copied');
  });
}

export function boot() {
  chrome(); reveals(); lens(); pubs(); lightbox(); cmdk(); mailForm(); network(); tilt();
  loader(() => { heroIntro(); typer(); });
}
