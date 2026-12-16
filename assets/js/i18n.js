// =====================================================================
// English / 中文 language switch
// Any element with data-zh="..." gets its content swapped.
// The English original is kept automatically in data-en.
// The choice is remembered in localStorage.
// =====================================================================
(function () {
  const KEY = 'site-lang';
  const TITLES = {
    en: 'Chih-Yang Tsou | Tectonic Geodesy & Geomorphology',
    zh: '鄒志揚 | 構造測地學與構造地形學',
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
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  let lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'zh' ? 'zh' : 'en'; } catch (e) { /* ignore */ }
  if (lang === 'zh') apply('zh');

  if (btn) btn.addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    apply(lang);
  });
})();
