const FAQ_JSON_URL = './data/faq.json';
const FAQ_BACKUP_KEY = 'seti_faq_data_v2';

const rulebookLinks = {
    KO: {
        btnText: '공식 룰북 PDF',
        base: { title: '본판 룰북', url: 'https://filemanager.czechgames.com/storage/files/seti-search-for-extraterrestrial-intelligence/rules/SE%20rulebook%20KO%2010.pdf' },
        baseAlien: { title: '본판 외계종', url: 'https://filemanager.czechgames.com/storage/files/seti-search-for-extraterrestrial-intelligence/other-downloads/alien-species/SE%20aliens%20KO%2006.pdf' },
        aid: { title: '요약표', url: 'https://filemanager.czechgames.com/storage/files/seti-search-for-extraterrestrial-intelligence/other-downloads/player-aid/SE%20player%20aid%20KO%2005.pdf' },
        exp: { title: '확장 룰북', url: 'https://filemanager.czechgames.com/storage/files/seti-space-agencies/rules/SE2%20rulebook%20KO%2003.pdf' },
        expAlien: { title: '확장 외계종', url: 'https://filemanager.czechgames.com/storage/files/seti-space-agencies/other-downloads/alien-species/SE2%20aliens%20aid%20KO%2003.pdf' }
    },
    EN: {
        btnText: 'Official Rulebooks (PDF)',
        base: { title: 'Base Rulebook', url: 'https://filemanager.czechgames.com/storage/files/seti-search-for-extraterrestrial-intelligence/rules/seti-rules-en.pdf' },
        baseAlien: { title: 'Base Alien Species', url: 'https://filemanager.czechgames.com/storage/files/seti-search-for-extraterrestrial-intelligence/other-downloads/alien-species/seti-alien-species-en.pdf' },
        aid: { title: 'Player Aid', url: 'https://filemanager.czechgames.com/storage/files/seti-search-for-extraterrestrial-intelligence/other-downloads/player-aid/seti-player-aid-en.pdf' },
        exp: { title: 'Expansion Rulebook', url: 'https://filemanager.czechgames.com/storage/files/seti-space-agencies/rules/SE2%20rulebook%20EN%2016.pdf' },
        expAlien: { title: 'Expansion Alien Species', url: 'https://filemanager.czechgames.com/storage/files/seti-space-agencies/other-downloads/alien-species/SE2%20aliens%20aid%20EN%2014.pdf' }
    }
};

const categoryMap = {
    '행동': 'Actions',
    '착륙': 'Land',
    '스캔': 'Scan',
    '데이터 분석': 'Analyze Data',
    '탐사선/궤도선/착륙선': 'Probes / Orbiters / Landers',
    '기술': 'Techs',
    '미션': 'Missions',
    '마일스톤': 'Milestones',
    '점수 타일': 'Gold Scoring Tiles',
    '외계종': 'Alien Species',
    '솔로 모드': 'Solo Game',
    '카드': 'Cards',
    '외계종 카드': 'Alien Cards',
    '기관': 'Organizations',
    '확장 규칙': 'Expansion Rules',
    '프로모': 'Promo'
};

const LEGACY_FAQ_IDS = {
    'card-1':'seti-0055','card-9':'seti-0056','card-11':'seti-0057','card-15':'seti-0058','card-16':'seti-0059',
    'card-17':'seti-0060','card-19':'seti-0061','card-20':'seti-0062','card-25':'seti-0063','card-26':'seti-0064',
    'card-27':'seti-0065','card-30':'seti-0066','card-45':'seti-0067','card-49':'seti-0068','card-51':'seti-0069',
    'card-58':'seti-0070','card-60':'seti-0071','card-65':'seti-0072','card-67':'seti-0073','card-73':'seti-0074',
    'card-78':'seti-0075','card-81':'seti-0076','card-84':'seti-0077','card-88':'seti-0078','card-89':'seti-0079',
    'card-91':'seti-0080','card-98':'seti-0081','card-101':'seti-0082','card-103':'seti-0083','card-106':'seti-0084',
    'card-107':'seti-0085','card-112':'seti-0086','card-113':'seti-0087','card-114':'seti-0088','card-116':'seti-0089',
    'card-117':'seti-0090','card-118':'seti-0091','card-119':'seti-0092','card-120':'seti-0093','card-122':'seti-0094',
    'card-123':'seti-0095','card-124':'seti-0096','card-125':'seti-0097','card-126':'seti-0098','card-127':'seti-0099',
    'card-128':'seti-0100','card-129':'seti-0101','card-133':'seti-0102','card-134':'seti-0103','card-135':'seti-0104',
    'card-136':'seti-0105','card-138':'seti-0106','et-1':'seti-0107','et-5':'seti-0108','et-6':'seti-0109',
    'et-13':'seti-0110','et-14':'seti-0111','et-15':'seti-0112','et-20':'seti-0113','et-21':'seti-0114',
    'et-22':'seti-0115','et-23':'seti-0116','et-27':'seti-0117','et-29':'seti-0118','et-31':'seti-0119',
    'promo-se-en-01':'seti-0120','faq-121':'seti-0121','faq-122':'seti-0122','faq-123':'seti-0123','faq-124':'seti-0124',
    'org-1':'seti-0125','org-2':'seti-0126','org-3':'seti-0127','org-4':'seti-0128','org-5':'seti-0129',
    'org-6':'seti-0130','org-7':'seti-0131','org-8':'seti-0132','org-9':'seti-0133','org-10':'seti-0134',
    'org-11':'seti-0135','exp-card-2':'seti-0136','exp-card-5':'seti-0137','exp-card-7':'seti-0138','exp-card-8':'seti-0139',
    'exp-card-10':'seti-0140','exp-card-12':'seti-0141','exp-card-13':'seti-0142','exp-card-15':'seti-0143','exp-card-16':'seti-0144',
    'exp-card-17':'seti-0145','exp-card-18':'seti-0146','exp-card-19':'seti-0147','exp-card-20':'seti-0148','org-21':'seti-0149',
    'exp-card-22':'seti-0150','exp-card-23':'seti-0151','exp-card-26':'seti-0152','exp-card-27':'seti-0153','exp-card-28':'seti-0154',
    'exp-card-29':'seti-0155','exp-card-32':'seti-0156','exp-card-33':'seti-0157','exp-card-34':'seti-0158','exp-card-35':'seti-0159',
    'exp-card-37':'seti-0160','exp-card-38':'seti-0161','exp-card-42':'seti-0162','exp-et-1':'seti-0163','exp-et-3':'seti-0164',
    'exp-et-9':'seti-0165','exp-et-11':'seti-0166','exp-et-14':'seti-0167','exp-et-19':'seti-0168','exp-et-34':'seti-0169',
    'promo-se-en-03':'seti-0170'
};
for (let i = 1; i <= 54; i++) {
    LEGACY_FAQ_IDS[`faq-${i}`] = `seti-${String(i).padStart(4, '0')}`;
}

