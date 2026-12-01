(function () {
  'use strict';
  /* Country picker for the unlisted "socket wrench" ad page: only the countries that sell it. */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function flag(code) {
    return String(code).toUpperCase().replace(/./g, function (ch) { return String.fromCodePoint(127397 + ch.charCodeAt(0)); });
  }
  var box = document.getElementById('countries');
  document.getElementById('year').textContent = new Date().getFullYear();
  fetch('/api/socket-wrench', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
    var cur = GS.CURRENCIES;
    box.innerHTML = (d.countries || []).map(function (c) {
      return '<a class="country" href="/' + esc(c.slug) + '/socket-wrench"><span class="country__flag">' + flag(c.code) + '</span>' +
        '<span class="country__name">' + esc(c.fr) + '</span>' +
        '<span class="country__cur">' + esc(c.currency) + (cur[c.currency] ? ' · ' + esc(cur[c.currency].sym) : '') + '</span></a>';
    }).join('');
  }).catch(function () { /* keep what is on screen */ });
})();
