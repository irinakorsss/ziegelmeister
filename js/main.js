/**
 * NordBrick Landing — Main JavaScript
 * Animations, modal, mobile menu, form handling
 */

(function () {
  'use strict';

  /* --- Scroll Animations (Fade Up) --- */
  const fadeElements = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    fadeElements.forEach((el) => observer.observe(el));
  } else {
    fadeElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* --- Header Scroll State --- */
  const header = document.getElementById('header');

  function updateHeader() {
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* --- Mobile Menu --- */
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link, .mobile-menu .btn');

  function closeMobileMenu() {
    burger.classList.remove('is-active');
    burger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openMobileMenu() {
    burger.classList.add('is-active');
    burger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  if (burger) {
    burger.addEventListener('click', () => {
      if (mobileMenu.classList.contains('is-open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* --- Smooth Scroll for Anchor Links --- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* --- Modal --- */
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.querySelector('.modal__subtitle');
  const leadForm = document.getElementById('lead-form');
  const modalSuccess = document.querySelector('.modal__success');
  const modalTriggers = document.querySelectorAll('[data-modal]');

  const modalTitles = {
    calculation: 'Получить расчет стоимости',
    catalog: 'Получить каталог',
    samples: 'Получить бесплатные образцы',
    callback: 'Заказать звонок'
  };

  const modalSubtitles = {
    calculation: 'Оставьте заявку — мы свяжемся с вами в течение 30 минут',
    catalog: 'Оставьте заявку — мы свяжемся с вами в течение 30 минут',
    samples: 'Оставьте заявку — мы свяжемся с вами в течение 30 минут',
    callback: 'Оставьте номер — мы перезвоним вам в течение 30 минут'
  };

  function openModal(type, trigger) {
    if (modalTitle && modalTitles[type]) {
      modalTitle.textContent = modalTitles[type];
    }

    if (modalSubtitle && modalSubtitles[type]) {
      modalSubtitle.textContent = modalSubtitles[type];
    }

    if (leadForm) leadForm.hidden = false;
    if (modalSuccess) modalSuccess.hidden = true;

    const comment = document.getElementById('comment');
    if (comment) {
      const product = trigger && trigger.getAttribute('data-product');
      comment.value = product ? `Заказ: ${product}` : '';
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const firstInput = modal.querySelector('.form__input');
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 300);
    }
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const type = trigger.getAttribute('data-modal') || 'calculation';
      openModal(type, trigger);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  /* --- Phone Mask --- */
  const phoneInput = document.getElementById('phone');

  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');

      if (value.startsWith('8')) {
        value = '7' + value.slice(1);
      }
      if (!value.startsWith('7') && value.length > 0) {
        value = '7' + value;
      }

      let formatted = '';
      if (value.length > 0) formatted = '+7';
      if (value.length > 1) formatted += ' (' + value.slice(1, 4);
      if (value.length > 4) formatted += ') ' + value.slice(4, 7);
      if (value.length > 7) formatted += '-' + value.slice(7, 9);
      if (value.length > 9) formatted += '-' + value.slice(9, 11);

      e.target.value = formatted;
    });
  }

  /* --- Form Submit --- */
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name');
      const phone = document.getElementById('phone');
      let valid = true;

      [name, phone].forEach((input) => {
        if (!input.value.trim()) {
          input.style.borderColor = '#B8453A';
          valid = false;
        } else {
          input.style.borderColor = '';
        }
      });

      if (!valid) return;

      leadForm.hidden = true;
      if (modalSuccess) modalSuccess.hidden = false;

      setTimeout(() => {
        closeModal();
        leadForm.reset();
        leadForm.hidden = false;
        if (modalSuccess) modalSuccess.hidden = true;
      }, 3000);
    });
  }

  /* --- Lazy Load Images (native loading="lazy" fallback enhancement) --- */
  if ('loading' in HTMLImageElement.prototype) {
    /* Native lazy loading supported — no action needed */
  } else {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const lazyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          lazyObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach((img) => lazyObserver.observe(img));
  }

  /* --- FAQ: close others when one opens (optional UX enhancement) --- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      }
    });
  });

  /* --- Projects Gallery Lightbox --- */
  const projectsGalleryOpen = document.getElementById('projects-gallery-open');
  const projectsLightbox = document.getElementById('projects-lightbox');
  const projectsLightboxImage = projectsLightbox?.querySelector('.projects-lightbox__image');
  const projectsLightboxStage = projectsLightbox?.querySelector('.projects-lightbox__stage');
  const projectsLightboxPrev = projectsLightbox?.querySelector('.projects-lightbox__nav--prev');
  const projectsLightboxNext = projectsLightbox?.querySelector('.projects-lightbox__nav--next');

  const projectGalleryImages = [
    'Реализованные проекты Галерея/1.jpg',
    'Реализованные проекты Галерея/2.jpg',
    'Реализованные проекты Галерея/3.jpg',
    'Реализованные проекты Галерея/5.jpg',
    'Реализованные проекты Галерея/6.jpg',
    'Реализованные проекты Галерея/7.jpg',
    'Реализованные проекты Галерея/2020-05-01 14-38-49.jpg',
    'Реализованные проекты Галерея/2020-05-01 14-42-25.jpg',
    'Реализованные проекты Галерея/2689709.jpg',
    'Реализованные проекты Галерея/20200519_181542.jpg',
    'Реализованные проекты Галерея/20200616_172405.jpg',
    'Реализованные проекты Галерея/20200905_163424.jpg',
    'Реализованные проекты Галерея/ES6A2632.jpg',
    'Реализованные проекты Галерея/IMG20260204141834.jpg'
  ];

  let projectGalleryIndex = 0;
  let projectTouchStartX = 0;

  function showProjectGalleryImage(index) {
    if (!projectsLightboxImage || !projectGalleryImages.length) return;

    projectGalleryIndex = (index + projectGalleryImages.length) % projectGalleryImages.length;
    projectsLightboxImage.src = projectGalleryImages[projectGalleryIndex];
  }

  function openProjectsLightbox(startIndex) {
    if (!projectsLightbox) return;

    showProjectGalleryImage(startIndex || 0);
    projectsLightbox.classList.add('is-open');
    projectsLightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectsLightbox() {
    if (!projectsLightbox) return;

    projectsLightbox.classList.remove('is-open');
    projectsLightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (projectsGalleryOpen) {
    projectsGalleryOpen.addEventListener('click', () => openProjectsLightbox(0));
  }

  projectsLightboxPrev?.addEventListener('click', () => {
    showProjectGalleryImage(projectGalleryIndex - 1);
  });

  projectsLightboxNext?.addEventListener('click', () => {
    showProjectGalleryImage(projectGalleryIndex + 1);
  });

  projectsLightbox?.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeProjectsLightbox);
  });

  if (projectsLightboxStage) {
    projectsLightboxStage.addEventListener('touchstart', (e) => {
      projectTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    projectsLightboxStage.addEventListener('touchend', (e) => {
      const diff = projectTouchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) < 50) return;
      showProjectGalleryImage(projectGalleryIndex + (diff > 0 ? 1 : -1));
    }, { passive: true });
  }

  document.addEventListener('keydown', (e) => {
    if (!projectsLightbox?.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      closeProjectsLightbox();
    } else if (e.key === 'ArrowLeft') {
      showProjectGalleryImage(projectGalleryIndex - 1);
    } else if (e.key === 'ArrowRight') {
      showProjectGalleryImage(projectGalleryIndex + 1);
    }
  });

})();