const i18n = {
    KO: {
        title: 'SETI FAQ',
        sub: '규칙, 에라타 및 카드 검색 레퍼런스',
        consoleTitle: '규칙 및 카드 검색',
        editionHeading: '구분',
        categoryHeading: '카테고리',
        toolsHeading: '도구 및 공식 자료',
        mobileMenu: '도구·룰북',
        all: '전체',
        base: '본판',
        exp: '확장',
        placeholder: '질문, 규칙, 카드 번호(15, #15, ET.1) 입력',
        tip: '15 또는 #15는 카드 15번, ET.1은 외계종 카드 1번만 정확히 검색합니다.',
        reloadText: '새로고침',
        themeToLight: '일반모드',
        themeToDark: '다크모드',
        themeToLightAria: '일반모드로 전환',
        themeToDarkAria: '다크모드로 전환',
        alienRandomizer: '외계종 발견 랜더마이저',
        solarSimulator: '태양계 시뮬레이터',
        randomizer: 'CGE 태양계 랜더마이저',
        bggBase: 'BGG 본판 FAQ 원본',
        bggExp: 'BGG 확장 FAQ 원본',
        copyLink: '링크 복사',
        enOriginal: '영어 원문 보기',
        hideEnOriginal: '영어 원문 닫기',
        expandAll: '모두 펼치기',
        collapseAll: '모두 접기',
        noResultTitle: '일치하는 FAQ 항목이 없습니다.',
        noResultDesc: '검색어를 줄이거나 본판·확장 및 카테고리 필터를 초기화해 보세요.',
        resetFilters: '필터 초기화',
        loading: 'FAQ 데이터를 불러오는 중입니다.',
        loadErrorTitle: 'FAQ 데이터를 불러오지 못했습니다.',
        loadErrorDesc: '네트워크 연결을 확인한 뒤 다시 시도해 주세요.',
        missingJsonTitle: 'FAQ 데이터를 찾을 수 없습니다.',
        missingJsonDesc: '잠시 후 다시 시도하거나 새로고침해 주세요.',
        retryBtn: '다시 불러오기',
        copiedToast: 'FAQ 링크를 복사했습니다.',
        copyFailedToast: '링크를 복사하지 못했습니다.',
        reloadedToast: '최신 FAQ 데이터를 다시 불러왔습니다.',
        backupToast: '저장된 백업 FAQ를 표시합니다.',
        statusSynced: count => `총 ${count}개 항목`,
        statusLoading: '데이터 동기화 중',
        resultSummary: (shown, total) => `${total}개 중 ${shown}개 표시`,
        exactCardBadge: label => `카드 번호 정확 검색: ${label}`
    },
    EN: {
        title: 'SETI FAQ',
        sub: 'Rules, errata, and card reference',
        consoleTitle: 'Search rules and cards',
        editionHeading: 'Edition',
        categoryHeading: 'Categories',
        toolsHeading: 'Tools & Official Docs',
        mobileMenu: 'Tools',
        all: 'All',
        base: 'Base',
        exp: 'Expansion',
        placeholder: 'Search rules, answers, or card # (15, #15, ET.1)',
        tip: '15 or #15 matches card 15 only; ET.1 matches alien card 1 only.',
        reloadText: 'Refresh',
        themeToLight: 'Light',
        themeToDark: 'Dark',
        themeToLightAria: 'Switch to light mode',
        themeToDarkAria: 'Switch to dark mode',
        alienRandomizer: 'Alien Discovery Randomizer',
        solarSimulator: 'Solar System Simulator',
        randomizer: 'CGE Solar System Randomizer',
        bggBase: 'BGG Base FAQ Thread',
        bggExp: 'BGG Expansion FAQ Thread',
        copyLink: 'Copy link',
        enOriginal: 'Show English original',
        hideEnOriginal: 'Hide English original',
        expandAll: 'Expand all',
        collapseAll: 'Collapse all',
        noResultTitle: 'No matching FAQ entries.',
        noResultDesc: 'Try a shorter query or reset the edition and category filters.',
        resetFilters: 'Reset filters',
        loading: 'Loading FAQ data...',
        loadErrorTitle: 'Could not load FAQ data.',
        loadErrorDesc: 'Check your internet connection and try reloading.',
        missingJsonTitle: 'FAQ data could not be found.',
        missingJsonDesc: 'Please try again in a moment or refresh the page.',
        retryBtn: 'Try again',
        copiedToast: 'FAQ link copied.',
        copyFailedToast: 'Could not copy link.',
        reloadedToast: 'FAQ data refreshed.',
        backupToast: 'Showing saved local backup.',
        statusSynced: count => `${count} entries`,
        statusLoading: 'Syncing data',
        resultSummary: (shown, total) => `Showing ${shown} of ${total}`,
        exactCardBadge: label => `Exact card match: ${label}`
    }
};

let faqData = [];
let dataGeneratedAt = '';
let currentLang = detectLanguage();
let currentTheme = detectTheme();
let currentEdition = '전체';
let currentCategory = '전체';
let isLoaded = false;
let visibleFaqIds = [];
let openFaqIds = new Set();
let toastTimer = null;
let loadGeneration = 0;
let activeLoadController = null;
let lastDeepLink = '';
let searchDebounceTimer = null;
let pendingSearch = null;
let lastSearchKey = '';
let searchSequence = 0;
let activeSearchSequence = 0;

const faqSearchCache = new WeakMap();

function faqEventFields(item) {
    return {
        faq_id: findFaqByStableId(item.faqId) === item ? item.faqId : 'legacy',
        faq_slug: generateFaqSlug(item, item.id),
        faq_category: item.cat_ko,
        faq_edition: item.edition
    };
}

