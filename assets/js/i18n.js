// =====================================================================
// English / 中文 language switch
// Any element with data-zh="..." gets its content swapped.
// The English original is kept automatically in data-en.
// The site always opens in English; the choice is not remembered between visits.
// =====================================================================
(function () {
  const TITLES = {
    en: 'Chih-Yang Tsou',
    zh: 'Chih-Yang Tsou',
  };
  const btn = document.querySelector('.lang-toggle');

  function apply(lang) {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    document.querySelectorAll('[data-zh]').forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === 'zh' ? el.dataset.zh : el.dataset.en;
    });
    document.title = TITLES[lang];
    if (btn) btn.textContent = lang === 'zh' ? 'EN' : '中文';
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  let lang = 'en';   // default language on every visit
  try { localStorage.removeItem('site-lang'); } catch (e) { /* clear the old saved choice */ }

  if (btn) btn.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    apply(lang);
  });
})();
