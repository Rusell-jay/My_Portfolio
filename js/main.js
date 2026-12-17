/* ==========================================================================
   Rusell Jay L. Ching — portfolio interactions
   Theme toggle, hover-expanding sidebar, contact form and footer year.
   ========================================================================== */
(function () {
  'use strict';

  var EMAIL = 'chingruselljay@gmail.com';
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var $ = function (selector, context) { return (context || document).querySelector(selector); };

  /* ---------- Theme toggle ---------- */
  var THEME_COLORS = { light: '#f7f8fa', dark: '#0f172a' };
  var themeToggle = $('#themeToggle');
  var metaTheme = $('#metaThemeColor');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (metaTheme) metaTheme.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.dark);
    if (themeToggle) {
      var label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
    }
  }

  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('rc-theme', next); } catch (e) { /* storage unavailable */ }
    });
  }

  /* ---------- Hover-expanding sidebar ---------- */
  var sidebar = $('#siteSidebar');
  var menuToggle = $('#menuToggle');
  var sidebarScrim = $('#sidebarScrim');

  if (sidebar && menuToggle) {
    var setSidebarOpen = function (open, returnFocus) {
      sidebar.classList.toggle('is-open', open);
      document.body.classList.toggle('sidebar-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Collapse navigation' : 'Expand navigation');
      if (returnFocus) {
        menuToggle.focus({ preventScroll: true });
      } else if (!open && sidebar.contains(document.activeElement)) {
        document.activeElement.blur();
      }
    };

    menuToggle.addEventListener('click', function () {
      setSidebarOpen(!sidebar.classList.contains('is-open'));
    });

    if (sidebarScrim) {
      sidebarScrim.addEventListener('click', function () { setSidebarOpen(false); });
    }

    sidebar.addEventListener('click', function (event) {
      if (event.target.closest('a')) setSidebarOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && sidebar.classList.contains('is-open')) setSidebarOpen(false, true);
    });

    document.addEventListener('click', function (event) {
      if (sidebar.classList.contains('is-open') && !sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
        setSidebarOpen(false);
      }
    });

    var largeQuery = window.matchMedia('(min-width: 881px)');
    var onBreakpoint = function (event) { if (event.matches) setSidebarOpen(false); };
    if (largeQuery.addEventListener) largeQuery.addEventListener('change', onBreakpoint);
    else if (largeQuery.addListener) largeQuery.addListener(onBreakpoint);
  }

  /* ---------- Active sidebar link ---------- */
  var sideLinks = sidebar ? Array.prototype.slice.call(sidebar.querySelectorAll('.side-nav-list .side-row')) : [];
  var sections = sideLinks.map(function (link) { return $(link.getAttribute('href')); }).filter(Boolean);

  var setActiveLink = function (id) {
    sideLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
    });
  };

  if (sections.length && 'IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    }, { rootMargin: '-20% 0px -70% 0px' });

    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- Footer year ---------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Contact form ---------- */
  var form = $('#contactForm');
  if (form) {
    var fields = {
      name: {
        el: $('#cf-name'),
        error: $('#cf-name-error'),
        validate: function (value) {
          return value.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).';
        }
      },
      email: {
        el: $('#cf-email'),
        error: $('#cf-email-error'),
        validate: function (value) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : 'Please enter a valid email address.';
        }
      },
      message: {
        el: $('#cf-message'),
        error: $('#cf-message-error'),
        validate: function (value) {
          return value.trim().length >= 10 ? '' : 'Please write a message of at least 10 characters.';
        }
      }
    };

    var fieldList = [fields.name, fields.email, fields.message].filter(function (field) { return field.el; });
    var success = $('#formSuccess');
    var submitBtn = $('#submitBtn');
    var submitLabel = $('#submitLabel');
    var charCount = $('#charCount');
    var submitTimer = null;

    var setError = function (field, message) {
      var wrapper = field.el.closest('.field');
      if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));
      if (field.error) field.error.textContent = message;
      field.el.setAttribute('aria-invalid', message ? 'true' : 'false');
    };

    var validateField = function (field) { return field.validate(field.el.value); };

    fieldList.forEach(function (field) {
      field.el.addEventListener('blur', function () {
        var wrapper = field.el.closest('.field');
        var hasError = wrapper ? wrapper.classList.contains('has-error') : false;
        if (field.el.value.trim() || hasError) setError(field, validateField(field));
      });
      field.el.addEventListener('input', function () {
        var wrapper = field.el.closest('.field');
        if (wrapper && wrapper.classList.contains('has-error') && !validateField(field)) {
          setError(field, '');
        }
      });
    });

    var updateCount = function () {
      if (charCount && fields.message.el) charCount.textContent = String(fields.message.el.value.length);
    };
    if (fields.message.el) fields.message.el.addEventListener('input', updateCount);
    updateCount();

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (success) success.hidden = true;

      var firstInvalid = null;
      fieldList.forEach(function (field) {
        var message = validateField(field);
        setError(field, message);
        if (message && !firstInvalid) firstInvalid = field.el;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var name = fields.name.el.value.trim();
      var email = fields.email.el.value.trim();
      var message = fields.message.el.value.trim();
      var subject = 'Portfolio message from ' + name;
      var body = 'Hi,\n\n' + message + '\n\n— ' + name + '\n' + email;

      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      if (success) {
        success.hidden = false;
        if (submitBtn) {
          submitBtn.disabled = true;
          if (submitLabel) submitLabel.textContent = 'Opening email app…';
          window.clearTimeout(submitTimer);
          submitTimer = window.setTimeout(function () {
            submitBtn.disabled = false;
            if (submitLabel) submitLabel.textContent = 'Send message';
          }, 4000);
        }
        success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
      }
    });
  }
})();