function searchFields(query) {
    const normalized = normalizeSearchText(query);
    const cardPattern = getCardNumberPattern(normalized);
    const type = cardPattern
        ? (/et/i.test(normalized) ? 'alien_card' : 'card')
        : 'text';
    // Never send arbitrary text. Only short, known public FAQ phrases or card IDs.
    const suspicious = /[@<>:/\\]|\d[\d\s().+-]{5,}\d/.test(normalized);
    const known = !suspicious && normalized.length <= 60 && (
        (type !== 'text' && (normalized.match(/\d+/) || [''])[0].length <= 4) ||
        faqData.some(item => {
            const searchable = getFaqSearchText(item);
            return [
                ...searchable.questions,
                ...searchable.answers,
                ...(searchable.aliases || []),
                normalizeSearchText(item.cat_ko),
                normalizeSearchText(item.cat_en)
            ].some(value => value.includes(normalized));
        })
    );
    return {
        search_term: known ? normalized : '[unclassified]',
        search_term_policy: known ? 'known_term' : 'redacted',
        search_type: type
    };
}

function scheduleSearch() {
    clearTimeout(searchDebounceTimer);
    const query = document.getElementById('searchInput').value.trim();
    if (!query) {
        pendingSearch = null;
        lastSearchKey = '';
        activeSearchSequence = 0;
        return;
    }
    pendingSearch = {
        key: JSON.stringify([query.toLowerCase(), currentEdition, currentCategory, currentLang, visibleFaqIds]),
        fields: {
            ...searchFields(query),
            result_count: visibleFaqIds.length,
            edition_filter: currentEdition,
            category_filter: currentCategory,
            ui_language: currentLang
        }
    };
    searchDebounceTimer = setTimeout(flushSearch, 800);
}

function flushSearch() {
    clearTimeout(searchDebounceTimer);
    if (!pendingSearch || !isLoaded) return;
    const snapshot = pendingSearch;
    pendingSearch = null;
    if (snapshot.key === lastSearchKey) return;
    lastSearchKey = snapshot.key;
    activeSearchSequence = ++searchSequence;
    trackEvent('search', { ...snapshot.fields, search_sequence: activeSearchSequence });
}

