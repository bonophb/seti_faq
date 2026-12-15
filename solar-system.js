'use strict';
(() => {
    const LANGUAGE_KEY = 'seti_language';
    const THEME_KEY = 'seti_theme';

    // Keep cumulative angles so crossing 360° never reverses the animation.
    const angles = [0, 0, 0];
    const wheels = [1, 2, 3].map(n => document.getElementById(`wheel${n}`));
    const readouts = [1, 2, 3].map(n => document.getElementById(`angle-${n}`));
    const status = document.getElementById('status');

    const copy = {
        KO: {
            title: '태양계 시뮬레이터',
            back: 'FAQ로 돌아가기',
            controlsTitle: '원판별 회전 조작',
            resetBtn: '각도 초기화',
            themeToLight: '일반모드',
            themeToDark: '다크모드',
            themeToLightAria: '일반모드로 전환',
            themeToDarkAria: '다크모드로 전환',
            intro: [
                '원판별 버튼을 눌러 정방향(반시계) 또는 역방향(시계)으로 45°씩 회전할 수 있습니다.',
                '이 시뮬레이터의 사용은 다른 플레이어에게 치팅 행위로 간주될 수 있습니다. 반드시 함께 게임하는 모든 플레이어에게 사용해도 되는지 먼저 확인해 주세요.',
                '실제 게임 진행 중 원판이 회전할 때는 반드시 반시계 방향으로 회전합니다.'
            ],
            forward: '정방향(반시계)',
            reverse: '역방향(시계)',
            disc: n => n + '번 원판',
            detail: n => Array.from({ length: n }, (_, i) => i + 1).join('·') + '번 원판 회전',
            nav: '페이지 및 언어 선택',
            controls: '원판별 회전 조작',
            board: '4개의 회전판과 중앙 태양으로 구성된 태양계',
            credits: '이미지: Czech Games Edition · SETI',
            wheelStatus: (i, deg) => `휠 ${i + 1}: ${deg}°`
        },
        EN: {
            title: 'Solar System Simulator',
            back: 'Back to FAQ',
            controlsTitle: 'Disc rotation controls',
            resetBtn: 'Reset angles',
            themeToLight: 'Light',
            themeToDark: 'Dark',
            themeToLightAria: 'Switch to light mode',
            themeToDarkAria: 'Switch to dark mode',
            intro: [
                'Use the disc controls to rotate 45° forward (counterclockwise) or backward (clockwise).',
                'Other players may consider using this simulator to be cheating. Please obtain permission from everyone playing before using it.',
                'During actual gameplay, discs always rotate counterclockwise.'
            ],
            forward: 'Forward (CCW)',
            reverse: 'Reverse (CW)',
            disc: n => 'Disc ' + n,
            detail: n => 'Rotate ' + (n === 1 ? 'disc 1' : 'discs ' + Array.from({ length: n }, (_, i) => i + 1).join(' · ')),
            nav: 'Page and language selection',
            controls: 'Disc rotation controls',
            board: 'Solar system with four discs and a central sun',
            credits: 'Artwork: Czech Games Edition · SETI',
            wheelStatus: (i, deg) => `Disc ${i + 1}: ${deg}°`
        }
    };

    let currentLang = 'KO';
    let currentTheme = 'dark';

    function readPref(key) {
        try { return localStorage.getItem(key); } catch { return null; }
    }

    function writePref(key, value) {
        try { localStorage.setItem(key, value); } catch {}
    }

    function getSystemTheme() {
        return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
            ? 'dark'
            : 'light';
    }

    function updateThemeButton() {
        const t = copy[currentLang];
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
        const resolved = (theme === 'light' || theme === 'dark') ? theme : getSystemTheme();
        currentTheme = resolved;
        if (persist) writePref(THEME_KEY, resolved);
        document.documentElement.setAttribute('data-theme', resolved);
        const meta = document.getElementById('metaThemeColor');
        if (meta) meta.setAttribute('content', resolved === 'dark' ? '#0b1320' : '#f4f7fb');
        updateThemeButton();
    }

    function updateAngleDisplay() {
        const t = copy[currentLang];
        const parts = [];
        for (let i = 0; i < 3; i++) {
            const normalized = ((angles[i] % 360) + 360) % 360;
            if (readouts[i]) readouts[i].textContent = `${normalized}°`;
            parts.push(t.wheelStatus(i, normalized));
        }
        status.textContent = parts.join(' · ');
    }

    function setLanguage(lang, persist = true) {
        if (!copy[lang]) return;
        currentLang = lang;
        const t = copy[lang];
        document.documentElement.lang = lang.toLowerCase();
        document.title = 'SETI · ' + t.title;
        document.getElementById('page-title').textContent = t.title;
        document.getElementById('back-faq-text').textContent = t.back;
        document.getElementById('controls-heading').textContent = t.controlsTitle;
        document.getElementById('reset-btn-text').textContent = t.resetBtn;
        document.getElementById('intro-line1').textContent = t.intro[0];
        document.getElementById('intro-line2').textContent = t.intro[1];
        document.getElementById('intro-line3').textContent = t.intro[2];
        document.querySelector('.topbar').setAttribute('aria-label', t.nav);
        document.querySelector('.controls').setAttribute('aria-label', t.controls);
        document.querySelector('.board').setAttribute('aria-label', t.board);
        document.querySelector('.credits').textContent = t.credits;

        document.querySelectorAll('.row').forEach((row, i) => {
            const label = row.querySelector('.label');
            label.firstChild.textContent = t.disc(i + 1);
            label.querySelector('small').textContent = t.detail(i + 1);
        });

        document.querySelectorAll('button[data-layer]').forEach(button => {
            const direction = button.dataset.direction === '-1' ? t.forward : t.reverse;
            button.textContent = direction;
            button.setAttribute('aria-label', t.disc(Number(button.dataset.layer)) + ' ' + direction + ' 45°');
        });

        ['KO', 'EN'].forEach(code => {
            const btn = document.getElementById('lang-' + code);
            const active = code === lang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });

        updateThemeButton();
        updateAngleDisplay();
        if (persist) writePref(LANGUAGE_KEY, lang);
    }

    const savedTheme = readPref(THEME_KEY);
    setTheme((savedTheme === 'light' || savedTheme === 'dark') ? savedTheme : getSystemTheme(), false);

    const savedLang = readPref(LANGUAGE_KEY) || readPref('seti_randomizer_lang');
    setLanguage(copy[savedLang] ? savedLang : ((navigator.language || '').toLowerCase().startsWith('ko') ? 'KO' : 'EN'), false);

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
        setTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
    });

    if (window.matchMedia) {
        const themeMedia = window.matchMedia('(prefers-color-scheme: dark)');
        const handleSystemThemeChange = event => {
            const saved = readPref(THEME_KEY);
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

    ['KO', 'EN'].forEach(lang => {
        document.getElementById('lang-' + lang).addEventListener('click', () => setLanguage(lang, true));
    });

    window.addEventListener('storage', event => {
        if (event.key === LANGUAGE_KEY && copy[event.newValue]) setLanguage(event.newValue, false);
        if (event.key === THEME_KEY && ['light', 'dark'].includes(event.newValue)) setTheme(event.newValue, false);
    });

    document.querySelectorAll('button[data-layer]').forEach(button => {
        button.addEventListener('click', () => {
            const layer = Number(button.dataset.layer);
            const direction = Number(button.dataset.direction);
            if (![1, 2, 3].includes(layer) || ![-1, 1].includes(direction)) return;
            for (let i = 0; i < layer; i++) {
                angles[i] += direction * 45;
                wheels[i].style.transform = `translate(-50%,-50%) rotate(${angles[i]}deg)`;
            }
            updateAngleDisplay();
        });
    });

    document.getElementById('resetDiscsBtn').addEventListener('click', () => {
        for (let i = 0; i < 3; i++) {
            angles[i] = 0;
            wheels[i].style.transform = 'translate(-50%,-50%) rotate(0deg)';
        }
        updateAngleDisplay();
    });

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        });
    }
})();
