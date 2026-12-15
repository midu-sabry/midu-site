/* =========================================================
   عبدالحميد صابر — سكربت بسيط بدون أي مكتبات
   ========================================================= */
(function () {
  'use strict';

  /* ---- 1) قائمة الموبايل ---- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'فتح القائمة');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });

    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* ---- 2) شكل الهيدر وقت التمرير ---- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- 3) ظهور العناصر عند النزول ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---- 4) تحديد القسم الظاهر في القائمة ---- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---- 5) نسخ رقم الدعم ---- */
  var copyBtn = document.querySelector('.support-copy');
  if (copyBtn) {
    var copyNote = document.querySelector('.support-note');
    var copyLabel = copyBtn.textContent;
    var copyTimer = null;

    var showCopyState = function (ok) {
      copyBtn.textContent = ok ? 'اتنسخ ✓' : 'انسخ يدوي: ' + copyBtn.getAttribute('data-copy');
      if (copyNote) copyNote.textContent = ok ? 'الرقم اتنسخ على جهازك' : 'مقدرتش أنسخ تلقائيًا، انسخه من الزر';
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        copyBtn.textContent = copyLabel;
        if (copyNote) copyNote.textContent = '';
      }, 2600);
    };

    copyBtn.addEventListener('click', function () {
      var value = copyBtn.getAttribute('data-copy') || '';
      var settled = false;

      function settle(ok) {
        if (settled) return;
        settled = true;
        showCopyState(ok);
      }

      function legacyCopy() {
        var ok = false;
        try {
          var ta = document.createElement('textarea');
          ta.value = value;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-1000px';
          document.body.appendChild(ta);
          ta.select();
          ta.setSelectionRange(0, value.length);
          ok = document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (err) {
          ok = false;
        }
        settle(ok);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          navigator.clipboard.writeText(value).then(function () {
            settle(true);
          }, function () {
            legacyCopy();
          });
        } catch (err) {
          legacyCopy();
        }
        setTimeout(function () {
          if (!settled) legacyCopy();
        }, 1000);
      } else {
        legacyCopy();
      }
    });
  }

  /* ---- 6) فيديو كارت المونتاج ---- */
  var cardVideo = document.querySelector('.card-video');
  if (cardVideo) {
    var soundBtn = document.querySelector('.video-sound');
    var tryPlay = function () {
      var p = cardVideo.play();
      if (p && p.catch) p.catch(function () {});
    };
    tryPlay();
    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        cardVideo.muted = !cardVideo.muted;
        var on = !cardVideo.muted;
        soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        soundBtn.setAttribute('aria-label', on ? 'كتم صوت الفيديو' : 'تشغيل صوت الفيديو');
        soundBtn.textContent = on ? 'كتم الصوت' : 'الصوت';
        if (cardVideo.paused) tryPlay();
      });
    }
  }

  /* ---- 7) السنة في الفوتر ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