function recordFaqOpen(item, source) {
    if (source === 'search') flushSearch();
    const fields = { ...faqEventFields(item), open_source: source };
    if (source === 'search') {
        fields.result_position = visibleFaqIds.indexOf(item.id) + 1;
        fields.search_sequence = activeSearchSequence;
    }
    trackEvent('faq_open', fields);
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    toast.classList.remove('is-hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('is-hidden'), 2600);
}

// Theme controls: first visit follows OS/browser; manual toggle persists.
function updateThemeButtons() {
    const t = i18n[currentLang];
    const isDark = currentTheme === 'dark';
    const label = isDark ? t.themeToLight : t.themeToDark;
    const ariaLabel = isDark ? t.themeToLightAria : t.themeToDarkAria;

    const desktopText = document.getElementById('theme-btn-text');
    const desktopBtn = document.getElementById('themeToggleBtn');
    const mobileBtn = document.getElementById('themeToggleMobile');

    if (desktopText) desktopText.textContent = label;
    if (desktopBtn) {
        desktopBtn.setAttribute('aria-label', ariaLabel);
        desktopBtn.setAttribute('title', ariaLabel);
        desktopBtn.setAttribute('aria-pressed', String(isDark));
    }
    if (mobileBtn) {
        mobileBtn.setAttribute('aria-label', ariaLabel);
        mobileBtn.setAttribute('title', ariaLabel);
        mobileBtn.setAttribute('aria-pressed', String(isDark));
    }
}

function setTheme(theme, persist = true) {
    currentTheme = applyThemePreference(theme, persist);
    updateThemeButtons();
}

function toggleTheme() {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
}

if (window.matchMedia) {
    const themeMedia = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = event => {
        const saved = readPreference(THEME_KEY);
        if (saved !== 'light' && saved !== 'dark') {
            setTheme(event.matches ? 'dark' : 'light', false);
        }
    };
    if (typeof themeMedia.addEventListener === 'function') {
        themeMedia.addEventListener('change', handleSystemThemeChange);
    } else if (typeof themeMedia.addListener === 'function') {
        themeMedia.addListener(handleSystemThemeChange);
    }
}

// Card code parsing & multi-card title handling (e.g., "#ET.34 / #ET.38", "#ET.34 / 38", "#15, #16").
const SINGLE_CARD_TOKEN_RE = /#\s*(?:(SE\s*EN)\s*0*(\d+)|(ET)\s*\.?\s*0*(\d+)|(S)\s*\.\s*0*(\d+)|0*(\d+))(?!\d)/gi;

function canonicalizeCardParts(seEn, seNum, et, etNum, solo, soloNum, plainNum) {
    if (seEn) return `#SE EN ${String(parseInt(seNum, 10)).padStart(2, '0')}`;
    if (et) return `#ET.${parseInt(etNum, 10)}`;
    if (solo) return `#S.${parseInt(soloNum, 10)}`;
    if (plainNum) return `#${parseInt(plainNum, 10)}`;
    return '';
}

function getCardPrefix(code) {
    if (/^#SE EN /i.test(code)) return '#SE EN ';
    if (/^#ET\./i.test(code)) return '#ET.';
    if (/^#S\./i.test(code)) return '#S.';
    return '#';
}

function parseLeadingCardCodes(questionText) {
    const raw = String(questionText || '').trim();
    if (!raw.startsWith('#')) {
        return { codes: [], title: raw };
    }

    const firstRe = /^#\s*(?:(SE\s*EN)\s*0*(\d+)|(ET)\s*\.?\s*0*(\d+)|(S)\s*\.\s*0*(\d+)|0*(\d+))(?!\d)/i;
    const firstMatch = raw.match(firstRe);
    if (!firstMatch) {
        return { codes: [], title: raw };
    }

    const codes = [canonicalizeCardParts(
        firstMatch[1], firstMatch[2], firstMatch[3], firstMatch[4], firstMatch[5], firstMatch[6], firstMatch[7]
    )];
    let lastPrefix = getCardPrefix(codes[0]);
    let cursor = firstMatch[0].length;

    // Consume additional consecutive card codes separated by /, ,, &, +, ·
    // Supports both full forms ("#ET.34 / #ET.38") and shorthand ("#ET.34 / 38", "#15 / 16").
    const nextTokenRe = /^\s*(?:\/|&|,|\+|·)\s*(?:#\s*(?:(SE\s*EN)\s*0*(\d+)|(ET)\s*\.?\s*0*(\d+)|(S)\s*\.\s*0*(\d+)|0*(\d+))|(?:(ET)\s*\.?\s*0*(\d+)|(S)\s*\.\s*0*(\d+)|0*(\d+)))(?!\d)/i;

    while (cursor < raw.length) {
        const rest = raw.slice(cursor);
        const nextMatch = rest.match(nextTokenRe);
        if (!nextMatch) break;

        let code = '';
        if (nextMatch[1] || nextMatch[3] || nextMatch[5] || nextMatch[7]) {
            code = canonicalizeCardParts(
                nextMatch[1], nextMatch[2], nextMatch[3], nextMatch[4], nextMatch[5], nextMatch[6], nextMatch[7]
            );
            lastPrefix = getCardPrefix(code);
        } else if (nextMatch[8]) {
            code = `#ET.${parseInt(nextMatch[9], 10)}`;
            lastPrefix = '#ET.';
        } else if (nextMatch[10]) {
            code = `#S.${parseInt(nextMatch[11], 10)}`;
            lastPrefix = '#S.';
        } else if (nextMatch[12]) {
            const num = parseInt(nextMatch[12], 10);
            code = lastPrefix === '#SE EN '
                ? `#SE EN ${String(num).padStart(2, '0')}`
                : `${lastPrefix}${num}`;
        }

        if (code && !codes.includes(code)) codes.push(code);
        cursor += nextMatch[0].length;
    }

    const remainder = raw.slice(cursor).replace(/^\s*[-:|]\s*/, '').trim();

    // If the remainder itself contains another card reference (e.g. "#ET.34 카드A / #ET.38 카드B"),
    // collect all codes for the badge strip AND keep the original title so card-to-name pairing stays clear.
    const extraMatches = Array.from(remainder.matchAll(SINGLE_CARD_TOKEN_RE));
    if (extraMatches.length > 0) {
        extraMatches.forEach(m => {
            const c = canonicalizeCardParts(m[1], m[2], m[3], m[4], m[5], m[6], m[7]);
            if (c && !codes.includes(c)) codes.push(c);
        });
        return { codes, title: raw };
    }

    return {
        codes,
        title: remainder || raw
    };
}

function collectAllCardCodes(questionText) {
    const found = new Set();
    const leading = parseLeadingCardCodes(questionText);
    leading.codes.forEach(c => found.add(c));

    const text = String(questionText || '');
    for (const m of text.matchAll(SINGLE_CARD_TOKEN_RE)) {
        const c = canonicalizeCardParts(m[1], m[2], m[3], m[4], m[5], m[6], m[7]);
        if (c) found.add(c);
    }
    return found;
}

function formatUpdatedDate(isoString) {
    if (!isoString) return '';
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return '';
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

// Data adapter for static data/faq.json entries.
function normalizeJsonItem(item, idx) {
    const cat_ko = String(item.cat_ko || '기타').trim();
    const cat_en = String(item.cat_en || categoryMap[cat_ko] || cat_ko).trim();
    const edition = item.edition === '확장' ? '확장' : '본판';
    const q_ko = String(item.q_ko || '').trim();
    const a_ko = String(item.a_ko || '').trim();
    const q_en = String(item.q_en || q_ko).trim();
    const a_en = String(item.a_en || a_ko).trim();

    const codeSet = new Set(Array.isArray(item.cardCodes) && item.cardCodes.length
        ? item.cardCodes
        : [...collectAllCardCodes(q_ko), ...collectAllCardCodes(q_en)]);

    const aliases = Array.isArray(item.aliases)
        ? item.aliases.map(v => String(v || '').trim()).filter(Boolean)
        : [];

    return {
        id: Number.isInteger(item.id) ? item.id : idx,
        faqId: String(item.faqId || '').trim().toLowerCase(),
        edition,
        cat_ko,
        cat_en,
        q_ko,
        a_ko,
        q_en,
        a_en,
        cardCodes: Array.from(codeSet),
        aliases
    };
}

function updateRulebookLinks(lang) {
    const data = rulebookLinks[lang];
    document.getElementById('rulebook-btn-text').textContent = data.btnText;
    document.getElementById('rb-link-base').href = data.base.url;
    document.getElementById('rb-text-base').textContent = data.base.title;
    document.getElementById('rb-link-base-alien').href = data.baseAlien.url;
    document.getElementById('rb-text-base-alien').textContent = data.baseAlien.title;
    document.getElementById('rb-link-aid').href = data.aid.url;
    document.getElementById('rb-text-aid').textContent = data.aid.title;
    document.getElementById('rb-link-exp').href = data.exp.url;
    document.getElementById('rb-text-exp').textContent = data.exp.title;
    document.getElementById('rb-link-exp-alien').href = data.expAlien.url;
    document.getElementById('rb-text-exp-alien').textContent = data.expAlien.title;
}

function syncLangButtons(lang) {
    ['lang-KO', 'lang-EN', 'lang-KO-mobile', 'lang-EN-mobile'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        const active = id.includes(`lang-${lang}`);
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-pressed', String(active));
    });
}

function setLanguage(lang, source = 'user') {
    if (source === 'user') flushSearch();
    const selectedCategory = faqData.find(item =>
        item.cat_ko === currentCategory || item.cat_en === currentCategory);
    lang = applyLanguagePreference(lang, source);
    if (currentCategory !== '전체' && selectedCategory) {
        currentCategory = lang === 'KO' ? selectedCategory.cat_ko : selectedCategory.cat_en;
    }
    currentLang = lang;
    syncLangButtons(lang);

    const t = i18n[lang];
    document.getElementById('header-title').textContent = t.title;
    document.getElementById('header-sub').textContent = t.sub;
    document.getElementById('console-title').textContent = t.consoleTitle;
    document.getElementById('edition-heading').textContent = t.editionHeading;
    document.getElementById('category-heading').textContent = t.categoryHeading;
    document.getElementById('tools-heading').textContent = t.toolsHeading;
    document.getElementById('mobile-menu-label').textContent = t.mobileMenu;
    document.getElementById('searchInput').placeholder = t.placeholder;
    document.getElementById('search-tip').textContent = t.tip;
    document.getElementById('reload-btn-text').textContent = t.reloadText;
    document.getElementById('link-alien-randomizer').textContent = t.alienRandomizer;
    document.getElementById('link-solar-simulator').textContent = t.solarSimulator;
    document.getElementById('link-randomizer').textContent = t.randomizer;
    document.getElementById('link-bgg-base').textContent = t.bggBase;
    document.getElementById('link-bgg-exp').textContent = t.bggExp;
    document.getElementById('label-all').textContent = t.all;
    document.getElementById('label-base').textContent = t.base;
    document.getElementById('label-exp').textContent = t.exp;
    document.getElementById('mob-label-all').textContent = t.all;
    document.getElementById('mob-label-base').textContent = t.base;
    document.getElementById('mob-label-exp').textContent = t.exp;

    updateThemeButtons();
    updateRulebookLinks(lang);
    updateTabCounts();
    renderCategories();
    renderFAQs();
    if (source === 'user') scheduleSearch();
}

function updateTabCounts() {
    const t = i18n[currentLang];
    const total = faqData.length;
    const baseCount = faqData.filter(d => d.edition === '본판').length;
    const expCount = faqData.filter(d => d.edition === '확장').length;

    document.getElementById('count-all').textContent = isLoaded ? total : '-';
    document.getElementById('count-base').textContent = isLoaded ? baseCount : '-';
    document.getElementById('count-exp').textContent = isLoaded ? expCount : '-';
    document.getElementById('mob-count-all').textContent = isLoaded ? total : '-';
    document.getElementById('mob-count-base').textContent = isLoaded ? baseCount : '-';
    document.getElementById('mob-count-exp').textContent = isLoaded ? expCount : '-';
    const statusEl = document.getElementById('data-status');
    if (isLoaded) {
        const dateStr = formatUpdatedDate(dataGeneratedAt);
        statusEl.textContent = dateStr ? `${t.statusSynced(total)} · ${dateStr}` : t.statusSynced(total);
    } else {
        statusEl.textContent = t.statusLoading;
    }
}

function setEdition(edition, track = true) {
    if (edition === currentEdition && currentCategory === '전체') return;
    if (track) flushSearch();
    currentEdition = edition;
    currentCategory = '전체';
    ['전체', '본판', '확장'].forEach(ed => {
        ['tab-', 'mob-tab-'].forEach(prefix => {
            const btn = document.getElementById(prefix + ed);
            if (!btn) return;
            const active = ed === edition;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    });
    renderCategories();
    renderFAQs();
    if (track) {
        trackEvent('faq_filter_change', {
            filter_name: 'edition',
            edition_filter: currentEdition,
            category_filter: currentCategory,
            result_count: visibleFaqIds.length
        });
        scheduleSearch();
    }
}

function selectCategory(cat) {
    if (cat === currentCategory) return;
    flushSearch();
    currentCategory = cat;
    renderCategories();
    renderFAQs();
    closeMobileDrawer();
    trackEvent('faq_filter_change', {
        filter_name: 'category',
        edition_filter: currentEdition,
        category_filter: currentCategory,
        result_count: visibleFaqIds.length
    });
    scheduleSearch();
}

function renderCategories() {
    const availableData = currentEdition === '전체'
        ? faqData
        : faqData.filter(item => item.edition === currentEdition);

    const isKO = currentLang === 'KO';
    const counts = new Map();
    availableData.forEach(item => {
        const key = isKO ? item.cat_ko : item.cat_en;
        counts.set(key, (counts.get(key) || 0) + 1);
    });

    const entries = [['전체', availableData.length], ...counts.entries()];
    const tAll = i18n[currentLang].all;

    const desktopContainer = document.getElementById('categoryContainer');
    const mobileContainer = document.getElementById('mobileCategoryContainer');
    desktopContainer.innerHTML = '';
    mobileContainer.innerHTML = '';

    entries.forEach(([cat, count]) => {
        const label = cat === '전체' ? tAll : cat;
        const active = cat === currentCategory;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `category-btn${active ? ' is-active' : ''}`;
        btn.setAttribute('aria-pressed', String(active));
        btn.innerHTML = `<span>${escapeHtml(label)}</span><span class="category-count">${count}</span>`;
        btn.onclick = () => selectCategory(cat);
        desktopContainer.appendChild(btn);

        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `mobile-cat-pill${active ? ' is-active' : ''}`;
        pill.setAttribute('aria-pressed', String(active));
        pill.innerHTML = `<span>${escapeHtml(label)}</span><span class="category-count">${count}</span>`;
        pill.onclick = () => selectCategory(cat);
        mobileContainer.appendChild(pill);
    });
}

function normalizeSearchText(value) {
    return String(value ?? '').normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');
}

function getFaqSearchText(item) {
    if (faqSearchCache.has(item)) return faqSearchCache.get(item);
    function answerText(value) {
        const template = document.createElement('template');
        template.innerHTML = formatFaqAnswer(value).replace(/<br\s*\/?\s*>|<\/(?:p|li|ul|ol|pre|blockquote)>/gi, ' ');
        return normalizeSearchText(Array.from(template.content.childNodes, node => node.textContent).join(''));
    }
    const codeSet = new Set(Array.isArray(item.cardCodes) && item.cardCodes.length
        ? item.cardCodes
        : [...collectAllCardCodes(item.q_ko), ...collectAllCardCodes(item.q_en)]);
    const fields = {
        questions: [item.q_ko, item.q_en].map(normalizeSearchText),
        answers: [item.a_ko, item.a_en].map(answerText),
        aliases: (item.aliases || []).map(normalizeSearchText),
        cardCodes: codeSet
    };
    faqSearchCache.set(item, fields);
    return fields;
}

function getCardNumberPattern(query) {
    const normalized = normalizeSearchText(query);
    const match = normalized.match(/^#?\s*(?:(et)\s*\.?\s*|(s)\s*\.\s*)?(\d+)$/i);
    if (!match) return null;
    const number = String(parseInt(match[3], 10));
    if (match[1]) {
        return {
            canonical: `#ET.${number}`,
            regex: new RegExp('#\\s*et\\s*\\.?\\s*0*' + number + '(?!\\d)', 'i'),
            label: `#ET.${number}`
        };
    }
    if (match[2]) {
        return {
            canonical: `#S.${number}`,
            regex: new RegExp('#\\s*s\\s*\\.\\s*0*' + number + '(?!\\d)', 'i'),
            label: `#S.${number}`
        };
    }
    return {
        canonical: `#${number}`,
        regex: new RegExp('#\\s*0*' + number + '(?!\\d)', 'i'),
        label: `#${number}`
    };
}

function findFaqByStableId(value) {
    if (!/^seti-\d{4,}$/.test(value || '')) return null;
    const matches = faqData.filter(item => item.faqId === value);
    return matches.length === 1 ? matches[0] : null;
}

function generateLegacyFaqSlug(item, index) {
    const isExp = item.edition === '확장' || (item.cat_ko && item.cat_ko.includes('확장'));
    const str = ((item.q_en || '') + ' ' + (item.q_ko || '')).trim();
    const catKo = (item.cat_ko || '').toLowerCase();
    const catEn = (item.cat_en || '').toLowerCase();

    if (catKo.includes('프로모') || catEn.includes('promo') || /#SE\s*EN/i.test(str)) {
        const m = str.match(/#SE\s*EN\s*0*(\d+)/i);
        if (m) return `promo-se-en-${String(parseInt(m[1], 10)).padStart(2, '0')}`;
    }
    if (catKo.includes('솔로') || catEn.includes('solo') || /#S\.\d+/i.test(str)) {
        const m = str.match(/#S\.0*(\d+)/i);
        if (m) return `solo-s-${parseInt(m[1], 10)}`;
    }
    if (catKo.includes('기관') || catEn.includes('organization') || catEn.includes('agency') || catKo.includes('기구')) {
        const m = str.match(/#0*(\d+)/);
        if (m) return `org-${parseInt(m[1], 10)}`;
    }
    if (catKo.includes('외계') || catEn.includes('alien') || /#ET\s*\.?\s*\d+/i.test(str)) {
        const m = str.match(/#ET\s*\.?\s*0*(\d+)/i);
        if (m) return isExp ? `exp-et-${parseInt(m[1], 10)}` : `et-${parseInt(m[1], 10)}`;
    }
    const numMatch = str.match(/#0*(\d+)/);
    if (numMatch) {
        const n = parseInt(numMatch[1], 10);
        return isExp ? `exp-card-${n}` : `card-${n}`;
    }
    return `faq-${item.id !== undefined ? item.id + 1 : index + 1}`;
}

function generateFaqSlug(item, index) {
    return findFaqByStableId(item.faqId) === item
        ? item.faqId
        : generateLegacyFaqSlug(item, index);
}

function resolveFaqLink(slug) {
    if (/^seti-/.test(slug)) return findFaqByStableId(slug);
    const mappedId = LEGACY_FAQ_IDS[slug];
    if (mappedId && faqData.some(item => item.faqId)) {
        return findFaqByStableId(mappedId);
    }
    return faqData.find((item, index) =>
        (!item.faqId || !/^faq-\d+$/.test(slug)) &&
        generateLegacyFaqSlug(item, index) === slug) || null;
}

function renderFAQs() {
    const input = document.getElementById('searchInput');
    const rawQuery = normalizeSearchText(input.value);
    const terms = rawQuery.split(' ').filter(Boolean);
    const cardMatch = getCardNumberPattern(rawQuery);
    const listContainer = document.getElementById('faqList');
    const clearBtn = document.getElementById('searchClearBtn');
    const modeBadge = document.getElementById('searchModeBadge');
    const t = i18n[currentLang];

    clearBtn.classList.toggle('is-hidden', !input.value);
    if (cardMatch) {
        modeBadge.textContent = t.exactCardBadge(cardMatch.label);
        modeBadge.classList.remove('is-hidden');
    } else {
        modeBadge.classList.add('is-hidden');
    }

    if (!isLoaded) return;

    const scores = new Map();
    const filtered = faqData.filter(item => {
        const matchesEdition = currentEdition === '전체' || item.edition === currentEdition;
        const matchesCategory = currentCategory === '전체' ||
            item.cat_ko === currentCategory || item.cat_en === currentCategory;
        if (!matchesEdition || !matchesCategory) return false;
        if (!rawQuery) return true;

        const { questions, answers, aliases, cardCodes } = getFaqSearchText(item);
        if (cardMatch) {
            return cardCodes.has(cardMatch.canonical) || questions.some(text => cardMatch.regex.test(text));
        }
        const fields = [...questions, ...answers, ...aliases];
        if (!terms.every(term => fields.some(text => text.includes(term)))) return false;

        const titleText = questions.join(' ');
        const titleHits = terms.filter(term => titleText.includes(term)).length;
        const score = questions.some(text => text === rawQuery) ? 4 :
            questions.some(text => text.includes(rawQuery)) ? 3 :
            titleHits === terms.length ? 2 : titleHits ? 1 : 0;
        scores.set(item, score);
        return true;
    });

    if (rawQuery && !cardMatch) {
        filtered.sort((a, b) => scores.get(b) - scores.get(a));
    }

    visibleFaqIds = filtered.map(item => item.id);
    document.getElementById('resultSummary').textContent = t.resultSummary(filtered.length, faqData.length);
    updateToggleAllLabel();

    if (filtered.length === 0) {
        listContainer.innerHTML = `
            <div class="state-panel">
                <p class="state-title">${escapeHtml(t.noResultTitle)}</p>
                <p class="state-desc">${escapeHtml(t.noResultDesc)}</p>
                <button type="button" onclick="resetAllFilters()" class="primary-btn">${escapeHtml(t.resetFilters)}</button>
            </div>
        `;
        return;
    }

    listContainer.innerHTML = filtered.map(item => {
        const isExp = item.edition === '확장';
        const edLabel = currentLang === 'EN' ? (isExp ? 'Expansion' : 'Base') : item.edition;
        const catLabel = currentLang === 'EN' ? item.cat_en : item.cat_ko;
        const slug = generateFaqSlug(item, item.id);
        const fullQuestion = currentLang === 'EN' ? (item.q_en || item.q_ko) : (item.q_ko || item.q_en);
        const { codes, title } = parseLeadingCardCodes(fullQuestion);
        const displayAnswer = formatFaqAnswer(currentLang === 'EN' ? (item.a_en || item.a_ko) : (item.a_ko || item.a_en));
        const isOpen = openFaqIds.has(item.id);
        const hasEnOriginal = currentLang === 'KO' && item.a_en && item.a_en !== item.a_ko;

        const cardBadgesHtml = codes.length
            ? `<span class="card-code-group">${codes.map(code => `<span class="card-code-tag">${escapeHtml(code)}</span>`).join('')}</span>`
            : '';

        return `
        <article class="faq-row${isOpen ? ' is-open' : ''}" id="faq-card-${item.id}">
            <button type="button" id="faq-toggle-${item.id}" class="faq-trigger" aria-expanded="${isOpen}" aria-controls="answer-${item.id}" onclick="toggleFAQ(${item.id})">
                <div class="faq-trigger-main">
                    <div class="faq-meta-line">
                        ${cardBadgesHtml}
                        <span class="edition-tag ${isExp ? 'is-exp' : 'is-base'}">${escapeHtml(edLabel)}</span>
                        <span class="category-tag">${escapeHtml(catLabel)}</span>
                    </div>
                    <h3 class="faq-question-text">${escapeHtml(title)}</h3>
                </div>
                <span class="faq-toggle-indicator" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
                </span>
            </button>

            <div id="answer-${item.id}" class="faq-answer-panel${isOpen ? '' : ' is-hidden'}">
                <div class="faq-answer-frame">
                    <div class="faq-answer-body">${displayAnswer}</div>
                    ${hasEnOriginal ? `
                        <div id="en-box-${item.id}" class="faq-en-box is-hidden">
                            <div class="faq-en-header">
                                <span class="faq-en-badge">EN</span>
                                <div class="faq-en-question">${escapeHtml(item.q_en)}</div>
                            </div>
                            <div class="faq-en-content">${formatFaqAnswer(item.a_en)}</div>
                        </div>
                    ` : ''}
                    <div class="faq-actions">
                        <div class="faq-action-group">
                            ${hasEnOriginal ? `
                                <button type="button" id="en-toggle-${item.id}" class="action-chip" aria-expanded="false" aria-controls="en-box-${item.id}" onclick="toggleEnOriginal(${item.id})">
                                    <span>${escapeHtml(t.enOriginal)}</span>
                                </button>
                            ` : ''}
                        </div>
                        <div class="faq-action-group">
                            <button type="button" class="action-chip" onclick="copyFaqLink('${slug}', event, ${item.id})">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                                <span>${escapeHtml(t.copyLink)}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </article>
        `;
    }).join('');
}

function toggleFAQ(id) {
    const row = document.getElementById(`faq-card-${id}`);
    const panel = document.getElementById(`answer-${id}`);
    const btn = document.getElementById(`faq-toggle-${id}`);
    if (!row || !panel || !btn) return;

    const willOpen = panel.classList.contains('is-hidden');
    panel.classList.toggle('is-hidden', !willOpen);
    row.classList.toggle('is-open', willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) {
        openFaqIds.add(id);
        const item = faqData.find(d => d.id === id);
        if (item) {
            recordFaqOpen(item, document.getElementById('searchInput').value.trim() ? 'search' : 'browse');
        }
    } else {
        openFaqIds.delete(id);
    }
    updateToggleAllLabel();
}

function updateToggleAllLabel() {
    const btn = document.getElementById('toggleAllBtn');
    const t = i18n[currentLang];
    if (!visibleFaqIds.length) {
        btn.style.visibility = 'hidden';
        return;
    }
    btn.style.visibility = 'visible';
    const allOpen = visibleFaqIds.every(id => openFaqIds.has(id));
    btn.textContent = allOpen ? t.collapseAll : t.expandAll;
}

function toggleAllVisible() {
    if (!visibleFaqIds.length) return;
    const allOpen = visibleFaqIds.every(id => openFaqIds.has(id));
    visibleFaqIds.forEach(id => {
        if (allOpen) openFaqIds.delete(id);
        else openFaqIds.add(id);
    });
    renderFAQs();
}

function toggleEnOriginal(id) {
    const box = document.getElementById(`en-box-${id}`);
    const btn = document.getElementById(`en-toggle-${id}`);
    if (!box || !btn) return;
    const willOpen = box.classList.contains('is-hidden');
    box.classList.toggle('is-hidden', !willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
    btn.querySelector('span').textContent = willOpen
        ? i18n[currentLang].hideEnOriginal
        : i18n[currentLang].enOriginal;
    if (willOpen) {
        const item = faqData.find(d => d.id === id);
        if (item) trackEvent('view_en_original', faqEventFields(item));
    }
}

function resetAllFilters() {
    document.getElementById('searchInput').value = '';
    currentEdition = '전체';
    currentCategory = '전체';
    setEdition('전체');
    document.getElementById('searchInput').focus();
}

async function copyFaqLink(slug, event, id) {
    if (event) event.stopPropagation();
    const item = faqData.find(data => data.id === id);
    const fields = item ? faqEventFields(item) : { faq_id: 'legacy', faq_slug: slug };
    const t = i18n[currentLang];
    const url = window.location.origin + window.location.pathname + '#' + slug;
    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        try { await navigator.clipboard.writeText(url); copied = true; } catch (error) {}
    }
    if (!copied) {
        const previous = document.activeElement;
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        try { input.select(); copied = document.execCommand('copy') === true; }
        catch (error) {}
        finally { input.remove(); if (previous && previous.isConnected) previous.focus(); }
    }
    if (copied) {
        trackEvent('faq_share', { ...fields, share_method: 'clipboard' });
    }
    showToast(copied ? t.copiedToast : t.copyFailedToast);
}

function checkDeepLink() {
    const rawHash = window.location.hash.replace('#', '').trim().toLowerCase();
    if (!rawHash || !faqData.length) { lastDeepLink = ''; return; }
    const targetItem = resolveFaqLink(rawHash);
    if (!targetItem) return;

    flushSearch();
    document.getElementById('searchInput').value = '';
    pendingSearch = null;
    lastSearchKey = '';
    activeSearchSequence = 0;
    openFaqIds.add(targetItem.id);
    if (currentEdition !== targetItem.edition || currentCategory !== '전체') {
        setEdition(targetItem.edition, false);
    } else {
        renderCategories();
        renderFAQs();
    }

    const linkKey = generateFaqSlug(targetItem, targetItem.id) + ':' + rawHash;
    if (lastDeepLink !== linkKey) {
        recordFaqOpen(targetItem, 'shared_link');
        lastDeepLink = linkKey;
    }

    setTimeout(() => {
        const cardEl = document.getElementById(`faq-card-${targetItem.id}`);
        const toggleBtn = document.getElementById(`faq-toggle-${targetItem.id}`);
        if (cardEl) {
            if (toggleBtn) toggleBtn.focus({ preventScroll: true });
            cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            cardEl.classList.add('is-highlighted');
            setTimeout(() => cardEl.classList.remove('is-highlighted'), 2800);
        }
    }, 150);
}

function restoreFaqBackup() {
    try {
        const saved = JSON.parse(readPreference(FAQ_BACKUP_KEY));
        const rawItems = Array.isArray(saved) ? saved : (saved && Array.isArray(saved.items) ? saved.items : null);
        if (!rawItems || !rawItems.length) return false;
        faqData = rawItems.map((row, idx) => normalizeJsonItem(row, idx));
        dataGeneratedAt = (!Array.isArray(saved) && saved.generated_at) ? String(saved.generated_at) : '';
        isLoaded = true;
        setLanguage(currentLang, 'system');
        showToast(i18n[currentLang].backupToast);
        return true;
    } catch (error) {
        return false;
    }
}

async function loadFAQJson(isManualRefresh = false) {
    const generation = ++loadGeneration;
    if (activeLoadController) activeLoadController.abort();
    const reloadBtn = document.getElementById('reloadBtn');
    if (reloadBtn) reloadBtn.classList.add('is-spinning');

    const started = performance.now();
    isLoaded = false;
    updateTabCounts();

    const controller = new AbortController();
    activeLoadController = controller;
    const timeout = setTimeout(() => controller.abort(), 10000);
    let isNotFound = false;
    let errorType = 'network';

    try {
        const url = isManualRefresh ? `${FAQ_JSON_URL}?_t=${Date.now()}` : FAQ_JSON_URL;
        const response = await fetch(url, {
            cache: isManualRefresh ? 'no-store' : 'no-cache',
            signal: controller.signal
        });
        if (response.status === 404) {
            isNotFound = true;
            errorType = 'http';
        } else if (!response.ok) {
            errorType = 'http';
        } else {
            const payload = await response.json();
            if (generation !== loadGeneration) return;
            const rawItems = Array.isArray(payload) ? payload : (payload && Array.isArray(payload.items) ? payload.items : []);
            const parsed = rawItems
                .map((row, idx) => normalizeJsonItem(row, idx))
                .filter(item => item.q_ko !== '' || item.q_en !== '');

            if (parsed.length) {
                faqData = parsed;
                dataGeneratedAt = (!Array.isArray(payload) && payload.generated_at) ? String(payload.generated_at) : '';
                isLoaded = true;
                writePreference(FAQ_BACKUP_KEY, JSON.stringify({
                    generated_at: dataGeneratedAt,
                    items: parsed
                }));
                setLanguage(currentLang, 'system');
                if (reloadBtn) reloadBtn.classList.remove('is-spinning');
                const dataMode = response.headers.get('X-SETI-Data-Source') === 'cache' ? 'cache' : 'http';
                trackEvent('faq_load', {
                    load_status: dataMode === 'cache' ? 'saved' : 'success',
                    data_mode: dataMode,
                    load_source: 'static_json',
                    load_duration_ms: Math.round(performance.now() - started),
                    faq_count: parsed.length,
                    attempt_count: 1,
                    error_type: 'none'
                });
                if (isManualRefresh) showToast(i18n[currentLang].reloadedToast);
                checkDeepLink();
                if (document.getElementById('searchInput').value.trim()) scheduleSearch();
                return;
            }
            errorType = 'empty_data';
        }
    } catch (error) {
        if (generation !== loadGeneration) return;
        errorType = controller.signal.aborted ? 'timeout' : 'network';
    } finally {
        clearTimeout(timeout);
    }

    if (reloadBtn) reloadBtn.classList.remove('is-spinning');
    const restored = !isNotFound && restoreFaqBackup();
    trackEvent('faq_load', {
        load_status: restored ? 'saved' : 'error',
        data_mode: restored ? 'backup' : 'none',
        load_source: 'fallback',
        load_duration_ms: Math.round(performance.now() - started),
        faq_count: restored ? faqData.length : 0,
        attempt_count: 1,
        error_type: errorType
    });
    if (restored) {
        checkDeepLink();
        if (document.getElementById('searchInput').value.trim()) scheduleSearch();
        return;
    }

    const t = i18n[currentLang];
    document.getElementById('resultSummary').textContent = '';
    document.getElementById('faqList').innerHTML = `
        <div class="state-panel is-error">
            <p class="state-title">${escapeHtml(isNotFound ? t.missingJsonTitle : t.loadErrorTitle)}</p>
            <p class="state-desc">${escapeHtml(isNotFound ? t.missingJsonDesc : t.loadErrorDesc)}</p>
            <button type="button" onclick="refreshFaqData()" class="primary-btn">${escapeHtml(t.retryBtn)}</button>
        </div>
    `;
}

async function refreshFaqData() {
    try { localStorage.removeItem(FAQ_BACKUP_KEY); } catch (error) {}
    try {
        if ('caches' in window) {
            const names = await caches.keys();
            await Promise.all(names.filter(name => name.startsWith('seti-faq-'))
                .map(name => caches.delete(name)));
        }
    } catch (error) {}
    loadFAQJson(true);
}

// Mobile drawer control
const railEl = document.getElementById('controlRail');
const backdropEl = document.getElementById('drawerBackdrop');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

function openMobileDrawer() {
    railEl.classList.add('is-drawer-open');
    backdropEl.classList.add('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
}

function closeMobileDrawer() {
    railEl.classList.remove('is-drawer-open');
    backdropEl.classList.remove('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

mobileMenuBtn.addEventListener('click', () => {
    if (railEl.classList.contains('is-drawer-open')) closeMobileDrawer();
    else openMobileDrawer();
});
backdropEl.addEventListener('click', closeMobileDrawer);

// Search input & keyboard shortcuts
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => {
    renderFAQs();
    scheduleSearch();
});
searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        scheduleSearch();
        flushSearch();
    }
});
document.getElementById('searchClearBtn').addEventListener('click', () => {
    searchInput.value = '';
    renderFAQs();
    scheduleSearch();
    searchInput.focus();
});

window.addEventListener('keydown', event => {
    if (event.key === '/' && document.activeElement !== searchInput &&
        !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        event.preventDefault();
        searchInput.focus();
    } else if (event.key === 'Escape') {
        if (railEl.classList.contains('is-drawer-open')) {
            closeMobileDrawer();
        } else if (document.activeElement === searchInput && searchInput.value) {
            searchInput.value = '';
            renderFAQs();
        }
    }
});

window.addEventListener('hashchange', checkDeepLink);

setTheme(currentTheme, false);
setLanguage(currentLang, 'system');
loadFAQJson(false);
