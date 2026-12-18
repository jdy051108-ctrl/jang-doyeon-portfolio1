/* ── Works Thumbnails, Project Lightbox & Slide Gallery ── */
(function () {
  'use strict';

  const lightbox = document.getElementById('lightbox');
  const lightboxBody = document.getElementById('lightboxBody');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxRole = document.getElementById('lightboxRole');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxClose = document.getElementById('lightboxClose');
  const slidesDivider = document.getElementById('slidesDivider');
  const slidesCountLabel = document.getElementById('slidesCountLabel');
  const slideGallery = document.getElementById('slideGallery');
  const slideCounter = document.getElementById('slideCounter');

  let totalSlides = 0;

  // Handle missing thumbnail images without inline HTML handlers
  document.querySelectorAll('.work-thumb img').forEach((img) => {
    const markMissing = () => {
      if (img.parentElement) {
        img.parentElement.classList.add('is-missing');
      }
    };

    if (img.complete && img.naturalWidth === 0) {
      markMissing();
    } else {
      img.addEventListener('error', markMissing);
    }
  });

  function updateSlideCounter() {
    if (!slideGallery || !lightboxBody || !slideCounter) return;
    if (slideGallery.hidden || totalSlides === 0) return;

    const cards = slideGallery.querySelectorAll('.slide-card');
    const bodyTop = lightboxBody.getBoundingClientRect().top;
    let activeIdx = 1;

    cards.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top - bodyTop <= lightboxBody.clientHeight * 0.48) {
        activeIdx = idx + 1;
      }
    });

    slideCounter.textContent =
      String(activeIdx).padStart(2, '0') + ' / ' + String(totalSlides).padStart(2, '0');
  }

  function renderSlides(card, pagesCount) {
    const prefix = card.dataset.pagesPrefix || '';
    const ext = card.dataset.pagesExt || '.jpg';
    const title = card.dataset.title || '';
    const totalLabel = String(pagesCount).padStart(2, '0');

    totalSlides = pagesCount;
    slidesDivider.hidden = false;
    slidesCountLabel.textContent = pagesCount + ' PAGES';
    slideGallery.hidden = false;
    slideCounter.hidden = false;
    slideCounter.textContent = '01 / ' + totalLabel;

    slideGallery.innerHTML = '';
    for (let i = 1; i <= pagesCount; i++) {
      const num = String(i).padStart(2, '0');
      const fig = document.createElement('figure');
      fig.className = 'slide-card';

      const img = document.createElement('img');
      img.src = prefix + num + ext;
      img.alt = (title || 'PDF') + ' ' + num + '페이지';
      img.loading = i <= 3 ? 'eager' : 'lazy';

      const bar = document.createElement('figcaption');
      bar.className = 'slide-page-badge';

      const titleSpan = document.createElement('span');
      titleSpan.textContent = title;

      const pageSpan = document.createElement('span');
      pageSpan.textContent = num + ' / ' + totalLabel;

      bar.appendChild(titleSpan);
      bar.appendChild(pageSpan);

      fig.appendChild(img);
      fig.appendChild(bar);
      slideGallery.appendChild(fig);
    }
  }

  function openLightbox(card) {
    if (!lightbox) return;
    const thumb = card.querySelector('.work-thumb');
    if (thumb && thumb.classList.contains('is-missing')) return;

    lightboxMeta.textContent = card.dataset.plate || '';
    lightboxTitle.textContent = card.dataset.title || '';
    lightboxRole.textContent = card.dataset.role || '';
    lightboxDesc.textContent = card.dataset.desc || '';
    lightboxImg.src = card.dataset.img || '';
    lightboxImg.alt = card.dataset.title || '';

    const pagesCount = parseInt(card.dataset.pages || '0', 10);
    if (pagesCount > 0) {
      renderSlides(card, pagesCount);
    } else {
      totalSlides = 0;
      slidesDivider.hidden = true;
      slideGallery.hidden = true;
      slideCounter.hidden = true;
    }

    lightboxBody.scrollTop = 0;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (lightboxBody) {
    lightboxBody.addEventListener('scroll', updateSlideCounter, { passive: true });
  }

  document.querySelectorAll('.work-card').forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
})();
