/* ============================================================
   Bright Castle Cleaning Services Ltd — site behaviour
   No dependencies. Progressive enhancement only.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky header state ---------- */
  var header = document.getElementById('siteHeader');
  var lastScroll = 0;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    lastScroll = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById('menuToggle');
  var menu = document.getElementById('mobileMenu');

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });

    // reset when resizing up to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 860 && menu.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ---------- Smooth anchor scroll with header offset ---------- */
  var headerEl = document.getElementById('siteHeader');

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      var offset = (headerEl ? headerEl.offsetHeight : 0) + 10;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({
        top: top,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });

      // keep the URL shareable without jumping again
      if (history.replaceState) history.replaceState(null, '', id);
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    revealItems.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 4, 3) * 70) + 'ms';
      io.observe(el);
    });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Service preview rail (desktop) ---------- */
  var rows = document.querySelectorAll('.service-row');
  var previewImg = document.getElementById('previewImage');
  var previewCaption = document.querySelector('.preview-caption');

  if (previewImg) {
    var swap = function (row) {
      var src = row.getAttribute('data-image');
      if (!src || previewImg.getAttribute('src') === src) return;
      previewImg.style.opacity = '0';
      var next = new Image();
      next.onload = function () {
        previewImg.src = src;
        previewImg.style.opacity = '1';
      };
      next.src = src;
      if (previewCaption) {
        var title = row.querySelector('h3');
        if (title) previewCaption.textContent = title.textContent;
      }
    };

    rows.forEach(function (row) {
      row.addEventListener('mouseenter', function () { swap(row); });
      row.addEventListener('focusin', function () { swap(row); });
      row.addEventListener('click', function () { swap(row); });
    });
  }

  /* ---------- Accordion ---------- */
  var triggers = document.querySelectorAll('.acc-trigger');

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = trigger.closest('.acc-item');
      var isOpen = trigger.getAttribute('aria-expanded') === 'true';

      triggers.forEach(function (other) {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          var otherItem = other.closest('.acc-item');
          if (otherItem) otherItem.classList.remove('is-open');
        }
      });

      trigger.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      item.classList.toggle('is-open', !isOpen);
    });
  });

  /* ---------- Enquiry form → mailto ---------- */
  var form = document.getElementById('enquireForm');
  var error = document.getElementById('formError');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.name.value.trim();
      var contact = form.contact.value.trim();
      var postcode = form.postcode.value.trim();
      var type = form.type.value;
      var message = form.message.value.trim();

      if (!name || !contact) {
        if (error) error.hidden = false;
        (!name ? form.name : form.contact).focus();
        return;
      }
      if (error) error.hidden = true;

      var subject = 'Cleaning enquiry — ' + type + (postcode ? ' — ' + postcode : '');
      var body = [
        'Name: ' + name,
        'Contact: ' + contact,
        'Postcode: ' + (postcode || '—'),
        'Service: ' + type,
        '',
        'Details:',
        message || '—',
        '',
        '— Sent from the Bright Castle website enquiry form'
      ].join('\n');

      window.location.href = 'mailto:mcenaneyj@aol.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);
    });
  }

  /* ---------- Year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Pause marquees when off-screen (perf) ---------- */
  var marquees = document.querySelectorAll('.ribbon-track, .hero-strip-inner');
  if ('IntersectionObserver' in window && marquees.length) {
    var mo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
      });
    }, { threshold: 0 });
    marquees.forEach(function (m) { mo.observe(m); });
  }
})();
