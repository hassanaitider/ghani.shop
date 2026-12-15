/* Meta Pixel loader. The pixel ID is a setting (Admin → Dashboard → Settings → Meta Pixel ID), read from /api/pixel on every page view.
   window.trackPixel(event, params) is safe to call at any time: events fired before the pixel has loaded are queued. */
(function () {
  'use strict';
  const queue = [];
  let ready = false;

  /* ---- Meta browser identifiers: _fbp / _fbc ----
     _fbp is written by the pixel itself. _fbc normally is too, but when it is missing and the landing URL carries ?fbclid=… we build it
     (fb.1.<timestamp ms>.<fbclid>) and keep it in a cookie (90 days) and in sessionStorage, so later pages of the visit still have it. */
  function getCookie(name) {
    const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function store(key) { try { return window.sessionStorage.getItem(key) || ''; } catch (e) { return ''; } }
  function keep(key, v) { try { window.sessionStorage.setItem(key, v); } catch (e) { /* private mode: cookie only */ } }
  function ensureFbc() {
    let fbc = getCookie('_fbc') || store('fbc');
    if (!fbc) {
      const fbclid = new URLSearchParams(window.location.search).get('fbclid');
      if (fbclid && /^[\w.-]{4,500}$/.test(fbclid)) fbc = 'fb.1.' + Date.now() + '.' + fbclid;
    }
    if (fbc) {
      keep('fbc', fbc);
      if (!getCookie('_fbc')) document.cookie = '_fbc=' + encodeURIComponent(fbc) + '; max-age=7776000; path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    }
    return fbc;
  }
  ensureFbc(); // before the pixel starts, so it reuses this value
  /* { fbp, fbc } as plain strings (not hashed). Available for a server-side Conversions API call. */
  window.fbIdentifiers = function () {
    const fbp = getCookie('_fbp') || store('fbp');
    if (fbp) keep('fbp', fbp);
    return { fbp: fbp, fbc: ensureFbc() };
  };
  /* one unique id per conversion, shared by the browser event and (if it is ever built) the server event, so Meta de-duplicates them */
  window.newEventId = function (prefix) {
    const rnd = window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
    return (prefix || 'evt') + '_' + rnd;
  };
  window.trackPixel = function (name, params, eventId) {
    if (!window.fbq || !ready) { queue.push([name, params, eventId]); return; }
    window.fbq('track', name, params || {}, eventId ? { eventID: eventId } : undefined);
  };

  function boot(id) {
    if (!/^\d{8,20}$/.test(id)) { queue.length = 0; return; }
    /* standard Meta Pixel bootstrap */
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = true; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', id);
    window.fbq('track', 'PageView');
    ready = true;
    queue.splice(0).forEach(function (q) { window.trackPixel(q[0], q[1], q[2]); });
  }

  fetch('/api/pixel', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (d) { boot(String((d && d.id) || '')); })
    .catch(function () { queue.length = 0; });
})();
