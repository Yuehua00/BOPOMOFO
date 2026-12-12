/* =========================================================
   BOPOMOFO · Google sign-in for the whole site (main page + 注音打卡框)
   - A welcome card opens right away on arrival; "Just browse" skips it for this visit.
   - Returning visitors are signed in again quietly (Google One Tap, auto select).
   - Other scripts use window.BPMF_AUTH: .token (Google ID token), .profile, .me (stable id),
     .onChange(cb), .call(body) → backend JSON, .open() shows the card, .signOut().
   Only works on the published GitHub site (the OAuth client allows that origin only).
   ========================================================= */
(() => {
  const CLIENT_ID = '922169322006-uhej5t6vovt969stim9el2c04vuccr61.apps.googleusercontent.com';
  const API = 'https://script.google.com/macros/s/AKfycbyxFMcy2VOhVyUJMKKTDwDI35KOkgv8HaMZOwGUlYwAyfMobPR1rPKwUmHGwYi83jyP/exec';
  const TOKEN = 'bpmf-0c3148e87881a000';
  const ON = /(^|\.)github\.io$/.test(location.hostname);
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
  const en = () => document.documentElement.classList.contains('en');
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  const A = window.BPMF_AUTH = {
    on: ON, token: null, profile: null, me: null, _l: [],
    onChange(cb) { this._l.push(cb); try { cb(this); } catch (e) {} },
    _emit() { this._l.forEach(cb => { try { cb(this); } catch (e) {} }); paintChip(); },
    call(body) {
      return fetch(API, {method: 'POST', headers: {'Content-Type': 'text/plain'}, body: JSON.stringify(Object.assign({token: TOKEN, idToken: this.token}, body))})
        .then(r => r.json()).then(j => { if (j && j.error === 'auth') expired(); return j; });
    },
    open() { openCard(); },
    signOut() { this.token = this.profile = this.me = null; ls.set('bpmf-g', null); try { google.accounts.id.disableAutoSelect(); } catch (e) {} this._emit(); }
  };
  if (!ON) return;

  /* ---------- styles (shared by every page) ---------- */
  const css = document.createElement('style');
  css.textContent = `
  .ba-ov{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:1.2rem;background:rgba(57,53,54,.38);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .25s}
  .ba-ov.on{opacity:1}
  .ba-card{position:relative;width:min(380px,100%);background:#fff;border-radius:20px;padding:2rem 1.6rem 1.4rem;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.18);font-family:Lato,"Noto Sans TC",sans-serif;color:#393536;transform:translateY(12px);transition:transform .3s}
  .ba-ov.on .ba-card{transform:none}
  .ba-zy{display:flex;justify-content:center;gap:.35rem;margin-bottom:.9rem}
  .ba-zy i{width:34px;height:34px;border-radius:9px;display:grid;place-items:center;font:700 1.1rem "Noto Sans TC",sans-serif;font-style:normal;color:#fff}
  .ba-card h3{margin:0;font-size:1.3rem;letter-spacing:.02em}
  .ba-card h3 small{display:block;font:400 .8rem Lato,sans-serif;color:#929399;letter-spacing:.04em;margin-top:.2rem}
  .ba-card p{margin:.9rem 0 1.2rem;font-size:.92rem;line-height:1.7}
  .ba-card p span{display:block;font-size:.78rem;color:#929399;line-height:1.5;margin-top:.3rem}
  .ba-list{list-style:none;margin:0 0 1.2rem;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:.4rem;text-align:left;font-size:.8rem}
  .ba-list li{background:#F6F6F7;border-radius:10px;padding:.5rem .6rem;line-height:1.3}
  .ba-list li small{display:block;color:#929399;font-size:.7rem}
  .ba-g{display:flex;justify-content:center;min-height:44px}
  .ba-skip{margin-top:.8rem;border:0;background:none;color:#929399;font:inherit;font-size:.85rem;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
  .ba-x{position:absolute;right:.7rem;top:.7rem;width:32px;height:32px;border:0;border-radius:50%;background:#F2F2F3;color:#393536;font-size:1.1rem;cursor:pointer}
  .ba-chip{display:inline-flex;align-items:center;gap:.35rem;height:32px;padding:0 .7rem;border:1.5px solid rgba(57,53,54,.18);border-radius:99px;background:#fff;color:#393536;font:700 .78rem Lato,"Noto Sans TC",sans-serif;cursor:pointer;white-space:nowrap}
  .ba-chip.in{width:34px;height:34px;padding:0;border-radius:50%;overflow:hidden;justify-content:center;background:#E40077;color:#fff;font-size:.95rem}
  .ba-chip.in img{width:100%;height:100%;object-fit:cover;border-radius:50%;margin:0;display:block}
  .ba-menu{position:fixed;z-index:2147482000;min-width:200px;background:#fff;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.16);padding:.8rem;font:400 .85rem Lato,"Noto Sans TC",sans-serif;color:#393536}
  .ba-menu b{display:block}.ba-menu small{color:#929399}
  .ba-menu button{margin-top:.7rem;width:100%;border:0;border-radius:10px;background:#F2F2F3;padding:.55rem;font:inherit;cursor:pointer}
  @media (max-width:600px){.ba-chip .ba-t{display:none}.ba-chip:not(.in){padding:0 .5rem}}`;
  document.head.appendChild(css);

  /* ---------- Google Identity Services ---------- */
  let gisReady = null;
  const loadGis = () => gisReady || (gisReady = new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    s.onload = () => { google.accounts.id.initialize({client_id: CLIENT_ID, callback: signedIn, auto_select: true, cancel_on_tap_outside: true, use_fedcm_for_prompt: true}); res(); };
    s.onerror = rej; document.head.appendChild(s);
  }));
  const jwt = t => { try { const b = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(decodeURIComponent(escape(atob(b)))); } catch (e) { return null; } };

  function signedIn(resp) {
    A.token = resp.credential; A.profile = jwt(A.token); ls.set('bpmf-g', '1');
    closeCard();
    A.call({type: 'hello'}).then(j => { if (j && j.ok) { A.me = j.me; A._emit(); } }).catch(() => A._emit());
    A._emit();
  }
  // ID tokens last an hour: when the backend says it has expired, ask Google again quietly
  function expired() {
    A.token = null; A._emit();
    loadGis().then(() => { try { google.accounts.id.prompt(); } catch (e) {} });
  }

  /* ---------- welcome card ---------- */
  let ov = null;
  function openCard() {
    if (ov || A.token) return;
    ov = document.createElement('div'); ov.className = 'ba-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '登入 Sign in');
    ov.innerHTML = `<div class="ba-card">
      <button class="ba-x" type="button" aria-label="關閉 Close">×</button>
      <div class="ba-zy" aria-hidden="true"><i style="background:#E40077">ㄅ</i><i style="background:#009E96">ㄆ</i><i style="background:#BF9D5B">ㄇ</i><i style="background:#929399">ㄈ</i></div>
      <h3>歡迎來到 BOPOMOFO<small>Welcome to BOPOMOFO</small></h3>
      <p>用 Google 登入，你在這裡留下的足跡都會幫你記下來，任何裝置都能盡情體驗。<span>Sign in with Google and every trace you leave here is kept for you — enjoy it on any device.</span></p>
      <ul class="ba-list">
        <li>注音練習簿<small>Practice pages</small></li><li>我的印花收藏<small>Saved patterns</small></li>
        <li>作品牆上的作品<small>Wall posts</small></li><li>打卡照與回饋<small>Photos & feedback</small></li>
      </ul>
      <div class="ba-g" id="baG"></div>
      <button class="ba-skip" type="button">先逛逛 · Just browse</button>
    </div>`;
    document.body.appendChild(ov); requestAnimationFrame(() => ov && ov.classList.add('on'));
    const skip = () => { try { sessionStorage.setItem('bpmf-skip', '1'); } catch (e) {} closeCard(); };
    ov.querySelector('.ba-skip').onclick = skip; ov.querySelector('.ba-x').onclick = skip;
    ov.addEventListener('click', e => { if (e.target === ov) skip(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { skip(); document.removeEventListener('keydown', k); } });
    loadGis().then(() => { const g = ov && ov.querySelector('#baG'); if (g) google.accounts.id.renderButton(g, {theme: 'filled_black', size: 'large', shape: 'pill', text: 'signin_with', width: 260, locale: en() ? 'en' : 'zh-TW'}); })
      .catch(() => { const g = ov && ov.querySelector('#baG'); if (g) g.innerHTML = '<p style="margin:0;color:#929399;font-size:.8rem">暫時無法連到 Google，請稍後再試 · Google sign-in is unavailable right now</p>'; });
  }
  function closeCard() { if (!ov) return; const o = ov; ov = null; o.classList.remove('on'); setTimeout(() => o.remove(), 250); }

  /* ---------- account chip (put <span id="acctSlot"></span> where it should appear) ---------- */
  let menu = null;
  function paintChip() {
    const slot = document.getElementById('acctSlot'); if (!slot) return;
    const p = A.token && A.profile;
    slot.innerHTML = p
      ? `<button class="ba-chip in" type="button" aria-label="我的帳號 My account" title="${esc(p.name || '')}">${p.picture ? `<img src="${esc(p.picture)}" alt="" referrerpolicy="no-referrer">` : esc((p.given_name || p.name || '?').slice(0, 1))}</button>`
      : `<button class="ba-chip" type="button">登入<span class="ba-t">&nbsp;Sign in</span></button>`;
    slot.firstChild.onclick = e => {
      e.stopPropagation();
      if (!A.token) return openCard();
      if (menu) { menu.remove(); menu = null; return; }
      const r = slot.getBoundingClientRect();
      menu = document.createElement('div'); menu.className = 'ba-menu';
      menu.style.top = (r.bottom + 8) + 'px'; menu.style.right = Math.max(8, innerWidth - r.right) + 'px';
      menu.innerHTML = `<b>${esc(p.name || '')}</b><small>${esc(p.email || '')}</small><button type="button">登出 · Sign out</button>`;
      menu.querySelector('button').onclick = () => { A.signOut(); menu.remove(); menu = null; };
      document.body.appendChild(menu);
      setTimeout(() => document.addEventListener('click', function c(ev) { if (menu && !menu.contains(ev.target)) { menu.remove(); menu = null; } document.removeEventListener('click', c); }), 0);
    };
  }

  /* ---------- start ---------- */
  // the welcome card opens right away on every visit until the visitor signs in; "Just browse" hides it for this visit only.
  // A returning visitor is also signed in quietly in the background, which closes the card by itself.
  const start = () => {
    paintChip(); ls.set('bpmf-skip', null);   // an older version remembered "Just browse" for a whole day
    let skipped = false; try { skipped = !!sessionStorage.getItem('bpmf-skip'); } catch (e) {}
    if (!skipped) openCard();
    loadGis().then(() => { if (ls.get('bpmf-g')) { try { google.accounts.id.prompt(); } catch (e) {} } }).catch(() => {});
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
