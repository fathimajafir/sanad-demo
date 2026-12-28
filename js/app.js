/* Sanad prototype engine.
   A scripted, stateful demo of the agent loop:
   intake → plan → source → consent → draft → file → book → remind → handoff → follow-up.
   No network calls, no build step. */

(() => {
  'use strict';

  const D = window.SANAD;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clone = o => JSON.parse(JSON.stringify(o));

  const logEl     = $('#log');
  const chipsEl   = $('#chips');
  const caseEl    = $('#casePanel');
  const titleEl   = $('#caseTitle');
  const metaEl    = $('#caseMeta');
  const statusEl  = $('#caseStatus');
  const tilesEl   = $('#caseTiles');
  const riskEl    = $('#riskList');
  const actionEl  = $('#actionList');
  const tlEl      = $('#timeline');
  const srcEl     = $('#sourceList');
  const consentEl = $('#consentList');
  const handoffEl = $('#handoffSec');
  const chatSub   = $('#chatSub');
  const playBtn   = $('#playBtn');
  const playLabel = $('#playLabel');
  const toastEl   = $('#toast');
  const inputEl   = $('#msgInput');
  const scenarioPick = $('#scenarioPick');

  /* ---------------- icons ---------------- */

  const I = {
    plan:   '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5.5 4.5h8M5.5 8h8M5.5 11.5h5"/><circle cx="2.6" cy="4.5" r=".9" fill="currentColor" stroke="none"/><circle cx="2.6" cy="8" r=".9" fill="currentColor" stroke="none"/><circle cx="2.6" cy="11.5" r=".9" fill="currentColor" stroke="none"/></svg>',
    doc:    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 1.8h5l3 3v9.4H4z"/><path d="M9 1.8v3h3M5.8 8h4.4M5.8 10.4h4.4"/></svg>',
    shield: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 1.7 13 3.6v4.1c0 3.2-2.1 5.6-5 6.6-2.9-1-5-3.4-5-6.6V3.6L8 1.7Z"/><path d="m5.9 7.8 1.5 1.5 2.8-2.9"/></svg>',
    bell:   '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 6.5a4 4 0 0 1 8 0c0 2.2.6 3.4 1.2 4H2.8c.6-.6 1.2-1.8 1.2-4Z"/><path d="M6.6 12.6a1.6 1.6 0 0 0 2.8 0"/></svg>',
    clock:  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 4.6V8l2.3 1.5"/></svg>',
    check:  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="m3.5 8.4 3 3 6-6.4"/></svg>',
    pin:    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 14.5s4.6-4.2 4.6-7.7A4.6 4.6 0 0 0 3.4 6.8C3.4 10.3 8 14.5 8 14.5Z"/><circle cx="8" cy="6.8" r="1.6"/></svg>',
    mic:    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="5.7" y="1.6" width="4.6" height="7.2" rx="2.3"/><path d="M3.6 7.6a4.4 4.4 0 0 0 8.8 0M8 12v2.3"/></svg>',
    spark:  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M8 1.8v2.4M8 11.8v2.4M1.8 8h2.4M11.8 8h2.4M3.6 3.6l1.7 1.7M10.7 10.7l1.7 1.7M12.4 3.6l-1.7 1.7M5.3 10.7l-1.7 1.7"/></svg>',
    file:   '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 1.8h5l3 3v9.4H4z"/><path d="M9 1.8v3h3"/></svg>',
    calendar:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.4" y="3.4" width="11.2" height="10.2" rx="1.6"/><path d="M2.4 6.6h11.2M5.4 1.9v2.6M10.6 1.9v2.6"/></svg>',
    alert:  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2.6 14.2 13H1.8L8 2.6Z"/><path d="M8 6.4v3M8 11.2v.1"/></svg>',
    lock:   '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3.4" y="7" width="9.2" height="7" rx="1.4"/><path d="M5.6 7V5.2a2.4 2.4 0 0 1 4.8 0V7"/></svg>',
    user:   '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="5.4" r="2.6"/><path d="M2.9 13.6c.6-2.6 2.6-4 5.1-4s4.5 1.4 5.1 4"/></svg>',
    ledger: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 2.2h10v11.6H3z"/><path d="M5.6 5.4h4.8M5.6 8h4.8M5.6 10.6h2.8"/></svg>'
  };

  /* ---------------- state ---------------- */

  const state = {
    lang: 'both',
    speed: 1,
    paused: false,
    nudge: 0,
    typing: false,
    token: 0,
    running: false,
    scenarioKey: 'wages',
    pending: null,
    pendingChip: null
  };

  let log = [];
  let seq = 0;

  let K = {
    open: false, id: '', title: { ml: '', en: '' }, meta: { ml: '', en: '' },
    status: 'idle', tiles: [], risks: [], actions: [], timeline: [],
    sources: [], consent: [], handoff: null,
    minutes: 9 * 60 + 41, day: 0
  };

  /* ---------------- text helpers ---------------- */

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function L(o) {
    if (!o) return '';
    if (typeof o === 'string') return o;
    return state.lang === 'en' ? o.en : o.ml;
  }

  function bi(o) {
    if (!o) return '';
    if (state.lang === 'en') return `<span class="tx en">${esc(o.en)}</span>`;
    if (state.lang === 'ml') return `<span class="tx ml">${esc(o.ml)}</span>`;
    return `<span class="tx ml">${esc(o.ml)}</span><span class="tx en gloss">${esc(o.en)}</span>`;
  }

  function bl(o) {
    if (!o) return '';
    if (state.lang === 'en') return esc(o.en);
    if (state.lang === 'ml') return esc(o.ml);
    return `${esc(o.ml)}<span class="btn-en">${esc(o.en)}</span>`;
  }

  function ttl(o) {
    if (!o) return '';
    if (state.lang === 'en') return esc(o.en);
    if (state.lang === 'ml') return esc(o.ml);
    return `${esc(o.ml)}<span class="ttl-en">${esc(o.en)}</span>`;
  }

  const fmt = m => {
    const h = Math.floor(m / 60) % 24, mm = Math.round(m % 60);
    return String(h).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  };

  /* ---------------- timers ---------------- */

  function sleep(ms, t) {
    return new Promise((res, rej) => {
      let left = ms;
      const tick = () => {
        if (t !== state.token) return rej('abort');
        if (state.nudge > 0) { state.nudge--; return res(); }
        if (state.paused) { setTimeout(tick, 80); return; }
        const step = Math.min(left, 80);
        left -= step;
        if (left <= 0) return res();
        setTimeout(tick, step / state.speed);
      };
      tick();
    });
  }

  /* ---------------- toast ---------------- */

  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ---------------- log ---------------- */

  function push(msg) {
    msg.id = msg.id || 'm' + (++seq);
    log.push(msg);
    renderLog();
    return msg;
  }

  function renderLog() {
    const nearBottom = logEl.scrollHeight - logEl.scrollTop - logEl.clientHeight < 180;
    logEl.innerHTML = log.map(renderMsg).join('');
    if (state.typing) logEl.appendChild(typingNode());
    if (nearBottom || state.running) logEl.scrollTop = logEl.scrollHeight;
  }

  function typingNode() {
    const d = document.createElement('div');
    d.className = 'typing';
    d.innerHTML = '<span class="avatar" style="width:26px;height:26px;border-radius:8px;font-size:11px">S</span><span class="bub"><i></i><i></i><i></i></span>';
    return d;
  }

  function showTyping() { state.typing = true; renderLog(); logEl.scrollTop = logEl.scrollHeight; }
  function hideTyping() { state.typing = false; renderLog(); }

  const tstamp = t => `<span class="tstamp">${esc(t || fmt(K.minutes))}</span>`;

  function renderMsg(m) {
    switch (m.kind) {

      case 'system':
        return `<div class="system">${bi(m.txt)}</div>`;

      case 'voice': {
        const bars = Array.from({ length: 32 }, (_, i) => {
          const h = 5 + Math.round(Math.abs(Math.sin(i * 1.7 + 0.6)) * 16);
          return `<i style="height:${h}px;animation-delay:${i * 38}ms"></i>`;
        }).join('');
        return `<div class="row user"><div class="bubble">
          <div class="voice ${m.playing ? 'playing' : ''}" data-voice="${m.id}">
            <button class="vp" type="button" aria-label="Play or pause voice note">
              <svg class="i-play" viewBox="0 0 16 16"><path d="M4.5 3.2v9.6L13 8 4.5 3.2Z" fill="currentColor"/></svg>
              <svg class="i-pause" viewBox="0 0 16 16"><path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor"/></svg>
            </button>
            <div class="wave">${bars}</div>
            <span class="vdur">0:${String(m.sec).padStart(2, '0')}</span>
          </div>
          <div class="vmeta"><span class="vtag">${I.mic} Malayalam</span><span class="vtag">${I.spark} transcribed</span></div>
          <div class="transcript">${bi({ ml: m.ml, en: m.en })}</div>
          ${tstamp(m.time)}
        </div></div>`;
      }

      case 'user':
        return `<div class="row user"><div class="bubble"><span class="tx">${esc(m.text)}</span>${tstamp(m.time)}</div></div>`;

      case 'agent':
        return `<div class="row agent"><div class="bubble">${bi(m.txt)}${tstamp(m.time)}</div></div>`;

      case 'plan': {
        const steps = m.steps.map((s, i) => `
          <div class="plan-step ${s.done ? 'done' : ''}">
            <span class="pnum">${s.done ? I.check : (i + 1)}</span>
            <span class="ptext">${bi(s)}</span>
          </div>`).join('');
        return `<div class="row agent"><div class="card">
          <div class="card-head">
            <span class="card-ico">${I.plan}</span>
            <div><div class="card-title">${ttl(m.title)}</div><div class="card-sub">${ttl(m.sub)}</div></div>
          </div>
          <div class="card-body">${steps}</div>
        </div></div>`;
      }

      case 'source': {
        const chips = [
          `<span class="chip-src current">${I.check} ${esc(m.verified.en)}</span>`,
          ...m.meta.map(x => `<span class="chip-src">${esc(x)}</span>`),
          `<span class="chip-src demo">${esc(m.demo.en)}</span>`
        ].join('');
        return `<div class="row agent"><div class="card">
          <div class="card-head">
            <span class="card-ico gold">${I.ledger}</span>
            <div><div class="card-kicker">${esc(L(m.kicker))}</div><div class="card-title">${ttl(m.title)}</div></div>
          </div>
          <div class="card-body">
            <div class="source-body">
              <div class="source-rule">${bi(m.rule)}</div>
              <div class="source-meta">${chips}</div>
              <div class="source-note">${bi(m.note)}</div>
            </div>
          </div>
        </div></div>`;
      }

      case 'consent': {
        const rows = m.items.map((it, i) => `
          <button type="button" class="consent-item ${it.on ? 'on' : ''} ${it.lock ? 'locked' : ''}"
                  data-act="toggle" data-msg="${m.id}" data-i="${i}"
                  aria-disabled="${it.lock ? 'true' : 'false'}" aria-pressed="${it.on}">
            <span class="cbox">${I.check}</span>
            <span class="ctext">${bi({ ml: it.ml, en: it.en })}${it.note ? `<small>${esc(it.note.en)}</small>` : ''}</span>
          </button>`).join('');
        const foot = m.foot ? `<p class="consent-foot">${I.lock}<span>${bi(m.foot)}</span></p>` : '';
        return `<div class="row agent"><div class="card">
          <div class="card-head">
            <span class="card-ico">${I.shield}</span>
            <div><div class="card-title">${ttl(m.title)}</div><div class="card-sub">${ttl(m.sub)}</div></div>
          </div>
          <div class="card-body">
            ${rows}${foot}
            <div style="padding:12px 0 0">
              ${m.given
                ? `<span class="approved-note">${I.check} Consent recorded · ${esc(fmt(K.minutes))}</span>`
                : `<button type="button" class="btn btn-primary" data-act="consent" data-msg="${m.id}" data-primary="1">${bl(m.btn)}</button>`}
            </div>
          </div>
        </div></div>`;
      }

      case 'draft': {
        const files = m.attachments.map(f =>
          `<span class="file">${I.file} ${esc(f.name)} <span style="color:#9AA7A2">${esc(f.size)}</span></span>`).join('');
        return `<div class="row agent"><div class="card">
          <div class="card-head">
            <span class="card-ico gold">${I.doc}</span>
            <div><div class="card-title">${ttl(m.title)}</div><div class="card-sub">${esc(m.to)}</div></div>
          </div>
          <div class="card-body">
            <div class="doc ${m.ok ? 'has-stamp' : ''}">
              ${m.ok ? '<span class="stamp">approved</span>' : ''}
              <div class="doc-row"><dt>To</dt><dd>${esc(m.to)}</dd></div>
              <div class="doc-row"><dt>Subject</dt><dd>${esc(state.lang === 'ml' ? m.subject.ml : m.subject.en)}</dd></div>
              <div class="doc-body">${esc(state.lang === 'ml' ? m.body.ml : m.body.en)}</div>
              ${state.lang === 'both' ? `<div class="doc-alt"><span class="doc-alt-label">മലയാളത്തിൽ</span>${esc(m.body.ml)}</div>` : ''}
              <div class="attachments">${files}</div>
            </div>
            <p class="source-note" style="margin-top:10px">${esc(m.note.en)}</p>
            ${m.ok
              ? `<div class="approved-note">${I.check} ${esc(m.approved.en)}</div>`
              : `<div class="btn-row" style="margin-top:12px">
                   <button type="button" class="btn btn-primary" data-act="approve" data-msg="${m.id}" data-primary="1">${bl(m.approve)}</button>
                   <button type="button" class="btn btn-ghost" data-act="edit" data-msg="${m.id}">${bl(m.edit)}</button>
                 </div>`}
          </div>
        </div></div>`;
      }

      case 'receipt':
        return `<div class="row agent"><div class="card receipt">
          <div class="card-head">
            <span class="card-ico">${I.doc}</span>
            <div><div class="card-title">${ttl(m.title)}</div><div class="card-sub">${esc(m.sub)}</div></div>
          </div>
          <div class="card-body">
            <div class="ref"><span>${esc(m.ref)}</span><small>reference</small></div>
            ${state.lang === 'en'
              ? `<p>${esc(m.body.en)}</p>`
              : `<p>${esc(m.body.ml)}</p>${state.lang === 'both' ? `<p class="receipt-en">${esc(m.body.en)}</p>` : ''}`}
          </div>
        </div></div>`;

      case 'appointment':
        return `<div class="row agent"><div class="card">
          <div class="card-head">
            <span class="card-ico">${I.calendar}</span>
            <div><div class="card-title">${ttl(m.title)}</div></div>
          </div>
          <div class="card-body">
            <div class="appt">
              <div class="map"><span class="ring"></span><span class="pin">${I.pin}</span></div>
              <div class="appt-info">
                <div class="appt-place">${esc(m.place)}</div>
                <div class="appt-sub">${esc(m.sub)}</div>
                <div class="appt-when">${I.clock}<span>${bi(m.when)}</span></div>
                <div class="appt-need">${bi(m.need)}</div>
              </div>
            </div>
            ${m.booked
              ? `<div class="confirmed">${I.check} ${esc(m.confirmed.en)}</div>`
              : `<div class="btn-row" style="margin-top:12px">
                   <button type="button" class="btn btn-primary" data-act="confirm" data-msg="${m.id}" data-primary="1">${bl(m.confirm)}</button>
                   <button type="button" class="btn btn-ghost" data-act="change" data-msg="${m.id}">${bl(m.change)}</button>
                 </div>`}
          </div>
        </div></div>`;

      case 'reminders':
        return `<div class="row agent"><div class="card">
          <div class="card-head">
            <span class="card-ico">${I.bell}</span>
            <div><div class="card-title">${ttl(m.title)}</div><div class="card-sub">${ttl(m.sub)}</div></div>
          </div>
          <div class="card-body">
            ${m.items.map(r => `<div class="rem">${I.bell}<span><b>${esc(r.when)}</b><span>${esc(L({ ml: r.ml, en: r.en }))}</span></span></div>`).join('')}
          </div>
        </div></div>`;

      case 'handoff':
        return `<div class="row agent"><div class="card">
          <div class="card-head">
            <span class="card-ico gold">${I.user}</span>
            <div><div class="card-title">${ttl(m.title)}</div><div class="card-sub">Consent-based handoff</div></div>
          </div>
          <div class="card-body">
            <div class="person">
              <span class="ini">${esc(m.ini)}</span>
              <span><b>${esc(m.name)}</b><small>${esc(m.role)}</small></span>
            </div>
            <p class="handoff-body">${esc(m.body.en)}</p>
            <div class="shared">${m.shared.map(s => `<span>${esc(state.lang === 'ml' ? s.ml : s.en)}</span>`).join('')}</div>
          </div>
        </div></div>`;

      case 'followup':
        return `<div class="row agent"><div class="card followup">
          <div class="card-head">
            <span class="card-ico gold">${I.bell}</span>
            <div><div class="card-title">${ttl(m.label)}</div><div class="card-sub">Proactive follow-up</div></div>
          </div>
          <div class="card-body">
            <div class="fu-text">${esc(m.text.ml)}<span class="gloss">${esc(m.text.en)}</span></div>
            ${m.answer
              ? `<div class="approved-note">${I.check} You replied: ${esc(m.answer === 'yes' ? m.yes.en : m.no.en)}</div>`
              : `<div class="fu-actions">
                   <button type="button" class="btn btn-primary" data-act="yes" data-msg="${m.id}" data-primary="1">${bl(m.yes)}</button>
                   <button type="button" class="btn btn-ghost" data-act="no" data-msg="${m.id}">${bl(m.no)}</button>
                 </div>`}
          </div>
        </div></div>`;

      case 'risk':
        return `<div class="row agent"><div class="card">
          <div class="card-head" style="background:linear-gradient(180deg,#FDF3EE,#FBEDE6);border-bottom-color:#F0D8CC">
            <span class="card-ico red">${I.alert}</span>
            <div><div class="card-title" style="color:#8E3A25">${ttl(m.title)}</div><div class="card-sub">Pattern match · official advisory</div></div>
          </div>
          <div class="card-body">
            ${m.items.map(x => `<div class="rem"><span style="color:#A8432C">${I.alert}</span><span>${bi(x)}</span></div>`).join('')}
          </div>
        </div></div>`;

      case 'close':
        if (state.lang === 'en') {
          return `<div class="close-card">
            <span class="ok">${I.check}</span>
            <h4>${esc(m.title.en)}</h4>
            <p>${esc(m.body.en)}</p>
          </div>`;
        }
        return `<div class="close-card">
          <span class="ok">${I.check}</span>
          <h4>${esc(m.title.ml)}${state.lang === 'both' ? `<span class="ttl-en">${esc(m.title.en)}</span>` : ''}</h4>
          <p>${esc(m.body.ml)}</p>
          ${state.lang === 'both' ? `<p class="gloss">${esc(m.body.en)}</p>` : ''}
        </div>`;

      default:
        return '';
    }
  }

  /* ---------------- chips ---------------- */

  function askChips(list, t) {
    return new Promise((resolve, reject) => {
      if (t !== state.token) return reject('abort');
      chipsEl.innerHTML = list.map((c, i) => {
        const primary = L(c.label);
        const secondary = state.lang === 'both' ? c.label.en : '';
        return `<button type="button" class="chip" data-chip="${i}">${esc(primary)}${secondary ? `<small>${esc(secondary)}</small>` : ''}</button>`;
      }).join('');
      chipsEl.hidden = false;
      state.pendingChip = { resolve, reject, list };
    });
  }

  function chooseChip(i) {
    const p = state.pendingChip;
    if (!p || !p.list[i]) return;
    state.pendingChip = null;
    chipsEl.hidden = true;
    chipsEl.innerHTML = '';
    push({ kind: 'user', text: L(p.list[i].label) });
    p.resolve(p.list[i]);
  }

  chipsEl.addEventListener('click', e => {
    const b = e.target.closest('[data-chip]');
    if (!b) return;
    chooseChip(Number(b.dataset.chip));
  });

  /* ---------------- card actions ---------------- */

  function waitFor(msgId, acts, t) {
    return new Promise((resolve, reject) => {
      if (t !== state.token) return reject('abort');
      state.pending = { msgId, acts: Array.isArray(acts) ? acts : [acts], resolve, reject };
    });
  }

  function settle(msgId, act) {
    const p = state.pending;
    if (!p || p.msgId !== msgId || !p.acts.includes(act)) return;
    state.pending = null;
    p.resolve({ act });
  }

  logEl.addEventListener('click', e => {
    const vp = e.target.closest('.voice .vp');
    if (vp) {
      const wrap = vp.closest('.voice');
      const m = log.find(x => x.id === wrap.dataset.voice);
      if (!m) return;
      m.playing = !m.playing;
      renderLog();
      if (m.playing) {
        const id = m.id;
        setTimeout(() => {
          const mm = log.find(x => x.id === id);
          if (mm && mm.playing) { mm.playing = false; renderLog(); }
        }, Math.min(6000, (m.sec || 12) * 280));
      }
      return;
    }

    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const m = log.find(x => x.id === btn.dataset.msg);
    if (!m) return;
    const act = btn.dataset.act;

    if (act === 'toggle') {
      const it = m.items[Number(btn.dataset.i)];
      if (!it || it.lock) return;
      it.on = !it.on;
      renderLog();
      return;
    }
    if (act === 'edit') { toast(D.ui.toast.edit.en); return; }
    if (act === 'change') { toast(D.ui.toast.change.en); return; }

    if (act === 'consent') {
      if (m.given) return;
      m.given = true;
      addConsentRows(m);
      renderLog();
      settle(m.id, 'consent');
      return;
    }
    if (act === 'approve') {
      if (m.ok) return;
      m.ok = true;
      renderLog();
      settle(m.id, 'approve');
      return;
    }
    if (act === 'confirm') {
      if (m.booked) return;
      m.booked = true;
      renderLog();
      settle(m.id, 'confirm');
      return;
    }
    if (act === 'yes' || act === 'no') {
      if (m.answer) return;
      m.answer = act;
      renderLog();
      settle(m.id, act);
    }
  });

  /* ---------------- case panel ---------------- */

  function setStatus(k) { K.status = k; renderCase(); }
  function setTile(i, v) { if (K.tiles[i]) { K.tiles[i].v = v; renderCase(); } }
  function addRisk(r) { K.risks.push(r); renderCase(); }
  function addAction(a) { K.actions.push({ ...a, done: false }); renderCase(); }
  function resolveAction(i) { if (K.actions[i]) { K.actions[i].done = true; renderCase(); } }
  function addSource(s) { K.sources.push(s); renderCase(); }
  function addConsent(text, on) { K.consent.push({ text, on }); renderCase(); }
  function addConsentRows(m) { K.consent = m.items.map(it => ({ text: it.en, on: !!it.on })); renderCase(); }
  function setHandoff(h) { K.handoff = h; renderCase(); }

  function closeCase() {
    K.actions = [];
    setStatus('closed');
  }

  function caseEvent(text, key = false) {
    K.timeline.push({ label: K.day ? 'Day ' + K.day : fmt(K.minutes), text, key });
    K.minutes += 2;
    renderCase();
  }

  function renderCase() {
    if (!K.open) {
      titleEl.textContent = 'No case open';
      metaEl.textContent = 'Start the demo to open a case.';
      statusEl.textContent = 'Idle';
      statusEl.dataset.tone = '';
      tilesEl.innerHTML = '';
      riskEl.innerHTML = '<li class="empty">None yet</li>';
      actionEl.innerHTML = '<li class="empty">None yet</li>';
      tlEl.innerHTML = '<li class="empty">Nothing logged</li>';
      srcEl.innerHTML = '<li class="empty">None yet</li>';
      consentEl.innerHTML = '<li class="empty">Nothing recorded</li>';
      handoffEl.hidden = true;
      return;
    }

    titleEl.innerHTML = `${esc(K.title.ml)}<span class="ttl-en">${esc(K.title.en)}</span>`;
    metaEl.textContent = `${K.meta.en} · opened ${fmt(9 * 60 + 41)}`;

    const st = D.ui.status[K.status] || D.ui.status.intake;
    statusEl.textContent = st.en;
    statusEl.dataset.tone = K.status === 'closed' ? 'done'
      : (K.status === 'escalated' || K.status === 'consent' || K.status === 'risk') ? 'warn'
      : (K.status === 'monitoring' || K.status === 'filed' || K.status === 'handoff') ? 'live' : '';

    tilesEl.innerHTML = K.tiles.map(t =>
      `<div class="tile"><b>${esc(t.v)}</b><span>${esc(t.k.en)}</span></div>`).join('');

    riskEl.innerHTML = K.risks.length ? K.risks.map(r =>
      `<li class="flag ${r.level}"><span>${esc(r.en)}${r.note ? `<small>${esc(r.note.en)}</small>` : ''}</span></li>`).join('')
      : '<li class="empty">None yet</li>';

    actionEl.innerHTML = K.actions.length ? K.actions.map(a =>
      `<li class="action" style="${a.done ? 'text-decoration:line-through;color:#8B9A95' : ''}"><span>${esc(a.en)}</span></li>`).join('')
      : '<li class="empty">None yet</li>';

    tlEl.innerHTML = K.timeline.length ? K.timeline.map(e =>
      `<li class="${e.key ? 'key' : ''}"><span class="t">${esc(e.label)}</span>${esc(e.text.en)}</li>`).join('')
      : '<li class="empty">Nothing logged</li>';

    srcEl.innerHTML = K.sources.length ? K.sources.map(s =>
      `<li class="src"><span class="si">${I.ledger}</span><span><b>${esc(s.name)}</b><small class="${s.current ? 'cur' : ''}">${esc(s.meta)}${s.current ? ' · current' : ''}</small></span></li>`).join('')
      : '<li class="empty">None yet</li>';

    consentEl.innerHTML = K.consent.length ? K.consent.map(c =>
      `<li class="consent-row ${c.on ? '' : 'off'}">${I.check}${esc(c.text)}</li>`).join('')
      : '<li class="empty">Nothing recorded</li>';

    handoffEl.hidden = !K.handoff;
    if (K.handoff) {
      $('#handoffIni').textContent = K.handoff.ini;
      $('#handoffName').textContent = K.handoff.name;
      $('#handoffRole').textContent = K.handoff.role;
      $('#handoffText').textContent = K.handoff.body.en;
    }
  }

  function caseReset(c) {
    K = {
      open: true,
      id: c.case.id,
      title: c.case.title,
      meta: c.case.meta,
      status: 'intake',
      tiles: clone(c.case.tiles),
      risks: [], actions: [], timeline: [], sources: [], consent: [],
      handoff: null,
      minutes: 9 * 60 + 41, day: 0
    };
    renderCase();
  }

  /* ---------------- agent voice ---------------- */

  async function say(txt, t, dur = 700) {
    showTyping();
    await sleep(dur, t);
    hideTyping();
    push({ kind: 'agent', txt, time: fmt(K.minutes) });
    await sleep(240, t);
  }

  function markPlan(planMsg, i) {
    if (!planMsg || !planMsg.steps[i]) return;
    planMsg.steps[i].done = true;
    renderLog();
  }

  /* ---------------- lead-in lines ---------------- */

  const LEADS = {
    wages: {
      consent: { ml: 'അടുത്തത് പരാതി തയ്യാറാക്കൽ. അതിന് മുമ്പ് നിങ്ങളുടെ അനുമതി വേണം:', en: 'Next is the complaint. Before that, I need your consent:' },
      draft:   { ml: 'അനുമതിക്ക് നന്ദി. ഇതാ പരാതിയുടെ കരട് — ഞാൻ ഒന്നും അയച്ചിട്ടില്ല.', en: 'Thank you. Here’s the complaint draft — nothing has been sent yet.' },
      handoff: { ml: 'ഒരു കാര്യം കൂടി: ഈ കേസ് ഒരു മനുഷ്യ കേസ് വർക്കർക്ക് കൈമാറുന്നു.', en: 'One more thing: I’m handing this case to a human caseworker.' }
    },
    medical: {
      consent: { ml: 'ബില്ലും പോളിസിയും സൂക്ഷിക്കാനും ഇൻഷുററിന് കത്ത് അയക്കാനും അനുമതി:', en: 'Consent to store the documents and write to your insurer:' },
      draft:   { ml: 'ഇതാ കത്തിന്റെ കരട്. അയക്കുന്നത് നിങ്ങൾ അംഗീകരിച്ചാൽ മാത്രം.', en: 'Here’s the letter. It goes out only if you approve it.' },
      handoff: { ml: 'മറുപടി വന്നില്ലെങ്കിൽ, DHA പരാതി വിഭാഗത്തിലേക്ക് ഞാൻ കൈമാറും.', en: 'If the insurer stays silent, I’ll hand this to the DHA complaints team.' }
    },
    scam: {
      consent: { ml: 'റിപ്പോർട്ട് ഫയൽ ചെയ്യാൻ അനുമതി. ഒരു വിവരവും നിങ്ങളുടെ അനുമതിയില്ലാതെ പോകില്ല:', en: 'Consent to file the report. Nothing leaves without your approval:' },
      draft:   { ml: 'ഇതാ റിപ്പോർട്ടിന്റെ കരട്. ഞാൻ ഇതുവരെ ഒന്നും ഫയൽ ചെയ്തിട്ടില്ല.', en: 'Here’s the report draft. Nothing has been filed yet.' },
      handoff: { ml: 'ഇനി പോലീസ് ഡെസ്ക് ഏറ്റെടുക്കും — തെളിവുകൾ അവർക്ക് കൈമാറി.', en: 'The police desk takes it from here — the evidence is with them.' }
    }
  };

  /* ---------------- scenario scripts ---------------- */

  async function runWages(c, t) {
    addRisk(c.risks[0]); addRisk(c.risks[1]);
    addAction(c.actions[0]);
    push({ kind: 'system', txt: c.privacy });
    await sleep(350, t);
    push({ kind: 'voice', ...c.voice, time: '09:41' });
    caseEvent(c.tl.opened, true);
    await sleep(1000, t);

    await say(c.intro, t, 900);
    await say(c.question, t, 600);
    await askChips(c.chips, t);
    caseEvent(c.tl.intake);
    await say(c.ack, t, 500);

    const plan = push({ kind: 'plan', ...c.plan });
    caseEvent(c.tl.plan);
    setStatus('planning');
    await sleep(950, t);

    push({ kind: 'source', ...c.source });
    addSource(c.caseSources[0]);
    caseEvent(c.tl.source, true);
    await sleep(1300, t);

    await say(LEADS.wages.consent, t, 600);
    const consent = push({ kind: 'consent', ...c.consent });
    setStatus('consent');
    await waitFor(consent.id, 'consent', t);
    caseEvent(c.tl.consent, true);
    markPlan(plan, 0); setTile(1, '1 / 6');
    setStatus('planning');
    await sleep(500, t);

    await say(LEADS.wages.draft, t, 650);
    const draft = push({ kind: 'draft', ...c.draft });
    await waitFor(draft.id, 'approve', t);
    markPlan(plan, 1); setTile(1, '2 / 6');
    await sleep(600, t);

    push({ kind: 'receipt', ...c.receipt });
    caseEvent(c.tl.filed, true);
    markPlan(plan, 2); setTile(1, '3 / 6');
    setStatus('filed');
    await sleep(900, t);

    const appt = push({ kind: 'appointment', ...c.appointment });
    await waitFor(appt.id, 'confirm', t);
    caseEvent(c.tl.appt, true);
    markPlan(plan, 3); setTile(1, '4 / 6');
    addAction(c.actions[1]);
    setStatus('scheduled');
    await sleep(650, t);

    push({ kind: 'reminders', ...c.reminders });
    caseEvent(c.tl.rem);
    markPlan(plan, 4); setTile(1, '5 / 6');
    await sleep(800, t);

    await say(LEADS.wages.handoff, t, 500);
    push({ kind: 'handoff', ...c.handoff });
    setHandoff(c.handoff);
    caseEvent(c.tl.handoff, true);
    markPlan(plan, 5); setTile(1, '6 / 6');
    setTile(2, '12 min');
    setStatus('handoff');
    await sleep(800, t);

    push({ kind: 'system', txt: { ml: '14 ദിവസം കഴിഞ്ഞ്', en: '14 days later' } });
    K.day = 14; K.minutes = 9 * 60 + 5;
    caseEvent(c.tl.followup, true);
    setStatus('monitoring');
    await sleep(500, t);

    const fu = push({ kind: 'followup', ...c.followup });
    const ans = await waitFor(fu.id, ['yes', 'no'], t);

    if (ans.act === 'yes') {
      push({ kind: 'close', ...c.closing });
      caseEvent(c.tl.closed, true);
      setTile(2, c.metrics.humanMinutes + ' min');
      closeCase();
    } else {
      await say(c.alt, t, 500);
      caseEvent({ ml: 'ഉയർത്തി · ലേബർ കോർട്ട് ഫയലിംഗ് തയ്യാറാക്കി', en: 'Escalated · labour-court filing prepared' }, true);
      setStatus('escalated');
    }
  }

  async function runMedical(c, t) {
    addRisk(c.risks[0]); addRisk(c.risks[1]);
    addAction(c.actions[0]);
    push({ kind: 'system', txt: c.privacy });
    await sleep(350, t);
    push({ kind: 'voice', ...c.voice, time: '10:04' });
    caseEvent(c.tl.opened, true);
    await sleep(950, t);

    await say(c.intro, t, 850);
    await say(c.question, t, 600);
    await askChips(c.chips, t);
    caseEvent(c.tl.intake);
    await say(c.ack, t, 500);

    const plan = push({ kind: 'plan', ...c.plan });
    caseEvent(c.tl.plan);
    setStatus('planning');
    await sleep(900, t);

    push({ kind: 'source', ...c.source });
    addSource(c.caseSources[0]);
    caseEvent(c.tl.source, true);
    await sleep(1100, t);

    await say(LEADS.medical.consent, t, 600);
    const consent = push({ kind: 'consent', ...c.consent });
    setStatus('consent');
    await waitFor(consent.id, 'consent', t);
    caseEvent(c.tl.consent, true);
    markPlan(plan, 0); setTile(1, '1 / 4');
    setStatus('planning');
    await sleep(500, t);

    await say(LEADS.medical.draft, t, 650);
    const draft = push({ kind: 'draft', ...c.draft });
    await waitFor(draft.id, 'approve', t);
    markPlan(plan, 1); setTile(1, '2 / 4');
    await sleep(500, t);

    push({ kind: 'receipt', ...c.receipt });
    caseEvent(c.tl.filed, true);
    markPlan(plan, 2); setTile(1, '3 / 4');
    setStatus('filed');
    await sleep(800, t);

    push({ kind: 'reminders', ...c.reminders });
    caseEvent(c.tl.rem);
    await sleep(750, t);

    await say(LEADS.medical.handoff, t, 500);
    push({ kind: 'handoff', ...c.handoff });
    setHandoff(c.handoff);
    caseEvent(c.tl.handoff, true);
    markPlan(plan, 3); setTile(1, '4 / 4');
    setTile(2, '8 min');
    setStatus('handoff');
    await sleep(800, t);

    push({ kind: 'system', txt: { ml: '6 ദിവസം കഴിഞ്ഞ്', en: '6 days later' } });
    K.day = 6; K.minutes = 9 * 60 + 30;
    caseEvent(c.tl.followup, true);
    setStatus('monitoring');
    const fu = push({ kind: 'followup', ...c.followup });
    const ans = await waitFor(fu.id, ['yes', 'no'], t);

    if (ans.act === 'yes') {
      push({ kind: 'close', ...c.closing });
      caseEvent(c.tl.closed, true);
      setTile(2, c.metrics.humanMinutes + ' min');
      closeCase();
    } else {
      await say(c.alt, t, 500);
      caseEvent({ ml: 'ഉയർത്തി · DHA പരാതി ഫയൽ ചെയ്തു', en: 'Escalated · DHA complaint filed' }, true);
      setStatus('escalated');
    }
  }

  async function runScam(c, t) {
    c.actions.forEach(a => addAction(a));
    push({ kind: 'system', txt: c.privacy });
    await sleep(300, t);
    push({ kind: 'voice', ...c.voice, time: '10:38' });
    caseEvent(c.tl.opened, true);
    await sleep(900, t);

    await say(c.intro, t, 700);
    addRisk(c.risks[0]); addRisk(c.risks[1]);
    push({ kind: 'risk', title: c.riskCard.title, items: c.riskCard.items });
    caseEvent(c.tl.intake, true);
    setStatus('risk');
    await sleep(1100, t);

    await say(c.question, t, 600);
    await askChips(c.chips, t);
    await say(c.ack, t, 500);

    const plan = push({ kind: 'plan', ...c.plan });
    caseEvent(c.tl.plan);
    setStatus('planning');
    await sleep(950, t);

    push({ kind: 'source', ...c.source });
    addSource(c.caseSources[0]);
    caseEvent(c.tl.source, true);
    await sleep(1200, t);

    await say(LEADS.scam.consent, t, 600);
    const consent = push({ kind: 'consent', ...c.consent });
    setStatus('consent');
    await waitFor(consent.id, 'consent', t);
    caseEvent(c.tl.consent, true);
    markPlan(plan, 0); setTile(1, '1 / 4');
    setStatus('planning');
    await sleep(500, t);

    await say(LEADS.scam.draft, t, 650);
    const draft = push({ kind: 'draft', ...c.draft });
    await waitFor(draft.id, 'approve', t);
    markPlan(plan, 1); setTile(1, '2 / 4');
    await sleep(500, t);

    push({ kind: 'receipt', ...c.receipt });
    caseEvent(c.tl.filed, true);
    markPlan(plan, 2); setTile(1, '3 / 4');
    setStatus('filed');
    await sleep(800, t);

    push({ kind: 'reminders', ...c.reminders });
    caseEvent(c.tl.rem);
    await sleep(700, t);

    await say(LEADS.scam.handoff, t, 500);
    push({ kind: 'handoff', ...c.handoff });
    setHandoff(c.handoff);
    caseEvent(c.tl.handoff, true);
    markPlan(plan, 3); setTile(1, '4 / 4');
    setTile(2, '10 min');
    setStatus('handoff');
    await sleep(750, t);

    push({ kind: 'system', txt: { ml: '3 ദിവസം കഴിഞ്ഞ്', en: '3 days later' } });
    K.day = 3; K.minutes = 9 * 60 + 15;
    caseEvent(c.tl.followup, true);
    setStatus('monitoring');
    const fu = push({ kind: 'followup', ...c.followup });
    const ans = await waitFor(fu.id, ['yes', 'no'], t);

    if (ans.act === 'yes') {
      push({ kind: 'close', ...c.closing });
      caseEvent(c.tl.closed, true);
      setTile(2, c.metrics.humanMinutes + ' min');
      closeCase();
    } else {
      await say(c.alt, t, 500);
      caseEvent({ ml: 'ഉയർത്തി · പോലീസ് അന്വേഷണം', en: 'Escalated · police follow-up' }, true);
      setStatus('escalated');
    }
  }

  /* ---------------- run / reset ---------------- */

  async function run(key) {
    abort();
    const t = ++state.token;
    state.scenarioKey = key;
    state.paused = false;
    state.nudge = 0;
    state.running = true;
    state.typing = false;
    log = [];
    logEl.innerHTML = '';
    chipsEl.hidden = true;
    chipsEl.innerHTML = '';
    setPlaying(true);

    const c = clone(D.scenarios[key]);
    chatSub.textContent = c.chatSub;
    scenarioPick.value = key;
    caseReset(c);

    try {
      if (key === 'wages') await runWages(c, t);
      else if (key === 'medical') await runMedical(c, t);
      else await runScam(c, t);
    } catch (err) {
      if (err !== 'abort') console.error(err);
    } finally {
      if (t === state.token) {
        state.running = false;
        setPlaying(false);
      }
    }
  }

  function abort() {
    state.token++;
    state.paused = false;
    state.nudge = 0;
    state.typing = false;
    if (state.pending) { const p = state.pending; state.pending = null; p.reject('abort'); }
    if (state.pendingChip) { const p = state.pendingChip; state.pendingChip = null; p.reject('abort'); }
    state.running = false;
  }

  function resetToIdle() {
    abort();
    log = [];
    logEl.innerHTML = '';
    chipsEl.hidden = true;
    chipsEl.innerHTML = '';
    K = {
      open: false, id: '', title: { ml: '', en: '' }, meta: { ml: '', en: '' },
      status: 'idle', tiles: [], risks: [], actions: [], timeline: [],
      sources: [], consent: [], handoff: null,
      minutes: 9 * 60 + 41, day: 0
    };
    renderCase();
    chatSub.textContent = 'WhatsApp · case not open';
    playLabel.textContent = D.ui.demo.play.en;
    playBtn.classList.remove('is-playing');
  }

  function setPlaying(on) {
    playBtn.classList.toggle('is-playing', on && !state.paused);
    if (!on) {
      playLabel.textContent = log.length ? D.ui.demo.replay.en : D.ui.demo.play.en;
    } else if (state.paused) {
      playLabel.textContent = 'Resume';
    } else {
      playLabel.textContent = D.ui.demo.pause.en;
    }
  }

  /* ---------------- controls ---------------- */

  playBtn.addEventListener('click', () => {
    if (!state.running) { run(scenarioPick.value); return; }
    state.paused = !state.paused;
    setPlaying(true);
  });

  $('#nextBtn').addEventListener('click', () => {
    if (state.paused) { state.paused = false; setPlaying(true); return; }
    if (state.pendingChip) { chooseChip(0); return; }
    const primary = logEl.querySelector('[data-primary="1"]');
    if (state.pending && primary) { primary.click(); return; }
    if (state.running) state.nudge++;
  });

  $('#resetBtn').addEventListener('click', resetToIdle);

  scenarioPick.addEventListener('change', e => run(e.target.value));

  $$('#speedSeg button').forEach(b => {
    b.addEventListener('click', () => {
      $$('#speedSeg button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      state.speed = Number(b.dataset.speed);
    });
  });

  $$('#langSeg button').forEach(b => {
    b.addEventListener('click', () => {
      $$('#langSeg button').forEach(x => {
        x.classList.remove('on');
        x.setAttribute('aria-pressed', 'false');
      });
      b.classList.add('on');
      b.setAttribute('aria-pressed', 'true');
      state.lang = b.dataset.lang;
      renderLog();
      renderCase();
    });
  });

  const caseToggle = $('#caseToggle');
  caseToggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('case-open');
    caseToggle.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', e => {
    if (!document.body.classList.contains('case-open')) return;
    if (e.target.closest('.casefile') || e.target.closest('#caseToggle')) return;
    document.body.classList.remove('case-open');
    caseToggle.setAttribute('aria-expanded', 'false');
  });

  /* ---------------- composer ---------------- */

  const BOUNDARY = {
    ml: 'ഞാൻ നിയമോപദേശം നൽകാൻ പാടില്ല. നിയമപരമായ തീരുമാനം വേണ്ടിവന്നാൽ ഞാൻ legal-aid കേസ് വർക്കറിലേക്ക് കൈമാറും — നിങ്ങളുടെ അനുമതി മതി.',
    en: 'I can’t give legal advice. If this needs a legal decision, I’ll hand you to a legal-aid caseworker — with your consent.'
  };

  function cannedReply(text) {
    if (/lawyer|sue|court|legal|അഭിഭാഷക|കോടതി|നിയമ/i.test(text)) return BOUNDARY;
    return {
      ml: 'ഈ ഡെമോയിൽ ഞാൻ മൂന്ന് സാഹചര്യങ്ങൾ കൈകാര്യം ചെയ്യും: ശമ്പളം, ഇൻഷുറൻസ് ബിൽ, തട്ടിപ്പ് കോൾ. മുകളിലെ “Scenario” തിരഞ്ഞെടുക്കുക.',
      en: 'This demo covers three cases: unpaid wages, a medical bill and a scam call. Pick one in “Scenario” above.'
    };
  }

  $('#composer').addEventListener('submit', e => {
    e.preventDefault();
    const text = inputEl.value.trim();
    if (!text) return;
    inputEl.value = '';
    push({ kind: 'user', text });
    const reply = cannedReply(text);
    setTimeout(() => {
      showTyping();
      setTimeout(() => {
        hideTyping();
        push({ kind: 'agent', txt: reply });
      }, 650 / state.speed);
    }, 200 / state.speed);
  });

  $('#micBtn').addEventListener('click', () => toast(D.ui.toast.mic.en));

  /* ---------------- boot ---------------- */

  const params = new URLSearchParams(location.search);
  const startKey = D.scenarios[params.get('s')] ? params.get('s') : 'wages';

  scenarioPick.innerHTML = Object.entries(D.scenarios)
    .map(([k, s]) => `<option value="${k}">${esc(s.label.en)}</option>`).join('');
  scenarioPick.value = startKey;

  const langParam = params.get('lang');
  if (['ml', 'both', 'en'].includes(langParam)) {
    state.lang = langParam;
    $$('#langSeg button').forEach(b => {
      const on = b.dataset.lang === langParam;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  if (params.get('panel') === 'open') {
    document.body.classList.add('case-open');
    $('#caseToggle').setAttribute('aria-expanded', 'true');
  }

  renderCase();
  setPlaying(false);

  setTimeout(() => {
    if (!location.hash.includes('manual')) run(startKey);
  }, 700);

  if (location.hash.includes('auto')) {
    setInterval(() => {
      if (state.pendingChip) { chooseChip(0); return; }
      if (state.pending) {
        const primary = logEl.querySelector('[data-primary="1"]');
        if (primary) primary.click();
      }
    }, 1000);
  }

  window.Sanad = { run, reset: resetToIdle, state, log: () => log };
})();
