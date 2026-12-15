// Shared setup for SETI pages. Loaded before page-specific scripts.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-D8WD3NKS7N');

function trackEvent(eventName, params = {}) {
    // Analytics must never block the site's primary actions.
    try {
        const path = window.location.pathname || '';
        const pageType = path.endsWith('randomizer.html')
            ? 'randomizer'
            : (path.endsWith('solar-system.html') ? 'solar_system' : 'faq');
        const clean = {
            ui_language: (document.documentElement.lang || 'ko').toUpperCase(),
            page_type: pageType,
            tracking_version: '2'
        };
        for (const [key, value] of Object.entries(params)) {
            if (typeof value === 'string') clean[key] = value.slice(0, 100);
            else if (typeof value === 'number' && Number.isFinite(value)) clean[key] = value;
        }
        if (typeof gtag === 'function') gtag('event', eventName, clean);
    } catch (error) {}
}

const LANGUAGE_KEY = 'seti_language';
const THEME_KEY = 'seti_theme';

function readPreference(key) {
    try { return localStorage.getItem(key); } catch (error) { return null; }
}

function writePreference(key, value) {
    try { localStorage.setItem(key, value); return true; } catch (error) { return false; }
}

function getSystemTheme() {
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
        ? 'dark'
        : 'light';
}

function detectTheme() {
    const saved = readPreference(THEME_KEY);
    return (saved === 'light' || saved === 'dark') ? saved : getSystemTheme();
}

function applyThemePreference(theme, persist = false) {
    const resolved = (theme === 'light' || theme === 'dark') ? theme : getSystemTheme();
    if (persist) writePreference(THEME_KEY, resolved);
    document.documentElement.setAttribute('data-theme', resolved);
    const meta = document.getElementById('metaThemeColor');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#0b1320' : '#f4f7fb');
    return resolved;
}

function detectLanguage() {
    const saved = readPreference(LANGUAGE_KEY) || readPreference('seti_randomizer_lang');
    if (['KO', 'EN'].includes(saved)) return saved;
    const userLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
    return userLang.startsWith('ko') ? 'KO' : 'EN';
}

function applyLanguagePreference(lang, source = 'system') {
    if (!['KO', 'EN'].includes(lang)) lang = detectLanguage();
    const previous = (document.documentElement.lang || '').toUpperCase();
    if (source === 'user' && ['KO', 'EN'].includes(previous) && previous !== lang) {
        trackEvent('language_change', { previous_language: previous, ui_language: lang });
    }
    writePreference(LANGUAGE_KEY, lang);
    document.documentElement.lang = lang === 'KO' ? 'ko' : 'en';
    document.querySelectorAll('.lang-btn').forEach(button => {
        const active = button.id === 'lang-' + lang || button.id === 'lang-' + lang + '-mobile';
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
    });
    return lang;
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .catch(err => console.log('SW registration error:', err));
    });
}

window.addEventListener('storage', event => {
    if (event.key === LANGUAGE_KEY && ['KO', 'EN'].includes(event.newValue) &&
        typeof setLanguage === 'function') {
        setLanguage(event.newValue, 'sync');
    }
    if (event.key === THEME_KEY && ['light', 'dark'].includes(event.newValue) &&
        typeof setTheme === 'function') {
        setTheme(event.newValue, false);
    }
});

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

// Rebuild an inert fragment from allowed elements. No source attributes are copied.
function formatFaqAnswer(value) {
    const source = document.createElement('template');
    source.innerHTML = String(value ?? '').replace(/\r\n?/g, '\n').replace(/\n/g, '<br>');
    const output = document.createElement('div');
    const allowed = new Set(['B', 'STRONG', 'EM', 'I', 'U', 'S', 'BR', 'P', 'UL', 'OL', 'LI', 'CODE', 'PRE', 'BLOCKQUOTE', 'A']);
    const blocked = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'TEMPLATE', 'SVG', 'MATH', 'IMG', 'VIDEO', 'AUDIO', 'LINK', 'META', 'BASE']);

    function copy(node, parent) {
        if (node.nodeType === 3) {
            parent.appendChild(document.createTextNode(node.textContent));
            return;
        }
        if (node.nodeType !== 1 || blocked.has(node.tagName)) return;
        let destination = parent;
        if (allowed.has(node.tagName) && node.namespaceURI === 'http://www.w3.org/1999/xhtml') {
            destination = document.createElement(node.tagName.toLowerCase());
            if (node.tagName === 'A') {
                try {
                    const url = new URL(node.getAttribute('href'));
                    if (['https:', 'http:'].includes(url.protocol)) {
                        destination.setAttribute('href', url.href);
                        destination.setAttribute('target', '_blank');
                        destination.setAttribute('rel', 'noopener noreferrer');
                    }
                } catch (error) {}
            }
            parent.appendChild(destination);
        }
        Array.from(node.childNodes).forEach(child => copy(child, destination));
    }

    Array.from(source.content.childNodes).forEach(node => copy(node, output));
    return output.innerHTML;
}
