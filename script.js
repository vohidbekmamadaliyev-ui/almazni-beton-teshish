document.addEventListener('DOMContentLoaded', () => {
  const translations = {
    uz: {
      heroLabel: 'Samarqand bo‘ylab professional xizmat',
      heroTitle: 'Beton teshish, devor kesish va olmosli burg‘ulash',
      heroLead: '<strong>Samarqand shahri va viloyati bo‘ylab</strong> beton, temir-beton, monolit, poydevor va devorlarda quvur, ventilyatsiya, konditsioner hamda kabellar uchun aniq o‘lchamdagi teshiklar. Ishni <strong>Vohidbek</strong> — zamonaviy uskuna bilan tez, toza va aniq bajaradi.',
      serviceDrilling: 'Beton teshish',
      serviceDrillingDesc: 'Beton, temir-beton, monolit va fundamentlarda kabel, quvur, ventilyatsiya va konditsioner uchun aniq teshiklar.',
      serviceWall: 'Devor kesish',
      serviceWallDesc: 'G‘isht, beton va temir-beton devorlarda eshik, darcha, texnik o‘tish hamda yangi teshiklar uchun silliq kesish.',
      serviceDiamond: 'Olmosli burg‘ulash',
      serviceDiamondDesc: 'Olmosli koronka yordamida vertikal va gorizontal yo‘nalishda katta diametrli, ta’minot va kommunal teshiklar.',
      cleanWork: 'Toza va changsiz ish',
      preciseCut: 'Aniq va vibratsiyasiz kesim',
      largeDiameter: 'Yirik diametr va aniq qo‘ymalar',
      orderLink: 'Buyurtma berish →',
      reviewsEyebrow: 'Mijozlar fikri',
      reviewsTitle: 'Ish sifati mijozlarimiz tomonidan tasdiqlangan',
      reviewOne: '“Tez kelib, konditsioner uchun teshikni toza va aniq ochib berdi. Beton yoriqmadi, xonani changsiz qoldirdi.”',
      reviewOneName: 'Aziz, Samarqand',
      reviewTwo: '“Obyekt uchun bir nechta teshik ochish kerak edi. Narx oldindan kelishildi, ishlar belgilangan vaqtda tugadi.”',
      reviewTwoName: 'Sherzod, Jomboy',
      reviewThree: '“Devor kesish ishi juda professional bajarildi. Xizmatdan to‘liq mamnunman, yaqinlarga tavsiya qilaman.”',
      reviewThreeName: 'Dilshod, Kattaqo‘rg‘on'
    },
    ru: {
      heroLabel: 'Профессиональная услуга по Самарканду',
      heroTitle: 'Алмазное бурение бетона, резка стен',
      heroLead: '<strong>По городу и области Самарканд</strong> выполняем точные отверстия в бетоне, железобетоне, монолитных конструкциях и фундаментах для труб, вентиляции, кондиционеров и кабелей. Работы выполняет <strong>Вохидбек</strong> современным оборудованием — быстро, чисто и точно.',
      serviceDrilling: 'Технологические отверстия в бетоне',
      serviceDrillingDesc: 'Точные отверстия в бетоне, железобетоне, монолитах и фундаментах для кабеля, труб, вентиляции и кондиционера.',
      serviceWall: 'Резка стен',
      serviceWallDesc: 'Аккуратная резка кирпичных, бетонных и железобетонных стен для дверей, окон и технических проходов.',
      serviceDiamond: 'Алмазное бурение',
      serviceDiamondDesc: 'Алмазные коронки для вертикального и горизонтального бурения отверстий большого диаметра.',
      cleanWork: 'Чистая работа без пыли',
      preciseCut: 'Точный рез без вибрации',
      largeDiameter: 'Большие диаметры и точные проходы',
      orderLink: 'Заказать →',
      reviewsEyebrow: 'Отзывы клиентов',
      reviewsTitle: 'Качество подтверждают наши клиенты',
      reviewOne: '«Быстро приехали и аккуратно сделали отверстие для кондиционера. Без трещин и лишней пыли.»',
      reviewOneName: 'Азиз, Самарканд',
      reviewTwo: '«Нужно было сделать несколько отверстий на объекте. Цена была согласована заранее, все сделали в срок.»',
      reviewTwoName: 'Шерзод, Джомбой',
      reviewThree: '«Резка стены выполнена профессионально. Очень доволен и могу рекомендовать знакомым.»',
      reviewThreeName: 'Дильшод, Каттакурган'
    }
  };

  const languageToggle = document.getElementById('language-toggle');
  let currentLanguage = localStorage.getItem('site-language') === 'ru' ? 'ru' : 'uz';

  const setLanguage = (language) => {
    currentLanguage = language;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (!translations[language][key]) return;
      if (element.classList.contains('hero-lead')) {
        element.innerHTML = translations[language][key];
      } else {
        element.textContent = translations[language][key];
      }
    });
    if (languageToggle) {
      languageToggle.textContent = language === 'uz' ? 'РУ' : 'UZ';
      languageToggle.setAttribute('aria-label', language === 'uz' ? 'Rus tiliga o‘tish' : 'O‘zbek tiliga o‘tish');
    }
    document.title = language === 'ru'
      ? 'Алмазное бурение бетона и резка стен в Самарканде | Вохидбек'
      : 'Samarqandda beton teshish, devor kesish va olmosli burg‘ulash | Vohidbek';
    localStorage.setItem('site-language', language);
  };

  if (languageToggle) {
    languageToggle.addEventListener('click', () => setLanguage(currentLanguage === 'uz' ? 'ru' : 'uz'));
  }
  setLanguage(currentLanguage);

  // Sticky header shadow on scroll
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile navigation menu
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  const hamburgerIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  const closeIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !navLinks) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Menyuni yopish' : 'Menyuni ochish');
    menuToggle.innerHTML = isOpen ? closeIcon : hamburgerIcon;
    navLinks.classList.toggle('is-open', isOpen);
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // Interactive request message builder
  const form = document.getElementById('request-form');
  const preview = document.getElementById('message-preview');
  const copyBtn = document.getElementById('copy-message-btn');
  const igSendBtn = document.getElementById('ig-send-btn');
  const feedback = document.getElementById('copy-feedback');

  const fieldService = document.getElementById('field-service');
  const fieldMaterial = document.getElementById('field-material');
  const fieldDiameter = document.getElementById('field-diameter');
  const fieldCount = document.getElementById('field-count');
  const fieldLocation = document.getElementById('field-location');
  const fieldNote = document.getElementById('field-note');

  const buildMessage = () => {
    const service = fieldService.value;
    const material = fieldMaterial.value;
    const diameter = fieldDiameter.value;
    const count = Math.max(1, parseInt(fieldCount.value || '1', 10));
    const location = fieldLocation.value.trim();
    const note = fieldNote.value.trim();

    const lines = [
      'Assalomu alaykum, Vohidbek!',
      'Almazni bur bilan beton teshish bo‘yicha ma’lumot olmoqchi edim:',
      '',
      `• Ish turi: ${service}`,
      `• Material: ${material}`,
      `• Taxminiy diametr: ${diameter}`,
      `• Teshiklar soni: ${count} dona`,
    ];

    if (location) lines.push(`• Hudud/manzil: ${location}`);
    if (note) lines.push(`• Izoh: ${note}`);

    lines.push('', 'Narxi va qachon kela olishingizni ayta olasizmi?');
    return lines.join('\n');
  };

  const tgSendBtn = document.getElementById('tg-send-btn');

  const updatePreview = () => {
    const msg = buildMessage();
    if (preview) {
      preview.textContent = msg;
    }
    if (tgSendBtn) {
      tgSendBtn.href = `https://t.me/Vohidbekmamadaliyev?text=${encodeURIComponent(msg)}`;
    }
  };

  const copyMessage = async () => {
    const text = buildMessage();
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.left = '-9999px';
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(helper);
      return ok;
    }
  };

  let feedbackTimer;
  const showFeedback = (text) => {
    if (!feedback) return;
    clearTimeout(feedbackTimer);
    feedback.textContent = text;
    feedbackTimer = setTimeout(() => {
      feedback.textContent = '';
    }, 3500);
  };

  if (form) {
    [fieldService, fieldMaterial, fieldDiameter, fieldCount, fieldLocation, fieldNote].forEach((el) => {
      el.addEventListener('input', updatePreview);
      el.addEventListener('change', updatePreview);
    });
    updatePreview();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const ok = await copyMessage();
      showFeedback(ok ? 'Matn nusxalandi! Endi uni Instagram yoki SMSga yuborishingiz mumkin.' : 'Nusxalab bo‘lmadi, matnni qo‘lda belgilang.');
    });
  }

  if (igSendBtn) {
    igSendBtn.addEventListener('click', async () => {
      const ok = await copyMessage();
      if (ok) {
        showFeedback('Matn nusxalandi — Instagram ochilmoqda, xabarga joylab yuboring.');
      }
    });
  }

  // Subtle scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Gallery lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.gallery-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = btn.dataset.full || '';
      lightboxImg.alt = btn.dataset.caption || '';
      lightboxCaption.textContent = btn.dataset.caption || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // Dynamic footer year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
