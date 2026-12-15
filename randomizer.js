const ALIEN_SPECIES = [
    // 본판 (5종)
    { id: 'mascamites', ko: '마스카마이트', en: 'MASCAMITES', exp: false, color: '#a28817' },
    { id: 'anomalies', ko: '어노말리', en: 'ANOMALIES', exp: false, color: '#004c66' },
    { id: 'oumuamua', ko: '오우무아무아', en: '‘OUMUAMUA', exp: false, color: '#313469' },
    { id: 'centaurians', ko: '센타우리안', en: 'CENTAURIANS', exp: false, color: '#004c3f' },
    { id: 'exertians', ko: '엑설티안', en: 'EXERTIANS', exp: false, color: '#bd0306' },
    // 확장 (3종)
    { id: 'arkhos', ko: '아르코스', en: 'ARKHOS', exp: true, color: '#8f0334' },
    { id: 'glyphids', ko: '글리피즈', en: 'GLYPHIDS', exp: true, color: '#0c5f11' },
    { id: 'amoeba', ko: '아메바', en: 'AMOEBA', exp: true, color: '#b7007e' }
];

let currentLang = detectLanguage();
let currentTheme = detectTheme();
let appState = {
    step: 'mode',
    mode: null,
    banned: [],
    leftWinner: null,
    rightWinner: null
};

let stateRecovered = false;
let toastTimer = null;
let banSnapshotKey = '';
let drawSequence = 0;
let drawTracking = null;
let completionTracked = false;

function randomizerFields() {
    const pool = ALIEN_SPECIES.filter(item => appState.mode === 'EXP' || !item.exp);
    return {
        game_mode: appState.mode || 'none',
        banned_count: appState.banned.length,
        candidate_count: pool.filter(item => !appState.banned.includes(item.id)).length
    };
}

function recordBanSnapshot() {
    const key = JSON.stringify([appState.mode, [...appState.banned].sort()]);
    if (key === banSnapshotKey) return;
    banSnapshotKey = key;
    const fields = randomizerFields();
    trackEvent('randomizer_confirm_ban', fields);
    ALIEN_SPECIES.filter(item => appState.mode === 'EXP' || !item.exp).forEach(item => {
        trackEvent('randomizer_ban_snapshot', {
            ...fields,
            alien_id: item.id,
            is_banned: appState.banned.includes(item.id) ? 1 : 0
        });
    });
}


function normalizeRandomizerState(value) {
    const initial = { step: 'mode', mode: null, banned: [], leftWinner: null, rightWinner: null };
    if (!value || typeof value !== 'object' || Array.isArray(value) ||
        !['BASE', 'EXP'].includes(value.mode)) return initial;
    const pool = ALIEN_SPECIES.filter(item => value.mode === 'EXP' || !item.exp).map(item => item.id);
    const banned = [...new Set(Array.isArray(value.banned) ? value.banned : [])]
        .filter(id => pool.includes(id)).slice(0, pool.length - 2);
    const available = pool.filter(id => !banned.includes(id));
    const leftWinner = available.includes(value.leftWinner) ? value.leftWinner : null;
    const rightWinner = available.includes(value.rightWinner) && value.rightWinner !== leftWinner
        ? value.rightWinner : null;
    return {
        step: ['mode', 'ban', 'slots'].includes(value.step) ? value.step : 'ban',
        mode: value.mode,
        banned,
        leftWinner,
        rightWinner
    };
}

function loadState() {
    const saved = readPreference('seti_randomizer_state');
    if (!saved) return;
    try {
        const value = JSON.parse(saved);
        appState = normalizeRandomizerState(value);
        stateRecovered = JSON.stringify(value) !== JSON.stringify(appState);
    } catch (error) {
        stateRecovered = true;
    }
}

function saveState() {
    writePreference('seti_randomizer_state', JSON.stringify(appState));
}

