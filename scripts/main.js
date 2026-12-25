// 主要JavaScript功能
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    enhanceCareersNavigation();
    initNavigation();
    initScrollEffects();
    initBackToTop();
    initModals();
    initFormValidation();
    initAnimations();
    initHeroVideo();
    renderHeroSlides();
    initHeroCarouselSz();

    // New homepage redesign (safe no-op on other pages)
    initHomeRedesign();

    initSearch(); // ✅ Search overlay + redirect

    initCookieConsent();
});

// ------------------------------
// Cookie consent + customer cookie
// ------------------------------
const WK_COOKIE_CONSENT = 'wk_cookie_consent';
const WK_CUSTOMER_ID = 'wk_customer_id';

function wkSetCookie(name, value, days) {
    try {
        const maxAge = Math.max(0, Math.floor(days * 24 * 60 * 60));
        const encoded = encodeURIComponent(String(value ?? ''));
        document.cookie = `${encodeURIComponent(name)}=${encoded}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;
    } catch (e) {}
}

function wkGetCookie(name) {
    try {
        const target = `${encodeURIComponent(name)}=`;
        const parts = String(document.cookie || '').split(';');
        for (const part of parts) {
            const p = part.trim();
            if (p.startsWith(target)) return decodeURIComponent(p.slice(target.length));
        }
    } catch (e) {}
    return '';
}

function wkRandomId() {
    try {
        if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
            const bytes = new Uint8Array(16);
            window.crypto.getRandomValues(bytes);
            return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
        }
    } catch (e) {}
    return String(Date.now()) + Math.random().toString(16).slice(2);
}

function wkReadConsent() {
    const raw = wkGetCookie(WK_COOKIE_CONSENT);
    if (!raw) return null;
    try {
        const obj = JSON.parse(raw);
        if (!obj || typeof obj !== 'object') return null;
        return {
            necessary: true,
            preferences: !!obj.preferences,
            analytics: !!obj.analytics,
            ts: Number(obj.ts || 0)
        };
    } catch {
        return null;
    }
}

function wkWriteConsent(consent) {
    const payload = {
        preferences: !!(consent && consent.preferences),
        analytics: !!(consent && consent.analytics),
        ts: Date.now()
    };
    wkSetCookie(WK_COOKIE_CONSENT, JSON.stringify(payload), 365);
}

function wkEnsureCustomerIdCookie() {
    const existing = wkGetCookie(WK_CUSTOMER_ID);
    if (existing) return existing;
    const id = wkRandomId();
    wkSetCookie(WK_CUSTOMER_ID, id, 365);
    return id;
}

function wkMaybeTranslate() {
    // Multi-lang can load before or after main.js depending on page.
    const tryTranslate = () => {
        if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
            window.multiLang.translatePage();
            return true;
        }
        return false;
    };
    if (tryTranslate()) return;
    let tries = 0;
    const timer = setInterval(() => {
        tries += 1;
        if (tryTranslate() || tries > 80) clearInterval(timer);
    }, 50);
}

function initCookieConsent() {
    // Avoid duplicating UI
    if (document.getElementById('wkCookieBanner')) return;

    const existingConsent = wkReadConsent();
    if (existingConsent) {
        if (existingConsent.preferences) wkEnsureCustomerIdCookie();
        window.wkCookieConsent = {
            get: () => wkReadConsent() || { necessary: true, preferences: false, analytics: false, ts: 0 },
            open: () => {
                const modal = document.getElementById('wkCookieModal');
                if (modal) modal.classList.add('is-open');
            }
        };
        return;
    }

    const cookieZh = String(document.documentElement.lang || '').toLowerCase().startsWith('zh');
    const cookieCopy = cookieZh ? {
        title: 'Cookie 设置',
        text: '我们使用必要 Cookie 保障网站运行，并仅在您同意后启用统计分析。',
        reject: '全部拒绝', customize: '自定义', accept: '全部接受',
        settings: 'Cookie 偏好设置', close: '关闭',
        necessary: '必要 Cookie（始终启用）', preferences: '偏好 Cookie', analytics: '统计分析 Cookie', save: '保存设置'
    } : {
        title: 'Cookie Settings',
        text: 'We use necessary cookies to operate the site and enable analytics only with your consent.',
        reject: 'Reject all', customize: 'Customize', accept: 'Accept all',
        settings: 'Cookie Preferences', close: 'Close',
        necessary: 'Necessary cookies (always on)', preferences: 'Preference cookies', analytics: 'Analytics cookies', save: 'Save settings'
    };

    // Banner
    const banner = document.createElement('div');
    banner.id = 'wkCookieBanner';
    banner.className = 'wk-cookie-banner';
    banner.innerHTML = `
        <div class="wk-cookie-banner__card" role="dialog" aria-modal="false">
            <div class="wk-cookie-banner__text" style="flex:1; min-width: 240px;">
                <div class="wk-cookie-banner__title" data-translate="cookie_title">${cookieCopy.title}</div>
                <div class="wk-cookie-banner__desc" data-translate="cookie_text">${cookieCopy.text}</div>
            </div>
            <div class="wk-cookie-banner__actions">
                <button type="button" class="btn btn-secondary" data-wk-cookie="reject" data-translate="cookie_reject_all">${cookieCopy.reject}</button>
                <button type="button" class="btn btn-secondary" data-wk-cookie="customize" data-translate="cookie_customize">${cookieCopy.customize}</button>
                <button type="button" class="btn btn-primary" data-wk-cookie="accept" data-translate="cookie_accept_all">${cookieCopy.accept}</button>
            </div>
        </div>
    `;
    document.body.appendChild(banner);

    // Modal
    const modal = document.createElement('div');
    modal.id = 'wkCookieModal';
    modal.className = 'wk-cookie-modal';
    modal.innerHTML = `
        <div class="wk-cookie-modal__panel" role="dialog" aria-modal="true">
            <div class="wk-cookie-modal__head">
                <div class="wk-cookie-modal__title" data-translate="cookie_settings_title">${cookieCopy.settings}</div>
                <button type="button" class="btn btn-secondary" data-wk-cookie="close" data-translate="cookie_close">${cookieCopy.close}</button>
            </div>
            <div class="wk-cookie-modal__body">
                <div class="wk-cookie-row">
                    <div class="wk-cookie-row__label" data-translate="cookie_category_necessary">${cookieCopy.necessary}</div>
                    <input type="checkbox" checked disabled aria-hidden="true" />
                </div>
                <div class="wk-cookie-row">
                    <div class="wk-cookie-row__label" data-translate="cookie_category_preferences">${cookieCopy.preferences}</div>
                    <input id="wkCookiePref" type="checkbox" />
                </div>
                <div class="wk-cookie-row">
                    <div class="wk-cookie-row__label" data-translate="cookie_category_analytics">${cookieCopy.analytics}</div>
                    <input id="wkCookieAnalytics" type="checkbox" />
                </div>
            </div>
            <div class="wk-cookie-modal__foot">
                <button type="button" class="btn btn-primary" data-wk-cookie="save" data-translate="cookie_save">${cookieCopy.save}</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => modal.classList.remove('is-open');
    const openModal = () => modal.classList.add('is-open');

    const setAndApply = (consent) => {
        wkWriteConsent(consent);
        if (consent && consent.preferences) wkEnsureCustomerIdCookie();
        banner.remove();
        closeModal();
        window.wkCookieConsent = {
            get: () => wkReadConsent() || { necessary: true, preferences: false, analytics: false, ts: 0 },
            open: openModal
        };
        document.dispatchEvent(new CustomEvent('wk:consent-change', {
            detail: { analytics: !!(consent && consent.analytics) }
        }));
    };

    banner.querySelectorAll('[data-wk-cookie]').forEach((el) => {
        el.addEventListener('click', () => {
            const action = el.getAttribute('data-wk-cookie');
            if (action === 'accept') setAndApply({ necessary: true, preferences: true, analytics: true });
            if (action === 'reject') setAndApply({ necessary: true, preferences: false, analytics: false });
            if (action === 'customize') openModal();
        });
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    modal.querySelectorAll('[data-wk-cookie]').forEach((el) => {
        el.addEventListener('click', () => {
            const action = el.getAttribute('data-wk-cookie');
            if (action === 'close') closeModal();
            if (action === 'save') {
                const preferences = !!document.getElementById('wkCookiePref')?.checked;
                const analytics = !!document.getElementById('wkCookieAnalytics')?.checked;
                setAndApply({ necessary: true, preferences, analytics });
            }
        });
    });

    window.wkCookieConsent = {
        get: () => wkReadConsent() || { necessary: true, preferences: false, analytics: false, ts: 0 },
        open: openModal
    };

    wkMaybeTranslate();
}

function initHomeRedesign() {
    // Safer homepage detection: run when the new homepage hooks exist.
    // This prevents accidental no-op if <body class="home"> is missing.
    const hasHomeHooks = !!document.getElementById('heroSlider');
    const isHome = (document.body && document.body.classList.contains('home')) || hasHomeHooks;
    if (!isHome) return;

    renderHomeHeroSlider();
    initHomeHeroSlider();

    renderTrustedByWall();
    renderHomeBestSellers();

    // If multilang already exists (or appears later), ensure newly-injected nodes translate.
    if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
        window.multiLang.translatePage();
    }
}

// Always-available image placeholder to avoid broken UI even if assets are missing.
const WK_PLACEHOLDER_IMG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">'
        + '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">'
        + '<stop offset="0" stop-color="#f1f5f9"/>'
        + '<stop offset="1" stop-color="#e2e8f0"/>'
        + '</linearGradient></defs>'
        + '<rect width="1200" height="800" fill="url(#g)"/>'
        + '<rect x="120" y="120" width="960" height="560" rx="28" fill="#ffffff" opacity="0.55"/>'
        + '<path d="M420 510l110-140 120 150 90-90 160 190H420z" fill="#cbd5e1"/>'
        + '<circle cx="470" cy="350" r="46" fill="#cbd5e1"/>'
        + '</svg>'
    );

/** Root-relative asset paths -> site-root URLs (works from /zh/... pages). */
function wkPublicAssetUrl(u) {
    if (u == null || u === '') return u;
    const s = String(u).trim();
    if (/^(https?:|data:|\/\/)/i.test(s)) return s;
    let suffix = '';
    let base = s;
    const q = s.indexOf('?');
    const h = s.indexOf('#');
    let cut = s.length;
    if (q >= 0) cut = Math.min(cut, q);
    if (h >= 0) cut = Math.min(cut, h);
    if (cut < s.length) {
        base = s.slice(0, cut);
        suffix = s.slice(cut);
    }
    let resolved;
    if (typeof window.wkRootAssetUrl === 'function') {
        try {
            resolved = window.wkRootAssetUrl(base);
        } catch (e) {
            resolved = null;
        }
    }
    if (resolved == null) {
        const x = base.replace(/^\.\//, '');
        resolved = x.startsWith('/') ? x : '/' + x;
    }
    return resolved + suffix;
}

/** EN path + query -> /zh/... when on Chinese mirror (see products.js / bilingual-routing.js). */
function wkLocalizedInternalLinkSafe(href) {
    if (href == null || href === '') return href;
    const s = String(href).trim();
    if (/^(https?:|mailto:|tel:|#)/i.test(s)) return s;
    const normalized = s.startsWith('/') ? s : '/' + s.replace(/^\.\//, '');
    if (typeof window.wkLocalizedPageHref === 'function') {
        return window.wkLocalizedPageHref(normalized);
    }
    if (typeof window.wkLocalizedInternalLink === 'function') {
        try {
            return window.wkLocalizedInternalLink(normalized);
        } catch (e) {
            /* ignore */
        }
    }
    return normalized;
}

function getCurrentLangSafe() {
    // URL is authoritative: /zh/ => zh, root English pages => en (see bilingual-routing.js wkResolvePageLanguage).
    try {
        if (typeof window.wkResolvePageLanguage === 'function') {
            return window.wkResolvePageLanguage();
        }
    } catch (e) {}
    try {
        const p = String(window.location.pathname || '').replace(/\\/g, '/');
        if (p === '/zh' || p.startsWith('/zh/')) return 'zh';
    } catch (e2) {}
    try {
        if (window.multiLang && typeof window.multiLang.getCurrentLanguage === 'function') {
            return window.multiLang.getCurrentLanguage() || 'en';
        }
    } catch (e3) {}
    try {
        if (typeof getLang === 'function') {
            const g = getLang();
            return g === 'zh' ? 'zh' : 'en';
        }
    } catch (e4) {}
    const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    return htmlLang.startsWith('zh') ? 'zh' : 'en';
}

function waitForProductManager(cb, tries = 0) {
    const pm = window.productManager;
    if (pm && Array.isArray(pm.products)) {
        cb(pm);
        return;
    }
    if (tries > 200) {
        cb(null);
        return;
    }
    setTimeout(() => waitForProductManager(cb, tries + 1), 50);
}

function getLocalizedField(product, baseKey) {
    const lang = (getCurrentLangSafe() || 'en').toLowerCase();
    if (!product) return '';
    if (baseKey === 'name' && typeof window.WK_productDisplayName === 'function') {
        return window.WK_productDisplayName(product, lang);
    }
    if ((baseKey === 'short' || baseKey === 'description') && typeof window.WK_productLocalizedDescription === 'function') {
        return window.WK_productLocalizedDescription(product, lang);
    }
    const base = product[baseKey];
    if (lang === 'zh') return product[`${baseKey}Zh`] || base || '';
    if (lang === 'en') return product[`${baseKey}En`] || base || '';
    return product[`${baseKey}En`] || product[`${baseKey}Zh`] || base || '';
}

function getCategoryTranslateKey(cat) {
    const map = {
        tents: 'category_tents',
        flags: 'category_flags',
        displays: 'category_displays',
        accessories: 'category_accessories',
        furniture: 'category_furniture',
        custom: 'category_custom',
        lightbox: 'category_lightbox',
        inflatable: 'category_inflatable'
    };
    return map[String(cat || '').trim()] || '';
}

// ------------------------------
// New Hero Slider (homepage)
// ------------------------------
function getHomeHeroSlides() {
    // Use real filenames from /images/hero (verified in repo)
    return [
        {
            image: 'images/hero/waikwan-brand.png',
            imageAlt: 'Wai Kwan Tent — tents, flags and portable displays',
            keyPrefix: 'home_hero_0',
            variant: 'event-poster',
            secondaryHref: '/news/index.html',
            secondaryLabelKey: 'home_hero_canton_news_cta'
        },
        {
            image: window.matchMedia('(max-width: 767px)').matches
                ? 'images/hero/canton-fair-140-phase-3-2026-waikwan-768-hq.webp'
                : 'images/hero/canton-fair-140-phase-3-2026-waikwan-1536-hq.webp',
            keyPrefix: 'home_hero_0',
            imageAlt: 'WaiKwan at the 140th Canton Fair Phase 3, booth 12.1F29-30',
            variant: 'event-poster',
            clickHref: '/news/the-140th-canton-fair-phase-3.html',
            clickHrefLocalized: false,
            tertiaryHref: '/news/the-140th-canton-fair-phase-3.html',
            tertiaryHrefLocalized: false,
            tertiaryLabelKey: 'home_hero_canton_news_cta',
            secondaryHref: 'all-products.html'
        },
        {
            image: 'images/hero/2026-shanghai-international-advertising-exhibition-waikwan.webp',
            keyPrefix: 'home_hero_4',
            imageAlt: 'WaiKwan invitation to SIGN CHINA 2026 in Shanghai, booth W3D08, 15 to 17 September 2026',
            variant: 'event-poster',
            clickHref: '/news/sign-china-2026-shanghai.html',
            tertiaryHref: '/news/sign-china-2026-shanghai.html',
            tertiaryLabelKey: 'home_hero_shanghai_news_cta',
            secondaryHref: 'all-products.html'
        },
        {
            image: 'images/hero/pop-up-canopy-tent-10x10-blue-trade-show-booth.jpg',
            keyPrefix: 'home_hero_1',
            imageAlt: 'Custom printed 10x10 pop-up canopy tent for outdoor event booth',
            secondaryHref: 'product-center.html?cat=tents'
        },
        {
            image: 'images/hero/custom-beach-flags-feather-teardrop-flags-outdoor.png',
            keyPrefix: 'home_hero_2',
            imageAlt: 'Custom beach flags with feather and teardrop flag pole systems',
            secondaryHref: 'product-center.html?cat=flags'
        },
        // Cache-bust to ensure the updated JPEG shows immediately.
        {
            image: 'images/hero/aluminum-profile-fabric-light-box-display-wall.jpeg?v=20260123',
            keyPrefix: 'home_hero_3',
            imageAlt: 'Aluminum profile fabric light box display wall for trade show booth',
            variant: 'light',
            secondaryHref: 'product-center.html?cat=displays'
        }
    ];
}

function renderHomeHeroSlider() {
    const root = document.getElementById('heroSlider');
    if (!root) return;

    const slides = getHomeHeroSlides();
    root.innerHTML = '';

    slides.forEach((s, i) => {
        const slide = document.createElement('article');
        slide.className = 'wk-hero-slide' + (i === 0 ? ' is-active' : '');
        slide.setAttribute('data-index', String(i));
        // Root-absolute URL + encodeURI so non-ASCII filenames work in CSS url() from /zh/... too.
        const image = window.matchMedia('(max-width: 780px)').matches ? (s.imageMobile || s.image) : s.image;
        const bgUrl = wkPublicAssetUrl(String(image || ''));
        const variant = String(s.variant || '').toLowerCase();
        if (variant === 'light') {
            slide.classList.add('wk-hero-slide--light');
        }
        if (variant === 'invite') {
            slide.classList.add('wk-hero-slide--invite');
        }
        if (variant === 'event-poster') {
            slide.classList.add('wk-hero-slide--invite', 'wk-hero-slide--light', 'wk-hero-slide--event-poster');
        }
        slide.dataset.bgUrl = bgUrl;

        if (s.keyPrefix) {
            const titleKey = `${s.keyPrefix}_title`;
            const subtitleKey = `${s.keyPrefix}_subtitle`;
            const kickerKey = `${s.keyPrefix}_kicker`;
            const rawSecondary = (s.secondaryHref && String(s.secondaryHref).trim()) || 'product-center.html';
            const secondaryHref = wkLocalizedInternalLinkSafe(rawSecondary);
            const rawClickHref = s.clickHref && String(s.clickHref).trim();
            const clickHref = rawClickHref
                ? (s.clickHrefLocalized === false
                    ? (rawClickHref.startsWith('/') ? rawClickHref : '/' + rawClickHref.replace(/^\.\//, ''))
                    : wkLocalizedInternalLinkSafe(rawClickHref))
                : '';
            const rawTertiaryHref = s.tertiaryHref && String(s.tertiaryHref).trim();
            const tertiaryHref = rawTertiaryHref
                ? (s.tertiaryHrefLocalized === false
                    ? (rawTertiaryHref.startsWith('/') ? rawTertiaryHref : '/' + rawTertiaryHref.replace(/^\.\//, ''))
                    : wkLocalizedInternalLinkSafe(rawTertiaryHref))
                : '';
            const tertiaryAction = tertiaryHref
                ? `<a class="btn btn-secondary" href="${tertiaryHref}" data-translate="${s.tertiaryLabelKey || 'home_hero_canton_news_cta'}"></a>`
                : '';
            const titleTag = 'h2';
            const trustRow =
                s.keyPrefix === 'home_hero_0' && !s.secondaryLabelKey
                    ? `
                    <div class="wk-hero-trust" role="list" data-translate-aria-label="home_hero_trust_aria">
                        <span class="wk-hero-trust__item" data-translate="home_hero_trust_1" role="listitem"></span>
                        <span class="wk-hero-trust__item" data-translate="home_hero_trust_2" role="listitem"></span>
                        <span class="wk-hero-trust__item" data-translate="home_hero_trust_3" role="listitem"></span>
                    </div>`
                    : '';

            const imageAlt = String(s.imageAlt || '').replace(/"/g, '&quot;');
            const backgroundMarkup = clickHref
                ? `<a class="wk-hero-bg-link" href="${clickHref}" aria-label="${imageAlt}"><span class="wk-hero-bg" role="img" aria-label="${imageAlt}"></span></a>`
                : `<div class="wk-hero-bg" role="img" aria-label="${imageAlt}"></div>`;

            slide.innerHTML = `
            ${backgroundMarkup}
            ${variant === 'event-poster' && tertiaryHref ? `<a class="btn btn-primary wk-hero-event-news" href="${tertiaryHref}" data-translate="${s.tertiaryLabelKey}"></a>` : ''}
            <div class="wk-hero-overlay" aria-hidden="true"></div>
            <div class="wk-hero-inner">
                <div class="wk-hero-content">
                    <div class="wk-hero-kicker" data-translate="${kickerKey}"></div>
                    <${titleTag} class="wk-hero-title" data-translate="${titleKey}"></${titleTag}>
                    <p class="wk-hero-sub" data-translate="${subtitleKey}"></p>
                    <div class="wk-hero-actions">
                        <a class="btn btn-primary" href="${wkLocalizedInternalLinkSafe('/contact-us.html#getQuoteForm')}" data-translate="cta_primary"></a>
                        <a class="btn btn-secondary" href="${secondaryHref}" data-translate="${s.secondaryLabelKey || 'cta_secondary'}"></a>
                        ${tertiaryAction}
                    </div>
                    ${trustRow}
                </div>
            </div>
        `;
        }

        // Also set the bg inline for maximum compatibility (avoids CSS var parsing issues).
        const bgEl = slide.querySelector('.wk-hero-bg');
        if (bgEl && i === 0) bgEl.style.backgroundImage = `url("${bgUrl}")`;
        root.appendChild(slide);
    });

    // Other backgrounds load only when their slide is shown.

    // Build dots
    const dotsWrap = document.getElementById('heroDots');
    if (dotsWrap) {
        dotsWrap.innerHTML = '';
        slides.forEach((_, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'wk-hero-dot' + (i === 0 ? ' is-active' : '');
            b.setAttribute('aria-label', `Slide ${i + 1}`);
            b.addEventListener('click', () => window.__wkHeroGoTo && window.__wkHeroGoTo(i, true));
            dotsWrap.appendChild(b);
        });
    }
}

function initHomeHeroSlider() {
    const root = document.getElementById('heroSlider');
    if (!root) return;

    const slides = Array.from(root.querySelectorAll('.wk-hero-slide'));
    if (!slides.length) return;

    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    const dotsWrap = document.getElementById('heroDots');

    let idx = slides.findIndex((s) => s.classList.contains('is-active'));
    if (idx < 0) idx = 0;

    const setActive = (i) => {
        const background = slides[i].querySelector('.wk-hero-bg');
        if (background && slides[i].dataset.bgUrl) {
            background.style.backgroundImage = `url("${slides[i].dataset.bgUrl}")`;
        }
        slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
        if (dotsWrap) {
            Array.from(dotsWrap.children).forEach((d, k) => d.classList.toggle('is-active', k === i));
        }
    };

    let timer = null;
    const stop = () => {
        if (timer) window.clearInterval(timer);
        timer = null;
    };
    const start = () => {
        stop();
        timer = window.setInterval(() => goTo(idx + 1, false), 5000);
    };

    const goTo = (i, user = false) => {
        idx = (i + slides.length) % slides.length;
        setActive(idx);
        if (user) start();
    };

    // Expose for dots to call even if rendered before init
    window.__wkHeroGoTo = goTo;

    prevBtn && prevBtn.addEventListener('click', () => goTo(idx - 1, true));
    nextBtn && nextBtn.addEventListener('click', () => goTo(idx + 1, true));

    // Pause on hover
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);

    setActive(idx);
    start();
}

// ------------------------------
// Popular Categories (homepage)
// ------------------------------
function renderHomeCategoryGrid() {
    const grid = document.getElementById('homeCategoryGrid');
    if (!grid) return;

    // Category IDs are based on the existing filtering convention: all-products.html?cat=...
    // and the product.category IDs present in scripts/products.js.
    // Order matches main buyer journeys: tents → flags → displays → light boxes → accessories
    const categories = [
        { id: 'tents', img: 'images/hero/pop-up-canopy-tent-10x10-blue-trade-show-booth.jpg', imgAlt: 'Custom printed pop-up canopy tent for outdoor events', titleKey: 'home_cat_tents_title', descKey: 'home_cat_tents_desc' },
        { id: 'flags', img: 'images/hero/custom-beach-flags-feather-teardrop-flags-outdoor.png', imgAlt: 'Custom beach flags with feather and teardrop pole systems', titleKey: 'home_cat_flags_title', descKey: 'home_cat_flags_desc' },
        { id: 'displays', img: 'images/hero/aluminum-profile-fabric-light-box-display-wall.jpeg?v=20260123', imgAlt: 'Portable fabric display wall and light box system', titleKey: 'home_cat_displays_title', descKey: 'home_cat_displays_desc' },
        { id: 'lightbox', img: 'news/images/APPPEXPO2026/apppexpo-2026-shanghai-10.jpg', imgAlt: 'SEG light box display booth at exhibition', titleKey: 'home_cat_lightbox_title', descKey: 'home_cat_lightbox_desc' },
        { id: 'accessories', img: 'images/products/accessories/flag-accessories/beach-flag-bases-accessories-hero.png', imgAlt: 'Beach flag bases and outdoor display accessories', titleKey: 'home_cat_accessories_title', descKey: 'home_cat_accessories_desc' }
    ];

    grid.innerHTML = '';
    categories.forEach((c) => {
        const wrap = document.createElement('div');
        let wrapClass = c.id === 'lightbox' ? 'wk-cat-card-wrap wk-cat-card-wrap--lightbox' : 'wk-cat-card-wrap';
        if (c.id === 'tents') wrapClass += ' wk-cat-card-wrap--featured';
        wrap.className = wrapClass;

        const hubHref = wkLocalizedInternalLinkSafe(`/product-center.html?cat=${encodeURIComponent(c.id)}`);
        const catalogHref = wkLocalizedInternalLinkSafe(`/all-products.html?cat=${encodeURIComponent(c.id)}`);

        const imgSrc = wkPublicAssetUrl(c.img);
        const imgAlt = String(c.imgAlt || '').replace(/"/g, '&quot;');
        const mediaHtml = imgSrc
            ? `<img class="wk-card-img" src="${imgSrc}" alt="${imgAlt}" loading="lazy" decoding="async" onerror="this.src='${WK_PLACEHOLDER_IMG}'" />`
            : `<div class="wk-card-placeholder" aria-hidden="true"><i class="fas fa-layer-group"></i></div>`;

        wrap.innerHTML = `
            <a class="wk-card wk-cat-card wk-cat-card__primary" href="${hubHref}">
                <div class="wk-card-media">${mediaHtml}</div>
                <div class="wk-card-body">
                    <h3 class="wk-card-title" data-translate="${c.titleKey}"></h3>
                    <p class="wk-card-desc" data-translate="${c.descKey}"></p>
                    <div class="wk-card-link" data-translate="home_cat_cta_hub"></div>
                </div>
            </a>
            <a class="wk-cat-card__catalog" href="${catalogHref}" data-translate="home_cat_browse_catalog"></a>
        `;
        grid.appendChild(wrap);
    });
}

function renderCanopyPriorityStrip() {
    const root = document.getElementById('wkCanopyPriority');
    if (!root) return;

    const links = [
        { href: '/canopy-tents.html', key: 'home_canopy_pri_hub' },
        { href: '/pop-up-canopy-tents.html', key: 'home_canopy_pri_pop_generic' },
        { href: '/product-center.html?cat=tents', key: 'nav_cat_tents' },
        { href: '/custom-canopy-tent-manufacturer.html', key: 'nav_sol_canopy' },
        { href: '/pop-up-canopy-tent-manufacturer.html', key: 'nav_sub_canopy_pop_mfg' },
        { href: '/all-products.html?cat=tents', key: 'home_canopy_pri_all_skus' }
    ];

    const chips = links
        .map((x) => {
            const h = wkLocalizedInternalLinkSafe(x.href);
            return (
                `<a class="wk-canopy-priority__chip btn btn-secondary" href="${h}">`
                + `<span data-translate="${x.key}"></span>`
                + `</a>`
            );
        })
        .join('');

    root.innerHTML = `
        <div class="wk-canopy-priority__inner">
            <div class="wk-canopy-priority__head">
                <div class="wk-canopy-priority__title" data-translate="home_canopy_priority_title"></div>
                <p class="wk-canopy-priority__hint" data-translate="home_canopy_priority_hint"></p>
            </div>
            <div class="wk-canopy-priority__chips">${chips}</div>
        </div>
    `;

    if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
        window.multiLang.translatePage();
    }
}

// ------------------------------
// Trusted By (homepage)
// ------------------------------
function renderTrustedByWall() {
    const grid = document.getElementById('trustedByGrid');
    if (!grid) return;

    // If a logo list is provided in the future, render it.
    // Otherwise render translated, neutral "badge" labels (no broken images).
    const logos = Array.isArray(window.TRUSTED_BY_LOGOS) ? window.TRUSTED_BY_LOGOS : [];
    grid.innerHTML = '';
    grid.removeAttribute('aria-hidden');

    if (logos.length) {
        logos.slice(0, 12).forEach((src) => {
            const item = document.createElement('div');
            item.className = 'wk-logo-badge';
            item.innerHTML = `<img class="wk-logo-img" src="${wkPublicAssetUrl(String(src))}" alt="Customer brand logo" loading="lazy" decoding="async" onerror="this.style.display='none'" />`;
            grid.appendChild(item);
        });
        return;
    }

    const badgeKeys = [
        'home_trusted_badge_1',
        'home_trusted_badge_2',
        'home_trusted_badge_3',
        'home_trusted_badge_4',
        'home_trusted_badge_5',
        'home_trusted_badge_6',
        'home_trusted_badge_7',
        'home_trusted_badge_8',
        'home_trusted_badge_9',
        'home_trusted_badge_10'
    ];

    badgeKeys.forEach((k) => {
        const badge = document.createElement('div');
        badge.className = 'wk-logo-badge wk-logo-badge--text';
        badge.setAttribute('data-translate', k);
        grid.appendChild(badge);
    });
}

// ------------------------------
// Best Sellers (homepage)
// ------------------------------
function computeBestSellers(products, limit = 6) {
    const list = Array.isArray(products) ? products.slice() : [];
    if (!list.length) return [];

    // 1) If dataset has explicit best-seller signals, use them.
    //    - rank (number): sort ascending
    //    - flags: isPopular / featured / bestSeller / bestseller
    const hasRank = list.some((p) => p && typeof p.rank === 'number');
    if (hasRank) {
        return list
            .slice()
            .sort((a, b) => {
                const ra = (a && typeof a.rank === 'number') ? a.rank : Number.POSITIVE_INFINITY;
                const rb = (b && typeof b.rank === 'number') ? b.rank : Number.POSITIVE_INFINITY;
                if (ra !== rb) return ra - rb;
                return String((a && a.id) || '').localeCompare(String((b && b.id) || ''));
            })
            .slice(0, limit);
    }

    const hasFlag = list.some((p) => p && (p.isPopular === true || p.featured === true || p.bestSeller === true || p.bestseller === true));
    if (hasFlag) {
        const flagged = list.filter((p) => p && (p.isPopular || p.featured || p.bestSeller || p.bestseller));
        return (flagged.length ? flagged : list).slice(0, limit);
    }

    // 2) Fallback: tags contain any of the configured keywords
    const keywords = ['best', 'bestseller', 'hot', 'popular', 'top', 'recommended'];
    const hasKeyword = (p) => {
        const tags = (p && p.tags) ? String(p.tags) : '';
        const kw = Array.isArray(p && p.keywords) ? p.keywords.join(' ') : (p && p.keywords ? String(p.keywords) : '');
        const model = (p && p.model) ? String(p.model) : '';
        const name = (p && (p.nameEn || p.name || '')) ? String(p.nameEn || p.name || '') : '';
        const hay = `${tags} ${kw} ${model} ${name}`.toLowerCase();
        return keywords.some((k) => hay.includes(k));
    };

    const flagged = list.filter(hasKeyword);
    if (flagged.length) return flagged.slice(0, limit);

    // 3) Final fallback: first N products (deterministic)
    return list.slice(0, limit);
}

function renderHomeBestSellers() {
    const grid = document.getElementById('bestSellersGrid');
    if (!grid) return;

    const render = (products) => {
        grid.innerHTML = '';
        const picked = computeBestSellers(products, 6);
        if (!picked.length) {
            const empty = document.createElement('div');
            empty.className = 'wk-empty';
            empty.setAttribute('data-translate', 'home_best_sellers_empty');
            grid.appendChild(empty);
            return;
        }

        picked.forEach((p) => {
            const safeProduct = p || {};
            const name = getLocalizedField(safeProduct, 'name') || String(safeProduct.model || safeProduct.id || '');
            const shortDesc = getLocalizedField(safeProduct, 'short') || '';
            const resolved = (window.WK_getProductCardImage && typeof window.WK_getProductCardImage === 'function')
                ? window.WK_getProductCardImage(safeProduct)
                : '';
            let img = resolved || safeProduct.image || (Array.isArray(safeProduct.images) ? safeProduct.images[0] : '') || WK_PLACEHOLDER_IMG;
            if (img && !String(img).startsWith('data:')) img = wkPublicAssetUrl(img);
            const catKey = getCategoryTranslateKey(safeProduct.category);

            const preferredSku = (safeProduct && safeProduct.sku != null && String(safeProduct.sku).trim() !== '')
                ? String(safeProduct.sku).trim()
                : (safeProduct && safeProduct.id != null ? String(safeProduct.id).trim() : '');
            const typeHrefRaw = (typeof window.WK_getProductTypePageUrl === 'function')
                ? window.WK_getProductTypePageUrl(safeProduct)
                : '';
            const typeHref = typeHrefRaw ? wkLocalizedInternalLinkSafe(typeHrefRaw) : '';
            const detailHref = preferredSku
                ? wkLocalizedInternalLinkSafe(`/product-detail.html?sku=${encodeURIComponent(preferredSku)}`)
                : wkLocalizedInternalLinkSafe(`/all-products.html?cat=${encodeURIComponent(safeProduct.category || 'all')}`);
            const primaryHref = typeHref || detailHref;
            const primaryTranslate = typeHref ? 'view_type_button' : 'view_details';
            const btnClass = typeHref ? 'btn btn-secondary product-type-btn' : 'btn btn-secondary product-details-btn';

            const card = document.createElement('div');
            card.className = 'wk-card wk-product-card';
            card.innerHTML = `
                <a class="wk-product-media" href="${primaryHref}" aria-label="${String(name).replace(/"/g, '&quot;')}">
                    <img class="wk-product-img" src="${img}" alt="${String(name).replace(/"/g, '&quot;')}" loading="lazy" decoding="async" onerror="this.src='${WK_PLACEHOLDER_IMG}'" />
                </a>
                <div class="wk-card-body">
                    <div class="wk-product-title">${name}</div>
                    <div class="wk-product-specs">
                        ${safeProduct.model ? `<span class="wk-tag">${String(safeProduct.model)}</span>` : ''}
                        ${catKey ? `<span class="wk-tag" data-translate="${catKey}"></span>` : ''}
                    </div>
                    ${shortDesc ? `<div class="wk-product-desc">${String(shortDesc).replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>` : ''}
                    <div class="wk-product-actions">
                        <a class="${btnClass}" href="${primaryHref}" data-translate="${primaryTranslate}"></a>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    };

    waitForProductManager((pm) => {
        const products = pm && Array.isArray(pm.products) ? pm.products : [];
        render(products);
        if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
            window.multiLang.translatePage();
        }
    });
}

// Re-render dynamic product text when language switches (titles/descriptions are not data-translate).
document.addEventListener('languageChanged', () => {
    if (!document.getElementById('bestSellersGrid')) return;
    renderHomeBestSellers();
});

// ------------------------------
// Resources (homepage)
// ------------------------------
function renderHomeResources() {
    const grid = document.getElementById('resourcesGrid');
    if (!grid) return;

    const items = [
        { href: '#faq-moq', titleKey: 'home_resource_1_title', descKey: 'home_resource_1_desc' },
        { href: '#faq-printing', titleKey: 'home_resource_2_title', descKey: 'home_resource_2_desc' },
        { href: '#faq-shipping', titleKey: 'home_resource_3_title', descKey: 'home_resource_3_desc' },
        { href: '#faq-files', titleKey: 'home_resource_4_title', descKey: 'home_resource_4_desc' }
    ];

    grid.innerHTML = '';
    items.forEach((it) => {
        const a = document.createElement('a');
        a.className = 'wk-card wk-resource-card';
        a.href = it.href;
        a.innerHTML = `
            <div class="wk-card-body">
                <h3 class="wk-card-title" data-translate="${it.titleKey}"></h3>
                <p class="wk-card-desc" data-translate="${it.descKey}"></p>
                <div class="wk-card-link" data-translate="home_resource_cta"></div>
            </div>
        `;
        grid.appendChild(a);
    });
}

/** Breakpoint: mobile drawer + accordion (must match CSS min-width 769px / max-width 768px). */
const WK_NAV_MOBILE_MAX = 768;

function wkMatchMobileNavMedia() {
    if (typeof window.matchMedia !== 'function') return null;
    try {
        return window.matchMedia(`(max-width: ${WK_NAV_MOBILE_MAX}px)`);
    } catch (e) {
        return null;
    }
}

function wkIsMobileNavViewport() {
    const mq = wkMatchMobileNavMedia();
    if (mq) {
        try {
            return mq.matches;
        } catch (e2) {
            /* ignore */
        }
    }
    return window.innerWidth <= WK_NAV_MOBILE_MAX;
}

/**
 * Mobile nav: close other open 2nd-level accordions inside the same Products dropdown panel.
 * (Desktop hover is unchanged; this only affects touch / mobile menu open state.)
 */
function wkCloseNestedSubmenuPeers(dropdownMenuEl, exceptWrapper) {
    if (!dropdownMenuEl) return;
    dropdownMenuEl.querySelectorAll(':scope > .dropdown-item-with-submenu.is-open').forEach((w) => {
        if (w === exceptWrapper) return;
        w.classList.remove('is-open');
        const tr = w.querySelector(':scope > a[aria-expanded]');
        if (tr) tr.setAttribute('aria-expanded', 'false');
    });
}

/**
 * When true, first tap on Tents/Flags/Displays/Furniture parent rows toggles nested accordion (mobile drawer or touch devices).
 * When false, rely on CSS :hover for desktop pointer users — do not intercept click.
 * (Previously inverted max-width check broke nested toggles entirely below 768px.)
 */
function wkShouldToggleNestedSubmenuOnClick() {
    /* Mobile uses #wkMobileNav drawer, not .nav-menu — desktop flyout uses hover; touch laptops use (hover:none). */
    try {
        if (window.matchMedia('(hover: none)').matches) return true;
    } catch (e) { /* ignore */ }
    return false;
}

function wkMobileNavResetNestedInSection(sectionEl) {
    if (!sectionEl) return;
    sectionEl.querySelectorAll('.wk-mobile-nav__nest.is-open').forEach((nest) => {
        nest.classList.remove('is-open');
        const b = nest.querySelector('.wk-mobile-nav__nest-trigger');
        const bd = nest.querySelector('.wk-mobile-nav__nest-body');
        if (b) b.setAttribute('aria-expanded', 'false');
        if (bd) bd.hidden = true;
    });
}

function wkMobileNavResetSections(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('.wk-mobile-nav__section.is-open').forEach((sec) => {
        wkMobileNavResetNestedInSection(sec);
        sec.classList.remove('is-open');
        const tr = sec.querySelector(':scope > .wk-mobile-nav__trigger');
        const pan = sec.querySelector(':scope > .wk-mobile-nav__panel');
        if (tr) tr.setAttribute('aria-expanded', 'false');
        if (pan) pan.hidden = true;
    });
}

function wkRebuildMobileNavFromDesktop() {
    const root = document.getElementById('wkMobileNavRoot');
    const source = document.querySelector('#wk-primary-nav') || document.querySelector('.nav-menu');
    if (!root || !source) return;

    root.innerHTML = '';

    source.querySelectorAll(':scope > li').forEach((li) => {
        if (li.classList.contains('nav-item-dropdown')) {
            const section = document.createElement('div');
            section.className = 'wk-mobile-nav__section';
            const srcTrigger = li.querySelector(':scope > a');
            const panel = li.querySelector(':scope > .dropdown-menu');

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'wk-mobile-nav__trigger';
            btn.setAttribute('aria-expanded', 'false');
            const lbl = document.createElement('span');
            lbl.className = 'wk-mobile-nav__trigger-label';
            if (srcTrigger) {
                const clone = srcTrigger.cloneNode(true);
                clone.querySelectorAll('i').forEach((i) => i.remove());
                lbl.innerHTML = clone.innerHTML;
            }
            const chev = document.createElement('i');
            chev.className = 'fas fa-chevron-down wk-mobile-nav__chev';
            chev.setAttribute('aria-hidden', 'true');
            btn.appendChild(lbl);
            btn.appendChild(chev);

            const sub = document.createElement('div');
            sub.className = 'wk-mobile-nav__panel';
            sub.hidden = true;

            if (panel) {
                Array.from(panel.children).forEach((child) => {
                    if (child.matches && child.matches('a[href]')) {
                        const a = child.cloneNode(true);
                        a.classList.add('wk-mobile-nav__leaf');
                        sub.appendChild(a);
                    } else if (child.matches && child.matches('.dropdown-item-with-submenu')) {
                        const ra = child.querySelector(':scope > a[href]');
                        const rsub = child.querySelector(':scope > .dropdown-submenu');
                        if (!ra || !rsub) return;

                        const nest = document.createElement('div');
                        nest.className = 'wk-mobile-nav__nest';

                        const nbtn = document.createElement('button');
                        nbtn.type = 'button';
                        nbtn.className = 'wk-mobile-nav__nest-trigger';
                        nbtn.setAttribute('aria-expanded', 'false');
                        const nl = document.createElement('span');
                        nl.className = 'wk-mobile-nav__nest-label';
                        const rclone = ra.cloneNode(true);
                        rclone.querySelectorAll('i, .wk-submenu-caret').forEach((x) => {
                            if (x.classList && x.classList.contains('wk-submenu-caret')) x.remove();
                            else if (x.tagName === 'I') x.remove();
                        });
                        nl.innerHTML = rclone.innerHTML;
                        const nchev = document.createElement('i');
                        nchev.className = 'fas fa-chevron-down wk-mobile-nav__chev';
                        nchev.setAttribute('aria-hidden', 'true');
                        nbtn.appendChild(nl);
                        nbtn.appendChild(nchev);

                        const nbody = document.createElement('div');
                        nbody.className = 'wk-mobile-nav__nest-body';
                        nbody.hidden = true;
                        rsub.querySelectorAll('a[href]').forEach((la) => {
                            const cl = la.cloneNode(true);
                            cl.classList.add('wk-mobile-nav__leaf');
                            nbody.appendChild(cl);
                        });

                        nbtn.addEventListener('click', (ev) => {
                            ev.preventDefault();
                            ev.stopPropagation();
                            const will = !nest.classList.contains('is-open');
                            sub.querySelectorAll(':scope > .wk-mobile-nav__nest.is-open').forEach((nx) => {
                                if (nx !== nest) {
                                    nx.classList.remove('is-open');
                                    const nb = nx.querySelector('.wk-mobile-nav__nest-trigger');
                                    const nbd = nx.querySelector('.wk-mobile-nav__nest-body');
                                    if (nb) nb.setAttribute('aria-expanded', 'false');
                                    if (nbd) nbd.hidden = true;
                                }
                            });
                            nest.classList.toggle('is-open', will);
                            nbtn.setAttribute('aria-expanded', will ? 'true' : 'false');
                            nbody.hidden = !will;
                        });

                        nest.appendChild(nbtn);
                        nest.appendChild(nbody);
                        sub.appendChild(nest);
                    }
                });
            }

            btn.addEventListener('click', (ev) => {
                ev.preventDefault();
                ev.stopPropagation();
                const willOpen = !section.classList.contains('is-open');
                root.querySelectorAll(':scope > .wk-mobile-nav__section.is-open').forEach((s) => {
                    if (s !== section) {
                        wkMobileNavResetNestedInSection(s);
                        s.classList.remove('is-open');
                        const t = s.querySelector('.wk-mobile-nav__trigger');
                        const p = s.querySelector('.wk-mobile-nav__panel');
                        if (t) t.setAttribute('aria-expanded', 'false');
                        if (p) p.hidden = true;
                    }
                });
                section.classList.toggle('is-open', willOpen);
                btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
                sub.hidden = !willOpen;
            });

            section.appendChild(btn);
            section.appendChild(sub);
            root.appendChild(section);
        } else {
            const a = li.querySelector(':scope > a[href]');
            if (!a) return;
            const link = a.cloneNode(true);
            link.classList.add('wk-mobile-nav__leaf', 'wk-mobile-nav__top-link');
            link.querySelectorAll('i').forEach((i) => i.remove());
            root.appendChild(link);
        }
    });
}

function wkEnsureMobileNavShell() {
    let el = document.getElementById('wkMobileNav');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'wkMobileNav';
    el.className = 'wk-mobile-nav';
    el.setAttribute('aria-hidden', 'true');
    el.hidden = true;
    el.innerHTML =
        '<div class="wk-mobile-nav__backdrop" data-wk-mobile-nav-backdrop="1" aria-hidden="true"></div>' +
        '<div class="wk-mobile-nav__sheet" role="dialog" aria-label="Main navigation">' +
        '<div class="wk-mobile-nav__scroll" id="wkMobileNavRoot"></div>' +
        '</div>';
    document.body.appendChild(el);
    return el;
}

/**
 * Separate mobile drawer (body > #wkMobileNav) — not a restyled .nav-menu dropdown.
 * Call after enhanceTentsDropdown / enhanceFlagsDropdown / … so clones include injected submenus.
 */
function WK_bindMobileNavSystem(hamburger) {
    const shell = wkEnsureMobileNavShell();
    const root = document.getElementById('wkMobileNavRoot');

    function lockScroll(locked) {
        document.body.style.overflow = locked ? 'hidden' : '';
        document.body.style.height = locked ? '100%' : '';
        document.documentElement.style.overflow = locked ? 'hidden' : '';
        if (locked) document.body.classList.add('no-scroll');
        else document.body.classList.remove('no-scroll');
    }

    function close() {
        shell.classList.remove('is-open');
        shell.hidden = true;
        shell.setAttribute('aria-hidden', 'true');
        wkMobileNavResetSections(root);
        if (hamburger) {
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
        document.body.classList.remove('wk-nav-mobile-open');
        lockScroll(false);
        document.querySelectorAll('.nav-item-dropdown.is-expanded').forEach((el) => {
            el.classList.remove('is-expanded');
            const tr = el.querySelector(':scope > a');
            if (tr) tr.setAttribute('aria-expanded', 'false');
        });
        document.querySelectorAll('.dropdown-item-with-submenu.is-open').forEach((el) => {
            el.classList.remove('is-open');
            const ax = el.querySelector('a[aria-expanded]');
            if (ax) ax.setAttribute('aria-expanded', 'false');
        });
        const legacyBackdrop = document.getElementById('wkNavMobileBackdrop');
        if (legacyBackdrop) legacyBackdrop.classList.remove('is-visible');
    }

    function openDrawer() {
        wkRebuildMobileNavFromDesktop();
        shell.classList.add('is-open');
        shell.hidden = false;
        shell.setAttribute('aria-hidden', 'false');
        document.body.classList.add('wk-nav-mobile-open');
        lockScroll(true);
        if (hamburger) {
            hamburger.classList.add('active');
            hamburger.setAttribute('aria-expanded', 'true');
        }
        if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
            window.multiLang.translatePage();
        }
    }

    function toggle() {
        if (shell.classList.contains('is-open')) close();
        else openDrawer();
    }

    window.wkCloseMobileNav = close;
    window.wkRebuildMobileNavFromDesktop = wkRebuildMobileNavFromDesktop;

    if (hamburger) {
        hamburger.setAttribute('aria-controls', 'wkMobileNav');
        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            toggle();
        });
        hamburger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle();
            }
        });
    }

    const bd = shell.querySelector('[data-wk-mobile-nav-backdrop]');
    if (bd) bd.addEventListener('click', close);

    root.addEventListener('click', (e) => {
        const a = e.target.closest('a.wk-mobile-nav__leaf[href]');
        if (!a) return;
        const href = a.getAttribute('href') || '';
        if (href.startsWith('#') && href.length > 1) {
            e.preventDefault();
            const id = href.slice(1);
            const target = document.getElementById(id);
            if (target) {
                const top = target.getBoundingClientRect().top + window.scrollY - 72;
                window.scrollTo({ top, behavior: 'smooth' });
            }
            close();
            return;
        }
        close();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') close();
    });

    try {
        const mqDesktop = window.matchMedia(`(min-width: ${WK_NAV_MOBILE_MAX + 1}px)`);
        const onVp = () => {
            if (mqDesktop.matches) close();
        };
        if (typeof mqDesktop.addEventListener === 'function') mqDesktop.addEventListener('change', onVp);
        else mqDesktop.addListener(onVp);
    } catch (e) {
        /* ignore */
    }

    try {
        window.addEventListener('orientationchange', () => {
            window.setTimeout(() => {
                if (!wkIsMobileNavViewport()) close();
            }, 100);
        });
    } catch (e2) {
        /* ignore */
    }

    document.addEventListener('languageChanged', () => {
        if (shell.classList.contains('is-open')) {
            wkRebuildMobileNavFromDesktop();
            if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
                window.multiLang.translatePage();
            }
        }
    });

    return { close, openDrawer, toggle, shell };
}

// 导航功能
function normalizePrimaryMenu() {
 const nav = document.querySelector('.navbar .nav-menu');
 if (!nav) return;
 nav.innerHTML = "\n        <li class=\"nav-item-dropdown\">\n          <a href=\"product-center.html\" class=\"nav-link\">\n            <span class=\"zh\" data-translate=\"nav_section_products\">Products</span><span class=\"en\" data-translate=\"nav_section_products\">Products</span>\n            <i class=\"fas fa-chevron-down\" aria-hidden=\"true\"></i>\n          </a>\n          <div class=\"dropdown-menu\">\n            <a href=\"product-center.html\" data-nav=\"product-center\"><span class=\"zh\" data-translate=\"nav_product_center\">Products</span><span class=\"en\" data-translate=\"nav_product_center\">Products</span></a>\n            <a href=\"./all-products.html\" data-nav=\"all-products\"><span class=\"zh\" data-translate=\"nav_all_products\">Browse Products</span><span class=\"en\" data-translate=\"nav_all_products\">Browse Products</span></a>\n            <a href=\"product-center.html?cat=tents\"><span class=\"zh\" data-translate=\"nav_cat_tents\">Canopy Tents</span><span class=\"en\" data-translate=\"nav_cat_tents\">Canopy Tents</span></a>\n            <a href=\"product-center.html?cat=flags\"><span class=\"zh\" data-translate=\"nav_cat_flags_poles\">Flags &amp; Poles</span><span class=\"en\" data-translate=\"nav_cat_flags_poles\">Flags &amp; Poles</span></a>\n            <a href=\"product-center.html?cat=displays\"><span class=\"zh\" data-translate=\"nav_cat_displays\">Display Systems</span><span class=\"en\" data-translate=\"nav_cat_displays\">Display Systems</span></a>\n            <a href=\"product-center.html?cat=lightbox\"><span class=\"zh\" data-translate=\"nav_light_boxes_nav\">Light Boxes</span><span class=\"en\" data-translate=\"nav_light_boxes_nav\">Light Boxes</span></a>\n          </div>\n        </li>\n        <li class=\"nav-item-dropdown\">\n          <a href=\"index.html#factory-strength\" class=\"nav-link\">\n            <span class=\"zh\" data-translate=\"nav_section_solutions\">Solutions</span><span class=\"en\" data-translate=\"nav_section_solutions\">Solutions</span>\n            <i class=\"fas fa-chevron-down\" aria-hidden=\"true\"></i>\n          </a>\n          <div class=\"dropdown-menu\">\n            <a href=\"index.html#factory-strength\"><span class=\"zh\" data-translate=\"nav_oem_odm\">OEM / ODM</span><span class=\"en\" data-translate=\"nav_oem_odm\">OEM / ODM</span></a>\n            <a href=\"custom-canopy-tent-manufacturer.html\"><span class=\"zh\" data-translate=\"nav_sol_canopy\">Custom Canopy Tents</span><span class=\"en\" data-translate=\"nav_sol_canopy\">Custom Canopy Tents</span></a>\n            <a href=\"beach-flag-supplier.html\"><span class=\"zh\" data-translate=\"nav_sol_beach_flags\">Beach Flag Supplier</span><span class=\"en\" data-translate=\"nav_sol_beach_flags\">Beach Flag Supplier</span></a>\n            <a href=\"portable-display-systems.html\"><span class=\"zh\" data-translate=\"nav_sol_portable_display\">Portable Display Systems</span><span class=\"en\" data-translate=\"nav_sol_portable_display\">Portable Display Systems</span></a>\n          </div>\n        </li>\n        <li class=\"nav-item-dropdown\">\n          <a href=\"faq.html\" class=\"nav-link\">\n            <span class=\"zh\" data-translate=\"nav_section_customer_service\">Customer Service</span><span class=\"en\" data-translate=\"nav_section_customer_service\">Customer Service</span>\n            <i class=\"fas fa-chevron-down\" aria-hidden=\"true\"></i>\n          </a>\n          <div class=\"dropdown-menu\">\n            <a href=\"faq.html\"><span class=\"zh\" data-translate=\"nav_faq\">FAQ</span><span class=\"en\" data-translate=\"nav_faq\">FAQ</span></a>\n                        <a href=\"about-us.html\"><span class=\"zh\" data-translate=\"nav_about_us\">About Us</span><span class=\"en\" data-translate=\"nav_about_us\">About Us</span></a>\n            <a href=\"contact-us.html\"><span class=\"zh\" data-translate=\"nav_contact\">Contact</span><span class=\"en\" data-translate=\"nav_contact\">Contact</span></a>\n            <a href=\"news/index.html\"><span class=\"zh\" data-translate=\"nav_news_resources\">News &amp; Resources</span><span class=\"en\" data-translate=\"nav_news_resources\">News &amp; Resources</span></a>\n            <a href=\"index.html#footer-social\"><span class=\"zh\" data-translate=\"nav_follow_us\">Follow Us</span><span class=\"en\" data-translate=\"nav_follow_us\">Follow Us</span></a>\n                        <a href=\"/careers.html\" data-nav-careers=\"1\"><span data-translate=\"nav_careers\">Careers</span></a>\n          </div>\n        </li>\n      ";
 nav.querySelectorAll('a[href]').forEach(a => {
  const href = a.getAttribute('href');
  if (!/^(https?:|#|mailto:|tel:)/.test(href)) a.href = wkLocalizedInternalLinkSafe('/' + href.replace(/^\.?\//, ''));
 });
}

function initNavigation() {
    normalizePrimaryMenu();
    enhanceCareersNavigation();
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const categoryCards = document.querySelectorAll('.category-card');
    
    // 滚动时导航栏样式变化
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // 产品分类卡片点击事件（统一跳转到对应分类页，避免首页滚动/筛选逻辑导致“跳回产品中心但内容缺失”）
    // 注意：product-center.html 上的分类卡片已经有 inline onclick，这里不重复接管。
    const categoryLandingMap = {
        tents: 'product-center.html?cat=tents',
        flags: 'product-center.html?cat=flags',
        displays: 'products-displays.html',
        accessories: 'products-accessories.html',
        furniture: 'furniture-type.html?type=table-chair-stool-toilet',
        custom: 'product-center.html?cat=custom',
    };

    categoryCards.forEach((card) => {
        card.addEventListener('click', (e) => {
            // If the card already has an inline click handler (e.g. on product-center.html), don't override it.
            if (card.getAttribute('onclick')) return;

            const category = (card.dataset.category || '').trim();
            const href = categoryLandingMap[category];
            if (!href) return;

            // Prevent any other delegated handlers from trying to hijack the click.
            e.preventDefault();
            e.stopPropagation();
            window.location.href = href;
        });
    });
    
    function closeMobileNavIfOpen() {
        if (typeof window.wkCloseMobileNav === 'function') {
            window.wkCloseMobileNav();
        }
    }

    document.addEventListener('click', (e) => {
        if (e.target.closest('.category-card a')) closeMobileNavIfOpen();
    });

    if (navMenu && !navMenu.id) {
        navMenu.id = 'wk-primary-nav';
    }
    if (hamburger) {
        hamburger.setAttribute('role', 'button');
        hamburger.setAttribute('tabindex', '0');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    /* Desktop-only dropdown tree (hover/flyout). Mobile uses body > #wkMobileNav (WK_bindMobileNavSystem). */
    enhanceProductsDropdownExtras();
    enhanceFlagsDropdown();
    enhanceTentsDropdown();
    enhanceInflatableDropdown();
    enhanceDisplaysDropdown();
    enhanceRacegateDropdown();
    enhanceFurnitureDropdown();
    ensureProductCenterDropdownHasLightbox();
    enhanceLightboxDropdown();
    ensureProductCenterDropdownHasAccessories();
    ensureAboutAndResourcesNavigation();

    WK_bindMobileNavSystem(hamburger);

    document.body.classList.remove('no-scroll');
    
    // 平滑滚动到锚点（仅对当前页面的 #xxx 生效；跨页到 contact-us.html 等不拦截）
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href') || '';
            if (!href.startsWith('#')) return;

            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 70; // 导航栏高度
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                if (typeof window.wkCloseMobileNav === 'function') {
                    window.wkCloseMobileNav();
                }
            }
        });
    });
    
    // 高亮当前页面部分
    window.addEventListener('scroll', highlightCurrentSection);
    
    // 自动高亮当前导航项（基于路径）
    (function() {
        const path = location.pathname.split('/').pop() || location.href.split('/').pop();
        document.querySelectorAll('[data-nav]').forEach(a => {
            a.classList.remove('active');
            const navValue = a.getAttribute('data-nav');
            if ((path === 'product-center.html' && navValue === 'product-center') ||
                (path === 'all-products.html' && navValue === 'all-products')) {
                a.classList.add('active');
            }
        });
    })();
}

function enhanceProductsDropdownExtras() {
    // Add missing entries to the top-nav Products dropdown.
    // This keeps navigation consistent across many static HTML pages.
    const menus = Array.from(document.querySelectorAll('.nav-item-dropdown .dropdown-menu'));
    if (!menus.length) return;

    const extras = [];

    const isProductsMenu = (menu) => {
        const links = Array.from(menu.querySelectorAll('a[href]'));
        const hasTents = links.some((a) => (a.getAttribute('href') || '').toLowerCase().includes('cat=tents'));
        const hasFlags = links.some((a) => (a.getAttribute('href') || '').toLowerCase().includes('cat=flags'));
        return hasTents && hasFlags;
    };

    menus.forEach((menu) => {
        if (!isProductsMenu(menu)) return;

        const existing = Array.from(menu.querySelectorAll('a[href]')).map((a) => a.getAttribute('href') || '');
        const raceGateLink = Array.from(menu.querySelectorAll('a[href]')).find((a) => {
            const h = (a.getAttribute('href') || '').trim();
            return /cat=racegate/i.test(h);
        });

        extras.forEach((x) => {
            if (existing.includes(x.href)) return;
            const a = document.createElement('a');
            a.href = x.href;

            // Use bilingual spans controlled by CSS (.zh/.en) and populated by multilang.
            const zh = document.createElement('span');
            zh.className = 'zh';
            zh.setAttribute('data-translate', x.key);

            const en = document.createElement('span');
            en.className = 'en';
            en.setAttribute('data-translate', x.key);

            a.appendChild(zh);
            a.appendChild(en);

            // Insert before Race Gate if possible; otherwise append.
            if (raceGateLink && raceGateLink.parentElement === menu) {
                menu.insertBefore(a, raceGateLink);
            } else {
                menu.appendChild(a);
            }
        });
    });
}

function ensureAboutAndResourcesNavigation() {
    const nav = document.querySelector('#wk-primary-nav') || document.querySelector('.nav-menu');
    if (!nav) return;
    const local = wkLocalizedInternalLinkSafe;
    const hasTopLink = (needle) => Array.from(nav.querySelectorAll(':scope > li > a[href]')).some((a) => {
        const href = (a.getAttribute('href') || '').toLowerCase();
        return href.includes(needle);
    });
    const label = (zhText, enText) => {
        const frag = document.createDocumentFragment();
        const zh = document.createElement('span');
        zh.className = 'zh';
        zh.textContent = zhText;
        const en = document.createElement('span');
        en.className = 'en';
        en.textContent = enText;
        frag.appendChild(zh);
        frag.appendChild(en);
        return frag;
    };
    const createDropdown = (id, topHref, zhText, enText, items) => {
        const li = document.createElement('li');
        li.className = 'nav-item-dropdown';
        li.setAttribute('data-nav-extra', id);
        const top = document.createElement('a');
        top.href = topHref;
        top.className = 'nav-link';
        top.appendChild(label(zhText, enText));
        const icon = document.createElement('i');
        icon.className = 'fas fa-chevron-down';
        icon.setAttribute('aria-hidden', 'true');
        top.appendChild(icon);
        const menu = document.createElement('div');
        menu.className = 'dropdown-menu';
        items.forEach((item) => {
            const a = document.createElement('a');
            a.href = item.href;
            a.appendChild(label(item.zh, item.en));
            menu.appendChild(a);
        });
        li.appendChild(top);
        li.appendChild(menu);
        return li;
    };
    const support = Array.from(nav.children).find((li) => {
        const a = li.querySelector(':scope > a[href]');
        const href = (a && a.getAttribute('href') || '').toLowerCase();
        return href.includes('faq.html') || href.includes('contact-us.html');
    });
    if (!hasTopLink('about-us.html') && !nav.querySelector('[data-nav-extra="about"]')) {
        const about = createDropdown('about', local('about-us.html'), '关于伟群', 'About WaiKwan', [
            { href: local('about-us.html'), zh: '公司介绍', en: 'Company Profile' },
            { href: local('manufacturing-capabilities.html'), zh: '制造能力', en: 'Manufacturing Capabilities' },
            { href: local('contact-us.html'), zh: '联系我们', en: 'Contact Us' }
        ]);
        nav.insertBefore(about, support || null);
    }
    if (!nav.querySelector('[data-nav-extra="resources"]')) {
        const resources = createDropdown('resources', local('news/index.html'), '资源', 'Resources', [
            { href: local('news/index.html'), zh: '新闻与采购指南', en: 'News & Guides' },
            { href: local('site-map.html#seo-guides'), zh: 'B2B 采购指南', en: 'B2B Sourcing Guides' },
            { href: local('faq.html'), zh: '常见问题', en: 'FAQ Hub' },
            { href: local('all-products.html'), zh: '全部产品目录', en: 'All Products Catalog' },
            { href: local('site-map.html'), zh: '网站地图', en: 'Site Map' }
        ]);
        nav.insertBefore(resources, support || null);
    }
}


function enhanceInflatableDropdown() {
    const rows = [
        ['inflatable-three-leg-tent', '三脚充气帐篷', 'Three-Leg Inflatable Tent', 'Dreibeiniges aufblasbares Zelt'],
        ['inflatable-double-chair', '双人充气椅子', 'Two-Seat Inflatable Chair', 'Aufblasbarer Zweisitzer'],
        ['inflatable-single-chair', '单人充气椅子', 'Single-Seat Inflatable Chair', 'Aufblasbarer Einzelsessel'],
        ['inflatable-column', '充气柱', 'Inflatable Display Column', 'Aufblasbare Werbesäule'],
        ['inflatable-arch', '充气拱门', 'Inflatable Arch', 'Aufblasbarer Torbogen'],
        ['inflatable', '充气帐篷', 'Inflatable Tent', 'Aufblasbares Zelt']
    ];
    const lang = /^\/de\//.test(location.pathname) ? 'de' : getCurrentLangSafe();
    const label = (zh, en, de) => lang === 'de' ? de : lang === 'zh' ? zh : en;
    document.querySelectorAll('.dropdown-menu').forEach(menu => {
        if (!menu.querySelector('[data-tents-submenu]') || menu.querySelector('[data-inflatable-submenu]')) return;
        const wrapper = document.createElement('div');
        wrapper.className = 'dropdown-item-with-submenu';
        wrapper.dataset.inflatableSubmenu = '1';
        const link = document.createElement('a');
        link.href = wkLocalizedInternalLinkSafe('/product-center.html?cat=inflatable');
        link.textContent = label('充气系列', 'Inflatable Series', 'Aufblasbare Produkte');
        link.setAttribute('aria-haspopup', 'true');
        link.setAttribute('aria-expanded', 'false');
        const caret = document.createElement('span');
        caret.className = 'wk-submenu-caret'; caret.textContent = '›'; link.appendChild(caret);
        const sub = document.createElement('div'); sub.className = 'dropdown-submenu';
        const overview = document.createElement('a'); overview.href = link.href;
        overview.textContent = label('查看全部充气产品', 'All Inflatable Products', 'Alle aufblasbaren Produkte'); sub.appendChild(overview);
        rows.forEach(([type, zh, en, de]) => {
            const a = document.createElement('a');
            a.href = wkLocalizedInternalLinkSafe('/tent-type.html?type=' + type);
            a.textContent = label(zh, en, de); sub.appendChild(a);
        });
        wrapper.append(link, sub);
        menu.querySelector('[data-tents-submenu]').after(wrapper);
        link.addEventListener('click', event => {
            if (!wkShouldToggleNestedSubmenuOnClick()) return;
            event.preventDefault();
            const open = wrapper.classList.contains('is-open');
            if (!open) wkCloseNestedSubmenuPeers(menu, wrapper);
            wrapper.classList.toggle('is-open');
            link.setAttribute('aria-expanded', String(!open));
        });
    });
}

function enhanceTentsDropdown() {
    // Find the Products dropdown menu on the current page.
    const menus = Array.from(document.querySelectorAll('.nav-item-dropdown .dropdown-menu'));
    if (!menus.length) return;

    const getCurrentLang = () => getCurrentLangSafe();

    const fallback = [
        { type: 'folding30', nameEn: '30 Square Tube Frame Iron', nameZh: '30 方管铁架' },
        { type: 'folding40', nameEn: '40 Hexagon Aluminum Frame', nameZh: '40 六角铝合金架' },
        { type: 'folding50', nameEn: '50 Hexagon Aluminum Frame', nameZh: '50 六角铝合金架' },
        { type: 'star_1', nameEn: 'Star Tent (Type 1)', nameZh: '星星帐篷（款式1）' },
        { type: 'star_2', nameEn: 'Star Tent (Type 2)', nameZh: '星星帐篷（款式2）' },
        { type: 'awning', nameEn: 'Awning Tent', nameZh: '天幕帐篷' },
        { type: 'six_sided', nameEn: 'Six-sided Tent', nameZh: '六边帐篷' },
        { type: 'inflatable', nameEn: 'Inflatable Tent', nameZh: '充气帐篷' }
    ];

    const getTypes = () => [{"type":"folding30","nameEn":"30 Square Tube Iron Frame","nameZh":"30 方管铁架"},{"type":"folding40","nameEn":"40 Hexagon Aluminum Frame","nameZh":"40 六角铝合金架"},{"type":"folding50","nameEn":"50 Hexagon Aluminum Frame","nameZh":"50 六角铝合金架"},{"type":"star_1","nameEn":"Star Tent (Type 1)","nameZh":"星星帐篷（款式1）"},{"type":"star_2","nameEn":"Star Tent (Type 2)","nameZh":"星星帐篷（款式2）"},{"type":"awning","nameEn":"Awning Tent","nameZh":"天幕帐篷"},{"type":"six_sided","nameEn":"Six-sided Tent","nameZh":"六边帐篷"},{"type":"inflatable","nameEn":"Inflatable Tent","nameZh":"充气帐篷"},{"type":"inflatable-three-leg-tent","nameEn":"Three-Leg Inflatable Tent","nameZh":"三脚充气帐篷"},{"type":"inflatable-single-chair","nameEn":"Single-Seat Inflatable Chair","nameZh":"单人充气椅"},{"type":"inflatable-double-chair","nameEn":"Two-Seat Inflatable Chair","nameZh":"双人充气椅"},{"type":"inflatable-arch","nameEn":"Inflatable Arch","nameZh":"充气拱门"},{"type":"inflatable-column","nameEn":"Inflatable Display Column","nameZh":"充气圆柱"}].filter((item) => !item.type.startsWith("inflatable-"));

    // Tent series: all go to tent-type.html?type=… (procurement hub), not product-detail PDP.
    const getTentTypeHref = (type) => {
        const key = String(type || '').trim();
        return wkLocalizedInternalLinkSafe(`/tent-type.html?type=${encodeURIComponent(key)}`);
    };

    const shouldTapToOpen = () => wkShouldToggleNestedSubmenuOnClick();

    menus.forEach((menu) => {
        // Prevent double-inject.
        if (menu.querySelector('.dropdown-item-with-submenu[data-tents-submenu="1"]')) return;

        const links = Array.from(menu.querySelectorAll('a[href]'));
        const tentsLink = links.find((a) => {
            const href = (a.getAttribute('href') || '').toLowerCase();
            return href.includes('cat=tents') || href.includes('category=tents');
        });

        if (!tentsLink) return;

        const wrapper = document.createElement('div');
        wrapper.className = 'dropdown-item-with-submenu';
        wrapper.setAttribute('data-tents-submenu', '1');

        // Move the existing anchor into the wrapper.
        const parent = tentsLink.parentElement;
        if (!parent) return;
        parent.insertBefore(wrapper, tentsLink);
        wrapper.appendChild(tentsLink);

        tentsLink.setAttribute('aria-haspopup', 'true');
        tentsLink.setAttribute('aria-expanded', 'false');

        // Add indicator on the right.
        if (!tentsLink.querySelector('.wk-submenu-caret')) {
            const caret = document.createElement('span');
            caret.className = 'wk-submenu-caret';
            caret.textContent = '›';
            tentsLink.appendChild(caret);
        }

        const sub = document.createElement('div');
        sub.className = 'dropdown-submenu';

        // Overview link
        const overview = document.createElement('a');
        overview.href = wkLocalizedInternalLinkSafe('/tent-type.html');
        overview.setAttribute('data-translate', 'ui_overview');
        overview.textContent = '';
        sub.appendChild(overview);

        [
            { href: '/custom-canopy-tent-manufacturer.html', key: 'nav_sol_canopy' }
        ].forEach((row) => {
            const a = document.createElement('a');
            a.href = wkLocalizedInternalLinkSafe(row.href);
            const zh = document.createElement('span');
            zh.className = 'zh';
            zh.setAttribute('data-translate', row.key);
            const en = document.createElement('span');
            en.className = 'en';
            en.setAttribute('data-translate', row.key);
            a.appendChild(zh);
            a.appendChild(en);
            sub.appendChild(a);
        });

        const blackFrameLink = document.createElement('a');
        blackFrameLink.href = wkLocalizedInternalLinkSafe('/products/3x3-standard-black-flat-tube-canopy-frame.html');
        blackFrameLink.innerHTML = '<span class="zh">普通黑金刚扁管帐篷架</span><span class="en">Standard Black Flat-Tube Canopy Frame</span>';
        sub.appendChild(blackFrameLink);

        const types = getTypes();

        types.forEach((t) => {
            const a = document.createElement('a');
            a.href = getTentTypeHref(t.type);

            // Use bilingual spans so language switching never leaves English in zh mode (or vice versa).
            const zh = document.createElement('span');
            zh.className = 'zh';
            zh.textContent = t.nameZh || t.nameEn || t.type;
            const en = document.createElement('span');
            en.className = 'en';
            en.textContent = t.nameEn || t.nameZh || t.type;
            a.appendChild(zh);
            a.appendChild(en);
            sub.appendChild(a);
        });

        // Accessories (配件) - tent accessories hub (same UX as flag bases & accessories)
        const accessoriesLink = document.createElement('a');
        accessoriesLink.href = wkLocalizedInternalLinkSafe('/tent-type.html?type=tent_accessories');
        accessoriesLink.setAttribute('data-translate', 'tents_hub_accessories_title');
        accessoriesLink.textContent = '';
        sub.appendChild(accessoriesLink);

        wrapper.appendChild(sub);

        if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
            window.multiLang.translatePage();
        }

        // On touch/mobile, first tap opens submenu instead of navigating.
        tentsLink.addEventListener('click', (e) => {
            if (!shouldTapToOpen()) return;
            e.preventDefault();
            const menuEl = tentsLink.closest('.dropdown-menu');
            const wasOpen = wrapper.classList.contains('is-open');
            if (!wasOpen) wkCloseNestedSubmenuPeers(menuEl, wrapper);
            wrapper.classList.toggle('is-open');
            const nowOpen = wrapper.classList.contains('is-open');
            tentsLink.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        });
    });
}

function enhanceFlagsDropdown() {
    // Find the Products dropdown menu on the current page.
    const menus = Array.from(document.querySelectorAll('.nav-item-dropdown .dropdown-menu'));
    if (!menus.length) return;

    // Must stay in sync with scripts/flag-types.js (poles + special + accessories order).
    const fallback = [
        { type: 'fiberglass_pole', nameEn: 'Beach Flag Poles (Fiberglass Pole)', nameZh: '沙滩旗杆（玻纤杆）' },
        { type: 'alu_fiberglass_pole', nameEn: 'Beach Flag Poles (Aluminium + Fiberglass)', nameZh: '沙滩旗杆（铝管 + 玻纤）' },
        {"type":"fully_fiberglass_heart","nameEn":"2.4m Heart Flag Pole (Fully Fiberglass)","nameZh":"2.4米心形旗杆（全玻纤）"},
        { type: 'lantern_flag', nameEn: 'Lantern Flag', nameZh: '灯笼旗' },
        { type: 'fully_fiberglass_teardrop', nameEn: 'Teardrop Beach Flag Poles (Fully Fiberglass)', nameZh: '水滴型沙滩旗杆（全玻纤）' },
        { type: 'fully_fiberglass_feather', nameEn: 'Feather Beach Flag Poles (Fully Fiberglass)', nameZh: '刀型沙滩旗杆（全玻纤）' },
        { type: 'outdoor_giant_flag', nameEn: 'Outdoor Giant Flag (Water Base)', nameZh: '户外注水旗杆（Giant Flag）' },
        { type: 'square_flag_pole_fiberglass', nameEn: 'Square Flag Pole (Fiberglass)', nameZh: '方型沙滩旗杆（玻纤）' },
        { type: 'alu_pole_semicircle', nameEn: 'Aluminium Beach Flag Pole — Semicircle', nameZh: '铝合金沙滩旗杆（半圆）' },
        { type: 'alu_pole_square', nameEn: 'Aluminium Beach Flag Pole — Square', nameZh: '铝合金沙滩旗杆（方型）' },
        { type: 'alu_pole_new_feather', nameEn: 'Aluminium Beach Flag Pole — New Feather', nameZh: '铝合金沙滩旗杆（新型刀旗）' },
        { type: 'alu_pole_feather', nameEn: 'Aluminium Beach Flag Pole — Feather/Teardrop', nameZh: '铝合金沙滩旗杆（刀旗/水滴）' },
        { type: 'backpack_street_flags', nameEn: 'Backpack Flags & Street/Display Flags', nameZh: '背包旗 & 街旗 / 展示旗' },
        { type: 'flag_bases_accessories', nameEn: 'Beach Flag Bases & Accessories', nameZh: '沙滩旗底座与配件' }
    ];

    const getTypes = () => {
        const data = window.FLAG_TYPES;
        const poles = data && Array.isArray(data.poles) ? data.poles : [];
        const special = data && Array.isArray(data.special) ? data.special : [];
        const accessories = data && Array.isArray(data.accessories) ? data.accessories : [];
        const list = poles.concat(special, accessories);
        if (!list.length) return fallback;
        return list.map((x) => ({
            type: x.type,
            nameEn: (x && (x.nameEn || x.nameZh)) ? (x.nameEn || x.nameZh) : x.type,
            nameZh: (x && (x.nameZh || x.nameEn)) ? (x.nameZh || x.nameEn) : x.type
        }));
    };

    menus.forEach((menu) => {
        // Prevent double-inject.
        if (menu.querySelector('.dropdown-item-with-submenu[data-flags-submenu="1"]')) return;

        const links = Array.from(menu.querySelectorAll('a[href]'));
        const flagsLink = links.find((a) => {
            const href = (a.getAttribute('href') || '').toLowerCase();
            return href.includes('cat=flags') || href.includes('category=flags');
        });

        if (!flagsLink) return;

        const wrapper = document.createElement('div');
        wrapper.className = 'dropdown-item-with-submenu';
        wrapper.setAttribute('data-flags-submenu', '1');

        // Move the existing anchor into the wrapper.
        const parent = flagsLink.parentElement;
        if (!parent) return;
        parent.insertBefore(wrapper, flagsLink);
        wrapper.appendChild(flagsLink);

        // Add indicator on the right.
        if (!flagsLink.querySelector('.wk-submenu-caret')) {
            const caret = document.createElement('span');
            caret.className = 'wk-submenu-caret';
            caret.textContent = '›';
            flagsLink.appendChild(caret);
        }

        const sub = document.createElement('div');
        sub.className = 'dropdown-submenu';
        const types = getTypes();

        // Overview link
        const overview = document.createElement('a');
        overview.href = wkLocalizedInternalLinkSafe('/product-center.html?cat=flags');
        overview.setAttribute('data-translate', 'ui_overview');
        overview.textContent = '';
        sub.appendChild(overview);

        const polesCatalog = document.createElement('a');
        polesCatalog.href = wkLocalizedInternalLinkSafe('/all-products.html?cat=flags&tag=beach-flag-poles');
        polesCatalog.setAttribute('data-translate', 'nav_beach_flag_poles');
        polesCatalog.textContent = '';
        sub.appendChild(polesCatalog);

        types.forEach((t) => {
            const a = document.createElement('a');
            a.href = wkLocalizedInternalLinkSafe(`/flag-type.html?type=${encodeURIComponent(t.type)}`);

            // Use bilingual spans so Chinese mode never shows English-only labels.
            const zh = document.createElement('span');
            zh.className = 'zh';
            zh.textContent = t.nameZh || t.nameEn || t.type;
            const en = document.createElement('span');
            en.className = 'en';
            en.textContent = t.nameEn || t.nameZh || t.type;
            a.appendChild(zh);
            a.appendChild(en);
            sub.appendChild(a);
        });

        wrapper.appendChild(sub);

        if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
            window.multiLang.translatePage();
        }

        const shouldTapToOpenFlags = () => wkShouldToggleNestedSubmenuOnClick();

        flagsLink.setAttribute('aria-haspopup', 'true');
        flagsLink.setAttribute('aria-expanded', 'false');

        flagsLink.addEventListener('click', (e) => {
            if (!shouldTapToOpenFlags()) return;
            e.preventDefault();
            const menuEl = flagsLink.closest('.dropdown-menu');
            const wasOpen = wrapper.classList.contains('is-open');
            if (!wasOpen) wkCloseNestedSubmenuPeers(menuEl, wrapper);
            wrapper.classList.toggle('is-open');
            const nowOpen = wrapper.classList.contains('is-open');
            flagsLink.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        });
    });
}

function enhanceDisplaysDropdown() {
    // Find the Products dropdown menu on the current page.
    const menus = Array.from(document.querySelectorAll('.nav-item-dropdown .dropdown-menu'));
    if (!menus.length) return;

    const getCurrentLang = () => getCurrentLangSafe();

    const shouldTapToOpen = () => wkShouldToggleNestedSubmenuOnClick();

    const items = [
        // DOME 3 folding series (catalog p.17) — same landing as dome-type.html
        { href: '/dome-type.html', translateKey: 'menu_dome_3_folders' },

        // Tables / chairs / stools / sanitation — furniture-type.html (Display Systems menu)
        { href: '/furniture-type.html?type=table-chair-stool-toilet', translateKey: 'menu_table_chair_stool_toilet' },

        // Displays subcategories (match Product Center subcategory overview)
        { href: 'all-products.html?cat=displays&sub=popup', translateKey: 'menu_popup_backdrop' },
        { href: 'all-products.html?cat=displays&sub=counter', translateKey: 'menu_popup_counter' },
        { href: 'all-products.html?cat=displays&sub=tension-fabric', translateKey: 'menu_displays_tension_fabric' },
        { href: 'all-products.html?cat=displays&sub=fabric-banner-stands', translateKey: 'menu_popup_fabric_banner_stands' },
        { href: 'all-products.html?cat=displays&sub=tfd-straight-line', translateKey: 'menu_popup_tfd_straight_line_series' },
        { href: '/product-detail.html?sku=WK-HZ', translateKey: 'menu_popup_tfd_curved_line_series', zh: '弧形系列', en: 'Curved Line Series' },
        { href: '/products/1x1m-40mm-aluminum-market-stall.html', translateKey: 'menu_portable_market_stall', zh: '1×1米便携摆摊架', en: '1×1 m Portable Market Stall' },
        { href: 'all-products.html?cat=displays&sub=tfd-c-shaped', translateKey: 'menu_popup_tfd_c_shaped_series' },
        { href: 'all-products.html?cat=displays&sub=tfd-accessories', translateKey: 'menu_popup_tfd_accessories' },

        // Light box (灯箱) — same category hub as top-level 灯箱系列
        { href: 'product-center.html?cat=lightbox', translateKey: 'menu_light_box_series' },

        // Newly added display-system subcategories (catalog p26)
        { href: 'all-products.html?cat=displays&sub=roll-up-stand', translateKey: 'menu_displays_roll_up_stand' },
        { href: 'all-products.html?cat=displays&sub=promotion-counter', translateKey: 'menu_displays_promotion_counter' },

        // Direct product entries
        { href: `product-detail.html?sku=${encodeURIComponent('42002')}`, translateKey: 'menu_displays_aframe_backdrop' },
        { href: `product-detail.html?sku=${encodeURIComponent('42001')}`, translateKey: 'menu_displays_aframe' }
    ];

    menus.forEach((menu) => {
        // Prevent double-inject.
        if (menu.querySelector('.dropdown-item-with-submenu[data-displays-submenu="1"]')) return;

        const links = Array.from(menu.querySelectorAll('a[href]'));
        const displaysLink = links.find((a) => {
            const href = (a.getAttribute('href') || '').toLowerCase();
            return href.includes('cat=displays') || href.includes('category=displays') ||
                (href.includes('portable-display-systems.html') && Boolean(a.querySelector('[data-translate="nav_cat_displays"]')));
        });

        if (!displaysLink) return;

        const wrapper = document.createElement('div');
        wrapper.className = 'dropdown-item-with-submenu';
        wrapper.setAttribute('data-displays-submenu', '1');

        // Move the existing anchor into the wrapper.
        const parent = displaysLink.parentElement;
        if (!parent) return;
        parent.insertBefore(wrapper, displaysLink);
        wrapper.appendChild(displaysLink);

        displaysLink.setAttribute('aria-haspopup', 'true');
        displaysLink.setAttribute('aria-expanded', 'false');

        // Add indicator on the right.
        if (!displaysLink.querySelector('.wk-submenu-caret')) {
            const caret = document.createElement('span');
            caret.className = 'wk-submenu-caret';
            caret.textContent = '›';
            displaysLink.appendChild(caret);
        }

        const sub = document.createElement('div');
        sub.className = 'dropdown-submenu';

        // Overview link (category overview)
        const overview = document.createElement('a');
        overview.href = displaysLink.getAttribute('href') || wkLocalizedInternalLinkSafe('/product-center.html?cat=displays');
        overview.setAttribute('data-translate', 'ui_overview');
        overview.textContent = '';
        sub.appendChild(overview);

        items.forEach((it) => {
            const a = document.createElement('a');
            const raw = String(it.href || '').trim();
            const normalized = raw.startsWith('/') ? raw : '/' + raw.replace(/^\.\//, '');
            a.href = wkLocalizedInternalLinkSafe(normalized);
            if (it.translateKey) {
                a.setAttribute('data-translate', it.translateKey);
                a.textContent = (window.wkI18n && window.wkI18n.t(it.translateKey)) || (getCurrentLang() === 'zh' ? it.zh : it.en) || '';
            } else {
                const zh = document.createElement('span');
                zh.className = 'zh';
                zh.textContent = it.zh || it.en || '';
                const en = document.createElement('span');
                en.className = 'en';
                en.textContent = it.en || it.zh || '';
                a.appendChild(zh);
                a.appendChild(en);
            }
            sub.appendChild(a);
        });

        wrapper.appendChild(sub);

        if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
            window.multiLang.translatePage();
        }
        items.forEach(it => {
            const link = sub.querySelector(`[data-translate="${it.translateKey}"]`);
            if (link && !link.textContent.trim()) link.textContent = (getCurrentLang() === 'zh' ? it.zh : it.en) || '';
        });

        // On touch/mobile, first tap opens submenu instead of navigating.
        displaysLink.addEventListener('click', (e) => {
            if (!shouldTapToOpen()) return;
            e.preventDefault();
            const menuEl = displaysLink.closest('.dropdown-menu');
            const wasOpen = wrapper.classList.contains('is-open');
            if (!wasOpen) wkCloseNestedSubmenuPeers(menuEl, wrapper);
            wrapper.classList.toggle('is-open');
            const nowOpen = wrapper.classList.contains('is-open');
            displaysLink.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        });
    });
}

/**
 * Products dropdown: RaceGate row with flyout (V / O / Semi-circle → PDP; Advertising Arch → existing WK-AD SKU).
 * Mobile drawer clones from desktop via wkRebuildMobileNavFromDesktop().
 */
function enhanceRacegateDropdown() {
    const menus = Array.from(document.querySelectorAll('.nav-item-dropdown .dropdown-menu'));
    if (!menus.length) return;

    const shouldTapToOpen = () => wkShouldToggleNestedSubmenuOnClick();

    menus.forEach((menu) => {
        if (menu.querySelector('.dropdown-item-with-submenu[data-racegate-submenu="1"]')) return;

        const isProductsMenu = (() => {
            const links = Array.from(menu.querySelectorAll('a[href]'));
            const hasTents = links.some((a) => (a.getAttribute('href') || '').toLowerCase().includes('cat=tents'));
            const hasFlags = links.some((a) => (a.getAttribute('href') || '').toLowerCase().includes('cat=flags'));
            return hasTents && hasFlags;
        })();
        if (!isProductsMenu) return;

        const lightboxA = Array.from(menu.querySelectorAll(':scope > a[href]')).find((a) => {
            const h = (a.getAttribute('href') || '').toLowerCase();
            return h.includes('cat=lightbox') || h.includes('category=lightbox');
        });

        const wrapper = document.createElement('div');
        wrapper.className = 'dropdown-item-with-submenu';
        wrapper.setAttribute('data-racegate-submenu', '1');

        const parentLink = document.createElement('a');
        parentLink.href = wkLocalizedInternalLinkSafe('/product-center.html?cat=racegate');
        parentLink.setAttribute('aria-haspopup', 'true');
        parentLink.setAttribute('aria-expanded', 'false');
        parentLink.innerHTML = '<span class="zh" data-translate="home_cat_racegate_title"></span><span class="en" data-translate="home_cat_racegate_title"></span>';

        const caret = document.createElement('span');
        caret.className = 'wk-submenu-caret';
        caret.textContent = '›';
        parentLink.appendChild(caret);

        const sub = document.createElement('div');
        sub.className = 'dropdown-submenu';

        const overview = document.createElement('a');
        overview.href = wkLocalizedInternalLinkSafe('/product-center.html?cat=racegate');
        overview.setAttribute('data-translate', 'ui_overview');
        overview.textContent = '';
        sub.appendChild(overview);

        const rows = [
            { href: `/product-detail.html?sku=${encodeURIComponent('9401')}`, translateKey: 'nav_racegate_sub_v' },
            { href: `/product-detail.html?sku=${encodeURIComponent('9402')}`, translateKey: 'nav_racegate_sub_o' },
            { href: '/products/semi-circle-race-gate-9403.html', translateKey: 'nav_racegate_sub_semi' },
            { href: `/product-detail.html?sku=${encodeURIComponent('WK-AD')}`, translateKey: 'category_advertising_arch' }
        ];
        rows.forEach((r) => {
            const a = document.createElement('a');
            a.href = wkLocalizedInternalLinkSafe(r.href);
            a.setAttribute('data-translate', r.translateKey);
            a.textContent = '';
            sub.appendChild(a);
        });

        wrapper.appendChild(parentLink);
        wrapper.appendChild(sub);

        if (lightboxA && lightboxA.parentElement === menu) {
            menu.insertBefore(wrapper, lightboxA);
        } else {
            const displaysWrap = menu.querySelector(':scope > .dropdown-item-with-submenu[data-displays-submenu="1"]');
            if (displaysWrap && displaysWrap.parentElement === menu) {
                displaysWrap.insertAdjacentElement('afterend', wrapper);
            } else {
                menu.appendChild(wrapper);
            }
        }

        if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
            window.multiLang.translatePage();
        }

        parentLink.addEventListener('click', (e) => {
            if (!shouldTapToOpen()) return;
            e.preventDefault();
            const menuEl = parentLink.closest('.dropdown-menu');
            const wasOpen = wrapper.classList.contains('is-open');
            if (!wasOpen) wkCloseNestedSubmenuPeers(menuEl, wrapper);
            wrapper.classList.toggle('is-open');
            const nowOpen = wrapper.classList.contains('is-open');
            parentLink.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        });
    });
}

/** Nav submenu: drop parenthetical model codes (WK-…) — full SKU stays on the product page. */
function stripWkModelSuffixInNavLabel(label) {
    if (!label) return '';
    let s = String(label).trim();
    s = s.replace(/\s*[（(][^)）]*WK-[^)）]*[）)]\s*$/u, '').trim();
    return s;
}

function enhanceFurnitureDropdown() {
    const menus = Array.from(document.querySelectorAll('.nav-item-dropdown .dropdown-menu'));
    if (!menus.length) return;

    const shouldTapToOpen = () => wkShouldToggleNestedSubmenuOnClick();

    const waitForProductManager = (cb, tries = 0) => {
        if (window.productManager && Array.isArray(window.productManager.products)) {
            cb(window.productManager);
            return;
        }
        if (tries > 120) {
            cb(null);
            return;
        }
        setTimeout(() => waitForProductManager(cb, tries + 1), 50);
    };

    const inject = (pm) => {
        menus.forEach((menu) => {
            if (menu.querySelector('.dropdown-item-with-submenu[data-furniture-submenu="1"]')) return;

            const links = Array.from(menu.querySelectorAll('a[href]'));
            const furnitureLink = links.find((a) => {
                const href = (a.getAttribute('href') || '').toLowerCase();
                return href.includes('furniture-type.html') && href.includes('table-chair-stool-toilet');
            });
            if (!furnitureLink) return;

            const products = (pm && pm.products)
                ? pm.products.filter((p) =>
                    p && String(p.category || '') === 'furniture' && String(p.subcategory || '') === 'table-chair-stool-toilet'
                )
                : [];

            const wrapper = document.createElement('div');
            wrapper.className = 'dropdown-item-with-submenu';
            wrapper.setAttribute('data-furniture-submenu', '1');

            const parent = furnitureLink.parentElement;
            if (!parent) return;
            parent.insertBefore(wrapper, furnitureLink);
            wrapper.appendChild(furnitureLink);

            furnitureLink.setAttribute('aria-haspopup', 'true');
            furnitureLink.setAttribute('aria-expanded', 'false');

            if (!furnitureLink.querySelector('.wk-submenu-caret')) {
                const caret = document.createElement('span');
                caret.className = 'wk-submenu-caret';
                caret.textContent = '›';
                furnitureLink.appendChild(caret);
            }

            const sub = document.createElement('div');
            sub.className = 'dropdown-submenu';

            const overview = document.createElement('a');
            overview.href = wkLocalizedInternalLinkSafe('/furniture-type.html?type=table-chair-stool-toilet');
            overview.setAttribute('data-translate', 'ui_overview');
            overview.textContent = '';
            sub.appendChild(overview);

            products.forEach((p) => {
                const a = document.createElement('a');
                const preferredSku = (p.sku != null && String(p.sku).trim() !== '')
                    ? String(p.sku).trim()
                    : (p.id != null ? String(p.id).trim() : '');
                a.href = wkLocalizedInternalLinkSafe(preferredSku
                    ? `/product-detail.html?sku=${encodeURIComponent(preferredSku)}`
                    : '/all-products.html?cat=furniture');

                const zh = document.createElement('span');
                zh.className = 'zh';
                zh.textContent = stripWkModelSuffixInNavLabel(p.nameZh || p.name || p.nameEn || p.model || '');
                const en = document.createElement('span');
                en.className = 'en';
                en.textContent = stripWkModelSuffixInNavLabel(p.nameEn || p.name || p.nameZh || p.model || '');
                a.appendChild(zh);
                a.appendChild(en);
                sub.appendChild(a);
            });

            wrapper.appendChild(sub);

            furnitureLink.addEventListener('click', (e) => {
                if (!shouldTapToOpen()) return;
                e.preventDefault();
                const menuEl = furnitureLink.closest('.dropdown-menu');
                const wasOpen = wrapper.classList.contains('is-open');
                if (!wasOpen) wkCloseNestedSubmenuPeers(menuEl, wrapper);
                wrapper.classList.toggle('is-open');
                const nowOpen = wrapper.classList.contains('is-open');
                furnitureLink.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
            });
        });

        if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
            window.multiLang.translatePage();
        }
    };

    waitForProductManager(inject);
}

function enhanceLightboxDropdown() {
    const items = [
        ['gray-white-round-light-box', null, '50 cm 灰白圆形灯箱', '50 cm Gray and White Round Light Box'],
        ['black-white-rotating-light-box', null, '50 cm 黑白旋转灯箱', '50 cm Black and White Rotating Light Box'],
        ['base-style-variant', 'menu_lightbox_base_style_variant', '灯箱展示架', 'Light Box Stands'],
        ['round-tube-light-box', 'menu_lightbox_round_tube', '圆管灯箱系列', 'Round Tube Light Boxes'],
        ['aluminum-profile-seg-light-box', 'menu_lightbox_aluminum_profile', '铝型材卡布灯箱系列', 'Aluminum Profile SEG Light Boxes'],
        ['seg-net-light-box', 'menu_lightbox_seg_net', '卡布拉网灯箱系列', 'SEG Pop-up Light Boxes']
    ];
    document.querySelectorAll('.nav-item-dropdown > .dropdown-menu').forEach(menu => {
        if (menu.querySelector('[data-lightbox-submenu]')) return;
        const link = Array.from(menu.children).find(a => a.tagName === 'A' && (
            /product-center\.html\?(?:cat|category)=lightbox/.test(a.getAttribute('href') || '') ||
            a.querySelector('[data-translate="nav_light_boxes_nav"]')
        ));
        if (!link) return;
        const wrapper = document.createElement('div');
        wrapper.className = 'dropdown-item-with-submenu';
        wrapper.dataset.lightboxSubmenu = '1';
        menu.insertBefore(wrapper, link);
        wrapper.appendChild(link);
        link.setAttribute('aria-haspopup', 'true');
        link.setAttribute('aria-expanded', 'false');
        const caret = document.createElement('span');
        caret.className = 'wk-submenu-caret'; caret.textContent = '›'; link.appendChild(caret);
        const submenu = document.createElement('div'); submenu.className = 'dropdown-submenu';
        const overview = document.createElement('a'); overview.href = link.href;
        overview.textContent = getCurrentLangSafe() === 'zh' ? '概览' : 'Overview';
        overview.dataset.translate = 'ui_overview'; submenu.appendChild(overview);
        items.forEach(([category, key, zh, en]) => {
            const a = document.createElement('a');
            a.href = wkLocalizedInternalLinkSafe('/all-products.html?cat=lightbox&sub=' + category);
            if (key) a.dataset.translate = key;
            a.textContent = (key && window.wkI18n && window.wkI18n.t(key)) || (getCurrentLangSafe() === 'zh' ? zh : en);
            submenu.appendChild(a);
        });
        wrapper.appendChild(submenu);
        link.addEventListener('click', event => {
            if (!wkShouldToggleNestedSubmenuOnClick()) return;
            event.preventDefault();
            const open = !wrapper.classList.contains('is-open');
            if (open) wkCloseNestedSubmenuPeers(menu, wrapper);
            wrapper.classList.toggle('is-open', open);
            link.setAttribute('aria-expanded', String(open));
        });
    });
}

function ensureProductCenterDropdownHasLightbox() {
    const menus = Array.from(document.querySelectorAll('.nav-item-dropdown .dropdown-menu'));
    if (!menus.length) return;

    // 仅产品中心下拉：包含 product-center 的 tents/flags 链接
    const isProductsMenu = (menu) => {
        const links = Array.from(menu.querySelectorAll('a[href]'));
        const hasTents = links.some((a) => (a.getAttribute('href') || '').toLowerCase().includes('cat=tents') || (a.getAttribute('href') || '').toLowerCase().includes('category=tents'));
        const hasFlags = links.some((a) => (a.getAttribute('href') || '').toLowerCase().includes('cat=flags') || (a.getAttribute('href') || '').toLowerCase().includes('category=flags'));
        return hasTents && hasFlags;
    };

    const hasLightboxLink = (menu) => {
        return Array.from(menu.querySelectorAll('a[href]')).some((a) => {
            const href = (a.getAttribute('href') || '').toLowerCase();
            return href.includes('product-center.html') && (href.includes('cat=lightbox') || href.includes('category=lightbox'));
        });
    };

    const makeLink = () => {
        const a = document.createElement('a');
        a.href = wkLocalizedInternalLinkSafe('/product-center.html?cat=lightbox');
        a.innerHTML = `<span class="zh" data-translate="menu_light_box_series"></span><span class="en" data-translate="menu_light_box_series"></span>`;
        return a;
    };

    menus.forEach((menu) => {
        if (!isProductsMenu(menu)) return;  // 只处理产品中心下拉，不添加到信息下拉
        if (hasLightboxLink(menu)) return;

        // Insert after Displays if present, otherwise append.
        const links = Array.from(menu.querySelectorAll('a[href]'));
        const displays = links.find((a) => {
            const href = (a.getAttribute('href') || '').toLowerCase();
            return href.includes('cat=displays') || href.includes('category=displays');
        });

        const node = makeLink();
        if (displays && displays.parentElement === menu) {
            const next = displays.nextSibling;
            if (next) menu.insertBefore(node, next);
            else menu.appendChild(node);
        } else {
            menu.appendChild(node);
        }
    });

    // 从信息下拉中移除灯箱系列（若被误添加）
    menus.forEach((menu) => {
        if (isProductsMenu(menu)) return;
        const lightboxLink = Array.from(menu.querySelectorAll('a[href]')).find((a) => {
            const href = (a.getAttribute('href') || '').toLowerCase();
            return href.includes('cat=lightbox') || href.includes('category=lightbox');
        });
        if (lightboxLink) lightboxLink.remove();
    });

    if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
        window.multiLang.translatePage();
    }
}

function ensureProductCenterDropdownHasAccessories() {
    const menus = Array.from(document.querySelectorAll('.nav-item-dropdown .dropdown-menu'));
    if (!menus.length) return;

    const isProductsMenu = (menu) => {
        const links = Array.from(menu.querySelectorAll('a[href]'));
        const hasTents = links.some((a) => {
            const h = (a.getAttribute('href') || '').toLowerCase();
            return h.includes('cat=tents') || h.includes('category=tents');
        });
        const hasFlags = links.some((a) => {
            const h = (a.getAttribute('href') || '').toLowerCase();
            return h.includes('cat=flags') || h.includes('category=flags');
        });
        return hasTents && hasFlags;
    };

    menus.forEach((menu) => {
        if (!isProductsMenu(menu)) return;
        const hasAcc = Array.from(menu.querySelectorAll('a[href]')).some((a) => {
            const h = (a.getAttribute('href') || '').toLowerCase();
            return h.includes('cat=accessories') || h.includes('category=accessories');
        });
        if (hasAcc) return;
        const a = document.createElement('a');
        a.href = wkLocalizedInternalLinkSafe('/product-center.html?cat=accessories');
        a.innerHTML = '<span class="zh" data-translate="nav_cat_accessories"></span><span class="en" data-translate="nav_cat_accessories"></span>';
        menu.appendChild(a);
    });

    if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
        window.multiLang.translatePage();
    }
}

// 高亮当前页面部分
function highlightCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// 滚动效果
function initScrollEffects() {
    // 滚动动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animateElements = document.querySelectorAll('.service-item, .product-item, .stat-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // 视差滚动效果
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-image');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// 返回顶部按钮
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// 模态框功能 — PDF 目录弹窗（#catalogDownloadBtn）；无静态 markup 时注入最小结构
function ensurePdfCatalogModal() {
    let modal = document.getElementById('pdfModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'pdfModal';
    modal.className = 'modal';
    modal.innerHTML =
        '<div class="modal-content">' +
        '<span class="close">&times;</span>' +
        '<h3 id="pdfModalTitle" data-translate="pdf_download_title">下载产品资料</h3>' +
        '<p id="pdfModalDesc" data-translate="pdf_download_desc">点击下方按钮下载完整的产品目录和公司介绍。</p>' +
        '<a id="pdfDownloadLink" href="/GuangxiWaiKwanTentManufacturingCatalog2026%20.pdf" target="_blank" rel="noopener" class="btn btn-secondary" data-translate="btn_download_pdf">下载PDF</a>' +
        '</div>';
    document.body.appendChild(modal);
    if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
        window.multiLang.translatePage();
    }
    return modal;
}

function initModals() {
    const modal = ensurePdfCatalogModal();
    const closeBtn = modal ? modal.querySelector('.close') : null;

    if (modal && closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }

    const catalogBtn = document.getElementById('catalogDownloadBtn');
    if (catalogBtn && modal) {
        catalogBtn.addEventListener('click', () => {
            modal.style.display = 'block';
        });
    }

    addPDFDownloadButtons();
}

// 添加PDF下载按钮
function addPDFDownloadButtons() {
    const productItems = document.querySelectorAll('.product-item');
    
    productItems.forEach(item => {
        const downloadBtn = document.createElement('button');
        downloadBtn.className = 'btn btn-secondary';
        downloadBtn.innerHTML = '<i class="fas fa-download"></i> <span data-translate="download_materials"></span>';
        downloadBtn.addEventListener('click', () => {
            document.getElementById('pdfModal').style.display = 'block';
        });
        
        const productInfo = item.querySelector('.product-info');
        if (productInfo) {
            productInfo.appendChild(downloadBtn);
        }
    });
}

// 表单验证
function initFormValidation() {
    // Handle multiple contact-form instances but skip the primary getQuoteForm
    const forms = document.querySelectorAll('.contact-form form');

    forms.forEach(form => {
        // Let `scripts/contact.js` handle the main quoting form
        if (form.id === 'getQuoteForm') return;

        const inputs = form.querySelectorAll('input, textarea');

        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearValidation);
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            inputs.forEach(input => {
                if (!validateField({ target: input })) {
                    isValid = false;
                }
            });

            if (isValid) {
                submitForm(form);
            }
        });
    });
}

// 验证单个字段
function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    // 移除之前的错误样式
    field.classList.remove('error');
    
    // 必填字段验证
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, '此字段为必填项');
        return false;
    }
    
    // 邮箱验证
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, '请输入有效的邮箱地址');
            return false;
        }
    }
    
    return true;
}

// 清除验证错误
function clearValidation(e) {
    const field = e.target;
    field.classList.remove('error');
    
    const errorMsg = field.parentNode.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}

// 显示字段错误
function showFieldError(field, message) {
    field.classList.add('error');
    
    // 移除现有错误信息
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // 添加新的错误信息
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
}

// 提交表单
function submitForm(form) {
    const formMessage = document.getElementById('formMessage');
    
    // 显示提交中状态
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = (window.wkI18n && typeof window.wkI18n.t === 'function')
        ? window.wkI18n.t('inquiry_form_sending')
        : '';
    submitBtn.disabled = true;
    
    // 模拟提交
    setTimeout(() => {
        // 显示成功消息
        if (formMessage) {
            formMessage.style.display = 'block';
            formMessage.className = 'form-message success';
            formMessage.textContent = (window.wkI18n && typeof window.wkI18n.t === 'function')
                ? window.wkI18n.t('inquiry_form_success')
                : '';
        }
        
        // 重置表单
        form.reset();
        
        // 恢复按钮状态
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // 3秒后隐藏消息
        setTimeout(() => {
            if (formMessage) {
                formMessage.style.display = 'none';
            }
        }, 3000);
    }, 1500);
}

// 动画初始化
function initAnimations() {
    // 可以在这里添加更多动画效果
}

// Hero视频初始化
function initHeroVideo() {
    const video = document.querySelector('.hero-video-bg');
    if (video) {
        video.addEventListener('loadeddata', () => {
            video.play().catch(() => {
                // 自动播放失败时，静默处理
            });
        });
    }
}

// Render hero slides from centralized data
function renderHeroSlides() {
    const track = document.getElementById('heroSzTrack');
    if (!track) return;
    // Only render dynamic slides when `window.HERO_SLIDES` is explicitly provided.
    // If not provided, preserve the static markup present in the HTML.
    const slides = window.HERO_SLIDES;
    if (!slides || !slides.length) return;

    track.innerHTML = '';

    slides.forEach((s, i) => {
        const article = document.createElement('article');
        article.className = 'hero-sz-slide' + (i === 0 ? ' is-active' : '');
        article.setAttribute('data-slide', i);

        const imgSrc =
            typeof window.wkRootAssetUrl === 'function'
                ? window.wkRootAssetUrl(s.image)
                : s.image;
        const ctaHrefResolved =
            typeof window.wkLocalizedPageHref === 'function'
                ? window.wkLocalizedPageHref(s.ctaHref)
                : s.ctaHref;

        let highlightsHtml = '';
        (s.highlights || []).forEach(h => {
            highlightsHtml += `<div class="h-item"><div class="h-label">${h.label}</div><div class="h-value"><span class="zh">${h.valueZh}</span><span class="en">${h.valueEn}</span></div></div>`;
        });

        article.innerHTML = `
            <div class="hero-sz-left">
                <div class="hero-info">
                    <div class="hero-kicker"><span class="zh">${s.kickerZh}</span><span class="en">${s.kickerEn}</span></div>

                    <h2 class="hero-title"><span class="zh">${s.titleZh}</span><span class="en">${s.titleEn}</span></h2>
                    <p class="hero-sub"><span class="zh">${s.subZh}</span><span class="en">${s.subEn}</span></p>

                    <div class="hero-highlights">${highlightsHtml}</div>

                    <div class="hero-ctas">
                        <a class="btn btn-primary" href="${ctaHrefResolved}">
                            <span class="zh">${s.ctaTextZh}</span>
                            <span class="en">${s.ctaTextEn}</span>
                        </a>
                    </div>

                </div>
            </div>
            <div class="hero-sz-right">
                <div class="hero-sz-image-wrap hero-image">
                    <img src="${imgSrc}" alt="${s.alt || ''}" loading="lazy" decoding="async">
                </div>
            </div>
        `;

        track.appendChild(article);
    });
}

// Signazon 风格 Hero 轮播
function initHeroCarouselSz() {
    const track = document.getElementById('heroSzTrack');
    if (!track) return;
    let slides = Array.from(track.querySelectorAll('.hero-sz-slide'));
    const dotsWrap = document.getElementById('heroSzDots');
    const prevBtn = document.getElementById('heroSzPrev');
    const nextBtn = document.getElementById('heroSzNext');
    let idx = slides.findIndex(s => s.classList.contains('is-active'));
    if (idx < 0) idx = 0;

    // If there are no slides (e.g. dynamic rendering removed static content),
    // insert a safe default slide and hide navigation controls.
    if (slides.length === 0) {
        // create a simple fallback slide using an existing image
        const fallbackImg = wkPublicAssetUrl('images/快幕秀图片.jpg');
        const fallback = document.createElement('article');
        fallback.className = 'hero-sz-slide is-active';
        fallback.setAttribute('data-slide', 0);
        fallback.innerHTML = `
            <div class="hero-sz-left">
                <div class="hero-sz-kicker">Welcome</div>
                <h1 class="hero-sz-title">Wai Kwan Tent</h1>
                <p class="hero-sz-sub">OEM/ODM canopy tents, beach flags &amp; display hardware — direct from factory</p>
            </div>
            <div class="hero-sz-right">
                <div class="hero-sz-image-wrap">
                    <img src="${fallbackImg}" alt="Portable display backdrop — Wai Kwan Tent product range" loading="lazy" decoding="async">
                </div>
            </div>
        `;
        track.appendChild(fallback);
        slides = [fallback];

        if (dotsWrap) dotsWrap.style.display = 'none';
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
    }

    // dots
    if (dotsWrap) {
        dotsWrap.innerHTML = '';
        slides.forEach((_, i) => {
            const b = document.createElement('button');
            b.className = 'hero-sz-dot' + (i === idx ? ' is-active' : '');
            b.type = 'button';
            b.addEventListener('click', () => go(i, true));
            dotsWrap.appendChild(b);
        });
    }

    const setActive = (i) => {
        slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
        if (dotsWrap) {
            Array.from(dotsWrap.children).forEach((d, k) => {
                d.classList.remove('is-active');
                if (k === i) {
                    // 触发进度条动画重置
                    void d.offsetWidth;
                    d.classList.add('is-active');
                }
            });
        }
    };

    const go = (i, user = false) => {
        idx = (i + slides.length) % slides.length;
        setActive(idx);
        if (user) restart();
    };

    prevBtn && prevBtn.addEventListener('click', () => go(idx - 1, true));
    nextBtn && nextBtn.addEventListener('click', () => go(idx + 1, true));

    // autoplay
    let timer = null;
    const start = () => timer = window.setInterval(() => go(idx + 1), 6500);
    const stop = () => {
        if (timer) window.clearInterval(timer);
        timer = null;
    };
    const restart = () => {
        stop();
        start();
    };

    // pause on hover
    const shell = document.querySelector('.hero-sz-track');
    shell && shell.addEventListener('mouseenter', stop);
    shell && shell.addEventListener('mouseleave', start);

    setActive(idx);
    start();
}

// Logo 漂浮功能已简化为纯 CSS transform，无需 JavaScript

// ===================== Search Overlay + Redirect =====================
function initSearch() {
    const searchBtn = document.getElementById('searchBtn');

    // 没有按钮就不初始化（避免报错）
    if (!searchBtn) return;

    // 如果已经在 all-products 页面：点击就直接跳转并聚焦搜索框
    function isAllProductsPage() {
        return location.pathname.endsWith('all-products.html');
    }

    function normalizeKey(s) {
        return (s || '')
            .toString()
            .toLowerCase()
            .replace(/\s+/g, '')
            .replace(/_/g, '-')
            .replace(/[–—]/g, '-')
            .trim();
    }

    function matchTentType(keywordRaw) {
        const k = normalizeKey(keywordRaw);
        if (!k) return '';

        // Folding series
        if (k.includes('wk-t30') || k.includes('t30') || k.includes('30square') || k.includes('squaretubeframeiron')) return 'folding30';
        if (k.includes('wk-t40') || k.includes('t40') || k.includes('40hexagon') || k.includes('hexagonaluminum')) return 'folding40';
        if (k.includes('wk-t50') || k.includes('t50') || k.includes('50hexagon') || k.includes('hexagonaluminumframe')) return 'folding50';

        // Star tent
        if (k.includes('star') || k.includes('star-tent') || k.includes('adt10')) return 'star_1';
        if (k.includes('adt11')) return 'star_2';

        // Awning
        if (k.includes('awning') || k.includes('awning-tent') || k.includes('adt12')) return 'awning';

        // Six-sided
        if (k.includes('six') && k.includes('side')) return 'six_sided';
        if (k.includes('six-sided') || k.includes('sixsided') || k.includes('wk-t80') || k.includes('t80b')) return 'six_sided';

        return '';
    }

    function matchCategory(keywordRaw) {
        const raw = (keywordRaw || '').toString();
        const k = normalizeKey(raw);
        if (!k) return '';

        // RaceGate
        if (k.includes('racegate') || k.includes('race-gate') || raw.includes('拱门') || raw.includes('竞速')) return 'racegate';

        // Accessories
        if (k.includes('accessor') || raw.includes('配件')) return 'accessories';

        // Tents
        if (k.includes('tent') || raw.includes('帐篷')) return 'tents';

        // Flags
        if (k.includes('flag') || raw.includes('沙滩旗') || raw.includes('旗杆')) return 'flags';

        // Displays
        if (k.includes('display') || raw.includes('快幕秀') || raw.includes('展架')) return 'displays';

        return '';
    }

    function goToSearch(q) {
        const keyword = (q || '').trim();
        const url = keyword
            ? `/all-products.html?q=${encodeURIComponent(keyword)}`
            : `/all-products.html`;
        window.location.href = wkLocalizedInternalLinkSafe(url);
    }

    // 创建搜索弹层（只创建一次）
    let overlay = document.getElementById('searchOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'searchOverlay';
        overlay.className = 'search-overlay';
        overlay.innerHTML = `
            <div class="search-panel" role="dialog" aria-modal="true" aria-label="Search products">
                <button class="search-close" type="button" aria-label="Close">
                    <i class="fas fa-times"></i>
                </button>

                <div class="search-title">
                    <span class="zh" data-translate="search_overlay_title"></span>
                    <span class="en" data-translate="search_overlay_title"></span>
                </div>

                <div class="search-row">
                    <input id="searchOverlayInput" type="text" data-translate-placeholder="products_search_placeholder" placeholder="" autocomplete="off" />
                    <button id="searchOverlayGo" class="btn btn-primary" type="button">
                        <span class="zh" data-translate="search_overlay_button"></span><span class="en" data-translate="search_overlay_button"></span>
                    </button>
                </div>

                <div class="search-hint">
                    <span class="en">Tip: Try “3x3”, “flag pole”, “backdrop”.</span>
                    <span class="zh">提示：可试 “3x3 / 沙滩旗 / 快幕秀”.</span>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        // Apply translations for newly injected markup (including placeholder).
        if (window.multiLang && typeof window.multiLang.translatePage === 'function') {
            window.multiLang.translatePage();
        }
    }

    const input = overlay.querySelector('#searchOverlayInput');
    const goBtn = overlay.querySelector('#searchOverlayGo');
    const closeBtn = overlay.querySelector('.search-close');

    function open() {
        overlay.classList.add('open');
        document.body.classList.add('no-scroll');
        setTimeout(() => input && input.focus(), 50);
    }

    function close() {
        overlay.classList.remove('open');
        document.body.classList.remove('no-scroll');
        if (input) input.value = '';
        searchBtn.focus();
    }

    // 点击 🔍
    searchBtn.addEventListener('click', () => {
        if (isAllProductsPage()) {
            // 如果就在 all-products：聚焦搜索框
            const pageInput = document.getElementById('searchInput');
            if (pageInput) {
                pageInput.focus();
                pageInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }
        }
        open();
    });

    // 关闭逻辑
    closeBtn && closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });

    document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'Enter' && !e.isComposing) goToSearch(input.value);
    });


    let selected = -1, suggestions = [], composing = false;
    const list = document.createElement('div'); list.id='searchSuggestions'; list.setAttribute('role','listbox');
    input.setAttribute('role','combobox'); input.setAttribute('aria-controls',list.id); input.setAttribute('aria-expanded','false'); input.setAttribute('aria-autocomplete','list');
    input.closest('.search-row').after(list);
    const clear=document.createElement('button'); clear.type='button'; clear.textContent='Clear'; clear.setAttribute('aria-label','Clear search'); input.after(clear);
    clear.onclick=()=>{input.value='';list.replaceChildren();input.focus()};
    let ready;
    function loadSearch(){if(ready)return ready;const load=src=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=reject;document.head.appendChild(script)});ready=(async()=>{if(!window.WKSearch)await load('/scripts/product-search.js');if(!window.TENT_TYPES)await load('/scripts/tent-types.js');if(!window.productManager){await load('/scripts/products.js');window.productManager ||= window.WKCreateProductManager();}})();return ready}
    input.addEventListener('compositionstart',()=>{composing=true});input.addEventListener('compositionend',()=>{composing=false;input.dispatchEvent(new Event('input'))});
    input.addEventListener('input',async()=>{if(composing)return;const query=input.value;await loadSearch().catch(()=>{});if(query!==input.value||!overlay.classList.contains('open')||!window.WKSearch)return;selected=-1;list.replaceChildren();suggestions=[];if(!query.trim())return;
      suggestions=window.WKSearch.search(window.productManager?.products||[],query).slice(0,6);
      suggestions.forEach((product,i)=>{const a=document.createElement('a');a.id='search-option-'+i;a.setAttribute('role','option');a.href=wkLocalizedInternalLinkSafe((window.WK_getProductTypePageUrl && window.WK_getProductTypePageUrl(product)) || product.customRfqUrl||('/product-detail.html?sku='+encodeURIComponent(product.id)));a.style.cssText='display:flex;align-items:center;gap:12px;padding:8px';const img=document.createElement('img');img.src='/'+String(product.image||'').replace(/^\//,'');img.alt='';img.width=48;img.height=48;img.style.objectFit='contain';const label=document.createElement('span');label.textContent=(product.nameEn||product.name)+' · '+(product.model||'');a.append(img,label);list.append(a)});
      input.setAttribute('aria-expanded',String(suggestions.length>0));if(!suggestions.length){const note=document.createElement('p');note.textContent='No matching products. Try a model, material or size, or contact us for help.';list.append(note)}
    });
    input.addEventListener('keydown',e=>{if(e.isComposing||composing)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();selected=Math.max(0,Math.min(suggestions.length-1,selected+(e.key==='ArrowDown'?1:-1)));Array.from(list.children).forEach((a,i)=>a.setAttribute('aria-selected',String(i===selected)));if(list.children[selected])input.setAttribute('aria-activedescendant',list.children[selected].id)}if(e.key==='Enter'&&selected>=0&&list.children[selected]){e.preventDefault();e.stopPropagation();list.children[selected].click()}if(e.key==='Tab'){const buttons=Array.from(overlay.querySelectorAll('button,input,a')).filter(x=>x.offsetParent);if(e.shiftKey&&document.activeElement===buttons[0]){e.preventDefault();buttons.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===buttons.at(-1)){e.preventDefault();buttons[0].focus()}}});
    // 点击 Search
    goBtn && goBtn.addEventListener('click', () => goToSearch(input.value));
}

// Shared service dropdown entry; add before the mobile tree is cloned.
function enhanceCareersNavigation() {
    const menu = document.querySelector('.nav-menu');
    if (!menu) return;
    const follow = menu.querySelector('[data-translate="nav_follow_us"]');
    const anchor = follow && follow.closest('a');
    const service = menu.querySelector('[data-translate="nav_section_customer_service"]');
    const dropdown = anchor ? anchor.parentElement : service && service.closest('li').querySelector('.dropdown-menu');
    if (!dropdown) return;
    const artworkLabels = {
        "en": "Artwork & Downloads",
        "zh": "印刷模板下载中心",
        "de": "Druckvorlagen & Downloads",
        "es": "Plantillas de impresión",
        "fr": "Gabarits à télécharger",
        "it": "Modelli di stampa",
        "pt": "Modelos para impressão",
        "nl": "Druksjablonen",
        "sv": "Tryckmallar",
        "da": "Trykskabeloner",
        "ru": "Шаблоны для печати"
};
    const locale = location.pathname.split('/')[1];
    const local = Object.hasOwn(artworkLabels, locale) && locale !== 'en';
    const artworkUrl = (local ? '/' + locale : '') + '/artwork-downloads.html';
    if (!dropdown.querySelector('[data-nav-artwork]')) {
        const art = document.createElement('a');
        art.dataset.navArtwork = '1';
        art.href = artworkUrl;
        art.textContent = artworkLabels[local ? locale : 'en'];
        const faq = dropdown.querySelector('a[href$="faq.html"]');
        if (faq) faq.after(art);
        else dropdown.prepend(art);
    }
    if (dropdown.querySelector('[data-nav-careers]')) return;
    const link = document.createElement('a');
    link.dataset.navCareers = '1';
    link.href = location.pathname.startsWith('/zh/') ? '/zh/careers.html' : '/careers.html';
    const label = document.createElement('span');
    label.dataset.translate = 'nav_careers';
    label.textContent = location.pathname.startsWith('/zh/') ? '加入我们' : 'Careers';
    link.appendChild(label);
    if (anchor) anchor.insertAdjacentElement('afterend', link);
    else dropdown.appendChild(link);
}
