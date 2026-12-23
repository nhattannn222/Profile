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

  function closeNav(returnFocus) {
    if (!navMenu.classList.contains('is-open')) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) navToggle.focus();
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav(true);
  });
  document.addEventListener('click', function (e) {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) closeNav(false);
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
        var n = 0;
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            // stagger items revealed in the same batch (hero keeps its CSS-defined delays)
            if (!entry.target.closest('.hero')) entry.target.style.setProperty('--d', Math.min(n++, 6) * 70 + 'ms');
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
     Track: one site, two audiences (?for=data | ?for=blockchain)
     --------------------------------------------------------- */
  var ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ARROW_UR = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  var tracks = data.tracks || {};
  var featured = data.featured || [];
  var moreProjects = data.moreProjects || [];
  var trackId = (function () {
    var id = new URLSearchParams(location.search).get('for');
    return Object.prototype.hasOwnProperty.call(tracks, id) ? id : data.defaultTrack;
  })();

  function $(id) { return document.getElementById(id); }
  function findProject(id) { return featured.filter(function (p) { return p.id === id; })[0]; }
  function findMore(id) { return moreProjects.filter(function (p) { return p.id === id; })[0]; }
  function tagsHtml(list, cls) {
    return (list || []).map(function (t) { return '<span class="tag' + (cls || '') + '">' + escapeHtml(t) + '</span>'; }).join('');
  }
  function extLink(url, label, cls) {
    return url ? '<a class="' + cls + '" href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' + label + ' ' + ARROW_UR + '</a>' : '';
  }
  // Source / demo links: shown only when the project has them
  function projectLinks(p) {
    var html = extLink(p.demo, 'Bản chạy thử', 'hero__link') + extLink(p.repo, 'Mã nguồn', 'hero__link');
    return html ? '<div class="project-links">' + html + '</div>' : '';
  }

  function fitClass(p) { return p.coverFit === 'contain' ? ' class="is-contain"' : ''; }

  function renderHero(t) {
    $('heroStatus').textContent = t.status;
    $('heroHeadline').textContent = t.headline;
    $('heroIntro').textContent = t.intro;
    $('heroCv').href = t.cv;
    $('contactCv').href = t.cv;

    var c = data.contact || {};
    $('heroLinks').innerHTML = [extLink(c.github, 'GitHub', 'hero__link'), extLink(c.linkedin, 'LinkedIn', 'hero__link')]
      .filter(Boolean).map(function (h) { return '<li>' + h + '</li>'; }).join('');

    var lead = findProject(t.projects[0]);
    $('heroVisual').innerHTML =
      '<a class="lead-shot" href="#du-an/' + lead.id + '" data-project-id="' + lead.id + '">' +
        '<img' + fitClass(lead) + ' src="' + lead.cover + '" alt="' + escapeHtml(lead.coverAlt) + '" decoding="async">' +
        '<span class="lead-shot__cap"><span class="lead-shot__cat">' + escapeHtml(lead.badge || lead.category) + '</span>' +
        '<strong>' + escapeHtml(lead.title) + '</strong><span class="lead-shot__go">Xem dự án ' + ARROW + '</span></span>' +
      '</a>';

    $('heroStats').innerHTML = t.proof.map(function (p) {
      return '<li><a class="proof" href="#du-an/' + p.project + '" data-project-id="' + p.project + '">' +
        '<span class="proof__value">' + escapeHtml(p.value) + '</span><span class="proof__label">' + escapeHtml(p.label) + '</span></a></li>';
    }).join('');
  }

  function caseCardHtml(p, i) {
    var lead = i === 0;
    return (
      '<article class="case-card' + (lead ? ' case-card--lead' : '') + ' reveal">' +
        '<a class="case-card__media" href="#du-an/' + p.id + '" data-project-id="' + p.id + '" tabindex="-1" aria-hidden="true">' +
          '<img' + fitClass(p) + ' src="' + p.cover + '" alt="" loading="lazy">' +
        '</a>' +
        '<div class="case-card__body">' +
          '<span class="case-card__category">' + escapeHtml(p.category) + '</span>' +
          '<h3 class="case-card__title">' + escapeHtml(p.title) + '</h3>' +
          (p.roleShort ? '<p class="card-role">' + escapeHtml(p.roleShort) + '</p>' : '') +
          '<p class="case-card__summary">' + escapeHtml(p.summary) + '</p>' +
          '<ul class="fact-list">' + (p.facts || []).map(function (f) { return '<li>' + escapeHtml(f) + '</li>'; }).join('') + '</ul>' +
          '<div class="case-card__tags">' + tagsHtml(p.tools.slice(0, 5)) + '</div>' +
          projectLinks(p) +
          '<a class="case-card__link" href="#du-an/' + p.id + '" data-project-id="' + p.id + '" aria-label="Xem cách làm: ' + escapeHtml(p.title) + '">Xem cách làm ' + ARROW + '</a>' +
        '</div>' +
      '</article>'
    );
  }

  function moreCardHtml(id) {
    var full = findProject(id), p = full || findMore(id);
    return '<div class="more-card reveal">' +
      '<span class="more-card__category">' + escapeHtml(p.category) + '</span>' +
      '<h4 class="more-card__title">' + escapeHtml(p.title) + '</h4>' +
      '<p class="more-card__desc">' + escapeHtml(p.oneLiner || p.summary) + '</p>' +
      '<div class="more-card__tags">' + tagsHtml((p.tech || p.tools).slice(0, 4), ' tag--sm') + '</div>' +
      (full ? '<a class="case-card__link" href="#du-an/' + id + '" data-project-id="' + id + '" aria-label="Xem cách làm: ' + escapeHtml(p.title) + '">Xem cách làm ' + ARROW + '</a>' : '') +
      projectLinks(p) +
    '</div>';
  }

  function skillCardHtml(id, i) {
    var s = data.skills[id];
    return '<div class="skill-card' + (i === 0 ? ' skill-card--main' : '') + ' reveal">' +
      '<h3 class="skill-card__title">' + escapeHtml(s.title) + (i === 0 ? ' <span class="skill-card__flag">Thế mạnh chính</span>' : '') + '</h3>' +
      '<p class="skill-card__desc">' + escapeHtml(s.desc) + '</p>' +
      '<div class="skill-card__tags">' + tagsHtml(s.tags) + '</div>' +
      '<div class="skill-card__used"><span class="skill-card__used-label">Đã dùng trong</span>' +
        s.usedIn.map(function (pid) {
          return '<a class="used-chip" href="#du-an/' + pid + '" data-project-id="' + pid + '">' + escapeHtml(findProject(pid).shortTitle) + '</a>';
        }).join('') +
      '</div></div>';
  }

  function renderTrack() {
    var t = tracks[trackId];
    document.title = data.identity.name + ' — ' + t.label;
    renderHero(t);
    $('featuredGrid').innerHTML = t.projects.map(findProject).map(caseCardHtml).join('');
    $('moreGrid').innerHTML = t.more.map(moreCardHtml).join('');
    $('skillsGrid').innerHTML = t.skills.map(skillCardHtml).join('');
    $('aboutText').innerHTML = t.about.map(function (p) { return '<p>' + escapeHtml(p) + '</p>'; }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-track]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-track') === trackId));
    });
    observeReveals(document);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-track]'), function (b) {
    b.addEventListener('click', function () {
      trackId = b.getAttribute('data-track');
      try { history.replaceState(null, '', '?for=' + trackId); } catch (e) { /* file:// */ }
      renderTrack();
    });
  });

  // Quick facts recruiters ask first: empty values stay hidden
  var facts = (data.quickFacts || []).filter(function (f) { return f.value; });
  $('quickFacts').hidden = !facts.length;
  $('quickFacts').innerHTML = facts.map(function (f) {
    return '<div><dt>' + escapeHtml(f.label) + '</dt><dd>' + escapeHtml(f.value) + '</dd></div>';
  }).join('');

  $('principles').innerHTML = (data.principles || []).map(function (f) {
    return '<div class="focus-item"><strong class="focus-item__value">' + escapeHtml(f.title) + '</strong><p>' + escapeHtml(f.desc) +
      ' <a href="#du-an/' + f.project + '" data-project-id="' + f.project + '">Xem ở ' + escapeHtml(findProject(f.project).shortTitle) + '</a></p></div>';
  }).join('');

  renderTrack();

  /* ---------------------------------------------------------
     Project detail — every project has its own link: #du-an/<id>
     --------------------------------------------------------- */
  var modal = $('projectModal');
  var modalBody = $('modalBody');
  var lastFocusedEl = null;
  var openedInPage = false; // opened by a click here (Back closes it) vs. by a shared link

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-project-id]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    lastFocusedEl = a;
    openedInPage = true;
  });

  function syncProjectFromHash() {
    var m = /^#du-an\/([\w-]+)$/.exec(location.hash);
    var p = m && findProject(m[1]);
    if (p) openProjectModal(p);
    else if (!modal.hidden) hideProjectModal();
  }
  window.addEventListener('hashchange', syncProjectFromHash);

  function section(title, html) { return html ? '<div class="modal__section"><h4>' + title + '</h4>' + html + '</div>' : ''; }
  function para(s) { return s ? '<p>' + escapeHtml(s) + '</p>' : ''; }

  function openProjectModal(p) {
    var gallery = (p.gallery || []).map(function (g) {
      return '<figure class="modal__gallery-item">' +
        '<button type="button" data-lightbox-src="' + g.src + '" data-lightbox-caption="' + escapeHtml(g.caption) + '" aria-label="Phóng to: ' + escapeHtml(g.caption) + '">' +
          '<img src="' + g.src + '" alt="' + escapeHtml(g.caption) + '" loading="lazy">' +
        '</button><figcaption>' + escapeHtml(g.caption) + '</figcaption></figure>';
    }).join('');
    var verify = (p.verifyLinks || []).map(function (v) {
      return '<li><a href="' + escapeHtml(v.url) + '" target="_blank" rel="noopener"><span>' + escapeHtml(v.label) + '</span>' + ARROW_UR + '</a></li>';
    }).join('');

    modalBody.innerHTML =
      '<button type="button" class="modal__cover" data-lightbox-src="' + p.cover + '" data-lightbox-caption="' + escapeHtml(p.coverAlt || p.title) + '" aria-label="Phóng to ảnh chính">' +
        '<img src="' + p.cover + '" alt="' + escapeHtml(p.coverAlt || p.title) + '">' +
      '</button>' +
      '<div class="modal__content">' +
        '<p class="modal__category">' + escapeHtml(p.category) + '</p>' +
        '<h3 class="modal__title" id="modalTitle">' + escapeHtml(p.title) + '</h3>' +
        '<div class="modal__overview">' +
          (p.roleShort ? '<span class="modal__pill modal__pill--role">' + escapeHtml(p.roleShort) + '</span>' : '') +
          (p.facts || []).map(function (f) { return '<span class="modal__pill modal__pill--fact">' + escapeHtml(f) + '</span>'; }).join('') +
        '</div>' +
        '<p class="modal__summary">' + escapeHtml(p.summary) + '</p>' +
        '<div class="modal__actions">' + projectLinks(p) +
          '<button type="button" class="more-projects__toggle" id="copyProjectLink">Sao chép link dự án</button></div>' +
        section('Vấn đề', para(p.problem)) +
        section('Cách giải quyết', para(p.approach)) +
        section('Phần tôi làm', para(p.role)) +
        section('Kết quả', para(p.result)) +
        section('Kiểm chứng trên Etherscan', verify && '<ul class="modal__verify-list">' + verify + '</ul>') +
        section('Hình ảnh', gallery && '<div class="modal__gallery">' + gallery + '</div>') +
        section('Các bước chính', '<ol class="modal__process">' + p.process.map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('') + '</ol>') +
        section('Giới hạn và bước tiếp theo', para(p.limits)) +
        section('Điều tôi học được', para(p.learned)) +
        section('Công nghệ', '<div class="modal__tags">' + tagsHtml(p.tools) + '</div>') +
        (p.isGroup ? section('Nhóm thực hiện', para(p.team.join(', '))) : '') +
      '</div>';

    $('copyProjectLink').addEventListener('click', function () {
      copyText(location.href, this, 'Đã sao chép link');
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__close').focus();
    modal.querySelector('.modal__panel').scrollTop = 0;
  }

  function hideProjectModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    openedInPage = false;
    if (lastFocusedEl && lastFocusedEl.isConnected) lastFocusedEl.focus({ preventScroll: true });
  }

  function closeProjectModal() {
    if (openedInPage) { history.back(); return; } // hashchange hides it
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* file:// */ }
    hideProjectModal();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-close-modal]'), function (btn) {
    btn.addEventListener('click', closeProjectModal);
  });

  function copyText(text, btn, okLabel) {
    var original = btn.dataset.label || (btn.dataset.label = btn.textContent);
    function done(ok) {
      btn.textContent = ok ? okLabel : 'Không sao chép được';
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.textContent = original; }, 2400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    } else done(false);
  }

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

  // Keep Tab focus inside the topmost open dialog (lightbox over modal)
  function trapTab(e, container) {
    var focusables = container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
    focusables = Array.prototype.filter.call(focusables, function (n) { return n.offsetParent !== null || n === document.activeElement; });
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (!container.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    if (!lightbox.hidden) trapTab(e, lightbox);
    else if (!modal.hidden) trapTab(e, modal);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!lightbox.hidden) { closeLightbox(); return; }
    if (!modal.hidden) closeProjectModal();
  });

  /* ---------------------------------------------------------
     Education
     --------------------------------------------------------- */
  var educationContent = document.getElementById('educationContent');
  if (educationContent && data.education) {
    var e = data.education;
    educationContent.innerHTML =
      '<h3>' + escapeHtml(e.degree) + '</h3>' +
      '<p class="timeline__meta">' + escapeHtml(e.school) + ' · ' + escapeHtml(e.faculty) + ' — ' + escapeHtml(e.status) + '</p>' +
      '<p>' + escapeHtml(e.note) + '</p>';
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

    cards.push(contactPlaceholderCard('LinkedIn', c.linkedin, 'Kết nối trên LinkedIn',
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
    return ''; // no URL yet: hide the card rather than show an "unfinished" placeholder
  }

  /* Copy email */
  document.getElementById('copyEmail').addEventListener('click', function () {
    copyText(data.contact.email, this, 'Đã sao chép email');
  });

  /* ---------------------------------------------------------
     Footer year, reveal scan, open a project if the link points to one
     --------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  observeReveals(document);
  syncProjectFromHash();

})();
