/**
 * Shared client runtime: clickjacking guard, bilingual controller,
 * safe navigation whitelist, same-origin prefetch, and scoped artwork protection.
 */
(() => {
  'use strict';

  // 1. Frame-Busting Defense (defense-in-depth alongside X-Frame-Options & CSP frame-ancestors)
  if (window.top && window.top !== window.self) {
    try {
      window.top.location.replace(window.self.location.href);
    } catch {
      document.documentElement.style.display = 'none';
      return;
    }
  }

  // 2. Bilingual Translation Controller (PT / EN)
  type SiteLang = 'pt' | 'en';

  const getLang = (): SiteLang =>
    document.documentElement.dataset.lang === 'en' ? 'en' : 'pt';

  const applyLanguage = (lang: SiteLang, emitEvent = true) => {
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';

    try {
      localStorage.setItem('site-lang', lang);
    } catch {
      // Ignore storage errors in restricted/private mode
    }

    document
      .querySelectorAll<HTMLButtonElement>('[data-lang-btn]')
      .forEach((btn) => {
        const isActive = btn.dataset.langBtn === lang;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

    document
      .querySelectorAll<HTMLElement>('[data-i18n-pt][data-i18n-en]')
      .forEach((el) => {
        const nextText = lang === 'en' ? el.dataset.i18nEn : el.dataset.i18nPt;
        if (typeof nextText === 'string') {
          el.textContent = nextText;
        }
      });

    document
      .querySelectorAll<HTMLElement>('[data-i18n-aria-pt][data-i18n-aria-en]')
      .forEach((el) => {
        const nextAria =
          lang === 'en' ? el.dataset.i18nAriaEn : el.dataset.i18nAriaPt;
        if (typeof nextAria === 'string') {
          el.setAttribute('aria-label', nextAria);
        }
      });

    document
      .querySelectorAll<HTMLImageElement>('img[data-i18n-alt-pt][data-i18n-alt-en]')
      .forEach((img) => {
        const nextAlt =
          lang === 'en' ? img.dataset.i18nAltEn : img.dataset.i18nAltPt;
        if (typeof nextAlt === 'string') {
          img.alt = nextAlt;
        }
      });

    if (emitEvent) {
      window.dispatchEvent(
        new CustomEvent('site-lang-change', { detail: { lang } })
      );
    }
  };

  document
    .querySelectorAll<HTMLButtonElement>('[data-lang-btn]')
    .forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang: SiteLang = btn.dataset.langBtn === 'en' ? 'en' : 'pt';
        applyLanguage(lang, true);
      });
    });

  applyLanguage(getLang(), false);

  // 3. Enforce noopener noreferrer on external target="_blank" links
  document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]').forEach((link) => {
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // 4. Scoped Artwork Protection
  const protectMedia = (event: Event) => {
    const target = event.target;
    if (
      target instanceof Element &&
      target.closest(
        'img, video, svg, figure, picture, .protected-media, .mina-gallery, .mina-lightbox'
      )
    ) {
      event.preventDefault();
    }
  };

  document.addEventListener('contextmenu', protectMedia);
  document.addEventListener('dragstart', protectMedia);
  document.addEventListener('selectstart', protectMedia);
  document.addEventListener('copy', protectMedia);
  document.addEventListener('cut', protectMedia);

  let captureTimer: number | undefined;
  const triggerCaptureShield = () => {
    document.documentElement.classList.add('is-capture-blocked');
    window.clearTimeout(captureTimer);
    captureTimer = window.setTimeout(() => {
      document.documentElement.classList.remove('is-capture-blocked');
    }, 1600);
  };

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const ctrlOrMeta = event.ctrlKey || event.metaKey;
    const isBlocked =
      event.key === 'PrintScreen' ||
      event.code === 'PrintScreen' ||
      event.key === 'F12' ||
      (ctrlOrMeta && !event.shiftKey && !event.altKey && (key === 'p' || key === 's' || key === 'u')) ||
      (ctrlOrMeta && event.shiftKey && (key === 'i' || key === 'j' || key === 'c' || key === 's')) ||
      (event.metaKey && event.shiftKey && (key === '3' || key === '4' || key === '5'));

    if (isBlocked) {
      event.preventDefault();
      event.stopPropagation();
      triggerCaptureShield();
    }
  });

  window.addEventListener('keyup', (event) => {
    if (event.key === 'PrintScreen' || event.code === 'PrintScreen') {
      event.preventDefault();
      triggerCaptureShield();
    }
  });

  window.addEventListener('beforeprint', () => {
    document.documentElement.classList.add('is-capture-blocked');
  });

  window.addEventListener('afterprint', () => {
    document.documentElement.classList.remove('is-capture-blocked');
  });

  // 5. Ambient Video Autoplay & Continuous Loop
  document.querySelectorAll<HTMLVideoElement>('video[autoplay]').forEach((video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;

    const ensurePlay = () => {
      if (!video.paused) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Retry once on first user interaction if browser deferred autoplay
          const resumeOnInteract = () => {
            video.muted = true;
            video.play().catch(() => {});
          };
          window.addEventListener('pointerdown', resumeOnInteract, { once: true, passive: true });
          window.addEventListener('keydown', resumeOnInteract, { once: true, passive: true });
        });
      }
    };

    if (video.readyState >= 2) {
      ensurePlay();
    } else {
      video.addEventListener('loadeddata', ensurePlay, { once: true });
      video.addEventListener('canplay', ensurePlay, { once: true });
      ensurePlay();
    }

    video.addEventListener('ended', () => {
      video.currentTime = 0;
      ensurePlay();
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) ensurePlay();
    });
  });

  // 6. In-Progress Project Status Disclosure (Creative Direction — Delirium)
  document
    .querySelectorAll<HTMLElement>('[data-project-disclosure]')
    .forEach((container) => {
      const toggle = container.querySelector<HTMLButtonElement>('[data-project-toggle]');
      const status = container.querySelector<HTMLElement>('[data-project-status]');
      if (!toggle || !status) return;

      toggle.addEventListener('click', () => {
        const isOpen = container.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        status.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      });
    });

  // 7. Safe Navigation Whitelist & Same-Origin Hover Prefetch
  const prefetchedPaths = new Set<string>([window.location.pathname]);

  const isSafeHref = (anchor: HTMLAnchorElement): boolean => {
    const raw = (anchor.getAttribute('href') || '').trim();
    if (!raw) return false;
    if (
      raw.startsWith('#') ||
      raw.startsWith('/') ||
      raw.startsWith('mailto:') ||
      raw.startsWith('tel:')
    ) {
      return true;
    }
    try {
      const parsed = new URL(anchor.href, window.location.origin);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  };

  const prefetchIfEligible = (target: EventTarget | null) => {
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a');
    if (
      !(anchor instanceof HTMLAnchorElement) ||
      anchor.target === '_blank' ||
      anchor.hasAttribute('download')
    ) {
      return;
    }

    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData || conn?.effectiveType === '2g') return;

    try {
      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin || prefetchedPaths.has(url.pathname)) {
        return;
      }
      prefetchedPaths.add(url.pathname);
      fetch(url.pathname, {
        credentials: 'same-origin',
        priority: 'low',
      } as RequestInit).catch(() => {
        prefetchedPaths.delete(url.pathname);
      });
    } catch {
      // Ignore malformed URLs
    }
  };

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a');
    if (anchor instanceof HTMLAnchorElement && !isSafeHref(anchor)) {
      event.preventDefault();
    }
  });

  document.addEventListener(
    'pointerenter',
    (event) => prefetchIfEligible(event.target),
    { capture: true, passive: true }
  );

  document.addEventListener(
    'focusin',
    (event) => prefetchIfEligible(event.target),
    { passive: true }
  );
})();
