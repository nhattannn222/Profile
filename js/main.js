(function () {
  'use strict';

  var data = window.PORTFOLIO_DATA;
  var root = document.documentElement;
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  /* ---------- Theme ---------- */
  var THEME_KEY = 'nhnt-portfolio-theme';
  try { var saved = localStorage.getItem(THEME_KEY); if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved); } catch (e) { /* storage unavailable */ }
  $('themeToggle').addEventListener('click', function () {
    var now = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = now === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
  });

  /* ---------- Track: ?for=data | ?for=blockchain ---------- */
  var tracks = data.tracks;
  var asked = new URLSearchParams(location.search).get('for');
  var hasTrack = Object.prototype.hasOwnProperty.call(tracks, asked);
  var trackId = hasTrack ? asked : data.defaultTrack;
  $('trackSwitch').hidden = hasTrack; // a targeted link needs no switch

  function find(id) { return data.featured.filter(function (p) { return p.id === id; })[0]; }
  function link(url, label) { return url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + label + '</a>' : ''; }

  // Thesis picture: everything private is blacked out, only the verdict is readable
  var PROOF_ART =
    '<div class="proof-art"><div class="proof-art__doc"><b>Bảng điểm</b>' +
    '<span><i>Họ tên</i><u style="width:62%"></u></span><span><i>CCCD</i><u style="width:48%"></u></span>' +
    '<span><i>Điểm</i><u style="width:30%"></u></span><span><i>Môn học</i><u style="width:70%"></u></span></div>' +
    '<div class="proof-art__stamp">Đủ điều kiện ✓</div></div>';

  function sceneHtml(p) {
    return '<a class="scene scene--' + p.id + ' reveal" href="#du-an/' + p.id + '" data-project>' +
      '<div class="scene__text"><h2>' + esc(p.title) + '</h2><p>' + esc(p.hook) + '</p>' +
        '<p class="scene__stat"><strong>' + esc(p.stat.value) + '</strong> ' + esc(p.stat.label) + '</p>' +
        '<span class="scene__go">Xem cách làm</span></div>' +
      '<div class="scene__art" aria-hidden="true">' + (p.scene === 'proof' ? PROOF_ART : '<img src="' + p.scene + '" alt="">') + '</div></a>';
  }

  function render() {
    var t = tracks[trackId];
    document.title = data.identity.name + ' — ' + t.label;
    $('heroIntro').textContent = t.intro;
    $('aboutText').textContent = t.about;
    $('scenes').innerHTML = t.projects.map(find).map(sceneHtml).join('');
    $('moreProjects').innerHTML = 'Dự án khác: ' + t.more.map(find).map(function (p) {
      return '<a href="#du-an/' + p.id + '" data-project>' + esc(p.shortTitle) + '</a>';
    }).join(', ');
    $('skills').innerHTML = t.skills.map(function (id) {
      return '<div><dt>' + esc(data.skills[id].title) + '</dt><dd>' + esc(data.skills[id].tags.join(', ')) + '</dd></div>';
    }).join('');
    each('[data-cv]', function (a) { a.href = t.cv; });
    each('[data-track]', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-track') === trackId)); });
    reveal();
  }
  each('[data-track]', function (b) {
    b.addEventListener('click', function () {
      trackId = b.getAttribute('data-track');
      try { history.replaceState(null, '', '?for=' + trackId); } catch (e) { /* file:// */ }
      render();
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var seen = 'IntersectionObserver' in window && new IntersectionObserver(function (list) {
    list.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-visible'); seen.unobserve(x.target); } });
  }, { threshold: 0.08 });
  function reveal() {
    each('.reveal:not(.is-visible)', function (n) { if (seen) seen.observe(n); else n.classList.add('is-visible'); });
  }

  /* ---------- Static bits ---------- */
  var c = data.contact, ed = data.education;
  $('education').textContent = ed.degree + ', ' + ed.school + '. ' + ed.status + '.';
  $('contactMail').href = 'mailto:' + c.email;
  $('contactMail').textContent = c.email;
  $('contactLinks').innerHTML = '<a href="cv.html" data-cv target="_blank" rel="noopener">CV</a>' + link(c.github, 'GitHub') + link(c.linkedin, 'LinkedIn');
  var facts = data.quickFacts.filter(function (f) { return f.value; });
  $('quickFacts').hidden = !facts.length;
  $('quickFacts').innerHTML = facts.map(function (f) { return '<div><dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd></div>'; }).join('');

  /* ---------- Project detail: every project has its own link, #du-an/<id> ---------- */
  var modal = $('projectModal'), body = $('modalBody');
  var opener = null, openedHere = false; // opened by a click here (Back closes it) vs. by a shared link

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-project]');
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { opener = a; openedHere = true; }
  });
  function syncFromHash() {
    var m = /^#du-an\/([\w-]+)$/.exec(location.hash), p = m && find(m[1]);
    if (p) openProject(p); else if (!modal.hidden) hideProject();
  }
  window.addEventListener('hashchange', syncFromHash);

  function part(title, text) { return text ? '<h3>' + title + '</h3><p>' + esc(text) + '</p>' : ''; }
  function shot(src, caption) {
    return '<figure><button type="button" data-zoom="' + src + '" aria-label="Phóng to: ' + esc(caption) + '"><img src="' + src + '" alt="' + esc(caption) + '" loading="lazy"></button><figcaption>' + esc(caption) + '</figcaption></figure>';
  }

  function openProject(p) {
    var links = link(p.demo, 'Bản chạy thử') + link(p.repo, 'Mã nguồn');
    body.innerHTML =
      '<h2 id="modalTitle">' + esc(p.title) + '</h2>' +
      '<p class="modal__lead">' + esc(p.summary) + '</p>' +
      (links ? '<p class="modal__links">' + links + '</p>' : '') +
      shot(p.gallery[0].src, p.gallery[0].caption) +
      part('Vấn đề', p.problem) + part('Cách làm', p.approach) + part('Kết quả', p.result) + part('Phần tôi làm', p.role) +
      p.gallery.slice(1).map(function (g) { return shot(g.src, g.caption); }).join('') +
      '<details><summary>Chi tiết kỹ thuật</summary>' +
        '<ol>' + p.process.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
        part('Công nghệ', p.tools.join(', ')) + part('Giới hạn và bước tiếp theo', p.limits) +
        (p.isGroup ? part('Nhóm thực hiện', p.team.join(', ')) : '') + '</details>' +
      (p.verifyLinks ? '<details><summary>Kiểm chứng ' + p.verifyLinks.length + ' smart contract trên Etherscan</summary><ul>' +
        p.verifyLinks.map(function (v) { return '<li>' + link(v.url, esc(v.label)) + '</li>'; }).join('') + '</ul></details>' : '');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__panel').scrollTop = 0;
    modal.querySelector('.modal__close').focus();
  }
  function hideProject() {
    modal.hidden = true;
    document.body.style.overflow = '';
    openedHere = false;
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
  }
  function closeProject() {
    if (openedHere) { history.back(); return; } // hashchange hides it
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* file:// */ }
    hideProject();
  }
  each('[data-close-modal]', function (b) { b.addEventListener('click', closeProject); });

  /* ---------- Image zoom ---------- */
  var box = $('imageLightbox'), zoomFrom = null;
  body.addEventListener('click', function (e) {
    var b = e.target.closest('[data-zoom]');
    if (!b) return;
    zoomFrom = b;
    $('lightboxImg').src = b.getAttribute('data-zoom');
    $('lightboxImg').alt = $('lightboxCaption').textContent = b.querySelector('img').alt;
    box.hidden = false;
    box.querySelector('.lightbox__close').focus();
  });
  function closeZoom() { box.hidden = true; if (zoomFrom) zoomFrom.focus(); }
  each('[data-close-lightbox]', function (b) { b.addEventListener('click', closeZoom); });

  /* ---------- Dialog keyboard: Escape closes, Tab stays inside ---------- */
  document.addEventListener('keydown', function (e) {
    var top = !box.hidden ? box : !modal.hidden ? modal : null;
    if (!top) return;
    if (e.key === 'Escape') { if (top === box) closeZoom(); else closeProject(); }
    if (e.key !== 'Tab') return;
    var f = Array.prototype.filter.call(top.querySelectorAll('a[href], button, summary'), function (n) { return n.getClientRects().length; });
    var first = f[0], last = f[f.length - 1], at = document.activeElement;
    if (!top.contains(at) || (!e.shiftKey && at === last)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && at === first) { e.preventDefault(); last.focus(); }
  });

  render();
  syncFromHash();
})();
