/* Meta Pixel loader. The pixel ID is a setting (Admin → Dashboard → Settings → Meta Pixel ID), read from /api/pixel on every page view.
   window.trackPixel(event, params) is safe to call at any time: events fired before the pixel has loaded are queued. */
(function () {
  'use strict';
  const queue = [];
  let ready = false;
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
