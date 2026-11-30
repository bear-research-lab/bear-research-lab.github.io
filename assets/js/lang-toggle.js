// EN/KO language toggle. The initial language is applied by an inline
// script in _includes/head.html (to avoid a flash of the wrong language).
(function () {
  function setLang(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('site-lang', lang); } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('lang-toggle');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var cur = document.documentElement.getAttribute('data-lang') === 'ko' ? 'ko' : 'en';
      setLang(cur === 'ko' ? 'en' : 'ko');
    });
  });
})();