const i18n = {
    KO: {
        docTitle: 'SETI 외계종 발견 랜더마이저 / Alien Discovery Randomizer',
        title: '외계종 발견 랜더마이저',
        sub: '본판 및 확장 외계종 무작위 추첨 돌림판',
        faq: 'FAQ로 돌아가기',
        reset: '초기화',
        themeToLight: '일반모드',
        themeToDark: '다크모드',
        themeToLightAria: '일반모드로 전환',
        themeToDarkAria: '다크모드로 전환',
        stepLabelMode: '모드 선택',
        stepLabelBan: '제외 설정',
        stepLabelSlots: '발견 추첨',
        step1Title: '1단계: 게임 모드를 선택하세요',
        step1Desc: '플레이할 게임 버전에 따라 외계종 풀이 결정됩니다.',
        badgeModeBase: '본판 · 5종',
        badgeModeExp: '본판 + 확장 · 8종',
        modeBaseTitle: '본판만 진행',
        modeBaseDesc: '마스카마이트, 어노말리, 오우무아무아, 센타우리안, 엑설티안',
        modeExpTitle: '본판 + 확장 포함',
        modeExpDesc: '본판 5종 + 아르코스, 글리피즈, 아메바',
        step2Title: '2단계: 제외(밴)할 외계종 선택',
        step2Desc: '제외할 외계종을 클릭하여 비활성화하세요. (최소 2종 필수 잔여)',
        btnBackMode: '모드 재선택',
        btnConfirmBan: '추첨 단계로 이동',
        step3Title: '3단계: 왼쪽 및 오른쪽 외계종 발견 추첨',
        step3Desc: '각 슬롯의 버튼을 눌러 돌림판으로 외계종을 무작위 추첨하세요.',
        leftSlot: '왼쪽 외계종',
        rightSlot: '오른쪽 외계종',
        empty: '미선택 상태',
        spinLeft: '왼쪽 외계종 추첨하기',
        spinRight: '오른쪽 외계종 추첨하기',
        backBan: '제외 목록 다시 수정',
        includedTag: '포함됨',
        bannedTag: '제외됨',
        expTag: '확장',
        spinStart: '추첨 시작',
        spinStop: '멈추기',
        slowingDown: '감속 중...',
        wheelTitleLeft: '왼쪽 외계종 돌림판 추첨',
        wheelTitleRight: '오른쪽 외계종 돌림판 추첨',
        warnMin: '최소 2개의 외계종은 남아있어야 합니다.',
        discoveredMsg: name => `${name} 발견!`,
        poolCounter: count => `후보 ${count}종`,
        slotSummary: (mode, bannedCount) =>
            `${mode === 'EXP' ? '본판 + 확장' : '본판만'} · 제외 ${bannedCount}종`,
        closeDialogAria: '추첨 창 닫기',
        recoveredMsg: '저장된 추첨 정보의 오류를 복구했습니다.'
    },
    EN: {
        docTitle: 'SETI Alien Discovery Randomizer',
        title: 'Alien Discovery Randomizer',
        sub: 'Base and expansion alien species discovery wheel',
        faq: 'Back to FAQ',
        reset: 'Reset',
        themeToLight: 'Light',
        themeToDark: 'Dark',
        themeToLightAria: 'Switch to light mode',
        themeToDarkAria: 'Switch to dark mode',
        stepLabelMode: 'Game mode',
        stepLabelBan: 'Exclusions',
        stepLabelSlots: 'Discovery draw',
        step1Title: 'Step 1: Select game mode',
        step1Desc: 'Choose the alien species pool based on your game setup.',
        badgeModeBase: 'Base · 5 species',
        badgeModeExp: 'Base + Exp · 8 species',
        modeBaseTitle: 'Base game only',
        modeBaseDesc: 'MASCAMITES, ANOMALIES, ‘OUMUAMUA, CENTAURIANS, EXERTIANS',
        modeExpTitle: 'Base + Expansion',
        modeExpDesc: 'Base 5 species + ARKHOS, GLYPHIDS, AMOEBA',
        step2Title: 'Step 2: Exclude alien species',
        step2Desc: 'Click species to exclude them from the draw. At least 2 must remain.',
        btnBackMode: 'Change mode',
        btnConfirmBan: 'Continue to draw',
        step3Title: 'Step 3: Draw left and right aliens',
        step3Desc: 'Spin the wheel for each slot to discover an alien species.',
        leftSlot: 'Left alien species',
        rightSlot: 'Right alien species',
        empty: 'Not selected',
        spinLeft: 'Spin left alien',
        spinRight: 'Spin right alien',
        backBan: 'Edit exclusions',
        includedTag: 'Included',
        bannedTag: 'Excluded',
        expTag: 'EXP',
        spinStart: 'Start spin',
        spinStop: 'Stop wheel',
        slowingDown: 'Slowing down...',
        wheelTitleLeft: 'Left Alien Species Wheel',
        wheelTitleRight: 'Right Alien Species Wheel',
        warnMin: 'At least 2 alien species must remain.',
        discoveredMsg: name => `${name} discovered!`,
        poolCounter: count => `${count} candidates`,
        slotSummary: (mode, bannedCount) =>
            `${mode === 'EXP' ? 'Base + Expansion' : 'Base only'} · ${bannedCount} excluded`,
        closeDialogAria: 'Close draw dialog',
        recoveredMsg: 'Saved draw data was repaired.'
    }
};

