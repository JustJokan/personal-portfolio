/* Screen flow: Landing -> Mission Control -> hyperspace -> planet map -> planet,
   or Mission Control -> telescope -> achievement star map -> achievement popup. */
(function () {
  'use strict';
  const D = window.PORTFOLIO, STARS = window.STARS;
  const $ = (s) => document.querySelector(s);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let REDUCED = mq.matches;

  const space = new window.PX.Space($('#space'));
  const scene = new window.PlanetScene($('#planetCanvas'));
  const scopeView = new window.PX.ScopeView($('#scopeCanvas'));
  const applyMotion = () => { space.reduced = REDUCED; scene.reduced = REDUCED; scopeView.reduced = REDUCED; document.documentElement.classList.toggle('reduced', REDUCED); };
  applyMotion();
  (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))((e) => { REDUCED = e.matches; applyMotion(); });

  const screens = { landing: $('#landing'), mc: $('#mc'), planet: $('#planet'), scope: $('#scope') };
  const fader = $('#fader'), flash = $('#flash'), consoleEl = $('#console');
  const state = { screen: 'landing', mcMode: 'star', dest: null, busy: false, starIdx: 0, starT: 0, paused: false };
  window.__portfolio = state; // handy for debugging / tests

  // ---------- landing links ----------
  $('#cornerLinks').innerHTML = D.links.map((l) => {
    const ext = /^https?:/.test(l.href);
    return `<a href="${esc(l.href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(l.label)}</a>`;
  }).join('');

  // ---------- helpers ----------
  function showScreen(name) {
    for (const [k, el] of Object.entries(screens)) { const on = k === name; el.hidden = !on; el.classList.toggle('is-active', on); }
    state.screen = name;
    document.body.dataset.screen = name;
    space.setMode(name === 'landing' ? 'landing' : 'field');
  }
  async function fade(fn, outMs, inMs) {
    outMs = REDUCED ? 200 : outMs || 450; inMs = REDUCED ? 200 : inMs || 450;
    fader.style.transitionDuration = outMs + 'ms'; fader.classList.add('on');
    await sleep(outMs + 20);
    await fn();
    fader.style.transitionDuration = inMs + 'ms'; fader.classList.remove('on');
    await sleep(inMs);
  }
  async function doFlash(ms) { flash.style.transitionDuration = '60ms'; flash.classList.add('on'); await sleep(70); flash.style.transitionDuration = (ms || 400) + 'ms'; flash.classList.remove('on'); }
  const lock = (fn) => async (...a) => { if (state.busy) return; state.busy = true; try { await fn(...a); } finally { state.busy = false; } };
  const setDown = (on) => { consoleEl.classList.toggle('down', on); document.body.classList.toggle('mc-window', on); };
  const focusEl = (el) => el && el.focus({ preventScroll: true });

  // ---------- PAGE 1 -> 2 ----------
  const launch = lock(async () => {
    const cv = $('#space');
    screens.landing.classList.add('leaving');
    if (!REDUCED) {
      space.boost = 0;
      const t0 = performance.now();
      cv.classList.add('zoom');
      await new Promise((res) => { const step = () => { const k = Math.min(1, (performance.now() - t0) / 1400); space.boost = k * k * 0.6; k < 1 ? requestAnimationFrame(step) : res(); }; step(); });
    }
    await fade(async () => {
      cv.classList.remove('zoom'); space.boost = 0; screens.landing.classList.remove('leaving');
      showScreen('mc'); setMcMode('star'); space.cam.cy = space.cam.cyT = 0.14;
    }, 600, 600);
    focusEl($('#destTabs .tab'));
  });

  // ---------- Mission Control ----------
  function setMcMode(mode, dest) {
    state.mcMode = mode; state.dest = dest || null;
    $('#starView').hidden = mode !== 'star';
    $('#planetMap').hidden = mode !== 'planets';
    $('#destTabs').hidden = mode !== 'star';
    $('#crt').classList.toggle('map', mode === 'planets');
    consoleEl.classList.toggle('mapmode', mode === 'planets');
    $('#mcBack').innerHTML = mode === 'planets' ? '&#9664; Return' : '&#9664; Back';
    $('#mcBack').setAttribute('aria-label', mode === 'planets' ? 'Return to origin' : 'Back to landing page');
    $('#sectorLabel').textContent = mode === 'planets' ? `SECTOR: ${dest.toUpperCase()}` : 'SECTOR: ORIGIN';
    if (mode === 'planets') buildPlanetMap(dest);
    else showStar(state.starIdx, true);
  }

  function buildPlanetMap(dest) {
    const items = D[dest];
    $('#mapTitle').textContent = dest === 'projects' ? 'Projects Sector' : 'Experience Sector';
    const ul = $('#planetList'); ul.innerHTML = '';
    items.forEach((it, i) => {
      const li = document.createElement('li');
      li.style.setProperty('--i', i);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'planet-btn'; b.dataset.id = it.id;
      b.setAttribute('aria-label', `Land on ${it.planet}: ${it.role}, ${it.org}${it.status ? ` (${it.status})` : ''}`);
      const sprite = window.PX.makePlanetSprite(it.theme, 48); sprite.className = 'planet-sprite'; sprite.setAttribute('aria-hidden', 'true');
      b.appendChild(sprite);
      const lab = document.createElement('span'); lab.className = 'planet-label';
      lab.innerHTML = `<strong>${esc(it.planet)}</strong><span>${esc(it.org)}</span><em>${esc(it.role)}</em>${it.status ? `<b class="wip-chip">${esc(it.status)}</b>` : ''}`;
      b.appendChild(lab);
      b.addEventListener('click', () => openPlanet(dest, it));
      li.appendChild(b); ul.appendChild(li);
    });
  }

  // star screen
  const starCtx = $('#starCanvas').getContext('2d');
  function showStar(i, instant) {
    state.starIdx = (i + STARS.length) % STARS.length; state.starT = 0;
    const s = STARS[state.starIdx];
    $('#starIdx').textContent = `${String(state.starIdx + 1).padStart(2, '0')} / ${STARS.length}`;
    $('#starName').textContent = s.name; $('#starCls').textContent = s.cls;
    $('#sTemp').textContent = s.temp; $('#sRad').textContent = s.radius; $('#sLum').textContent = s.lum;
    $('#sDist').textContent = s.dist; $('#sFate').textContent = s.fate;
    if (!instant && !REDUCED) { const c = $('#crt'); c.classList.remove('glitch'); void c.offsetWidth; c.classList.add('glitch'); }
  }
  $('#starPrev').addEventListener('click', () => showStar(state.starIdx - 1));
  $('#starNext').addEventListener('click', () => showStar(state.starIdx + 1));
  $('#starPause').addEventListener('click', (e) => {
    state.paused = !state.paused; e.currentTarget.setAttribute('aria-pressed', state.paused);
    e.currentTarget.textContent = state.paused ? '\u25B6' : 'II';
    e.currentTarget.setAttribute('aria-label', state.paused ? 'Resume star cycle' : 'Pause star cycle');
  });

  // destinations
  const travelDlg = $('#travelDialog'), originDlg = $('#originDialog');
  let pendingDest = null, lastTab = null;
  document.querySelectorAll('#destTabs .tab').forEach((b) => b.addEventListener('click', () => {
    if (state.busy) return;
    pendingDest = b.dataset.dest; lastTab = b;
    const DEST_COPY = {
      projects: ['Confirm Interstellar Travel', 'Destination: Projects Sector'],
      experience: ['Confirm Interstellar Travel', 'Destination: Experience Sector'],
      achievements: ['Would you like to view the Achievements system?', 'The ship telescope will lock onto the Achievements stars.']
    }[pendingDest];
    $('#travelTitle').textContent = DEST_COPY[0];
    $('#travelDest').textContent = DEST_COPY[1];
    travelDlg.dataset.dest = pendingDest;
    travelDlg.returnValue = ''; travelDlg.showModal();
  }));
  travelDlg.addEventListener('close', () => {
    const yes = travelDlg.returnValue === 'yes';
    if (yes && pendingDest === 'achievements') observe();
    else if (yes && (pendingDest === 'projects' || pendingDest === 'experience')) travel(pendingDest);
    else { ticker(pendingDest === 'achievements' ? 'OBSERVATION CANCELLED. HOLDING POSITION.' : 'JUMP ABORTED. HOLDING POSITION.'); focusEl(lastTab); }
  });

  const travel = lock(async (dest) => {
    ticker('PLOTTING COURSE...');
    if (REDUCED) {
      await fade(async () => { setDown(true); space.warpT = 1; space.cam.cy = space.cam.cyT = 0.5; }, 250, 250);
      await sleep(900);
      await fade(async () => { space.warpT = 0; space.warp = 0; setDown(false); space.cam.cy = space.cam.cyT = 0.14; setMcMode('planets', dest); }, 250, 250);
    } else {
      // 1) look out the front window
      setDown(true); space.cam.cyT = 0.5;
      await sleep(1100);
      // 2) spool up
      document.body.classList.add('hyper'); space.warpT = 0.35; space.shake = 1;
      await sleep(900);
      // 3) jump
      await doFlash(500); space.warpT = 1.4; space.warp = 1.0; space.shake = 2;
      await sleep(2100);
      // 4) drop out
      await doFlash(600); space.warpT = 0; space.warp = 0.05; space.shake = 0;
      setMcMode('planets', dest);
      await sleep(500);
      document.body.classList.remove('hyper');
      setDown(false); space.cam.cyT = 0.14;
      await sleep(900);
    }
    ticker(`ARRIVED: ${dest.toUpperCase()} SECTOR`);
    focusEl($('#planetList .planet-btn'));
  });

  // back button: landing (star mode) or Return-to-Origin dialog (planet map)
  $('#mcBack').addEventListener('click', () => {
    if (state.busy) return;
    if (state.mcMode === 'planets') { originDlg.returnValue = ''; originDlg.showModal(); }
    else goLanding();
  });
  originDlg.addEventListener('close', () => {
    if (originDlg.returnValue === 'yes') returnToOrigin();
    else focusEl($('#mcBack'));
  });
  const returnToOrigin = lock(async () => {
    await fade(async () => setMcMode('star'), 500, 500);
    ticker('BACK AT ORIGIN.'); focusEl($('#destTabs .tab'));
  });
  const goLanding = lock(async () => {
    await fade(async () => showScreen('landing'), 500, 600);
    focusEl($('#launchBtn'));
  });

  // ---------- PAGE 4 ----------
  // Tech stack / methods tabs (three per entry). Rendered from data; one delegated listener handles all of them.
  let tabSeq = 0;
  function techTabsHTML(tabs, heading) {
    const id = 'tt' + (++tabSeq);
    return `<h3 id="${id}-h">${esc(heading)}</h3>
      <div class="tech" data-tabs="${id}">
        <div class="tech-tabs" role="tablist" aria-labelledby="${id}-h">${tabs.map((t, i) => `<button type="button" class="tech-tab" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(t.label)}</button>`).join('')}</div>
        ${tabs.map((t, i) => `<div class="tech-panel" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i === 0 ? '' : ' hidden'}><ul class="tags">${t.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
      </div>`;
  }
  function selectTab(btn, focus) {
    const tabs = [...btn.parentNode.querySelectorAll('.tech-tab')], root = btn.closest('.tech');
    tabs.forEach((t) => {
      const on = t === btn; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      root.querySelector('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) btn.focus();
  }
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('.tech-tab'); if (b) selectTab(b); });
  document.addEventListener('keydown', (e) => {
    const b = e.target.closest && e.target.closest('.tech-tab'); if (!b) return;
    const tabs = [...b.parentNode.querySelectorAll('.tech-tab')], i = tabs.indexOf(b);
    const k = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (k === undefined) return;
    e.preventDefault(); selectTab(tabs[(k + tabs.length) % tabs.length], true);
  });
  const safeHref = (h) => (/^(https?:|mailto:)/i.test(h) || /^[\w./-]+$/.test(h) ? h : '#');
  const linksHTML = (links) => links && links.length ? `<div class="dossier-links">${links.map((l) => { const ext = /^https?:/i.test(l.href); return `<a class="px-btn small" href="${esc(safeHref(l.href))}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(l.label)}</a>`; }).join('')}</div>` : '';

  function renderDossier(dest, it) {
    const isProject = dest === 'projects', kind = isProject ? 'Project' : 'Experience';
    // role and organization are already the heading lines, so the meta row only carries what is not shown above
    const meta = (isProject ? [] : [['Location', it.location]]).filter((m) => m[1]);
    $('#dossier').innerHTML = `
      <p class="dossier-kicker">${kind} &middot; Planet ${esc(it.planet)}</p>
      <h2 id="dossierRole">${esc(it.role)}</h2>
      <p class="dossier-org">${esc(it.org)}${it.blurb ? ` <span>&middot; ${esc(it.blurb)}</span>` : ''}</p>
      ${it.status ? `<p class="wip-badge">${esc(it.status)}</p>` : ''}
      ${meta.length ? `<dl class="dossier-meta">${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      <h3>The ${kind.toLowerCase()}</h3><p>${esc(it.experience)}</p>
      <h3>My role</h3><p>${esc(it.myRole)}</p>
      <h3>What was accomplished</h3>${it.accomplishmentsNote ? `<p class="acc-note">${esc(it.accomplishmentsNote)}</p>` : ''}<ul>${it.accomplishments.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      ${it.techTabs && it.techTabs.length ? techTabsHTML(it.techTabs, 'Tech stack') : ''}
      ${linksHTML(it.links)}`;
    $('#dossier').scrollTop = 0;
  }
  const openPlanet = lock(async (dest, it) => {
    await fade(async () => {
      scene.set(it.theme); renderDossier(dest, it); showScreen('planet');
      document.body.dataset.theme = it.theme;
    }, 600, 700);
    focusEl($('#planetBack'));
  });
  $('#planetBack').addEventListener('click', lock(async () => {
    await fade(async () => { showScreen('mc'); setMcMode('star'); space.cam.cy = space.cam.cyT = 0.14; }, 500, 500);
    focusEl($('#destTabs .tab'));
  }));
  $('#planetMapBtn').addEventListener('click', lock(async () => {
    const dest = state.dest || 'experience';
    await fade(async () => { showScreen('mc'); setMcMode('planets', dest); space.cam.cy = space.cam.cyT = 0.14; }, 500, 500);
    focusEl($('#planetList .planet-btn'));
  }));

  // ---------- ACHIEVEMENTS (telescope) ----------
  const rig = $('#scopeRig');
  (() => {
    const t = window.PX.makeTelescopeTube(), b = window.PX.makeTelescopeBase();
    for (const [c, s] of [[$('#rigTube'), t], [$('#rigBase'), b]]) { c.width = s.width; c.height = s.height; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(s, 0, 0); }
  })();
  function buildAchList() {
    const ul = $('#achList'); ul.innerHTML = '';
    (D.achievements || []).forEach((it, i) => {
      const li = document.createElement('li'); li.style.setProperty('--i', i);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ach-btn'; b.dataset.id = it.id;
      b.setAttribute('aria-haspopup', 'dialog');
      const sub = it.award || (it.status !== 'complete' ? it.statusLabel : '') || '';
      b.setAttribute('aria-label', `Open achievement: ${it.title}${it.subtitle ? ': ' + it.subtitle : ''}. ${it.category}${sub ? ', ' + sub : ''}`);
      const sprite = window.PX.makeAchievementStar(it.star, 33); sprite.className = 'ach-sprite'; sprite.setAttribute('aria-hidden', 'true');
      b.appendChild(sprite);
      const lab = document.createElement('span'); lab.className = 'planet-label ach-label';
      lab.innerHTML = `<strong>${esc(it.title)}</strong>${it.subtitle ? `<b class="ach-subtitle">${esc(it.subtitle)}</b>` : ''}<span>${esc(it.category)}</span>${sub ? `<em>${esc(sub)}</em>` : ''}`;
      b.appendChild(lab);
      b.addEventListener('click', () => openAch(it, b));
      li.appendChild(b); ul.appendChild(li);
    });
  }
  buildAchList();

  const observe = lock(async () => {
    ticker('ALIGNING TELESCOPE...');
    const map = $('#scopeMap');
    map.classList.remove('reveal');
    try {
      if (REDUCED) {
        await fade(async () => { showScreen('scope'); scopeView.focusPull(); }, 200, 200);
      } else {
        // 1) look out the window while the ship telescope rises and swivels into alignment
        setDown(true); space.cam.cyT = 0.5;
        rig.hidden = false; void rig.offsetWidth; rig.classList.add('up');
        await sleep(900);
        rig.classList.add('aim');
        await sleep(800);
        // 2) through the lens: circular mask opens over a defocused, magnified field
        scopeView.focusPull();
        screens.scope.classList.add('opening');
        document.body.classList.add('scope-opening');
        showScreen('scope');
        void screens.scope.offsetWidth;
        screens.scope.classList.add('open');
        await sleep(1000);
        // 3) stars resolve
        map.classList.add('reveal');
        await sleep(850);
      }
    } finally {
      // always leave a clean cockpit behind, even if interrupted
      screens.scope.classList.remove('opening', 'open');
      document.body.classList.remove('scope-opening');
      rig.classList.remove('up', 'aim'); rig.hidden = true;
      setDown(false); space.cam.cy = space.cam.cyT = 0.14;
      map.classList.add('reveal');
    }
    focusEl($('#achList .ach-btn'));
  });

  const achTab = () => $('#destTabs .tab[data-dest="achievements"]');
  $('#scopeBack').addEventListener('click', lock(async () => {
    if (achDlg.open) closeAch();
    await fade(async () => { showScreen('mc'); setMcMode('star'); space.cam.cy = space.cam.cyT = 0.14; }, 450, 450);
    ticker('TELESCOPE STOWED.');
    focusEl(achTab());
  }));

  const achDlg = $('#achDialog'), achBody = $('#achBody');
  let achReturn = null;
  function renderAch(it) {
    const research = /research/i.test(it.category || '');
    const meta = [['Role', it.role], ['Award', it.award], ['Location', it.location], ['Status', it.statusDetail]].filter((m) => m[1]);
    const badge = it.award ? `<p class="award-badge">${esc(it.award)}</p>`
      : it.status === 'ongoing' ? `<p class="wip-badge soft">${esc(it.statusLabel || 'Ongoing')}</p>`
      : it.statusLabel ? `<p class="done-badge">${esc(it.statusLabel)}</p>` : '';
    achBody.innerHTML = `
      <p class="dossier-kicker">Achievement &middot; ${esc(it.category)}</p>
      <h2 id="achTitle">${esc(it.title)}${it.subtitle ? `<span class="ach-h-sub">${esc(it.subtitle)}</span>` : ''}</h2>
      ${badge}
      <dl class="dossier-meta">${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      ${it.overview ? `<h3>${research ? 'Research overview' : 'The achievement'}</h3><p>${esc(it.overview)}</p>` : ''}
      ${it.myRole ? `<h3>My role</h3><p>${esc(it.myRole)}</p>` : ''}
      ${it.accomplishments && it.accomplishments.length ? `<h3>Key outcomes</h3><ul>${it.accomplishments.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${it.note ? `<p class="ach-note">${esc(it.note)}</p>` : ''}
      ${it.techTabs && it.techTabs.length ? techTabsHTML(it.techTabs, 'Methods & tools') : ''}
      ${linksHTML(it.links)}`;
    achBody.scrollTop = 0;
  }
  function openAch(it, btn) {
    if (state.busy || achDlg.open) return;
    achReturn = btn; renderAch(it); achDlg.dataset.id = it.id;
    achDlg.showModal();
    achBody.scrollTop = 0;
    focusEl($('#achClose'));
  }
  function closeAch() { if (achDlg.open) achDlg.close(); }
  $('#achClose').addEventListener('click', closeAch);
  achDlg.addEventListener('click', (e) => { if (e.target === achDlg) closeAch(); }); // backdrop click
  achDlg.addEventListener('close', () => { focusEl(achReturn && achReturn.isConnected ? achReturn : $('#achList .ach-btn')); });
  achDlg.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); closeAch(); return; }
    if (e.key !== 'Tab') return; // keep focus inside the popup
    const f = [...achDlg.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter((el) => !el.closest('[hidden]') && !el.disabled && el.tabIndex !== -1);
    if (!f.length) return;
    const first = f[0], lastEl = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
  });

  $('#launchBtn').addEventListener('click', launch);

  // ---------- fidget controls ----------
  const tickerEl = $('#ticker');
  let tickerTimer = 0;
  function ticker(msg) { tickerEl.textContent = msg; clearTimeout(tickerTimer); tickerTimer = setTimeout(() => (tickerEl.textContent = 'ALL SYSTEMS NOMINAL'), 3500); }

  const SWITCHES = ['NAV', 'SHLD', 'COMM', 'AUX'];
  $('#switches').innerHTML = SWITCHES.map((n, i) => `<button type="button" class="toggle" aria-pressed="${i % 2 === 0}" aria-label="${n} switch"><span class="led"></span><span class="sw"></span><em>${n}</em></button>`).join('');
  $('#switches').addEventListener('click', (e) => {
    const b = e.target.closest('.toggle'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
    ticker(`${b.querySelector('em').textContent} ${on ? 'ONLINE' : 'OFFLINE'}`);
  });

  const LEVERS = ['THRUST', 'WARP', 'GRAV'];
  $('#levers').innerHTML = LEVERS.map((n) => `<button type="button" class="lever" aria-pressed="false" aria-label="${n} lever"><span class="slot"><span class="handle"></span></span><em>${n}</em></button>`).join('');
  $('#levers').addEventListener('click', (e) => {
    const b = e.target.closest('.lever'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
    const n = b.querySelector('em').textContent;
    ticker(`${n} ${on ? 'ENGAGED' : 'IDLE'}`);
    if (n === 'THRUST') space.speed = on ? 2.2 : 1;
  });

  const KEY_COLORS = ['r', 'y', 'g', 'b', 'p', 'c', 'g', 'y', 'r', 'b'];
  const KEY_MSGS = ['HULL OK', 'CARGO SECURED', 'LIFE SUPPORT OK', 'SENSORS SWEEPING', 'COFFEE BREWING', 'DEFLECTORS 98%', 'GARDEN WATERED', 'ROUTE CACHED', 'SNACK BAY OPEN', 'AUTOPILOT READY'];
  $('#keys').innerHTML = KEY_COLORS.map((c, i) => `<button type="button" class="key k-${c}" aria-pressed="false" aria-label="Auxiliary button ${i + 1}"><span></span></button>`).join('');
  $('#keys').addEventListener('click', (e) => {
    const b = e.target.closest('.key'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
    const i = [...b.parentNode.children].indexOf(b); ticker(KEY_MSGS[i]);
  });

  let knobPos = 0;
  $('#knob').addEventListener('click', (e) => {
    knobPos = (knobPos + 1) % 8; e.currentTarget.style.setProperty('--rot', knobPos * 45 + 'deg');
    e.currentTarget.setAttribute('aria-label', `Frequency dial, setting ${knobPos + 1}`);
    ticker(`COMMS CHANNEL ${String(knobPos + 1).padStart(2, '0')}`);
  });
  $('#cover').addEventListener('click', (e) => {
    const open = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    e.currentTarget.setAttribute('aria-pressed', open); $('#redBtn').disabled = !open;
    ticker(open ? 'SAFETY COVER OPEN' : 'SAFETY COVER CLOSED');
  });
  $('#redBtn').addEventListener('click', async () => {
    ticker('DO NOT PRESS THE RED BUTTON.');
    if (!REDUCED) { consoleEl.classList.add('shake'); setTimeout(() => consoleEl.classList.remove('shake'), 500); }
    $('#cover').setAttribute('aria-pressed', 'false'); $('#redBtn').disabled = true;
  });

  // ---------- main loop ----------
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (state.screen === 'scope') scopeView.frame(dt, now);
    if (state.screen === 'scope' && document.body.classList.contains('scope-opening')) space.frame(dt, now);
    else if (state.screen !== 'planet' && state.screen !== 'scope') space.frame(dt, now);
    if (state.screen === 'planet') scene.frame(dt, now);
    if (state.screen === 'mc' && state.mcMode === 'star') {
      window.PX.drawStarPortrait(starCtx, STARS[state.starIdx], now, REDUCED);
      if (!state.paused && !document.hidden && !state.busy) {
        state.starT += dt * 1000;
        if (state.starT >= 20000) showStar(state.starIdx + 1);
      }
      $('#cycleFill').style.transform = `scaleX(${Math.min(1, state.starT / 20000)})`;
    }
    requestAnimationFrame(loop);
  }
  showScreen('landing');
  showStar(0, true);
  requestAnimationFrame(loop);
})();
