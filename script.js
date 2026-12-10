/* ============================================================
   Yogesh Mehta — portfolio
   Small, dependency-free script:
   1. sticky header state
   2. mobile menu (open / close / escape / outside click)
   3. click-to-load YouTube players (privacy-enhanced, no embed until asked)
   4. current-year stamp
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 1. Header state on scroll ---------- */
  var header = document.getElementById('site-header');

  if (header) {
    var setScrolled = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    setScrolled();
    window.addEventListener('scroll', setScrolled, { passive: true });
  }

  /* ---------- 2. Mobile menu ---------- */
  var menuBtn = document.getElementById('menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  var menuLabel = menuBtn ? menuBtn.querySelector('.menu-label') : null;

  if (menuBtn && mobileMenu) {
    var openMenu = function () {
      mobileMenu.hidden = false;
      mobileMenu.classList.add('is-open');
      menuBtn.setAttribute('aria-expanded', 'true');
      if (menuLabel) menuLabel.textContent = 'Close';
      document.body.style.overflow = 'hidden';
    };

    var closeMenu = function (returnFocus) {
      mobileMenu.classList.remove('is-open');
      mobileMenu.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
      if (menuLabel) menuLabel.textContent = 'Menu';
      document.body.style.overflow = '';
      if (returnFocus) menuBtn.focus();
    };

    menuBtn.addEventListener('click', function () {
      var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      if (isOpen) { closeMenu(false); } else { openMenu(); }
    });

    // Close when a menu link is chosen
    mobileMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu(false);
    });

    // Escape closes
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        closeMenu(true);
      }
    });

    // Click outside closes
    document.addEventListener('click', function (event) {
      if (menuBtn.getAttribute('aria-expanded') !== 'true') return;
      if (mobileMenu.contains(event.target) || menuBtn.contains(event.target)) return;
      closeMenu(false);
    });

    // Reset on resize to desktop
    var desktop = window.matchMedia('(min-width: 901px)');
    var onDesktop = function (event) {
      if (event.matches && menuBtn.getAttribute('aria-expanded') === 'true') closeMenu(false);
    };
    if (desktop.addEventListener) desktop.addEventListener('change', onDesktop);
    else if (desktop.addListener) desktop.addListener(onDesktop);
  }

  /* ---------- 3. Click-to-load video ---------- */
  var frames = document.querySelectorAll('.work-frame[data-video-id]');

  Array.prototype.forEach.call(frames, function (frame) {
    var trigger = frame.querySelector('.work-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', function () {
      var id = frame.getAttribute('data-video-id');
      var title = frame.getAttribute('data-video-title') || 'Project Kura video';
      if (!id) return;

      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
                   '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      iframe.title = title;
      iframe.loading = 'lazy';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.setAttribute('allowfullscreen', '');

      frame.innerHTML = '';
      frame.appendChild(iframe);
    });
  });

  /* ---------- 4. Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- 5. Current section in the nav ---------- */
  var navLinks = document.querySelectorAll('.primary-nav a[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    Array.prototype.forEach.call(navLinks, function (link) {
      map[link.getAttribute('href').slice(1)] = link;
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = map[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          Array.prototype.forEach.call(navLinks, function (other) { other.removeAttribute('aria-current'); });
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    Object.keys(map).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }
})();
