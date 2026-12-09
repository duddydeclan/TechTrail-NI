(function () {
  var cfg = window.TT || {};
  function isPh(v) { return !v || /^[\u00A3]?\[/.test(v) || v.indexOf('[') !== -1; }
  function fill(root) {
    (root || document).querySelectorAll('[data-cfg]').forEach(function (el) {
      var k = el.getAttribute('data-cfg'), v = cfg[k];
      if (v) { el.textContent = v; }
      el.classList.toggle('ph', isPh(el.textContent));
    });
    (root || document).querySelectorAll('[data-mailto]').forEach(function (el) {
      var e = cfg.email;
      if (e && !isPh(e)) { el.href = 'mailto:' + e; } else { el.setAttribute('href', el.getAttribute('data-fallback') || '#'); }
    });
    (root || document).querySelectorAll('[data-subscribe]').forEach(function (el) {
      if (cfg.subscribeUrl) { el.href = cfg.subscribeUrl; el.target = '_blank'; el.rel = 'noopener'; }
      else { el.setAttribute('href', el.getAttribute('data-fallback') || '#'); }
    });
  }
  window.TTfill = fill;
  var t = document.querySelector('.menu-toggle'), n = document.querySelector('.nav');
  if (t && n) {
    t.addEventListener('click', function () { var o = n.classList.toggle('open'); t.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    n.addEventListener('click', function (e) { if (e.target.tagName === 'A') { n.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); } });
  }
  if (document.readyState !== 'loading') fill(); else document.addEventListener('DOMContentLoaded', function () { fill(); });
})();
// Lets the site install as an app and open offline
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}