function updateThemeButtons() {
    const t = i18n[currentLang];
    const isDark = currentTheme === 'dark';
    const btn = document.getElementById('themeToggleBtn');
    const txt = document.getElementById('theme-btn-text');
    if (txt) txt.textContent = isDark ? t.themeToLight : t.themeToDark;
    if (btn) {
        const aria = isDark ? t.themeToLightAria : t.themeToDarkAria;
        btn.setAttribute('aria-label', aria);
        btn.setAttribute('title', aria);
        btn.setAttribute('aria-pressed', String(isDark));
    }
}

function setTheme(theme, persist = true) {
    currentTheme = applyThemePreference(theme, persist);
    updateThemeButtons();
    if (!document.getElementById('wheelModal').classList.contains('is-hidden')) {
        drawWheel(currentRotation);
    }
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

function setLanguage(lang, source = 'user') {
    lang = applyLanguagePreference(lang, source);
    currentLang = lang;
    const t = i18n[lang];

    document.title = t.docTitle;
    document.getElementById('header-title').textContent = t.title;
    document.getElementById('header-sub').textContent = t.sub;
    document.getElementById('nav-faq').textContent = t.faq;
    document.getElementById('nav-reset').textContent = t.reset;

    document.getElementById('step-label-mode').textContent = t.stepLabelMode;
    document.getElementById('step-label-ban').textContent = t.stepLabelBan;
    document.getElementById('step-label-slots').textContent = t.stepLabelSlots;

    document.getElementById('title-step1').textContent = t.step1Title;
    document.getElementById('desc-step1').textContent = t.step1Desc;
    document.getElementById('badge-mode-base').textContent = t.badgeModeBase;
    document.getElementById('badge-mode-exp').textContent = t.badgeModeExp;
    document.getElementById('mode-base-title').textContent = t.modeBaseTitle;
    document.getElementById('mode-base-desc').textContent = t.modeBaseDesc;
    document.getElementById('mode-exp-title').textContent = t.modeExpTitle;
    document.getElementById('mode-exp-desc').textContent = t.modeExpDesc;

    document.getElementById('title-step2').textContent = t.step2Title;
    document.getElementById('desc-step2').textContent = t.step2Desc;
    document.getElementById('btn-back-mode').textContent = t.btnBackMode;
    document.getElementById('btn-confirm-ban').textContent = t.btnConfirmBan;

    document.getElementById('title-step3').textContent = t.step3Title;
    document.getElementById('desc-step3').textContent = t.step3Desc;
    document.getElementById('label-left-slot').textContent = t.leftSlot;
    document.getElementById('label-right-slot').textContent = t.rightSlot;
    document.getElementById('text-btn-spin-left').textContent = t.spinLeft;
    document.getElementById('text-btn-spin-right').textContent = t.spinRight;
    document.getElementById('btn-back-ban').textContent = t.backBan;

    document.getElementById('wheel-close').setAttribute('aria-label', t.closeDialogAria);
    updateThemeButtons();
    saveState();
    renderUI();

    if (!document.getElementById('wheelModal').classList.contains('is-hidden')) {
        document.getElementById('wheel-modal-title').textContent = currentSlotTarget === 'LEFT'
            ? t.wheelTitleLeft : t.wheelTitleRight;
        updateSpinButtonState();
        drawWheel(currentRotation);
    }
}

function showToast(msg, isWarning = false) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    toast.classList.toggle('is-warning', isWarning);
    toast.classList.remove('is-hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('is-hidden'), 2600);
}

function getActiveCandidatesCount() {
    const pool = ALIEN_SPECIES.filter(s => appState.mode === 'EXP' || !s.exp);
    return pool.filter(s => !appState.banned.includes(s.id)).length;
}

function selectMode(mode) {
    banSnapshotKey = '';
    completionTracked = false;
    appState.mode = mode;
    appState.banned = [];
    appState.leftWinner = null;
    appState.rightWinner = null;
    goToStep('ban');
    trackEvent('randomizer_select_mode', randomizerFields());
}

function goToStep(step) {
    appState.step = step;
    saveState();
    renderUI();
    const target = document.getElementById({ mode: 'title-step1', ban: 'title-step2', slots: 'title-step3' }[step]);
    if (target) target.focus();
}

function toggleBan(id) {
    const currentPool = ALIEN_SPECIES.filter(s => appState.mode === 'EXP' || !s.exp);
    if (!currentPool.some(item => item.id === id)) return;
    const isCurrentlyBanned = appState.banned.includes(id);

    if (!isCurrentlyBanned) {
        const remainingCount = currentPool.length - (appState.banned.length + 1);
        if (remainingCount < 2) {
            showToast(i18n[currentLang].warnMin, true);
            return;
        }
        appState.banned.push(id);
    } else {
        appState.banned = appState.banned.filter(bId => bId !== id);
    }

    completionTracked = false;
    appState.leftWinner = null;
    appState.rightWinner = null;
    saveState();
    trackEvent('randomizer_ban_change', {
        ...randomizerFields(),
        alien_id: id,
        ban_action: isCurrentlyBanned ? 'include' : 'exclude'
    });
    renderBanGrid();
    const focused = document.getElementById('ban-' + id);
    if (focused) focused.focus();
}

function confirmBanSelection() {
    goToStep('slots');
    recordBanSnapshot();
}

function resetAll() {
    banSnapshotKey = '';
    completionTracked = false;
    trackEvent('randomizer_reset', {
        previous_mode: appState.mode || 'none',
        previous_step: appState.step,
        completed_slots: Number(Boolean(appState.leftWinner)) + Number(Boolean(appState.rightWinner))
    });
    appState = {
        step: 'mode',
        mode: null,
        banned: [],
        leftWinner: null,
        rightWinner: null
    };
    saveState();
    renderUI();
}

function updateStepIndicators() {
    const order = ['mode', 'ban', 'slots'];
    const currentIdx = order.indexOf(appState.step);
    order.forEach((stepName, idx) => {
        const el = document.getElementById('step-ind-' + stepName);
        if (!el) return;
        el.classList.toggle('is-current', idx === currentIdx);
        el.classList.toggle('is-done', idx < currentIdx);
        el.setAttribute('aria-current', idx === currentIdx ? 'step' : 'false');
    });
}

function renderBanGrid() {
    const grid = document.getElementById('ban-grid');
    const t = i18n[currentLang];
    grid.innerHTML = '';

    const available = ALIEN_SPECIES.filter(s => appState.mode === 'EXP' || !s.exp);
    document.getElementById('ban-pool-counter').textContent = t.poolCounter(getActiveCandidatesCount());

    available.forEach(item => {
        const isBanned = appState.banned.includes(item.id);
        const name = currentLang === 'KO' ? item.ko : item.en;

        const card = document.createElement('button');
        card.type = 'button';
        card.id = 'ban-' + item.id;
        card.style.setProperty('--species-color', item.color);
        card.setAttribute('aria-pressed', String(isBanned));
        card.setAttribute('aria-label', (currentLang === 'KO' ? '제외: ' : 'Exclude: ') + name);
        card.className = `species-tile${isBanned ? ' is-banned' : ''}`;
        card.onclick = () => toggleBan(item.id);

        card.innerHTML = `
            <div class="species-tile-top">
                <span class="species-initial" style="background-color: ${item.color}">${item.id[0].toUpperCase()}</span>
                ${item.exp ? `<span class="species-exp-tag">${escapeHtml(t.expTag)}</span>` : ''}
            </div>
            <div>
                <div class="species-name">${escapeHtml(name)}</div>
                ${currentLang === 'KO' ? `<div class="species-subname">${escapeHtml(item.en)}</div>` : ''}
            </div>
            <div class="species-status">${escapeHtml(isBanned ? t.bannedTag : t.includedTag)}</div>
        `;
        grid.appendChild(card);
    });
}

function renderWinnerMarkup(sp) {
    const name = currentLang === 'KO' ? sp.ko : sp.en;
    return `
        <div class="winner-card" style="--winner-color: ${sp.color}">
            <span class="winner-emblem" style="background-color: ${sp.color}">${sp.id[0].toUpperCase()}</span>
            <div class="winner-info">
                <div class="winner-name">${escapeHtml(name)}</div>
                <div class="winner-en">${escapeHtml(sp.en)}</div>
            </div>
        </div>
    `;
}

function renderSlots() {
    const t = i18n[currentLang];
    const remainingCandidates = getActiveCandidatesCount();
    document.getElementById('slots-pool-counter').textContent = t.poolCounter(remainingCandidates);
    document.getElementById('slots-pool-summary').textContent = t.slotSummary(appState.mode, appState.banned.length);

    const leftResult = document.getElementById('left-result');
    const footLeft = document.getElementById('foot-spin-left');
    if (appState.leftWinner) {
        const sp = ALIEN_SPECIES.find(s => s.id === appState.leftWinner);
        leftResult.innerHTML = renderWinnerMarkup(sp);
        footLeft.classList.add('is-hidden');
    } else {
        leftResult.innerHTML = `<div class="slot-empty">${escapeHtml(t.empty)}</div>`;
        footLeft.classList.remove('is-hidden');
    }

    const rightResult = document.getElementById('right-result');
    const footRight = document.getElementById('foot-spin-right');
    if (appState.rightWinner) {
        const sp = ALIEN_SPECIES.find(s => s.id === appState.rightWinner);
        rightResult.innerHTML = renderWinnerMarkup(sp);
        footRight.classList.add('is-hidden');
    } else {
        rightResult.innerHTML = `<div class="slot-empty">${escapeHtml(t.empty)}</div>`;
        footRight.classList.remove('is-hidden');
    }
}

function renderUI() {
    updateStepIndicators();
    document.getElementById('step-mode').classList.toggle('is-hidden', appState.step !== 'mode');
    document.getElementById('step-ban').classList.toggle('is-hidden', appState.step !== 'ban');
    document.getElementById('step-slots').classList.toggle('is-hidden', appState.step !== 'slots');

    if (appState.step === 'ban') renderBanGrid();
    if (appState.step === 'slots') renderSlots();
}

// 룰렛 돌림판 엔진
let modalReturnFocus = null;
let currentSlotTarget = null;
let wheelCandidates = [];
let currentRotation = 0;
let isSpinning = false;
let isStopping = false;
let animationFrameId = null;
let stopStartTime = 0;
let startRotationAtStop = 0;
let targetFinalRotation = 0;
const stopDuration = 3800;

function openWheelModal(slot) {
    if (isSpinning || !['LEFT', 'RIGHT'].includes(slot)) return;
    modalReturnFocus = document.activeElement;
    currentSlotTarget = slot;
    const t = i18n[currentLang];
    document.getElementById('wheel-modal-title').textContent = slot === 'LEFT' ? t.wheelTitleLeft : t.wheelTitleRight;

    const oppositeWinner = slot === 'LEFT' ? appState.rightWinner : appState.leftWinner;
    wheelCandidates = ALIEN_SPECIES.filter(s => {
        const matchesMode = appState.mode === 'EXP' || !s.exp;
        const notBanned = !appState.banned.includes(s.id);
        const notOpposite = s.id !== oppositeWinner;
        return matchesMode && notBanned && notOpposite;
    });

    if (!wheelCandidates.length) return;
    isSpinning = false;
    isStopping = false;
    currentRotation = 0;
    updateSpinButtonState();

    document.getElementById('wheelModal').classList.remove('is-hidden');
    drawWheel(0);
    document.getElementById('page-content').inert = true;
    document.getElementById('btn-spin-action').focus();
}

function closeWheelModal() {
    if (isSpinning) return;
    cancelAnimationFrame(animationFrameId);
    document.getElementById('wheelModal').classList.add('is-hidden');
    document.getElementById('page-content').inert = false;
    if (modalReturnFocus && !modalReturnFocus.closest('.is-hidden')) modalReturnFocus.focus();
    else document.getElementById('title-step3').focus();
}

function updateSpinButtonState() {
    const closeButton = document.getElementById('wheel-close');
    if (closeButton) closeButton.disabled = isSpinning;

    const btn = document.getElementById('btn-spin-action');
    const label = document.getElementById('btn-spin-label');
    const t = i18n[currentLang];

    btn.classList.remove('is-stop', 'is-orbit');
    if (!isSpinning) {
        if (currentSlotTarget === 'RIGHT') btn.classList.add('is-orbit');
        label.textContent = t.spinStart;
        btn.disabled = false;
    } else if (isSpinning && !isStopping) {
        btn.classList.add('is-stop');
        label.textContent = t.spinStop;
        btn.disabled = false;
    } else {
        label.textContent = t.slowingDown;
        btn.disabled = true;
    }
}

function handleSpinAction() {
    if (!isSpinning) {
        const candidateMask = wheelCandidates.reduce((mask, item) =>
            mask | (1 << ALIEN_SPECIES.findIndex(species => species.id === item.id)), 0);
        drawTracking = {
            draw_sequence: ++drawSequence,
            slot_position: currentSlotTarget,
            draw_order: appState.leftWinner || appState.rightWinner ? 2 : 1,
            candidate_count: wheelCandidates.length,
            candidate_mask: candidateMask,
            recorded: false
        };
        const { recorded, ...fields } = drawTracking;
        trackEvent('randomizer_draw_start', { ...randomizerFields(), ...fields });
        isSpinning = true;
        isStopping = false;
        updateSpinButtonState();
        requestAnimationFrame(animateInfiniteSpin);
    } else if (isSpinning && !isStopping) {
        isStopping = true;
        stopStartTime = performance.now();
        startRotationAtStop = currentRotation;
        updateSpinButtonState();
        document.getElementById('wheelModal').focus();

        const winnerIndex = Math.floor(Math.random() * wheelCandidates.length);
        const winner = wheelCandidates[winnerIndex];

        const sliceAngle = (Math.PI * 2) / wheelCandidates.length;
        const winnerCenterAngle = (winnerIndex + 0.5) * sliceAngle;

        const fullRotations = Math.PI * 2 * 4;
        const currentMod = currentRotation % (Math.PI * 2);
        let targetMod = (Math.PI * 1.5 - winnerCenterAngle) % (Math.PI * 2);
        if (targetMod < 0) targetMod += Math.PI * 2;

        let delta = targetMod - currentMod;
        if (delta < 0) delta += Math.PI * 2;

        const safeJitter = (Math.random() - 0.5) * (sliceAngle * 0.5);
        targetFinalRotation = currentRotation + fullRotations + delta + safeJitter;

        requestAnimationFrame(timestamp => animateDeceleration(timestamp, winner));
    }
}

function animateInfiniteSpin() {
    if (!isSpinning || isStopping) return;
    currentRotation += 0.35;
    drawWheel(currentRotation);
    animationFrameId = requestAnimationFrame(animateInfiniteSpin);
}

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

function animateDeceleration(timestamp, winner) {
    const elapsed = timestamp - stopStartTime;
    const progress = Math.min(elapsed / stopDuration, 1);
    const ease = easeOutCubic(progress);

    currentRotation = startRotationAtStop + (targetFinalRotation - startRotationAtStop) * ease;
    drawWheel(currentRotation);

    if (progress < 1) {
        animationFrameId = requestAnimationFrame(ts => animateDeceleration(ts, winner));
    } else {
        const winnerName = currentLang === 'KO' ? winner.ko : winner.en;
        document.getElementById('btn-spin-label').textContent = i18n[currentLang].discoveredMsg(winnerName);

        if (currentSlotTarget === 'LEFT') {
            appState.leftWinner = winner.id;
        } else {
            appState.rightWinner = winner.id;
        }
        saveState();

        if (drawTracking && !drawTracking.recorded) {
            drawTracking.recorded = true;
            const { recorded, ...fields } = drawTracking;
            trackEvent('randomizer_alien_discovered', {
                ...randomizerFields(),
                ...fields,
                alien_id: winner.id,
                is_expansion: winner.exp ? 1 : 0
            });
            if (appState.leftWinner && appState.rightWinner && !completionTracked) {
                completionTracked = true;
                trackEvent('randomizer_complete', {
                    ...randomizerFields(),
                    left_alien_id: appState.leftWinner,
                    right_alien_id: appState.rightWinner
                });
            }
        }

        setTimeout(() => {
            isSpinning = false;
            isStopping = false;
            updateSpinButtonState();
            renderSlots();
            closeWheelModal();
        }, 800);
    }
}

function drawWheel(rotation) {
    const canvas = document.getElementById('wheelCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const center = width / 2;
    const radius = center - 16;

    const styles = getComputedStyle(document.documentElement);
    const strokeColor = styles.getPropertyValue('--wheel-stroke').trim() || '#0b1320';
    const hubBg = styles.getPropertyValue('--wheel-hub-bg').trim() || '#0b1320';
    const hubRing = styles.getPropertyValue('--wheel-hub-ring').trim() || '#e5a93c';

    ctx.clearRect(0, 0, width, height);

    const numSlices = wheelCandidates.length;
    if (numSlices === 0) return;
    const sliceAngle = (Math.PI * 2) / numSlices;

    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(rotation);

    for (let i = 0; i < numSlices; i++) {
        const item = wheelCandidates[i];
        const angleStart = i * sliceAngle;
        const angleEnd = (i + 1) * sliceAngle;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius, angleStart, angleEnd);
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.save();
        ctx.rotate(angleStart + sliceAngle / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 25px "Pretendard Variable", "Pretendard", "Space Grotesk", system-ui, sans-serif';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
        ctx.shadowBlur = 5;

        const label = currentLang === 'KO' ? item.ko : item.en;
        ctx.fillText(label, radius - 28, 9);
        ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fillStyle = hubBg;
    ctx.fill();
    ctx.strokeStyle = hubRing;
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.restore();
}

document.getElementById('wheelModal').addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        event.preventDefault();
        closeWheelModal();
        return;
    }
    if (event.key !== 'Tab') return;
    const modal = document.getElementById('wheelModal');
    const controls = Array.from(modal.querySelectorAll('button:not(:disabled), [href], [tabindex="0"]'))
        .filter(element => !element.closest('.is-hidden'));
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (!first) {
        event.preventDefault();
        modal.focus();
        return;
    }
    if (event.shiftKey && (document.activeElement === first || !controls.includes(document.activeElement))) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !controls.includes(document.activeElement))) {
        event.preventDefault();
        first.focus();
    }
});

loadState();
completionTracked = Boolean(appState.leftWinner && appState.rightWinner);
setTheme(currentTheme, false);
setLanguage(currentLang, 'system');
if (stateRecovered) showToast(i18n[currentLang].recoveredMsg);
