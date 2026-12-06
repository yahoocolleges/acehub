(() => {
  const html = document.documentElement;
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const langButton = document.getElementById('language-toggle');
  const search = document.getElementById('resource-search');
  const cards = [...document.querySelectorAll('.resource-card')];
  const count = document.getElementById('result-count');
  const empty = document.getElementById('empty-state');

  document.getElementById('year').textContent = new Date().getFullYear();

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));

  const setLanguage = (lang) => {
    const isFa = lang === 'fa';
    html.lang = isFa ? 'fa' : 'en';
    html.dir = isFa ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en][data-fa]').forEach(el => {
      el.innerHTML = isFa ? el.dataset.fa : el.dataset.en;
    });
    if (search) search.placeholder = isFa ? search.dataset.placeholderFa : search.dataset.placeholderEn;
    if (langButton) langButton.textContent = isFa ? 'EN' : 'فا';
    document.title = isFa ? 'ACEHUB — مرکز اسناد آکادمیک و حرفه‌ای' : 'ACEHUB — Academic & Career Excellence Hub';
    try { localStorage.setItem('acehub-language', lang); } catch (_) {}
  };
  langButton?.addEventListener('click', () => setLanguage(html.lang === 'fa' ? 'en' : 'fa'));
  try { setLanguage(localStorage.getItem('acehub-language') || 'en'); } catch (_) { setLanguage('en'); }

  search?.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const match = card.textContent.toLowerCase().includes(query);
      card.hidden = !match;
      if (match) visible++;
    });
    count.textContent = `${String(visible).padStart(2, '0')} RESOURCES`;
    empty.hidden = visible !== 0;
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search?.focus();
    }
  });
})();