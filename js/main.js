(function () {
  'use strict';

  var data = window.PORTFOLIO_DATA || {};

  /* ---------------------------------------------------------
     Theme toggle (persisted)
     --------------------------------------------------------- */
  var THEME_KEY = 'nhnt-portfolio-theme';
  var themeToggle = document.getElementById('themeToggle');
  var root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'light' || theme === 'dark') {
      root.setAttribute('data-theme', theme);
    } else {
      root.removeAttribute('data-theme');
    }
  }

  (function initTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved) applyTheme(saved);
    } catch (e) { /* storage unavailable */ }
  })();

  themeToggle.addEventListener('click', function () {
    var current = root.getAttribute('data-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var effectiveCurrent = current || (prefersDark ? 'dark' : 'light');
    var next = effectiveCurrent === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
  });

  /* ---------------------------------------------------------
     Header scroll state
     --------------------------------------------------------- */
  var header = document.getElementById('site-header');
  function onScrollHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------------------------------------------------------
     Mobile nav toggle
     --------------------------------------------------------- */
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', function () {
    var isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  Array.prototype.forEach.call(navMenu.querySelectorAll('[data-nav]'), function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------
     Scroll-spy active nav link
     --------------------------------------------------------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
    });
  }

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------------------------------------------------------
     Reveal-on-scroll animation (works for elements added later too)
     --------------------------------------------------------- */
  var revealObserver = ('IntersectionObserver' in window)
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  function observeReveals(root) {
    var scope = root || document;
    var els = scope.querySelectorAll('.reveal:not(.is-visible)');
    if (revealObserver) {
      Array.prototype.forEach.call(els, function (el) { revealObserver.observe(el); });
    } else {
      Array.prototype.forEach.call(els, function (el) { el.classList.add('is-visible'); });
    }
  }

  /* ---------------------------------------------------------
     Helpers
     --------------------------------------------------------- */
  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  /* ---------------------------------------------------------
     Hero
     --------------------------------------------------------- */
  var heroIntro = document.getElementById('heroIntro');
  if (heroIntro && data.identity) heroIntro.textContent = data.identity.intro;

  var typewriterEl = document.getElementById('typewriter');
  var roles = (data.identity && data.identity.roles && data.identity.roles.length) ? data.identity.roles : ['Developer'];

  (function typewriter() {
    if (!typewriterEl) return;
    var roleIndex = 0, charIndex = 0, deleting = false;

    function tick() {
      var current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typewriterEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          return setTimeout(tick, 1700);
        }
      } else {
        charIndex--;
        typewriterEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(tick, deleting ? 30 : 60);
    }
    tick();
  })();

  /* ---------------------------------------------------------
     About
     --------------------------------------------------------- */
  var aboutText = document.getElementById('aboutText');
  if (aboutText && data.about) {
    aboutText.innerHTML = data.about.paragraphs.map(function (p) {
      return '<p>' + escapeHtml(p) + '</p>';
    }).join('');
  }

  var aboutFocus = document.getElementById('aboutFocus');
  if (aboutFocus && data.about && data.about.focus) {
    aboutFocus.innerHTML = data.about.focus.map(function (f) {
      return '<div class="focus-item"><span class="focus-item__label">' + escapeHtml(f.label) +
             '</span><span class="focus-item__value">' + escapeHtml(f.value) + '</span></div>';
    }).join('');
  }

  /* ---------------------------------------------------------
     Skills
     --------------------------------------------------------- */
  var techIcons = [
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z"/></svg>',
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18.7 8 13 13.7l-3-3L4 16.7"/></svg>',
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>',
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg>'
  ];
  var proIcons = [
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 2v10l6 3"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/><circle cx="19" cy="8" r="3"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>'
  ];

  var techGrid = document.getElementById('skillsTechnical');
  if (techGrid && data.skills) {
    techGrid.innerHTML = data.skills.technical.map(function (s, i) {
      return (
        '<div class="skill-card reveal">' +
          '<div class="skill-card__icon">' + (techIcons[i % techIcons.length]) + '</div>' +
          '<h4 class="skill-card__title">' + escapeHtml(s.title) + '</h4>' +
          '<p class="skill-card__desc">' + escapeHtml(s.desc) + '</p>' +
          '<div class="skill-card__tags">' +
            s.tags.map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('') +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  var proGrid = document.getElementById('skillsProfessional');
  if (proGrid && data.skills) {
    proGrid.innerHTML = data.skills.professional.map(function (s, i) {
      return (
        '<div class="skill-card skill-card--pro reveal">' +
          '<div class="skill-card__icon skill-card__icon--pro">' + (proIcons[i % proIcons.length]) + '</div>' +
          '<h4 class="skill-card__title">' + escapeHtml(s.title) + '</h4>' +
          '<p class="skill-card__desc">' + escapeHtml(s.desc) + '</p>' +
        '</div>'
      );
    }).join('');
  }

  /* ---------------------------------------------------------
     Featured project case-study cards
     --------------------------------------------------------- */
  var featuredGrid = document.getElementById('featuredGrid');
  var featured = data.featured || [];

  if (featuredGrid) {
    featuredGrid.innerHTML = featured.map(function (p) {
      return (
        '<article class="case-card reveal">' +
          '<button class="case-card__media" type="button" data-project-id="' + p.id + '" aria-label="Xem chi tiết: ' + escapeHtml(p.title) + '">' +
            '<img src="' + p.cover + '" alt="' + escapeHtml(p.coverAlt || p.title) + '" loading="lazy">' +
          '</button>' +
          '<div class="case-card__body">' +
            '<span class="case-card__category">' + escapeHtml(p.category) + '</span>' +
            '<h3 class="case-card__title">' + escapeHtml(p.title) + '</h3>' +
            '<p class="case-card__summary">' + escapeHtml(p.summary) + '</p>' +
            '<div class="case-card__tags">' +
              p.tools.slice(0, 4).map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('') +
            '</div>' +
            '<button class="case-card__link" type="button" data-project-id="' + p.id + '">' +
              'Xem chi tiết dự án ' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    Array.prototype.forEach.call(featuredGrid.querySelectorAll('[data-project-id]'), function (btn) {
      btn.addEventListener('click', function () {
        openProjectModal(btn.getAttribute('data-project-id'));
      });
    });
    observeReveals(featuredGrid);
  }

  /* ---------------------------------------------------------
     Hero evidence collage — clickable, opens the related case study
     --------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('.evidence-stack__item'), function (btn) {
    btn.addEventListener('click', function () {
      openProjectModal(btn.getAttribute('data-project-id'));
    });
  });

  /* ---------------------------------------------------------
     Secondary "more projects" compact grid (collapsed by default)
     --------------------------------------------------------- */
  var moreGrid = document.getElementById('moreGrid');
  var moreToggle = document.getElementById('moreToggle');
  var moreProjects = data.moreProjects || [];
  var MORE_VISIBLE_COUNT = 6;

  if (moreGrid) {
    moreGrid.innerHTML = moreProjects.map(function (p, i) {
      return (
        '<div class="more-card reveal' + (i >= MORE_VISIBLE_COUNT ? ' more-card--extra' : '') + '">' +
          '<span class="more-card__category">' + escapeHtml(p.category) + '</span>' +
          '<h4 class="more-card__title">' + escapeHtml(p.title) + '</h4>' +
          '<p class="more-card__desc">' + escapeHtml(p.oneLiner) + '</p>' +
          '<div class="more-card__tags">' +
            (p.tech || []).map(function (t) { return '<span class="tag tag--sm">' + escapeHtml(t) + '</span>'; }).join('') +
          '</div>' +
        '</div>'
      );
    }).join('');
    observeReveals(moreGrid);

    var extraCount = moreProjects.length - MORE_VISIBLE_COUNT;
    if (moreToggle && extraCount > 0) {
      moreToggle.hidden = false;
      moreToggle.textContent = 'Xem thêm ' + extraCount + ' dự án khác';
      moreToggle.addEventListener('click', function () {
        var expanded = moreGrid.classList.toggle('is-expanded');
        moreToggle.textContent = expanded ? 'Thu gọn' : 'Xem thêm ' + extraCount + ' dự án khác';
        moreToggle.setAttribute('aria-expanded', String(expanded));
      });
    }
  }

  /* ---------------------------------------------------------
     Project detail modal (rich case-study structure)
     --------------------------------------------------------- */
  var modal = document.getElementById('projectModal');
  var modalBody = document.getElementById('modalBody');
  var lastFocusedEl = null;

  function findProject(id) {
    return featured.filter(function (p) { return p.id === id; })[0];
  }

  function openProjectModal(id) {
    var p = findProject(id);
    if (!p) return;

    var teamHtml = (p.isGroup && p.team && p.team.length) ?
      '<div class="modal__section"><h4>Nhóm thực hiện</h4><ul>' +
        p.team.map(function (t) { return '<li>' + escapeHtml(t) + '</li>'; }).join('') +
      '</ul></div>' : '';

    var galleryHtml = (p.gallery && p.gallery.length) ?
      '<div class="modal__gallery">' +
        p.gallery.map(function (g) {
          return '<figure class="modal__gallery-item">' +
            '<button type="button" data-lightbox-src="' + g.src + '" data-lightbox-caption="' + escapeHtml(g.caption) + '" aria-label="Phóng to: ' + escapeHtml(g.caption) + '">' +
              '<img src="' + g.src + '" alt="' + escapeHtml(g.caption) + '" loading="lazy">' +
            '</button>' +
            '<figcaption>' + escapeHtml(g.caption) + '</figcaption>' +
          '</figure>';
        }).join('') +
      '</div>' : '';

    modalBody.innerHTML =
      '<button type="button" class="modal__cover" data-lightbox-src="' + p.cover + '" data-lightbox-caption="' + escapeHtml(p.coverAlt || p.title) + '" aria-label="Phóng to ảnh chính">' +
        '<img src="' + p.cover + '" alt="' + escapeHtml(p.coverAlt || p.title) + '">' +
      '</button>' +
      '<div class="modal__content">' +
      '<p class="modal__category">' + escapeHtml(p.category) + '</p>' +
      '<h3 class="modal__title" id="modalTitle">' + escapeHtml(p.title) + '</h3>' +
      '<div class="modal__meta">' +
        '<span><strong>Hình thức:</strong> ' + (p.isGroup ? 'Dự án nhóm' : 'Dự án cá nhân') + '</span>' +
      '</div>' +

      '<div class="modal__section"><h4>Vấn đề</h4><p>' + escapeHtml(p.problem) + '</p></div>' +
      '<div class="modal__section"><h4>Cách tiếp cận</h4><p>' + escapeHtml(p.approach) + '</p></div>' +
      '<div class="modal__section"><h4>Vai trò của tôi</h4><p>' + escapeHtml(p.role) + '</p></div>' +
      teamHtml +
      '<div class="modal__section"><h4>Công cụ & Công nghệ</h4><div class="modal__tags">' +
        p.tools.map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('') +
      '</div></div>' +
      '<div class="modal__section"><h4>Quy trình thực hiện</h4><ol class="modal__process">' +
        p.process.map(function (step) { return '<li>' + escapeHtml(step) + '</li>'; }).join('') +
      '</ol></div>' +
      '<div class="modal__section"><h4>Kết quả</h4><p>' + escapeHtml(p.result) + '</p></div>' +
      '<div class="modal__section"><h4>Điều tôi học được</h4><p>' + escapeHtml(p.learned) + '</p></div>' +

      (galleryHtml ? '<div class="modal__section"><h4>Hình ảnh minh chứng</h4>' + galleryHtml + '</div>' : '') +
      '</div>';

    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__close').focus();
    modal.querySelector('.modal__panel').scrollTop = 0;
  }

  function closeProjectModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-close-modal]'), function (btn) {
    btn.addEventListener('click', closeProjectModal);
  });

  /* ---------------------------------------------------------
     Image lightbox — click any evidence photo to view full-size
     --------------------------------------------------------- */
  var lightbox = document.getElementById('imageLightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxLastFocusedEl = null;

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    lightboxCaption.textContent = caption || '';
    lightboxLastFocusedEl = document.activeElement;
    lightbox.hidden = false;
    lightbox.querySelector('.lightbox__close').focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = '';
    if (lightboxLastFocusedEl && typeof lightboxLastFocusedEl.focus === 'function') lightboxLastFocusedEl.focus();
  }

  modalBody.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-lightbox-src]');
    if (!trigger) return;
    openLightbox(trigger.getAttribute('data-lightbox-src'), trigger.getAttribute('data-lightbox-caption'));
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-close-lightbox]'), function (btn) {
    btn.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!lightbox.hidden) { closeLightbox(); return; }
    if (!modal.hidden) closeProjectModal();
  });

  /* ---------------------------------------------------------
     Education / Achievements
     --------------------------------------------------------- */
  var educationContent = document.getElementById('educationContent');
  if (educationContent && data.education) {
    var e = data.education;
    educationContent.innerHTML =
      '<h3>' + escapeHtml(e.degree) + '</h3>' +
      '<p class="timeline__meta">' + escapeHtml(e.school) + ' · ' + escapeHtml(e.faculty) + ' — ' + escapeHtml(e.status) + '</p>' +
      '<p>' + escapeHtml(e.note) + '</p>';
  }

  var achievementsList = document.getElementById('achievementsList');
  if (achievementsList && data.achievements) {
    achievementsList.innerHTML = data.achievements.map(function (a) {
      return '<li>' + escapeHtml(a) + '</li>';
    }).join('');
  }

  /* ---------------------------------------------------------
     Contact
     --------------------------------------------------------- */
  var contactGrid = document.getElementById('contactGrid');
  if (contactGrid && data.contact) {
    var c = data.contact;
    var cards = [];

    cards.push(
      '<a class="contact__card" href="mailto:' + escapeHtml(c.email) + '">' +
        '<span class="contact__icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg></span>' +
        '<span class="contact__label">Email</span>' +
        '<span class="contact__value">' + escapeHtml(c.email) + '</span>' +
      '</a>'
    );

    cards.push(contactPlaceholderCard('LinkedIn', c.linkedin, 'Xem hồ sơ LinkedIn',
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>'));

    cards.push(contactPlaceholderCard('GitHub', c.github, 'github.com/nhattannn222',
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>'));

    contactGrid.innerHTML = cards.join('');
  }

  function contactPlaceholderCard(label, value, displayText, icon) {
    if (value) {
      return '<a class="contact__card" href="' + escapeHtml(value) + '" target="_blank" rel="noopener">' +
        '<span class="contact__icon">' + icon + '</span>' +
        '<span class="contact__label">' + escapeHtml(label) + '</span>' +
        '<span class="contact__value">' + escapeHtml(displayText) + '</span>' +
      '</a>';
    }
    return '<div class="contact__card contact__card--placeholder">' +
      '<span class="contact__icon">' + icon + '</span>' +
      '<span class="contact__label">' + escapeHtml(label) + '</span>' +
      '<span class="contact__value contact__value--muted">Sẽ cập nhật</span>' +
    '</div>';
  }

  /* ---------------------------------------------------------
     Footer year + initial reveal scan
     --------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  observeReveals(document);

})();
