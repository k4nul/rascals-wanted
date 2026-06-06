'use strict';

(function () {
  const MODE_KEY = 'rascals-mode';
  const MODE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

  /** @returns {string} */
  function get_url_mode() {
    try {
      const mode = new URLSearchParams(window.location.search).get('mode');
      return mode === 'villain' || mode === 'office' ? mode : '';
    } catch (_) {
      return '';
    }
  }

  /** @returns {string} */
  function get_saved_mode() {
    try {
      const mode = localStorage.getItem(MODE_KEY);
      if (mode === 'villain' || mode === 'office') return mode;
    } catch (_) {}
    try {
      const match = document.cookie.match(new RegExp(`(?:^|; )${MODE_KEY}=([^;]*)`));
      const mode = match ? decodeURIComponent(match[1]) : '';
      return mode === 'villain' || mode === 'office' ? mode : '';
    } catch (_) {
      return '';
    }
  }

  /**
   * @param {string} mode
   * @returns {void}
   */
  function save_mode(mode) {
    if (mode !== 'villain' && mode !== 'office') return;
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch (_) {}
    try {
      document.cookie = `${MODE_KEY}=${encodeURIComponent(mode)}; path=/; max-age=${MODE_COOKIE_MAX_AGE}; SameSite=Lax`;
    } catch (_) {}
  }

  /** @returns {void} */
  function apply_common_header_text() {
    if (!document.body.classList.contains('common-villain-header')) return;
    document.querySelectorAll('.site-header [data-office][data-villain]').forEach((element) => {
      const value = element.getAttribute('data-villain');
      if (value !== null) element.textContent = value;
    });
  }

  /** @returns {void} */
  function sync_header_scroll() {
    const header = document.getElementById('site-header');
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 60);
  }

  /** @returns {void} */
  function init_common_header_toggle() {
    if (!document.body.classList.contains('common-villain-header')) return;
    const button = document.getElementById('btn-toggle');
    if (!button) return;
    button.addEventListener('click', () => {
      save_mode('office');
      window.location.href = new URL('./index.html?mode=office', window.location.href).href;
    });
  }

  /** @returns {string} */
  function get_current_mode() {
    if (document.body.classList.contains('villain-mode')) return 'villain';
    if (document.body.classList.contains('office-mode')) return 'office';
    return get_url_mode() || get_saved_mode();
  }

  /**
   * @param {HTMLAnchorElement} link
   * @returns {boolean}
   */
  function should_keep_mode(link) {
    const raw_href = link.getAttribute('href') || '';
    if (!raw_href || raw_href.startsWith('#')) return false;
    if (/^(mailto|tel|javascript):/i.test(raw_href)) return false;

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return false;
    return url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  }

  /**
   * @param {HTMLAnchorElement} link
   * @returns {boolean}
   */
  function should_disable_office_link(link) {
    if (!document.body.classList.contains('office-mode')) return false;
    return link.matches('.nav-link, .footer_nav a, .footer-nav a');
  }

  const url_mode = get_url_mode();
  if (url_mode) save_mode(url_mode);

  document.addEventListener('DOMContentLoaded', () => {
    apply_common_header_text();
    init_common_header_toggle();
    sync_header_scroll();
  });
  window.addEventListener('scroll', sync_header_scroll, {passive:true});

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const link = target ? target.closest('a[href]') : null;
    if (!(link instanceof HTMLAnchorElement)) return;

    if (should_disable_office_link(link)) {
      event.preventDefault();
      return;
    }

    if (!should_keep_mode(link)) return;

    const mode = get_current_mode();
    if (mode !== 'villain') return;

    const url = new URL(link.href, window.location.href);
    url.searchParams.set('mode', 'villain');
    link.href = url.href;
  });
})();
