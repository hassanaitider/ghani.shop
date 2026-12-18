/* start the config request before the other scripts load (the page stays hidden until it arrives) */
(function () {
  try {
    var P = location.pathname.split('/').filter(Boolean);
    if (P.length < 2) return;
    window.__cfg = fetch('/api/config?country=' + encodeURIComponent(P[0].toLowerCase()) + '&product=' + encodeURIComponent(P[1]), { cache: 'no-store' });
  } catch (e) { window.__cfg = null; }
})();
