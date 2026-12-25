/**
 * Locale routing for English, Simplified Chinese and German.
 *
 * Canonical: EN at root, ZH under /zh/ with same path suffix.
 * German switching requires an explicit page alternate.
 */
(function () {
  /** Always used for hreflang alternates (matches deployed SEO). */
  var PRODUCTION_ORIGIN = 'https://www.waikwantent.com';
  var EXTRA_LOCALES = {fr: 'Français', it: 'Italiano', pt: 'Português', nl: 'Nederlands', sv: 'Svenska', da: 'Dansk', ru: 'Русский'};
  function extraLocale(path) {
    var match = /^\/(fr|it|pt|nl|sv|da|ru)(?:\/|$)/.exec(path);
    return match ? match[1] : null;
  }

  function isLocalDevHost() {
    var h = (window.location && window.location.hostname) || '';
    return (
      h === 'localhost' ||
      h === '127.0.0.1' ||
      h === '::1' ||
      h === '[::1]'
    );
  }

  /** Origin used for locale switching (stay on dev server when previewing locally). */
  function getNavOrigin() {
    try {
      if (isLocalDevHost()) {
        return String(window.location.origin || '').replace(/\/$/, '') || PRODUCTION_ORIGIN;
      }
    } catch (e) {}
    return PRODUCTION_ORIGIN;
  }

  var MIRRORED_EN = {
    '/advertising-light-box-manufacturer.html': true,
    '/beach-flag-buying-guide.html': true,
    '/canopy-tent-buying-guide.html': true,
    '/company-profile.html': true,
    '/custom-printed-tent.html': true,
    '/event-tent-and-promotional-display.html': true,
    '/flag-pole-and-base-manufacturer.html': true,
    '/inflatable-tent-manufacturer.html': true,
    '/news/the-139th-canton-fair-phase-3.html': true,
    '/news/the-140th-canton-fair-phase-3.html': true,
    '/pop-up-canopy-tent-supplier.html': true,
    '/portable-display-buying-guide.html': true,

    '/careers.html': true,
    '/export-loading.html': true,
    '/products/curved-fabric-banner-stand.html': true,
    '/manufacturing-capabilities.html': true,
    '/products/3x3-standard-black-flat-tube-canopy-frame.html': true,
    '/all-products.html': true,
    '/10x10-pop-up-canopy-tent.html': true,
    '/aluminum-folding-tent.html': true,
    '/about-us.html': true,
    '/beach-flag-supplier.html': true,
    '/custom-canopy-tent-manufacturer.html': true,
    '/custom-printed-canopy-tents.html': true,
    '/canopy-tents.html': true,
    '/pop-up-canopy-tent.html': true,
    '/pop-up-canopy-tents.html': true,
    '/event-canopy-tents.html': true,
    '/pop-up-canopy-tent-manufacturer.html': true,
    '/aluminum-folding-canopy-tents.html': true,
    '/dome-type.html': true,
    '/contact-us.html': true,
    '/collections/accessories-parts.html': true,
    '/collections/display-systems.html': true,
    '/collections/flags-poles.html': true,
    '/collections/light-boxes.html': true,
    '/faq.html': true,
    '/artwork-downloads.html': true,
    '/faq-artwork-files.html': true,
    '/faq-color-matching.html': true,
    '/faq-lead-time.html': true,
    '/faq-moq.html': true,
    '/faq-samples.html': true,
    '/faq-shipping.html': true,
    '/flag-type.html': true,
    '/furniture-type.html': true,
    '/index.html': true,
    '/news/sign-china-2026-shanghai.html': true,
    '/news/apppexpo-2026-shanghai.html': true,
    '/news/beach-flag-base-selection-guide.html': true,
    '/news/contact-us.html': true,
    '/news/how-to-choose-trade-show-canopy-tent.html': true,
    '/news/index.html': true,
    '/news/seg-light-box-installation-maintenance.html': true,
    '/news/trade-show-display-system-checklist.html': true,
    '/pop-up-display-stands.html': true,
    '/portable-display-systems.html': true,
    '/privacy.html': true,
    '/product-center.html': true,
    '/product-detail.html': true,
    '/product.html': true,
    '/products.html': true,
    '/products-accessories.html': true,
    '/products-custom.html': true,
    '/products-displays.html': true,
    '/products-flags.html': true,
    '/products-furniture.html': true,
    '/products-inflatable.html': true,
    '/products-lightbox.html': true,
    '/seg-light-box-manufacturer.html': true,
    '/seo/advertising-flag-pole-and-base-wholesale-supplier-b2b.html': true,
    '/seo/aluminum-frame-fabric-display-manufacturer-custom-branding.html': true,
    '/seo/aluminum-frame-pop-up-tent-factory-direct-export.html': true,
    '/seo/beach-flag-manufacturer-wholesale-feather-teardrop-flags.html': true,
    '/seo/branded-promotional-tent-supplier-b2b-bulk-orders.html': true,
    '/seo/collapsible-display-system-wholesale-distributor-pricing.html': true,
    '/seo/commercial-grade-pop-up-canopy-wholesale-supplier.html': true,
    '/seo/custom-beach-flag-kit-supplier-for-agencies.html': true,
    '/seo/custom-canopy-tent-factory-for-reseller-programs.html': true,
    '/seo/custom-printed-canopy-tent-manufacturer-oem-china.html': true,
    '/seo/custom-printed-feather-flag-supplier-bulk-order-oem.html': true,
    '/seo/double-sided-beach-flag-manufacturer-export-quality.html': true,
    '/seo/event-feather-flag-printing-manufacturer-factory-direct.html': true,
    '/seo/exhibition-tent-frame-and-fabric-manufacturer-odm.html': true,
    '/seo/fabric-tension-backwall-supplier-bulk-for-rental-companies.html': true,
    '/seo/folding-event-tent-supplier-wholesale-moq.html': true,
    '/seo/heavy-duty-gazebo-tent-wholesale-manufacturer-europe-shipping.html': true,
    '/seo/modular-exhibition-display-hardware-manufacturer-odm.html': true,
    '/seo/outdoor-advertising-tent-oem-supplier-custom-sizes.html': true,
    '/seo/outdoor-promotional-flag-system-manufacturer-oem.html': true,
    '/seo/pop-up-display-stand-wholesale-supplier-for-events.html': true,
    '/seo/portable-backdrop-display-system-supplier-wholesale.html': true,
    '/seo/portable-trade-show-booth-backdrop-manufacturer-export.html': true,
    '/seo/quick-setup-display-frame-supplier-oem-graphics.html': true,
    '/seo/replacement-beach-flag-pole-base-supplier-wholesale.html': true,
    '/seo/seg-fabric-light-box-manufacturer-b2b-custom-sizes.html': true,
    '/seo/teardrop-flag-hardware-supplier-for-print-shops.html': true,
    '/seo/tension-fabric-display-wall-manufacturer-oem-trade-show.html': true,
    '/seo/trade-show-canopy-tent-manufacturer-for-distributors.html': true,
    '/seo/wind-sail-banner-flag-wholesale-supplier-moq.html': true,
    '/site-map.html': true,
    '/six-sided-booth.html': true,
    '/tension-fabric-backwall.html': true,
    '/tent-type.html': true,
    '/tent-detail.html': true,
    '/terms.html': true
  };

  function normPath(p) {
    if (!p) return '/';
    p = String(p).replace(/\\/g, '/');
    if (p.length > 1 && p.slice(-1) === '/') p = p.slice(0, -1);
    return p;
  }

  function enPathKey(pathname) {
    pathname = normPath(pathname);
    if (pathname === '/' || pathname === '') return '/index.html';
    return pathname;
  }

  function hasEnMirror(pathname) {
    return !!MIRRORED_EN[enPathKey(pathname)];
  }

  function isZhPath(path) {
    path = normPath(path);
    return path === '/zh' || path.indexOf('/zh/') === 0;
  }

  function isDePath(path) {
    path = normPath(path);
    return path === '/de' || path.indexOf('/de/') === 0;
  }

  function isEsPath(path) {
    return /^\/es(?:\/|$)/.test(normPath(path));
  }

  function declaredAlternate(targetLang, sourceUrl) {
    var hreflang = { en: 'en', zh: 'zh-CN', de: 'de', es: 'es', fr: 'fr', it: 'it', pt: 'pt-BR', nl: 'nl', sv: 'sv', da: 'da', ru: 'ru' }[targetLang];
    if (!hreflang) return null;
    var link = document.querySelector('link[rel="alternate"][hreflang="' + hreflang + '"]:not([data-wk-hreflang])');
    if (!link) return null;
    try {
      var target = new URL(link.href, sourceUrl);
      var source = new URL(sourceUrl);
      if (target.origin !== PRODUCTION_ORIGIN && target.origin !== source.origin) return null;
      if (targetLang === 'de' && !isDePath(target.pathname)) return null;
      if (targetLang === 'es' && !isEsPath(target.pathname)) return null;
      if (targetLang === 'zh' && !isZhPath(target.pathname)) return null;
      if (targetLang === 'en' && (extraLocale(target.pathname) || isDePath(target.pathname) || isZhPath(target.pathname) || isEsPath(target.pathname))) return null;
      var targetKeys = new Set(target.searchParams.keys());
      source.searchParams.forEach(function (value, key) {
        if (!targetKeys.has(key)) target.searchParams.append(key, value);
      });
      target.hash = source.hash || target.hash;
      return source.origin + target.pathname + target.search + target.hash;
    } catch (error) {
      return null;
    }
  }

  function stripZhPrefix(path) {
    path = normPath(path);
    if (path === '/zh' || path === '/zh/index.html') return '/index.html';
    if (path.indexOf('/zh/') === 0) return '/' + path.slice(4);
    return path;
  }

  function getZhPathForEnPath(pathname) {
    var key = enPathKey(pathname);
    if (MIRRORED_EN[key]) {
      return '/zh' + key;
    }
    return '/zh/index.html';
  }

  function absolutize(origin, path, search) {
    path = normPath(path);
    if (path === '/') path = '/index.html';
    var base = String(origin).replace(/\/$/, '');
    return base + path + (search || '');
  }

  function enHomeUrl(origin, search) {
    return String(origin).replace(/\/$/, '') + '/' + (search || '');
  }

  function getLocaleSwitchUrl(targetLang) {
    var pathname = normPath(window.location.pathname);
    var search = window.location.search || '';
    if (EXTRA_LOCALES[targetLang] || extraLocale(pathname)) {
      if (targetLang === extraLocale(pathname)) return null;
      return declaredAlternate(targetLang, window.location.href);
    }

    if (targetLang === 'de' || targetLang === 'es' || isDePath(pathname) || isEsPath(pathname)) {
      if ((targetLang === 'de' && isDePath(pathname)) || (targetLang === 'es' && isEsPath(pathname))) return null;
      return declaredAlternate(targetLang, window.location.href);
    }

    var nav = getNavOrigin();
    if (targetLang === 'zh') {
      if (isZhPath(pathname)) return null;
      if (pathname === '/racegate-type.html') {
        return absolutize(nav, '/zh/product-center.html', '?cat=racegate');
      }
      var zhPath = getZhPathForEnPath(pathname);
      return absolutize(nav, zhPath, search);
    }
    if (targetLang === 'en') {
      if (!isZhPath(pathname)) return null;
      if (pathname === '/zh/racegate-type.html') {
        return absolutize(nav, '/product-center.html', '?cat=racegate');
      }
      var enPath = stripZhPrefix(pathname);
      var enKey = enPathKey(enPath);
      if (!hasEnMirror(enKey)) {
        return enHomeUrl(nav, search);
      }
      if (enKey === '/index.html') return enHomeUrl(nav, search);
      return absolutize(nav, enKey, search);
    }
    return null;
  }

  function normalizeComparable(absUrl) {
    try {
      var u = new URL(absUrl);
      var p = u.pathname;
      if (p === '/index.html') u.pathname = '/';
      return u.toString();
    } catch (e) {
      return absUrl;
    }
  }

  /**
   * Root-relative EN internal link -> same path under /zh/ when the page has a mirror and we're on /zh/.
   * Expect href like /product-center.html?cat=tents or ./all-products.html?q=1
   */
  function localizedPageHref(href) {
    if (!href || typeof href !== 'string') return href;
    if (extraLocale(window.location.pathname) && typeof window.wkLocaleLink === 'function') return window.wkLocaleLink(href);
    if (isDePath(window.location.pathname) && typeof window.wkGermanLink === 'function') {
      return window.wkGermanLink(href);
    }
    if (isEsPath(window.location.pathname) && typeof window.wkSpanishLink === 'function') return window.wkSpanishLink(href);
    var s = href.trim();
    if (/^(https?:|mailto:|tel:|javascript:)/i.test(s)) return s;
    try {
      var origin =
        typeof window !== 'undefined' && window.location && window.location.origin
          ? window.location.origin
          : PRODUCTION_ORIGIN;
      var rel = s.replace(/^\.\//, '');
      if (rel.charAt(0) !== '/') rel = '/' + rel;
      var u = new URL(rel, origin + '/');
      var pathname = normPath(u.pathname);
      var key = enPathKey(pathname);
      var search = u.search || '';
      var hash = u.hash || '';
      if (isZhPath(window.location.pathname) && MIRRORED_EN[key]) {
        return '/zh' + key + search + hash;
      }
      return key + search + hash;
    } catch (e) {
      return href;
    }
  }

  window.wkLocalizedPageHref = localizedPageHref;

  function attachLocaleNav() {
    document.addEventListener(
      'click',
      function (e) {
        var el = e.target;
        if (!el || !el.closest) return;
        var btn = el.closest('.lang-item[data-lang], #languageGate .language-options button[data-lang]');
        if (!btn) return;
        var targetLang = btn.getAttribute('data-lang');
        if (!targetLang) return;
        var dest = getLocaleSwitchUrl(targetLang);
        if (!dest) return;
        var here = window.location.href.split('#')[0];
        if (normalizeComparable(dest) === normalizeComparable(here)) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        try {
          if (EXTRA_LOCALES[targetLang] || targetLang === 'en' || targetLang === 'zh' || targetLang === 'de' || targetLang === 'es') {
            localStorage.setItem('site_language', targetLang);
            localStorage.setItem('siteLanguage', targetLang);
          }
        } catch (err) {}
        window.location.href = dest;
      },
      true
    );
  }

  async function attachGermanNavigation() {
    if (isDePath(window.location.pathname)) return;
    try {
      const response = await fetch('/de/locale-map.json', { cache: 'no-cache' });
      if (!response.ok) return;
      const manifest = await response.json();
      if (!manifest.enabled || !Array.isArray(manifest.paths)) return;
      const source = new URL(window.location.href);
      const path = source.pathname.replace(/^\/(?:zh|de|es|fr|it|pt|nl|sv|da|ru)(?=\/|$)/, '') || '/';
      if (!manifest.paths.includes(path)) return;
      const href = '/de' + (path === '/index.html' ? '/' : path) + source.search + source.hash;
      const menu = document.getElementById('langMenu');
      if (!menu) return;
      const existing = menu.querySelector('a[hreflang="de"]');
      if (existing) {
        existing.href = href;
        return;
      }
      const link = document.createElement('a');
      link.className = 'lang-item';
      link.hreflang = 'de';
      link.lang = 'de';
      link.href = href;
      link.textContent = 'Deutsch';
      menu.append(link);
    } catch {
      // An unavailable locale manifest must not interfere with existing navigation.
    }
  }

  async function attachSpanishNavigation() {
    if (isEsPath(window.location.pathname)) return;
    try {
      const response = await fetch('/es/locale-map.json', { cache: 'no-cache' });
      if (!response.ok) return;
      const manifest = await response.json();
      if (!manifest.enabled || !Array.isArray(manifest.paths)) return;
      const source = new URL(window.location.href);
      const path = source.pathname.replace(/^\/(?:zh|de|es|fr|it|pt|nl|sv|da|ru)(?=\/|$)/, '') || '/';
      if (!manifest.paths.includes(path)) return;
      const href = '/es' + (path === '/index.html' ? '/' : path) + source.search + source.hash;
      const menu = document.getElementById('langMenu');
      if (!menu) return;
      const existing = menu.querySelector('a[hreflang="es"]');
      if (existing) {
        existing.href = href;
        return;
      }
      const link = document.createElement('a');
      link.className = 'lang-item';
      link.hreflang = 'es';
      link.lang = 'es';
      link.href = href;
      link.textContent = 'Español';
      menu.append(link);
    } catch {
      // An unavailable locale manifest must not interfere with existing navigation.
    }
  }

  function removeOldHreflang() {
    document.querySelectorAll('link[data-wk-hreflang]').forEach(function (l) {
      l.parentNode && l.parentNode.removeChild(l);
    });
  }

  function injectHreflang() {
    if (extraLocale(window.location.pathname)) return;
    if (isDePath(window.location.pathname) || isEsPath(window.location.pathname)) return;
    if (document.querySelector('link[rel="alternate"][hreflang="en"]:not([data-wk-hreflang])')) {
      removeOldHreflang();
      return;
    }

    var pathname = normPath(window.location.pathname);
    var rawSearch = window.location.search || '';
    var search = rawSearch;
    var enAbs;
    var zhAbs;

    // Filter/search URLs are catalog UI states in this phase, not separate indexable pages.
    // Keep hreflang aligned with the clean canonical URLs produced by scripts/seo.js/HTML.
    var enKeyForSearch = enPathKey(isZhPath(pathname) ? stripZhPrefix(pathname) : pathname);
    if (enKeyForSearch === '/product-center.html' || enKeyForSearch === '/all-products.html') {
      search = '';
    } else if (enKeyForSearch === '/product-detail.html') {
      try {
        var sku = (new URLSearchParams(rawSearch).get('sku') || '').trim();
        search = sku ? '?sku=' + encodeURIComponent(sku) : '';
      } catch (e) {
        search = '';
      }
    }

    var seo = PRODUCTION_ORIGIN;
    var racegateDeprecatedStub = pathname === '/racegate-type.html' || pathname === '/zh/racegate-type.html';

    if (isZhPath(pathname)) {
      zhAbs = absolutize(seo, pathname, search);
      var enPath = stripZhPrefix(pathname);
      var enKey = enPathKey(enPath);
      if (!hasEnMirror(enKey)) {
        enAbs = enHomeUrl(seo, search);
      } else if (enKey === '/index.html') {
        enAbs = enHomeUrl(seo, search);
      } else {
        enAbs = absolutize(seo, enKey, search);
      }
    } else {
      var enKey2 = enPathKey(pathname);
      if (pathname === '/' || pathname === '/index.html' || enKey2 === '/index.html') {
        enAbs = enHomeUrl(seo, search);
      } else {
        enAbs = absolutize(seo, enKey2, search);
      }
      zhAbs = absolutize(seo, getZhPathForEnPath(pathname), search);
    }

    if (!zhAbs) {
      zhAbs = absolutize(seo, '/zh/index.html', search);
    }

    if (racegateDeprecatedStub) {
      enAbs = absolutize(seo, '/product-center.html', '?cat=racegate');
      zhAbs = absolutize(seo, '/zh/product-center.html', '?cat=racegate');
    }

    removeOldHreflang();
    [
      ['en', enAbs],
      ['zh-CN', zhAbs],
      ['x-default', enAbs]
    ].forEach(function (pair) {
      var link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', pair[0]);
      link.setAttribute('href', pair[1]);
      link.setAttribute('data-wk-hreflang', '1');
      document.head.appendChild(link);
    });
  }

  window.wkBilingual = {
    /** Navigation / locale switch (local origin on localhost). */
    BASE: getNavOrigin(),
    PRODUCTION_ORIGIN: PRODUCTION_ORIGIN,
    getNavOrigin: getNavOrigin,
    localizedPageHref: localizedPageHref,
    getLocaleSwitchUrl: getLocaleSwitchUrl,
    injectHreflang: injectHreflang,
    isZhPath: isZhPath,
    stripZhPrefix: stripZhPrefix,
    getZhPathForEnPath: getZhPathForEnPath,
    hasEnMirror: hasEnMirror
  };
  window.wkBilingualInjectHreflang = injectHreflang;

  /**
   * URL is the source of truth for UI language.
   * Does not read localStorage (used by multilang.js and product scripts).
   */
  window.wkResolvePageLanguage = function () {
    try {
      var p = String(window.location.pathname || '').replace(/\\/g, '/');
      if (p === '/zh' || p.indexOf('/zh/') === 0) return 'zh';
      if (isDePath(p)) return 'de';
      if (isEsPath(p)) return 'es';
      if (extraLocale(p)) return extraLocale(p);
    } catch (e) {}
    return 'en';
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachExtraNavigation);
    document.addEventListener('DOMContentLoaded', attachLocaleNav);
    document.addEventListener('DOMContentLoaded', attachGermanNavigation);
    document.addEventListener('DOMContentLoaded', attachSpanishNavigation);
  } else {
    attachExtraNavigation();
    attachLocaleNav();
    attachGermanNavigation();
    attachSpanishNavigation();
  }

  async function attachExtraNavigation() {
    var menu = document.querySelector('#langMenu');
    if (!menu) return;
    await Promise.all(Object.keys(EXTRA_LOCALES).map(async function (locale) {
      try {
        var response = await fetch('/' + locale + '/locale-map.json', {cache: 'no-cache'});
        if (!response.ok) return;
        var manifest = await response.json();
        var path = location.pathname.replace(/^\/(?:zh|de|es|fr|it|pt|nl|sv|da|ru)(?=\/|$)/, '') || '/';
        if (!manifest.enabled || !Array.isArray(manifest.paths) || !manifest.paths.includes(path)) return;
        if (menu.querySelector('[data-lang="' + locale + '"]')) return;
        var link = document.createElement('a');
        link.className = 'lang-item';
        link.dataset.lang = locale;
        link.hreflang = manifest.hreflang || locale;
        link.lang = link.hreflang;
        link.href = '/' + locale + (path === '/index.html' ? '/' : path) + location.search + location.hash;
        link.textContent = EXTRA_LOCALES[locale];
        if (extraLocale(location.pathname) === locale) {
          link.classList.add('active', 'is-active');
          link.setAttribute('aria-current', 'page');
        }
        menu.appendChild(link);
      } catch (error) { /* An unreleased locale cannot break existing navigation. */ }
    }));
  }
})();
