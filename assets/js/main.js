(() => {
  const PHONE = '905522827508';
  const waLink = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

  /* ---------- Üst menü ---------- */
  const header = document.querySelector('[data-header]');
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  const setNav = (open) => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    nav.classList.toggle('is-open', open);
    header?.classList.toggle('menu-open', open);
  };
  toggle?.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
  nav?.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });

  /* ---------- Telefonda sabit randevu butonu ----------
     Sayfadaki WhatsApp butonları gerçekten görünürken gizlenir, değilken görünür.
     Üst menünün altına giren buton görünür sayılmaz. */
  const sticky = document.querySelector('[data-sticky]');
  const ctaAreas = document.querySelectorAll('[data-hero-cta] a[href*="wa.me"], [data-result-link], .contact-actions a[href*="wa.me"]');
  if (sticky && 'IntersectionObserver' in window && ctaAreas.length) {
    const visible = new Set();
    const ctaObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.5) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      sticky.classList.toggle('is-visible', visible.size === 0);
    }, { rootMargin: '-64px 0px 0px 0px', threshold: [0, 0.5] });
    ctaAreas.forEach((el) => ctaObserver.observe(el));
  } else {
    sticky?.classList.add('is-visible');
  }

  /* ---------- "Seni en çok ne zorluyor?" yönlendiricisi ---------- */
  const finder = document.querySelector('[data-finder]');
  if (finder) {
    const options = [
      { label: 'Tükenmişlik', text: 'Hiçbir şey yapmak istemediğin bu hâlin ardında neler olduğunu birlikte anlar, sorumluluklarının yükünü hafifletmenin ve kendine yeniden alan açmanın yollarını ararız.', msg: 'tükenmişlik konusunda görüşmek istiyorum.' },
      { label: 'İlişkilerim', text: 'İlişkilerinde tekrar eden döngüyü birlikte fark eder, onu değiştirmenin yollarını ararız.', msg: 'ilişkilerimle ilgili görüşmek istiyorum.' },
      { label: 'Kaygı ya da panik', text: 'Zihnindeki alarmın neden bu kadar sık çaldığını birlikte anlar, endişeyle baş etmeyi adım adım öğreniriz.', msg: 'kaygı konusunda görüşmek istiyorum.' },
      { label: 'Mutsuzluk, isteksizlik', text: 'Küçük ve ulaşılabilir adımlarla ilerler, enerjini ve keyif aldığın alanları yavaş yavaş geri kazanmayı hedefleriz.', msg: 'mutsuzluk ve isteksizlik konusunda görüşmek istiyorum.' },
      { label: 'Özgüven', text: 'Kendine bakışını şekillendiren düşünceleri ve eski alışkanlıkları birlikte ele alırız.', msg: 'özgüven konusunda görüşmek istiyorum.' },
      { label: 'Başka bir konu', text: 'Hangi konu olursa olsun, ilk görüşmede seni dinleyerek başlar, nasıl ilerleyeceğimizi birlikte planlarız.', msg: 'randevu almak istiyorum.' },
    ];

    const row = finder.querySelector('[data-topics]');
    const result = finder.querySelector('[data-result]');
    const title = finder.querySelector('[data-result-title]');
    const text = finder.querySelector('[data-result-text]');
    const link = finder.querySelector('[data-result-link]');

    options.forEach((opt) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice';
      b.textContent = opt.label;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        [...row.children].forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
        title.textContent = opt.label;
        text.textContent = opt.text;
        link.href = waLink(`Merhaba Eray Bey, ${opt.msg}`);
        result.hidden = false;
        if (window.matchMedia('(max-width: 699px)').matches) {
          result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
      row.appendChild(b);
    });
  }

  /* ---------- Kaydırınca beliren öğeler ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    reveals.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      const i = siblings.indexOf(el);
      if (i > 0) el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`;
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Yıl ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
