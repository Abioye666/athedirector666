/**
 * Shared editorial gallery & full-scale lightbox controller.
 * Mounts automatically on any `[data-editorial-gallery]` root element.
 * Desktop (>= 768px): horizontal carousel with arrows + on-demand lightbox hydration.
 * Mobile (< 768px): vertical stack without arrows; tapping any image opens lightbox at that index.
 */
(() => {
  'use strict';

  const mobileStackQuery = window.matchMedia('(max-width: 767px)');

  const initGallery = (root: HTMLElement) => {
    const article = root.querySelector<HTMLElement>('.mina-container');
    const artwork = root.querySelector<HTMLElement>('[data-gallery-artwork]');
    const track = root.querySelector<HTMLElement>('[data-gallery-track]');
    const prevBtn = root.querySelector<HTMLButtonElement>('[data-gallery-prev]');
    const nextBtn = root.querySelector<HTMLButtonElement>('[data-gallery-next]');

    const lightbox = root.querySelector<HTMLElement>('[data-gallery-lightbox]');
    const lbViewport = root.querySelector<HTMLElement>('[data-gallery-lb-viewport]');
    const lbTrack = root.querySelector<HTMLElement>('[data-gallery-lb-track]');
    const lbPrevBtn = root.querySelector<HTMLButtonElement>('[data-gallery-lb-prev]');
    const lbNextBtn = root.querySelector<HTMLButtonElement>('[data-gallery-lb-next]');
    const lbCloseBtn = root.querySelector<HTMLButtonElement>('[data-gallery-lb-close]');

    if (!artwork || !track || !lightbox || !lbViewport || !lbTrack) {
      return;
    }

    const totalSlides = track.children.length;
    if (totalSlides === 0) return;

    let currentIndex = 0;
    let isLightboxOpen = false;
    const transitionCurve = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
    const isMobileStack = () => mobileStackQuery.matches;

    const hydrateImage = (img: Element | null | undefined) => {
      if (!(img instanceof HTMLImageElement)) return;
      if (img.dataset.lbSrc && !img.getAttribute('src')) {
        img.src = img.dataset.lbSrc;
      }
      if (img.dataset.lbSrcset && !img.getAttribute('srcset')) {
        img.srcset = img.dataset.lbSrcset;
      }
      if (img.loading === 'lazy') {
        img.loading = 'eager';
      }
    };

    const warmTrackImages = (targetTrack: HTMLElement, centerIdx: number) => {
      const indices = [
        centerIdx,
        (centerIdx + 1) % totalSlides,
        (centerIdx - 1 + totalSlides) % totalSlides,
        (centerIdx + 2) % totalSlides,
      ];
      for (const idx of indices) {
        hydrateImage(targetTrack.children[idx]?.querySelector('img'));
      }
    };

    const warmVisibleImages = (idx: number) => {
      warmTrackImages(track, idx);
      if (isLightboxOpen) {
        warmTrackImages(lbTrack, idx);
      }
    };

    const setInteracting = (el: HTMLElement, active: boolean) => {
      el.classList.toggle('is-interacting', active);
    };

    track.addEventListener('transitionend', () => setInteracting(track, false));
    lbTrack.addEventListener('transitionend', () => setInteracting(lbTrack, false));

    const goTo = (index: number, animate = true) => {
      currentIndex = ((index % totalSlides) + totalSlides) % totalSlides;
      warmVisibleImages(currentIndex);
      const trans = animate ? transitionCurve : 'none';

      if (!isMobileStack()) {
        setInteracting(track, animate);
        track.style.transition = trans;
        track.style.transform = `translate3d(${-currentIndex * 100}%, 0, 0)`;
      } else {
        setInteracting(track, false);
        track.style.transition = '';
        track.style.transform = '';
      }

      if (isLightboxOpen) {
        setInteracting(lbTrack, animate);
      }
      lbTrack.style.transition = trans;
      lbTrack.style.transform = `translate3d(${-currentIndex * 100}%, 0, 0)`;
    };

    const next = () => goTo(currentIndex + 1, true);
    const prev = () => goTo(currentIndex - 1, true);

    const openLightbox = (startIndex?: number) => {
      if (typeof startIndex === 'number' && !Number.isNaN(startIndex)) {
        currentIndex = ((startIndex % totalSlides) + totalSlides) % totalSlides;
      }
      isLightboxOpen = true;
      goTo(currentIndex, false);
      lightbox.setAttribute('aria-hidden', 'false');
      lightbox.classList.add('is-open');
      document.body.classList.add('is-lightbox-open');
      if (article) article.inert = true;
      lbCloseBtn?.focus({ preventScroll: true });
    };

    const closeLightbox = () => {
      if (!isLightboxOpen) return;
      isLightboxOpen = false;
      lightbox.setAttribute('aria-hidden', 'true');
      lightbox.classList.remove('is-open');
      document.body.classList.remove('is-lightbox-open');
      if (article) article.inert = false;
      if (!isMobileStack()) {
        artwork.focus({ preventScroll: true });
      }
    };

    prevBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      prev();
    });
    nextBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      next();
    });
    lbPrevBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      prev();
    });
    lbNextBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      next();
    });
    lbCloseBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightbox();
    });

    Array.from(track.children).forEach((slide, slideIdx) => {
      slide.addEventListener('click', () => {
        if (isMobileStack()) {
          openLightbox(slideIdx);
        }
      });
    });

    const attachSwipe = (
      surface: HTMLElement,
      targetTrack: HTMLElement,
      onTap: (e: PointerEvent) => void,
      skipOnMobileStack = false
    ) => {
      let pointerId: number | null = null;
      let startX = 0;
      let startY = 0;
      let deltaX = 0;
      let isDragging = false;
      let isVerticalScroll = false;

      surface.addEventListener('pointerdown', (e) => {
        if (skipOnMobileStack && isMobileStack()) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        pointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        deltaX = 0;
        isDragging = false;
        isVerticalScroll = false;
        setInteracting(targetTrack, true);
        targetTrack.style.transition = 'none';
        warmVisibleImages(currentIndex);
      });

      surface.addEventListener('pointermove', (e) => {
        if (pointerId === null || e.pointerId !== pointerId || isVerticalScroll) {
          return;
        }
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!isDragging) {
          if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
            isVerticalScroll = true;
            return;
          }
          if (Math.abs(dx) > 8) {
            isDragging = true;
            try {
              surface.setPointerCapture(e.pointerId);
            } catch {
              // Ignore pointer capture errors
            }
          }
        }

        if (isDragging) {
          deltaX = dx;
          const width = surface.clientWidth || 1;
          const pct = (deltaX / width) * 100;
          targetTrack.style.transform = `translate3d(calc(${-currentIndex * 100}% + ${pct}%), 0, 0)`;
        }
      });

      const finish = (e: PointerEvent, cancelled = false) => {
        if (pointerId === null || e.pointerId !== pointerId) return;
        pointerId = null;

        if (isDragging && !cancelled) {
          const width = surface.clientWidth || 1;
          const threshold = Math.min(72, width * 0.12);
          if (deltaX <= -threshold) {
            next();
          } else if (deltaX >= threshold) {
            prev();
          } else {
            goTo(currentIndex, true);
          }
        } else {
          goTo(currentIndex, true);
          if (!cancelled && !isVerticalScroll && Math.abs(deltaX) < 8) {
            onTap(e);
          }
        }

        isDragging = false;
        isVerticalScroll = false;
      };

      surface.addEventListener('pointerup', (e) => finish(e, false));
      surface.addEventListener('pointercancel', (e) => finish(e, true));
    };

    attachSwipe(artwork, track, () => openLightbox(currentIndex), true);
    attachSwipe(lbViewport, lbTrack, (e) => {
      const target = e.target;
      if (target instanceof Element && !target.closest('.mina-lightbox__img')) {
        closeLightbox();
      }
    });

    artwork.addEventListener('keydown', (e) => {
      if (isMobileStack()) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(currentIndex);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      }
    });

    mobileStackQuery.addEventListener('change', () => {
      goTo(currentIndex, false);
    });
  };

  document
    .querySelectorAll<HTMLElement>('[data-editorial-gallery]')
    .forEach(initGallery);
})();
