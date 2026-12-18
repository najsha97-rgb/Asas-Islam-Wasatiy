/* ==========================================================================
   KALIMĀT FĪ AL-WASAṬIYYAH AL-ISLĀMIYYAH — BILINGUAL PWA ENGINE (app.js)
   ========================================================================== */

(function () {
  'use strict';

  const ICONS = {
    sun: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    compass: '<svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    scale: '<svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
    play: '<svg class="ui-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    stop: '<svg class="ui-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>',
    volume: '<svg class="ui-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    copy: '<svg class="ui-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    home: '<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    arrowUp: '<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>'
  };

  const BOOKS = {
    book03: {
      id: 'book03',
      shortLabel: 'Risalah 1',
      brandName: 'Asas-asas Islam Wasatiy',
      brandSub: 'كَلِمَاتٌ فِي الْوَسَطِيَّةِ • DR. YŪSUF AL-QARAḌĀWĪ',
      pageTitle: 'Asas-asas Islam Wasatiy dan Ciri-cirinya | Prof. Dr. Yūsuf al-Qaraḍāwī',
      heroBadge: 'RISALAH ASAS KE-1 · EDISI DWIBAHASA · CETAKAN KE-3 DĀR AL-SYURŪQ (2011M)',
      cover: './images/cover-book.png',
      coverAlt: 'Kulit Buku Kalimāt fī al-Wasaṭiyyah',
      spotlightIcon: ICONS.scale,
      spotlightBtn: '30 Mercu Tanda',
      spotlightTitle: '30 Mercu Tanda al-Wasaṭiyyah & Lapan Fiqh Baharu',
      highlightStat: '30 Mercu Tanda al-Wasaṭiyyah',
      infoSubtitle: 'Visualisasi neraca keseimbangan, 5 manifestasi Islam, sejarah pemikiran al-Qaraḍāwī, 30 mercu tanda, dan 8 cabang fiqh baharu.',
      archiveSubtitle: 'Himpunan nas al-Quran, hadis sahih berpandukan 23 nota kaki asal, profil tokoh ilmuwan, serta senarai rujukan kitab muktabar.',
      data: window.WASATIYYAH_DATA || { chapters: [], quotes: [] },
      extras: window.WASATIYYAH_EXTRAS || { infographics: [], modules: [], glossary: [], scholars: [], references: [], bibliography: [] },
      quizGroups: window.WASATIYYAH_QUIZ_GROUPS || [],
      quizList: window.WASATIYYAH_QUIZ || [],
      lastReadKey: 'wasatiyyah03_last_read',
      quizKey: 'wasatiyyah03_quiz_v1'
    },
    book05: {
      id: 'book05',
      shortLabel: 'Risalah 2',
      brandName: 'Wasaṭiyyah & Toleransi Islam',
      brandSub: 'وَسَطِيَّةُ الْإِسْلَامِ وَسَمَاحَتُهُ • DR. WAHBAH AL-ZUḤAYLĪ',
      pageTitle: 'Wasaṭiyyah Islam dan Sifat Toleransinya | Prof. Dr. Wahbah al-Zuḥaylī',
      heroBadge: 'RISALAH ASAS KE-2 · EDISI DWIBAHASA · FAKULTI SYARIAH, UNIVERSITI DAMSYIK',
      cover: './images/cover-book-05.png',
      coverAlt: 'Kulit Buku Wasaṭiyyat al-Islām wa Samāḥatuh',
      spotlightIcon: ICONS.compass,
      spotlightBtn: '3 Asas & 13 Horizon',
      spotlightTitle: '3 Asas Hubungan Islam, 13 Horizon & 5 Teras Toleransi',
      highlightStat: '13 Horizon & 5 Teras Toleransi',
      infoSubtitle: 'Visualisasi 3 asas hubungan Islam, tafsiran Ummatan Wasaṭan, 13 horizon kehidupan & tamadun, 5 teras toleransi, dan 2 piagam dialog al-Quran.',
      archiveSubtitle: 'Himpunan nas al-Quran, hadis sahih berpandukan 16 nota kaki asal, profil ulama muktabar, serta senarai rujukan risalah.',
      data: window.WASATIYYAH05_DATA || { chapters: [], quotes: [] },
      extras: window.WASATIYYAH05_EXTRAS || { infographics: [], modules: [], glossary: [], scholars: [], references: [], bibliography: [] },
      quizGroups: window.WASATIYYAH05_QUIZ_GROUPS || [],
      quizList: window.WASATIYYAH05_QUIZ || [],
      lastReadKey: 'wasatiyyah05_last_read',
      quizKey: 'wasatiyyah05_quiz_v1'
    }
  };

  const STORAGE_KEYS = {
    theme: 'wasatiyyah03_theme',
    langMode: 'wasatiyyah03_lang_mode',
    tasykil: 'wasatiyyah03_tasykil',
    arFont: 'wasatiyyah03_ar_font',
    fontScale: 'wasatiyyah03_font_scale',
    activeBook: 'wasatiyyah_active_book'
  };

  const initialBookId = BOOKS[localStorage.getItem(STORAGE_KEYS.activeBook)] ? localStorage.getItem(STORAGE_KEYS.activeBook) : 'book03';

  const state = {
    bookId: initialBookId,
    chapIdx: 0,
    subIdx: 0,
    mode: 'layer1', // layer1 | layer2 | layer3 | infographics | glossary | archive | quiz | ask
    langMode: ['bilingual', 'melayu', 'arab'].includes(localStorage.getItem(STORAGE_KEYS.langMode))
      ? localStorage.getItem(STORAGE_KEYS.langMode)
      : 'bilingual',
    showTasykil: localStorage.getItem(STORAGE_KEYS.tasykil) !== 'off',
    arFont: localStorage.getItem(STORAGE_KEYS.arFont) === 'almarai' ? 'almarai' : 'amiri',
    fontScale: parseFloat(localStorage.getItem(STORAGE_KEYS.fontScale) || '1') || 1,
    theme: localStorage.getItem(STORAGE_KEYS.theme) === 'light' ? 'light' : 'dark',
    sidebarFilter: '',
    glossaryCat: 'Semua',
    glossaryFilter: '',
    archiveTab: 'references', // references | scholars | bibliography
    ttsRate: 0.95,
    ttsPlayingAll: false,
    ttsPlayingCardIdx: -1,
    ttsSessionId: 0
  };

  let DATA = BOOKS[state.bookId].data;
  let EXTRAS = BOOKS[state.bookId].extras;
  let QUIZ_GROUPS = BOOKS[state.bookId].quizGroups;
  let QUIZ_LIST = BOOKS[state.bookId].quizList;

  function loadQuizStateForBook(bookId) {
    const key = BOOKS[bookId].quizKey;
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (saved && typeof saved === 'object') {
        return {
          activeGroup: saved.activeGroup || 'g1',
          answers: saved.answers || {},
          checked: saved.checked || {},
          schemaOpen: saved.schemaOpen || {}
        };
      }
    } catch (_) {}
    return { activeGroup: 'g1', answers: {}, checked: {}, schemaOpen: {} };
  }

  let quizState = loadQuizStateForBook(state.bookId);

  let pendingUnlockGroup = null;

  const askState = {
    scope: 'all', // all | book03 | book05
    answerMode: 'hybrid', // hybrid | strict
    question: '',
    loading: false,
    answer: '',
    usedMode: '',
    error: '',
    model: '',
    sources: []
  };

  // DOM References
  const topHeader = document.getElementById('topHeader');
  const appSidebar = document.getElementById('appSidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const tocContainer = document.getElementById('tocContainer');
  const readerShell = document.getElementById('readerShell');
  const searchInput = document.getElementById('searchInput');
  const btnClearSearch = document.getElementById('btnClearSearch');
  const lastReadBox = document.getElementById('lastReadBox');
  const themeToggle = document.getElementById('themeToggle');

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripTasykil(txt) {
    return String(txt || '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
  }

  function formatAr(txt) {
    return state.showTasykil ? String(txt || '') : stripTasykil(txt);
  }

  function saveQuizState() {
    try {
      localStorage.setItem(BOOKS[state.bookId].quizKey, JSON.stringify(quizState));
    } catch (_) {}
  }

  function syncBookChrome() {
    const book = BOOKS[state.bookId];
    document.documentElement.setAttribute('data-book', state.bookId);
    document.title = book.pageTitle;
    document.querySelectorAll('.risalah-tab').forEach((tab) => {
      const isSel = tab.dataset.book === state.bookId;
      tab.setAttribute('aria-selected', isSel ? 'true' : 'false');
    });
    const bName = document.querySelector('.brand-name');
    const bSub = document.querySelector('.brand-title .sub');
    if (bName) bName.textContent = book.brandName;
    if (bSub) bSub.textContent = book.brandSub;

    const spotBtn = document.getElementById('btnHeaderSpotlight');
    if (spotBtn) {
      spotBtn.title = book.spotlightTitle;
      spotBtn.innerHTML = `${book.spotlightIcon}<span class="hide-sm">${esc(book.spotlightBtn)}</span>`;
    }
    const spotTitle = document.getElementById('spotlightTitle');
    if (spotTitle) spotTitle.textContent = book.spotlightTitle;

    const gTabSpan = document.querySelector('#modeTabGlossary span');
    if (gTabSpan) gTabSpan.textContent = `Glosari (${(EXTRAS.glossary || []).length})`;
    const qTabSpan = document.querySelector('#modeTabQuiz span');
    if (qTabSpan) qTabSpan.textContent = `Kuiz (${QUIZ_LIST.length})`;
  }

  function switchBook(bookId, chapIdx = 0, subIdx = 0, mode = 'layer1') {
    if (!BOOKS[bookId]) return;
    stopTTS();
    state.bookId = bookId;
    try { localStorage.setItem(STORAGE_KEYS.activeBook, bookId); } catch (_) {}

    const book = BOOKS[bookId];
    DATA = book.data;
    EXTRAS = book.extras;
    QUIZ_GROUPS = book.quizGroups;
    QUIZ_LIST = book.quizList;
    quizState = loadQuizStateForBook(bookId);

    state.glossaryCat = 'Semua';
    state.glossaryFilter = '';
    state.archiveTab = 'references';
    state.sidebarFilter = '';
    if (searchInput) searchInput.value = '';
    if (btnClearSearch) btnClearSearch.style.display = 'none';

    syncBookChrome();
    jumpToSubtopic(chapIdx, subIdx, mode, { scrollTarget: (chapIdx === 0 && subIdx === 0) ? 'top' : 'content' });
  }

  function applyThemeAndFonts() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
    document.documentElement.style.setProperty(
      '--ar-font',
      state.arFont === 'almarai'
        ? "'Almarai', 'Traditional Arabic', sans-serif"
        : "'Amiri', 'Traditional Arabic', serif"
    );
    if (themeToggle) {
      themeToggle.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
      themeToggle.title = state.theme === 'dark' ? 'Tukar ke Mod Terang' : 'Tukar ke Mod Gelap';
    }
  }

  function updateReadingProgress() {
    const bar = document.getElementById('readingProgressFill');
    if (!bar) return;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    bar.style.width = `${pct.toFixed(1)}%`;
  }

  function syncHeaderHeightVar() {
    if (!topHeader) return;
    const h = Math.ceil(topHeader.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--header-h', `${h}px`);
  }

  function setupResizeObserver() {
    syncHeaderHeightVar();
    if (typeof ResizeObserver !== 'undefined' && topHeader) {
      const ro = new ResizeObserver(syncHeaderHeightVar);
      ro.observe(topHeader);
    }
    window.addEventListener('resize', syncHeaderHeightVar);
  }

  function closeSidebar() {
    appSidebar?.classList.remove('open');
    sidebarBackdrop?.classList.remove('show');
  }

  function openSidebar() {
    appSidebar?.classList.add('open');
    sidebarBackdrop?.classList.add('show');
  }

  // ==================== TTS (ARABIC VOICE + HYBRID R2 MP3) ====================
  const R2_AUDIO_BASE = 'https://pub-b787df2470f24616a37ee7897414a45b.r2.dev/kalimat-wasatiyyah';
  let r2AudioKeys = new Set();
  const ttsAudio = new Audio();
  ttsAudio.preload = 'auto';

  async function loadR2AudioManifest() {
    try {
      const resp = await fetch(`${R2_AUDIO_BASE}/manifest.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!resp.ok) return;
      const payload = await resp.json();
      if (payload && Array.isArray(payload.keys)) {
        r2AudioKeys = new Set(payload.keys);
      }
    } catch (_) {}
  }

  function stopR2Audio() {
    ttsAudio.onended = null;
    ttsAudio.onerror = null;
    try {
      ttsAudio.pause();
      if (ttsAudio.getAttribute('src')) {
        ttsAudio.removeAttribute('src');
        ttsAudio.load();
      }
    } catch (_) {}
  }

  function stopTTS() {
    state.ttsSessionId += 1;
    state.ttsPlayingAll = false;
    state.ttsPlayingCardIdx = -1;
    stopR2Audio();
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    document.querySelectorAll('.btn-speak-ar.playing').forEach((el) => el.classList.remove('playing'));
    const allBtn = document.getElementById('btnTtsPlayAll');
    if (allBtn) {
      allBtn.classList.remove('speaking');
      allBtn.innerHTML = `${ICONS.play}<span>Dengar Arab</span>`;
    }
  }

  function isArabicVoice(v) {
    if (!v) return false;
    const lang = String(v.lang || '').replace('_', '-').toLowerCase();
    const name = String(v.name || '').toLowerCase();
    return lang.startsWith('ar') || /\b(arabic|arab|naayf|hamed|salma|tariq|maged|laila|zariyah)\b/.test(name) || /عرب/.test(name);
  }

  function getArabicVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = (window.speechSynthesis.getVoices() || []).filter(isArabicVoice);
    if (!voices.length) return null;
    return voices.find((v) => /naayf|hamed|salma|maged|tariq|google|natural/i.test(v.name || '')) || voices[0];
  }

  function splitArabicTtsChunks(text, maxLen = 155) {
    const clean = String(text || '').replace(/\[\d+\]/g, ' ').replace(/[﴿﴾۝]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    const parts = clean.split(/(?<=[.،؛!؟:\n])\s+/);
    const out = [];
    let buf = '';
    for (const p of parts) {
      if (!p) continue;
      if ((buf ? `${buf} ${p}` : p).length <= maxLen) {
        buf = buf ? `${buf} ${p}` : p;
      } else {
        if (buf) { out.push(buf); buf = ''; }
        if (p.length <= maxLen) { buf = p; }
        else {
          for (const w of p.split(/\s+/)) {
            if ((buf ? `${buf} ${w}` : w).length <= maxLen) buf = buf ? `${buf} ${w}` : w;
            else { if (buf) out.push(buf); buf = w; }
          }
        }
      }
    }
    if (buf) out.push(buf);
    return out;
  }

  function speakArabicText(text, cardIdx = -1, onEnd = null, audioKey = null) {
    const hasR2 = Boolean(audioKey && r2AudioKeys.has(audioKey));
    if (!hasR2 && !('speechSynthesis' in window)) {
      alert('Pelayar anda tidak menyokong bacaan suara Arab.');
      return;
    }
    const sid = state.ttsSessionId;
    if (cardIdx >= 0) {
      state.ttsPlayingCardIdx = cardIdx;
      document.querySelectorAll('.btn-speak-ar').forEach((b) => {
        b.classList.toggle('playing', Number(b.dataset.idx) === cardIdx);
      });
    }

    if (hasR2) {
      stopR2Audio();
      ttsAudio.src = `${R2_AUDIO_BASE}/${encodeURIComponent(audioKey)}.mp3`;
      ttsAudio.playbackRate = state.ttsRate || 0.95;
      ttsAudio.onended = () => {
        if (sid === state.ttsSessionId && onEnd) onEnd();
      };
      ttsAudio.onerror = () => {
        if (sid !== state.ttsSessionId) return;
        if ('speechSynthesis' in window && getArabicVoice()) {
          startSpeechSynth();
        } else {
          stopTTS();
          alert('Gagal memuat audio Arab dari R2 — semak sambungan internet.');
        }
      };
      const p = ttsAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => { if (ttsAudio.onerror) ttsAudio.onerror(); });
      }
      return;
    }

    const startSpeechSynth = () => {
      if (!('speechSynthesis' in window)) { stopTTS(); return; }
      const voice = getArabicVoice();
      const chunks = splitArabicTtsChunks(text, 155);
      if (!chunks.length) {
        if (onEnd) onEnd();
        return;
      }
      let ci = 0;
      const speakChunk = () => {
        if (sid !== state.ttsSessionId) return;
        if (ci >= chunks.length) {
          if (onEnd) onEnd();
          return;
        }
        const utt = new SpeechSynthesisUtterance(chunks[ci++]);
        utt.lang = (voice && voice.lang) ? voice.lang : 'ar-SA';
        utt.rate = state.ttsRate;
        if (voice) utt.voice = voice;
        utt.onend = () => { if (sid === state.ttsSessionId) speakChunk(); };
        utt.onerror = (ev) => {
          const ec = ev && ev.error ? String(ev.error) : '';
          if (ec === 'canceled' || ec === 'interrupted') return;
          stopTTS();
          alert('Suara Arab gagal dimainkan. Sila guna pelayar Chrome, Firefox atau Edge (elak Samsung/Mi Browser) dan pastikan pek suara Arabic dipasang pada tetapan Teks-ke-Pertuturan telefon.');
        };
        window.speechSynthesis.speak(utt);
      };
      speakChunk();
    };
    startSpeechSynth();
  }

  function playAllArabicInSubtopic() {
    if (state.ttsPlayingAll) {
      stopTTS();
      return;
    }
    const sub = DATA.chapters[state.chapIdx]?.subtopics[state.subIdx];
    if (!sub || !sub.arabic_items?.length) return;
    stopTTS();
    const sid = state.ttsSessionId;
    state.ttsPlayingAll = true;
    const allBtn = document.getElementById('btnTtsPlayAll');
    if (allBtn) {
      allBtn.classList.add('speaking');
      allBtn.innerHTML = `${ICONS.stop}<span>Henti Bacaan</span>`;
    }
    let idx = 0;
    const step = () => {
      if (!state.ttsPlayingAll || state.ttsSessionId !== sid) return;
      if (idx >= sub.arabic_items.length) {
        stopTTS();
        return;
      }
      const txt = sub.arabic_items[idx].text;
      const currentIdx = idx;
      const aKey = `${state.bookId}_${sub.id}_${currentIdx}`;
      idx += 1;
      speakArabicText(txt, currentIdx, step, aKey);
    };
    step();
  }

  // ==================== SIDEBAR & NAVIGATION ====================
  function renderLastRead() {
    if (!lastReadBox) return;
    try {
      const lr = JSON.parse(localStorage.getItem(BOOKS[state.bookId].lastReadKey) || 'null');
      if (lr && DATA.chapters[lr.chapIdx]?.subtopics[lr.subIdx]) {
        const sub = DATA.chapters[lr.chapIdx].subtopics[lr.subIdx];
        lastReadBox.style.display = 'block';
        lastReadBox.innerHTML = `<span>Sambung Bacaan</span><strong>${esc(sub.title)} (Hlm. ${esc(sub.page_range)})</strong>`;
        lastReadBox.onclick = () => {
          jumpToSubtopic(lr.chapIdx, lr.subIdx, 'layer1');
          closeSidebar();
        };
      } else {
        lastReadBox.style.display = 'none';
      }
    } catch (_) {
      lastReadBox.style.display = 'none';
    }
  }

  function renderSidebar() {
    if (!tocContainer) return;
    const q = state.sidebarFilter.trim().toLowerCase();
    let html = '';

    DATA.chapters.forEach((ch, ci) => {
      const matchedSubs = ch.subtopics
        .map((sub, si) => ({ sub, si }))
        .filter(({ sub }) => {
          if (!q) return true;
          return (
            ch.title.toLowerCase().includes(q) ||
            sub.title.toLowerCase().includes(q) ||
            sub.title_ar.toLowerCase().includes(q) ||
            sub.malay_items.some((m) => m.text.toLowerCase().includes(q))
          );
        });

      if (!matchedSubs.length) return;

      const isActiveChap = ci === state.chapIdx && state.mode === 'layer1';
      html += `<div class="toc-chapter">
        <button class="toc-chapter-btn ${isActiveChap ? 'active' : ''}" type="button" data-chap="${ci}" data-book="${esc(state.bookId)}">
          <span class="toc-chap-num">${esc(ch.number)}</span>
          <span class="toc-chap-title">${esc(ch.title)}</span>
        </button>
        <div class="toc-sub-list">`;

      matchedSubs.forEach(({ sub, si }) => {
        const active = ci === state.chapIdx && si === state.subIdx && state.mode === 'layer1';
        html += `<button class="toc-sub-btn ${active ? 'active' : ''}" type="button" data-chap="${ci}" data-sub="${si}">
          <span>${esc(sub.title)}</span>
          <span class="toc-pages">${esc(sub.page_range)}</span>
        </button>`;
      });

      html += `</div></div>`;
    });

    tocContainer.innerHTML = html || `<div class="search-meta">Tiada bab sepadan dengan "${esc(state.sidebarFilter)}".</div>`;

    tocContainer.querySelectorAll('.toc-chapter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ci = Number(btn.dataset.chap);
        jumpToSubtopic(ci, 0, 'layer1');
        closeSidebar();
      });
    });

    tocContainer.querySelectorAll('.toc-sub-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ci = Number(btn.dataset.chap);
        const si = Number(btn.dataset.sub);
        jumpToSubtopic(ci, si, 'layer1');
        closeSidebar();
      });
    });
  }

  function updateModeTabs() {
    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.mode === state.mode);
    });
  }

  function jumpToSubtopic(chapIdx, subIdx, mode = 'layer1', opts = {}) {
    stopTTS();
    state.chapIdx = Math.max(0, Math.min(DATA.chapters.length - 1, chapIdx));
    const maxSub = (DATA.chapters[state.chapIdx]?.subtopics.length || 1) - 1;
    state.subIdx = Math.max(0, Math.min(maxSub, subIdx));
    state.mode = mode;

    try {
      localStorage.setItem(
        BOOKS[state.bookId].lastReadKey,
        JSON.stringify({ chapIdx: state.chapIdx, subIdx: state.subIdx })
      );
    } catch (_) {}

    updateModeTabs();
    renderLastRead();
    renderSidebar();
    renderMain();

    // Scroll active TOC item cleanly into sidebar view
    tocContainer?.querySelector('.toc-sub-btn.active')?.scrollIntoView({ block: 'nearest' });

    const scrollTarget = opts.scrollTarget || 'content';
    const contentStart = document.getElementById('readerContentStart');
    if (scrollTarget === 'content' && mode === 'layer1' && contentStart) {
      contentStart.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function setMode(mode) {
    stopTTS();
    state.mode = mode;
    updateModeTabs();
    renderSidebar();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== VIEW 1: LAYER 1 (FULL BILINGUAL READER) ====================
  function renderHeroBanner() {
    const book = BOOKS[state.bookId];
    const chapCount = (DATA.chapters || []).length;
    const subCount = (DATA.chapters || []).reduce((acc, c) => acc + (c.subtopics || []).length, 0);
    const totalItems = DATA.total_items || (DATA.chapters || []).reduce(
      (acc, c) => acc + (c.subtopics || []).reduce((a2, s) => a2 + (s.arabic_items || []).length, 0),
      0
    );
    const otherId = state.bookId === 'book03' ? 'book05' : 'book03';
    const otherBook = BOOKS[otherId];
    return `<section class="hero-cover-card" data-book="${esc(state.bookId)}">
      <div class="hero-cover-bg" aria-hidden="true"></div>
      <img src="${esc(book.cover)}" alt="${esc(book.coverAlt)}" class="hero-cover-img">
      <div>
        <div class="hero-meta-badge">${esc(book.heroBadge)}</div>
        <h1 class="hero-title">${esc(DATA.title_ms || book.brandName)}</h1>
        <div class="hero-title-ar" dir="rtl" lang="ar">${esc(formatAr(DATA.title_ar || ''))}</div>
        <div style="font-size:0.9rem;color:var(--text-secondary);">Karya: <strong>${esc(DATA.author || '')}</strong></div>
        <div class="hero-stats-row">
          <span class="stat-pill">${chapCount} Bab &amp; ${subCount} Subtopik</span>
          <span class="stat-pill">${totalItems} Perenggan Dwibahasa</span>
          <span class="stat-pill">Tasykil Penuh ${esc(DATA.harakat_pct || 78)}%</span>
          <span class="stat-pill">${esc(book.highlightStat)}</span>
        </div>
        <div class="hero-switch-bar">
          <span style="font-size:0.82rem;color:var(--text-muted);">Koleksi Siri Asas Islam Wasatiy:</span>
          <button class="chip-btn active" id="btnHeroSwitchOther" type="button" data-switch-book="${esc(otherId)}">
            ${otherId === 'book05' ? 'Buka Risalah 2: Dr. Wahbah al-Zuḥaylī →' : '← Kembali ke Risalah 1: Dr. Yūsuf al-Qaraḍāwī'}
          </button>
        </div>
        <p class="hero-credit-line">Suntingan dan susunan web-PWA oleh <strong>@Nagieb.SY</strong></p>
      </div>
    </section>`;
  }

  function renderReaderToolbar() {
    const langBtns = [
      { id: 'bilingual', label: 'M/A Dwibahasa' },
      { id: 'melayu', label: 'BM Melayu' },
      { id: 'arab', label: 'BA Arab' }
    ];
    return `<div class="reader-toolbar" id="readerContentStart">
      <div class="toolbar-group">
        <div class="seg-control" role="group" aria-label="Mod Bahasa">
          ${langBtns.map((b) => `<button class="seg-btn ${state.langMode === b.id ? 'active' : ''}" data-lang="${b.id}" type="button">${b.label}</button>`).join('')}
        </div>
        <button class="tool-pill ${state.showTasykil ? 'active' : ''}" id="btnToggleTasykil" type="button">
          Tasykil: ${state.showTasykil ? 'HIDUP' : 'PADAM'}
        </button>
        <button class="tool-pill" id="btnToggleArFont" type="button">
          Fon: ${state.arFont === 'amiri' ? 'Amiri' : 'Almarai'}
        </button>
      </div>
      <div class="toolbar-group">
        <button class="tool-pill tool-pill-tts" id="btnTtsPlayAll" type="button">${ICONS.play}<span>Dengar Arab</span></button>
        <button class="tool-pill" id="btnSubUsrahCopy" type="button">${ICONS.copy}<span>Salin Teks Usrah</span></button>
      </div>
    </div>`;
  }

  function getPrevNextCoords() {
    const flat = [];
    DATA.chapters.forEach((ch, ci) => {
      ch.subtopics.forEach((_, si) => flat.push({ ci, si, title: ch.subtopics[si].title }));
    });
    const curIdx = flat.findIndex((x) => x.ci === state.chapIdx && x.si === state.subIdx);
    return {
      prev: curIdx > 0 ? flat[curIdx - 1] : null,
      next: curIdx >= 0 && curIdx < flat.length - 1 ? flat[curIdx + 1] : null
    };
  }

  function renderReaderView() {
    const chap = DATA.chapters[state.chapIdx];
    const sub = chap?.subtopics[state.subIdx];
    if (!chap || !sub) {
      readerShell.innerHTML = '<div class="info-card">Kandungan tidak ditemui.</div>';
      return;
    }

    const showHero = state.chapIdx === 0 && state.subIdx === 0;
    const gridClass =
      state.langMode === 'melayu' ? 'only-bm' : state.langMode === 'arab' ? 'only-ar' : '';

    const kindLabel = {
      heading: 'Tajuk Utama',
      subheading: 'Subtajuk',
      quote: 'Nas / Petikan',
      paragraph: 'Teks Huraian'
    };

    const arItems = sub.arabic_items || [];
    const msItems = sub.malay_items || [];
    const count = Math.max(arItems.length, msItems.length);

    let itemsHtml = '';
    for (let i = 0; i < count; i += 1) {
      const arObj = arItems[i] || { kind: 'paragraph', text: '' };
      const msObj = msItems[i] || { kind: arObj.kind, text: '' };
      const kind = msObj.kind || arObj.kind || 'paragraph';

      itemsHtml += `<article class="reader-card kind-${esc(kind)}">
        <div class="card-meta-bar">
          <span class="card-kind-tag">${esc(kindLabel[kind] || 'Perenggan')} ${arObj.page ? `· Hlm. ${esc(arObj.page)}` : ''}</span>
          ${arObj.text ? `<button class="btn-speak-ar" type="button" data-idx="${i}" title="Dengar sebutan Arab perenggan ini">${ICONS.volume}<span>Dengar</span></button>` : ''}
        </div>
        <div class="bilingual-grid ${gridClass}">
          ${state.langMode !== 'arab' ? `<div class="text-ms">${esc(msObj.text)}</div>` : ''}
          ${state.langMode !== 'melayu' ? `<div class="text-ar" dir="rtl" lang="ar">${esc(formatAr(arObj.text))}</div>` : ''}
        </div>
      </article>`;
    }

    // Footnotes Box
    let fnHtml = '';
    if (sub.footnotes && sub.footnotes.length) {
      fnHtml = `<section class="footnotes-box">
        <h3>Nota Kaki &amp; Takhrij (${sub.footnotes.length})</h3>
        ${sub.footnotes.map((fn) => `<div class="fn-item">
          ${state.langMode !== 'melayu' && fn.ar ? `<div class="fn-ar" dir="rtl">${esc(formatAr(fn.ar))}</div>` : ''}
          ${state.langMode !== 'arab' && fn.ms ? `<div class="fn-ms">${esc(fn.ms)}</div>` : ''}
        </div>`).join('')}
      </section>`;
    }

    const { prev, next } = getPrevNextCoords();
    const navHtml = `<div class="reader-footer-nav">
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        ${prev ? `<button class="btn-outline" id="btnPrevSub" type="button">← ${esc(prev.title)}</button>` : ''}
        <button class="btn-home-segment" id="btnSegmentHome" type="button">${ICONS.home}<span>Halaman Utama</span></button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button class="btn-outline" id="btnGoSummaryThis" type="button">Intisari &amp; Kuiz</button>
        ${next ? `<button class="btn-primary-emerald" id="btnNextSub" type="button">${esc(next.title)} →</button>` : ''}
      </div>
    </div>`;

    readerShell.innerHTML =
      (showHero ? renderHeroBanner() : '') +
      renderReaderToolbar() +
      `<section class="subtopic-head-card" data-book="${esc(state.bookId)}">
        <div class="chap-eyebrow">${esc(chap.number)} • ${esc(chap.title)} • Halaman ${esc(sub.page_range)}</div>
        <h2 class="subtopic-title-ms">${esc(sub.title)}</h2>
        <div class="subtopic-title-ar" dir="rtl">${esc(formatAr(sub.title_ar))}</div>
      </section>` +
      `<div class="reader-body">${itemsHtml}</div>` +
      fnHtml +
      navHtml;

    // Bind Toolbar & Card events
    readerShell.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.langMode = btn.dataset.lang;
        localStorage.setItem(STORAGE_KEYS.langMode, state.langMode);
        renderReaderView();
      });
    });

    document.getElementById('btnToggleTasykil')?.addEventListener('click', () => {
      state.showTasykil = !state.showTasykil;
      localStorage.setItem(STORAGE_KEYS.tasykil, state.showTasykil ? 'on' : 'off');
      renderReaderView();
    });

    document.getElementById('btnToggleArFont')?.addEventListener('click', () => {
      state.arFont = state.arFont === 'amiri' ? 'almarai' : 'amiri';
      localStorage.setItem(STORAGE_KEYS.arFont, state.arFont);
      applyThemeAndFonts();
      renderReaderView();
    });

    document.getElementById('btnTtsPlayAll')?.addEventListener('click', playAllArabicInSubtopic);
    document.getElementById('btnSubUsrahCopy')?.addEventListener('click', openUsrahModal);

    readerShell.querySelectorAll('.btn-speak-ar').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.idx);
        const alreadyPlaying = btn.classList.contains('playing');
        stopTTS();
        if (!alreadyPlaying && arItems[i]?.text) {
          speakArabicText(arItems[i].text, i, () => stopTTS(), `${state.bookId}_${sub.id}_${i}`);
        }
      });
    });

    document.getElementById('btnPrevSub')?.addEventListener('click', () => prev && jumpToSubtopic(prev.ci, prev.si, 'layer1'));
    document.getElementById('btnNextSub')?.addEventListener('click', () => next && jumpToSubtopic(next.ci, next.si, 'layer1'));
    document.getElementById('btnSegmentHome')?.addEventListener('click', () => jumpToSubtopic(0, 0, 'layer1', { scrollTarget: 'top' }));
    document.getElementById('btnGoSummaryThis')?.addEventListener('click', () => setMode('quiz'));
    document.getElementById('btnHeroSwitchOther')?.addEventListener('click', (e) => {
      switchBook(e.currentTarget.dataset.switchBook, 0, 0, 'layer1');
    });
  }

  // ==================== VIEW 2: SUMMARY & MODULES ====================
  function renderLayer2Summary() {
    const chapCount = (DATA.chapters || []).length;
    const subCount = (DATA.chapters || []).reduce((acc, c) => acc + (c.subtopics || []).length, 0);
    const modCount = (EXTRAS.modules || []).length;
    let chapCards = DATA.chapters.map((ch, ci) => {
      const subsHtml = ch.subtopics.map((sub, si) => {
        const pts = (sub.summary_points || []).map((p) => `<li>${esc(p)}</li>`).join('');
        return `<div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border-subtle);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong style="color:var(--gold-soft);">${esc(sub.title)}</strong>
            <button class="chip-btn" type="button" data-jump-c="${ci}" data-jump-s="${si}">Baca Teks →</button>
          </div>
          <ul style="margin:6px 0 0 18px;padding:0;font-size:0.88rem;color:var(--text-secondary);">${pts}</ul>
        </div>`;
      }).join('');
      return `<div class="info-card">
        <span class="badge-tag">${esc(ch.number)}</span>
        <h3 style="margin:4px 0 0;">${esc(ch.title)}</h3>
        <div class="text-ar" style="font-size:1.15rem;line-height:1.6;">${esc(formatAr(ch.title_ar))}</div>
        ${subsHtml}
      </div>`;
    }).join('');

    let modCards = (EXTRAS.modules || []).map((m) => `
      <div class="info-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="badge-tag">${esc(m.num)} · ${esc(m.level)}</span>
          <span style="font-size:0.78rem;color:var(--text-muted);">${esc(m.duration)}</span>
        </div>
        <h3 style="margin:4px 0;">${esc(m.title)}</h3>
        <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">${esc(m.summary)}</p>
        <ul style="margin:4px 0 6px 18px;padding:0;font-size:0.84rem;color:var(--text-muted);">
          ${(m.objectives || []).map((o) => `<li>${esc(o)}</li>`).join('')}
        </ul>
        <button class="btn-outline" type="button" data-jump-c="${m.chapIdx}" data-jump-s="${m.subIdx}">Buka Bahagian Berkaitan →</button>
      </div>
    `).join('');

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Ringkasan Eksekutif &amp; ${modCount} Modul Pengajian Usrah</h2>
        <p style="margin:0;color:var(--text-secondary);">Himpunan inti pati bagi kesemua ${chapCount} bab dan ${subCount} subtopik bersama silibus pengajian berstruktur ${modCount} modul (${esc(DATA.title)}).</p>
      </div>
      <h3 style="color:var(--gold-soft);margin:8px 0 12px;">${modCount} Modul Usrah &amp; Tadabbur Manhaj al-Wasaṭiyyah</h3>
      <div class="card-grid-2" style="margin-bottom:26px;">${modCards}</div>
      <h3 style="color:var(--gold-soft);margin:8px 0 12px;">Ringkasan Terperinci Mengikut Bab</h3>
      <div style="display:flex;flex-direction:column;gap:14px;">${chapCards}</div>
    `;

    readerShell.querySelectorAll('[data-jump-c]').forEach((btn) => {
      btn.addEventListener('click', () => jumpToSubtopic(Number(btn.dataset.jumpC), Number(btn.dataset.jumpS), 'layer1'));
    });
  }

  // ==================== VIEW 3: LAYER 3 (MUTIARA HIKMAH) ====================
  function renderLayer3Quotes() {
    const quotes = DATA.quotes || [];
    const html = quotes.map((q) => `
      <div class="info-card" style="border-left:3px solid var(--gold);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span class="badge-tag">Hikmah #${esc(q.id)} · ${esc(q.topic)}</span>
        </div>
        ${q.arabic ? `<div class="text-ar" dir="rtl" style="font-size:1.25rem;line-height:1.9;">${esc(formatAr(q.arabic))}</div>` : ''}
        <p style="margin:0;font-size:0.93rem;">${esc(q.text)}</p>
        <div style="font-size:0.83rem;color:var(--emerald);background:rgba(62,207,155,0.07);padding:9px 12px;border-radius:8px;">
          <strong>Pengajaran:</strong> ${esc(q.lesson)}
        </div>
      </div>
    `).join('');

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>${quotes.length} Mutiara Hikmah &amp; Prinsip Teras al-Wasaṭiyyah</h2>
        <p style="margin:0;color:var(--text-secondary);">Petikan hikmah terpilih dalam bahasa Arab dan Bahasa Melayu daripada buku <em>${esc(DATA.title)}</em> (${esc(DATA.author)}).</p>
      </div>
      <div class="card-grid-2">${html}</div>
    `;
  }

  // ==================== VIEW 4: INFOGRAPHICS ====================
  function renderInfographicsView() {
    const book = BOOKS[state.bookId];
    const infos = EXTRAS.infographics || [];
    const html = infos.map((inf) => {
      const panelsHtml = (inf.panels || []).length
        ? `<div class="infographic-panels-grid">
            ${inf.panels.map((pn) => `
              <div class="panel-node-card tone-${esc(pn.tone || 'emerald')}">
                <div class="panel-node-title">${esc(pn.tag)}</div>
                <ul class="panel-node-list">
                  ${(pn.points || []).map((pt) => `<li>${esc(pt)}</li>`).join('')}
                </ul>
              </div>
            `).join('')}
          </div>`
        : '';

      return `
      <div class="info-card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
          <span class="badge-tag">INFOGRAFIK INTERAKTIF</span>
          <button class="chip-btn" type="button" data-jump-c="${inf.chapIdx}" data-jump-s="${inf.subIdx}">Baca Huraian →</button>
        </div>
        <h3 style="margin:4px 0 2px;">${esc(inf.title)}</h3>
        <div style="font-size:0.84rem;color:var(--gold);margin-bottom:6px;">${esc(inf.subtitle)}</div>
        <div class="svg-wrapper">
          <img src="${esc(inf.file)}" alt="${esc(inf.title)}">
        </div>
        ${panelsHtml}
        <p style="margin:4px 0 0;font-size:0.87rem;color:var(--text-secondary);">${esc(inf.summary)}</p>
      </div>`;
    }).join('');

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Peta Konsep &amp; Infografik al-Wasaṭiyyah (${infos.length} Rajah)</h2>
        <p style="margin:0;color:var(--text-secondary);">${esc(book.infoSubtitle)}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:18px;">${html}</div>
    `;

    readerShell.querySelectorAll('[data-jump-c]').forEach((btn) => {
      btn.addEventListener('click', () => jumpToSubtopic(Number(btn.dataset.jumpC), Number(btn.dataset.jumpS), 'layer1'));
    });
  }

  // ==================== VIEW 5: GLOSSARY (24 TERMS) ====================
  function renderGlossaryView() {
    const list = EXTRAS.glossary || [];
    const cats = ['Semua', ...Array.from(new Set(list.map((g) => g.cat)))];
    const q = state.glossaryFilter.trim().toLowerCase();

    const filtered = list.filter((g) => {
      const matchCat = state.glossaryCat === 'Semua' || g.cat === state.glossaryCat;
      const matchQ = !q || g.term.toLowerCase().includes(q) || g.arab.toLowerCase().includes(q) || g.def.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Glosari Istilah Ilmiah al-Wasaṭiyyah (${list.length} Entri)</h2>
        <p style="margin:0;color:var(--text-secondary);">Kamus dwibahasa istilah teras al-Wasaṭiyyah, usul fiqh, dan peradaban berpandukan transliterasi JAKIM–DBP.</p>
      </div>
      <div class="filter-row">
        <input class="filter-input" id="glossarySearchInput" type="text" placeholder="Cari istilah glosari (cth: thawābit, taysīr, takfīr)..." value="${esc(state.glossaryFilter)}">
        ${cats.map((c) => `<button class="chip-btn ${state.glossaryCat === c ? 'active' : ''}" data-gcat="${esc(c)}" type="button">${esc(c)}</button>`).join('')}
      </div>
      <div class="card-grid-2">
        ${filtered.map((g) => `
          <div class="info-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="font-size:1.05rem;color:var(--gold-soft);">${esc(g.term)}</strong>
              <span class="badge-tag">${esc(g.cat)}</span>
            </div>
            <div class="text-ar" dir="rtl" style="font-size:1.3rem;line-height:1.5;">${esc(formatAr(g.arab))}</div>
            <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">${esc(g.def)}</p>
          </div>
        `).join('') || '<div class="info-card">Tiada istilah sepadan ditemui.</div>'}
      </div>
    `;

    document.getElementById('glossarySearchInput')?.addEventListener('input', (ev) => {
      state.glossaryFilter = ev.target.value;
      renderGlossaryView();
      const inp = document.getElementById('glossarySearchInput');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });

    readerShell.querySelectorAll('[data-gcat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.glossaryCat = btn.dataset.gcat;
        renderGlossaryView();
      });
    });
  }

  // ==================== VIEW 6: ARCHIVE (DALIL, SCHOLARS, BIBLIOGRAPHY) ====================
  function renderArchiveView() {
    const tabs = [
      { id: 'references', label: `Indeks Dalil Al-Quran & Hadis (${(EXTRAS.references || []).length})` },
      { id: 'scholars', label: `Tokoh & Aliran Pemikiran (${(EXTRAS.scholars || []).length})` },
      { id: 'bibliography', label: `Bibliografi & Sumber Rujukan` }
    ];

    let bodyHtml = '';
    if (state.archiveTab === 'references') {
      bodyHtml = `<div class="card-grid-2">
        ${(EXTRAS.references || []).map((r) => `
          <div class="info-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge-tag">${esc(r.type)}</span>
              <strong style="font-size:0.85rem;color:var(--gold-soft);">${esc(r.source)}</strong>
            </div>
            <div class="text-ar" dir="rtl" style="font-size:1.22rem;line-height:1.85;">${esc(formatAr(r.text))}</div>
            <p style="margin:0;font-size:0.87rem;color:var(--text-secondary);">${esc(r.meaning)}</p>
            <div>
              <button class="btn-outline" type="button" data-jump-c="${r.chapIdx}" data-jump-s="${r.subIdx}">Lihat Konteks dalam Buku →</button>
            </div>
          </div>
        `).join('')}
      </div>`;
    } else if (state.archiveTab === 'scholars') {
      bodyHtml = `<div class="card-grid-2">
        ${(EXTRAS.scholars || []).map((s) => `
          <div class="info-card">
            <span class="badge-tag">${esc(s.era)}</span>
            <h3 style="margin:4px 0 0;color:var(--gold-soft);">${esc(s.name)}</h3>
            <div class="text-ar" dir="rtl" style="font-size:1.2rem;line-height:1.5;">${esc(formatAr(s.arab))}</div>
            <div style="font-size:0.82rem;color:var(--emerald);font-weight:700;">${esc(s.role)}</div>
            <p style="margin:0;font-size:0.87rem;color:var(--text-secondary);">${esc(s.contribution)}</p>
          </div>
        `).join('')}
      </div>`;
    } else {
      bodyHtml = `<div style="display:flex;flex-direction:column;gap:14px;">
        ${(EXTRAS.bibliography || []).map((grp) => `
          <div class="info-card">
            <h3 style="margin:0 0 6px;color:var(--gold-soft);">${esc(grp.category)}</h3>
            <ul style="margin:0 0 0 18px;padding:0;color:var(--text-secondary);font-size:0.9rem;">
              ${(grp.items || []).map((it) => `<li style="margin-bottom:6px;">${esc(it)}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>`;
    }

    const book = BOOKS[state.bookId];
    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Arkib Dalil, Tokoh Sarjana &amp; Bibliografi Buku</h2>
        <p style="margin:0;color:var(--text-secondary);">${esc(book.archiveSubtitle)}</p>
      </div>
      <div class="subtabs-row">
        ${tabs.map((t) => `<button class="chip-btn ${state.archiveTab === t.id ? 'active' : ''}" data-atab="${t.id}" type="button">${t.label}</button>`).join('')}
      </div>
      ${bodyHtml}
    `;

    readerShell.querySelectorAll('[data-atab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.archiveTab = btn.dataset.atab;
        renderArchiveView();
      });
    });

    readerShell.querySelectorAll('[data-jump-c]').forEach((btn) => {
      btn.addEventListener('click', () => jumpToSubtopic(Number(btn.dataset.jumpC), Number(btn.dataset.jumpS), 'layer1'));
    });
  }

  // ==================== VIEW 7: 5-TYPE INTERACTIVE QUIZ (40 QUESTIONS) ====================
  function isQuestionCorrect(q) {
    const ans = quizState.answers[q.id];
    if (ans == null) return false;
    if (q.type === 'single') return ans === q.answer;
    if (q.type === 'tf') return ans === q.answer;
    if (q.type === 'multi') {
      if (!Array.isArray(ans)) return false;
      const a = [...ans].sort().join(',');
      const b = [...q.answer].sort().join(',');
      return a === b;
    }
    if (q.type === 'fill') {
      const clean = String(ans).trim().toLowerCase();
      return (q.answers || []).some((x) => x.toLowerCase() === clean);
    }
    if (q.type === 'match') {
      return (q.pairs || []).every((p, idx) => ans[idx] === p.right);
    }
    return false;
  }

  function renderQuizView() {
    const gid = quizState.activeGroup;
    const questions = QUIZ_LIST.filter((q) => q.group === gid);
    const showSchema = Boolean(quizState.schemaOpen[gid]);

    const groupCards = QUIZ_GROUPS.map((g) => `
      <button class="quiz-group-card ${g.id === gid ? 'active' : ''}" data-qgroup="${esc(g.id)}" type="button">
        <div style="font-size:0.74rem;color:var(--gold);font-weight:800;">${esc(g.range)}</div>
        <div style="font-weight:700;font-size:0.9rem;margin:2px 0;">${esc(g.title)}</div>
        <div style="font-size:0.78rem;color:var(--text-muted);">${esc(g.desc)}</div>
      </button>
    `).join('');

    const totalCorrect = questions.filter((q) => quizState.checked[q.id] && isQuestionCorrect(q)).length;
    const totalAnswered = questions.filter((q) => quizState.checked[q.id]).length;

    const qHtml = questions.map((q, idx) => {
      const checked = Boolean(quizState.checked[q.id]) || showSchema;
      const userAns = quizState.answers[q.id];
      let body = '';

      if (q.type === 'single') {
        body = (q.options || []).map((opt, oi) => {
          let cls = 'quiz-opt-btn';
          if (userAns === oi) cls += ' selected';
          if (checked) {
            if (oi === q.answer) cls += ' correct';
            else if (userAns === oi) cls += ' wrong';
          }
          return `<button class="${cls}" type="button" data-qopt="${esc(q.id)}" data-oi="${oi}">${esc(opt)}</button>`;
        }).join('');
      } else if (q.type === 'tf') {
        body = [true, false].map((val) => {
          let cls = 'quiz-opt-btn';
          if (userAns === val) cls += ' selected';
          if (checked) {
            if (val === q.answer) cls += ' correct';
            else if (userAns === val) cls += ' wrong';
          }
          return `<button class="${cls}" type="button" data-qtf="${esc(q.id)}" data-val="${val}">${val ? 'Benar / Tepat' : 'Palsu / Tidak Tepat'}</button>`;
        }).join('');
      } else if (q.type === 'multi') {
        const picked = Array.isArray(userAns) ? userAns : [];
        body = `<div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:4px;">Pilih semua jawapan yang betul:</div>` +
          (q.options || []).map((opt, oi) => {
            let cls = 'quiz-opt-btn';
            if (picked.includes(oi)) cls += ' selected';
            if (checked) {
              if ((q.answer || []).includes(oi)) cls += ' correct';
              else if (picked.includes(oi)) cls += ' wrong';
            }
            return `<button class="${cls}" type="button" data-qmulti="${esc(q.id)}" data-oi="${oi}">${picked.includes(oi) ? '☑' : '☐'} ${esc(opt)}</button>`;
          }).join('');
      } else if (q.type === 'fill') {
        body = `<input class="quiz-fill-input" type="text" data-qfill="${esc(q.id)}" placeholder="Taip istilah jawapan di sini..." value="${esc(userAns || '')}">`;
        if (checked) {
          body += `<div style="margin-top:6px;font-size:0.85rem;color:var(--emerald);">Jawapan tepat: <strong>${esc(q.displayAnswer)}</strong></div>`;
        }
      } else if (q.type === 'match') {
        const currentMap = (userAns && typeof userAns === 'object') ? userAns : {};
        const rights = (q.pairs || []).map((p) => p.right);
        body = (q.pairs || []).map((p, pi) => `
          <div class="quiz-match-row">
            <div style="font-weight:600;font-size:0.88rem;">${esc(p.left)}</div>
            <select data-qmatch="${esc(q.id)}" data-pi="${pi}">
              <option value="">-- Pilih padanan --</option>
              ${rights.map((r) => `<option value="${esc(r)}" ${currentMap[pi] === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
            </select>
          </div>
        `).join('');
      }

      const statusBadge = checked
        ? (isQuestionCorrect(q)
            ? `<span class="badge-tag" style="border-color:#10B981;color:#34D399;">✓ Tepat</span>`
            : showSchema
              ? `<span class="badge-tag">Skema Terbuka</span>`
              : `<span class="badge-tag" style="border-color:#F43F5E;color:#FB7185;">✗ Semak Huraian</span>`)
        : `<span class="badge-tag">${esc(q.type.toUpperCase())}</span>`;

      return `<div class="quiz-question-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <strong style="color:var(--gold);">Soalan ${idx + 1}</strong>
          ${statusBadge}
        </div>
        <div style="font-weight:600;margin-bottom:8px;">${esc(q.question)}</div>
        ${body}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button class="chip-btn" type="button" data-qcheck="${esc(q.id)}">Semak Jawapan</button>
          <button class="chip-btn" type="button" data-jump-c="${q.refChap}" data-jump-s="${q.refSub}">Rujuk Teks Buku →</button>
        </div>
        ${checked ? `<div class="quiz-explanation"><strong>Huraian:</strong> ${esc(q.explanation)}</div>` : ''}
      </div>`;
    }).join('');

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Kuiz Penilaian Interaktif (${QUIZ_LIST.length} Soalan · 5 Format)</h2>
        <p style="margin:0;color:var(--text-secondary);">Mengandungi ${QUIZ_GROUPS.length} bahagian soalan objektif, benar/palsu, aneka pilihan, padanan, dan isi tempat kosong bagi <em>${esc(DATA.title)}</em>. Skor bahagian ini: <strong>${totalCorrect}/${questions.length}</strong> (Disemak: ${totalAnswered}).</p>
      </div>
      <div class="quiz-group-tabs">${groupCards}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
        <button class="btn-outline" id="btnToggleQuizSchema" type="button">${showSchema ? 'Tutup Skema Jawapan' : 'Buka Skema Jawapan'}</button>
        <button class="btn-outline" id="btnResetQuizGroup" type="button">Set Semula Bahagian Ini</button>
      </div>
      ${qHtml}
    `;

    // Events
    readerShell.querySelectorAll('[data-qgroup]').forEach((b) => {
      b.addEventListener('click', () => {
        quizState.activeGroup = b.dataset.qgroup;
        saveQuizState();
        renderQuizView();
      });
    });

    readerShell.querySelectorAll('[data-qopt]').forEach((b) => {
      b.addEventListener('click', () => {
        quizState.answers[b.dataset.qopt] = Number(b.dataset.oi);
        saveQuizState();
        renderQuizView();
      });
    });

    readerShell.querySelectorAll('[data-qtf]').forEach((b) => {
      b.addEventListener('click', () => {
        quizState.answers[b.dataset.qtf] = b.dataset.val === 'true';
        saveQuizState();
        renderQuizView();
      });
    });

    readerShell.querySelectorAll('[data-qmulti]').forEach((b) => {
      b.addEventListener('click', () => {
        const qid = b.dataset.qmulti;
        const oi = Number(b.dataset.oi);
        const cur = Array.isArray(quizState.answers[qid]) ? [...quizState.answers[qid]] : [];
        const pos = cur.indexOf(oi);
        if (pos >= 0) cur.splice(pos, 1);
        else cur.push(oi);
        quizState.answers[qid] = cur;
        saveQuizState();
        renderQuizView();
      });
    });

    readerShell.querySelectorAll('[data-qfill]').forEach((inp) => {
      inp.addEventListener('input', () => {
        quizState.answers[inp.dataset.qfill] = inp.value;
        saveQuizState();
      });
    });

    readerShell.querySelectorAll('[data-qmatch]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const qid = sel.dataset.qmatch;
        const pi = Number(sel.dataset.pi);
        const cur = (quizState.answers[qid] && typeof quizState.answers[qid] === 'object') ? { ...quizState.answers[qid] } : {};
        cur[pi] = sel.value;
        quizState.answers[qid] = cur;
        saveQuizState();
      });
    });

    readerShell.querySelectorAll('[data-qcheck]').forEach((b) => {
      b.addEventListener('click', () => {
        quizState.checked[b.dataset.qcheck] = true;
        saveQuizState();
        renderQuizView();
      });
    });

    readerShell.querySelectorAll('[data-jump-c]').forEach((b) => {
      b.addEventListener('click', () => jumpToSubtopic(Number(b.dataset.jumpC), Number(b.dataset.jumpS), 'layer1'));
    });

    document.getElementById('btnToggleQuizSchema')?.addEventListener('click', () => {
      if (quizState.schemaOpen[gid]) {
        quizState.schemaOpen[gid] = false;
        saveQuizState();
        renderQuizView();
      } else {
        pendingUnlockGroup = gid;
        openModal('modalQuizLock');
      }
    });

    document.getElementById('btnResetQuizGroup')?.addEventListener('click', () => {
      questions.forEach((q) => {
        delete quizState.answers[q.id];
        delete quizState.checked[q.id];
      });
      quizState.schemaOpen[gid] = false;
      saveQuizState();
      renderQuizView();
    });
  }

  const ASK_STOPWORDS = new Set([
    'apa', 'apakah', 'siapa', 'siapakah', 'bila', 'bilakah', 'mana', 'manakah',
    'bagaimana', 'bagaimanakah', 'mengapa', 'kenapa', 'adakah', 'berapakah',
    'yang', 'dan', 'atau', 'serta', 'di', 'ke', 'dari', 'daripada', 'kepada',
    'pada', 'dalam', 'untuk', 'bagi', 'dengan', 'oleh', 'tentang', 'mengenai',
    'adalah', 'ialah', 'merupakan', 'iaitu', 'yakni', 'ini', 'itu', 'tersebut',
    'saya', 'aku', 'kita', 'kami', 'anda', 'kamu', 'mereka', 'beliau', 'dia',
    'boleh', 'dapat', 'ada', 'tiada', 'tidak', 'bukan', 'sila', 'tolong',
    'terangkan', 'jelaskan', 'nyatakan', 'huraikan', 'ceritakan', 'sebutkan',
    'maksud', 'erti', 'definisi', 'apalah'
  ]);

  function normalizeSearchText(raw) {
    return stripTasykil(String(raw || '').toLowerCase())
      .replace(/[āàáâ]/g, 'a')
      .replace(/[īìíî]/g, 'i')
      .replace(/[ūùúû]/g, 'u')
      .replace(/ṣ/g, 's')
      .replace(/ḍ/g, 'd')
      .replace(/ṭ/g, 't')
      .replace(/ẓ/g, 'z')
      .replace(/ḥ/g, 'h')
      .replace(/[‘’'`´]/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractSearchTokens(query) {
    const norm = normalizeSearchText(query);
    if (!norm) return [];
    const tokens = norm
      .split(/\s+/)
      .filter((t) => t.length >= 2 && !ASK_STOPWORDS.has(t));
    if (tokens.length > 0) return Array.from(new Set(tokens));
    return Array.from(new Set(norm.split(/\s+/).filter((t) => t.length >= 2)));
  }

  function scoreTokensAgainstText(tokens, normPhrase, textNorm, weight, phraseWeight = 0) {
    let s = 0;
    let hits = 0;
    if (phraseWeight && normPhrase.length >= 4 && textNorm.includes(normPhrase)) {
      s += phraseWeight;
    }
    for (const tok of tokens) {
      if (textNorm.includes(tok)) {
        s += weight;
        hits += 1;
      }
    }
    return { score: s, hits };
  }

  function retrieveRelevantPassages(query, scope = 'all') {
    const bookIds = scope === 'book03' ? ['book03'] : scope === 'book05' ? ['book05'] : ['book03', 'book05'];
    const tokens = extractSearchTokens(query);
    const normPhrase = normalizeSearchText(query);
    if (!tokens.length && normPhrase.length < 2) return [];

    const candidates = [];
    const glossaryMatches = [];

    for (const bid of bookIds) {
      const book = BOOKS[bid];
      const rTag = bid === 'book03' ? 'R1' : 'R2';
      const extras = book?.extras || {};

      // Indeks bonus: Modul & Infografik (paut ke subtopik berkaitan) & Mutiara Hikmah
      const subBoostMap = new Map();
      const addSubBoost = (key, extraScore, extraText) => {
        if (!key) return;
        const prev = subBoostMap.get(key) || { score: 0, texts: [] };
        prev.score += extraScore;
        if (extraText) prev.texts.push(extraText);
        subBoostMap.set(key, prev);
      };

      (extras.modules || []).forEach((m) => {
        const mText = `${m.num || ''} ${m.title || ''} ${m.summary || ''} ${(m.objectives || []).join(' ')}`;
        const mRes = scoreTokensAgainstText(tokens, normPhrase, normalizeSearchText(mText), 4, 8);
        if (mRes.score > 0 && Number.isInteger(m.chapIdx) && Number.isInteger(m.subIdx)) {
          addSubBoost(`idx:${m.chapIdx}:${m.subIdx}`, mRes.score, `${m.num}: ${m.title} — ${m.summary || ''}`);
        }
      });

      (extras.infographics || []).forEach((inf) => {
        const panelTxt = (inf.panels || []).map((p) => `${p.tag || ''} ${(p.points || []).join(' ')}`).join(' ');
        const iText = `${inf.title || ''} ${inf.subtitle || ''} ${inf.summary || ''} ${panelTxt}`;
        const iRes = scoreTokensAgainstText(tokens, normPhrase, normalizeSearchText(iText), 3, 6);
        if (iRes.score > 0 && Number.isInteger(inf.chapIdx) && Number.isInteger(inf.subIdx)) {
          addSubBoost(`idx:${inf.chapIdx}:${inf.subIdx}`, iRes.score, `Infografik (${inf.title}): ${inf.summary || ''}`);
        }
      });

      (book?.data?.quotes || []).forEach((qt) => {
        const qText = `${qt.topic || ''} ${qt.text || ''} ${qt.lesson || ''} ${qt.arabic || ''}`;
        const qRes = scoreTokensAgainstText(tokens, normPhrase, normalizeSearchText(qText), 4, 8);
        if (qRes.score > 0 && qt.chap_id && qt.sub_id) {
          addSubBoost(`id:${qt.chap_id}:${qt.sub_id}`, qRes.score, `Mutiara Hikmah (${qt.topic}): ${qt.text} — Pengajaran: ${qt.lesson || ''}`);
        }
      });

      (extras.glossary || []).forEach((g) => {
        const gText = `${g.term || ''} ${g.arab || ''} ${g.cat || ''} ${g.def || ''}`;
        const gRes = scoreTokensAgainstText(tokens, normPhrase, normalizeSearchText(gText), 5, 12);
        if (gRes.score > 0) {
          glossaryMatches.push({
            bookId: bid,
            rTag,
            score: gRes.score + gRes.hits * 2,
            term: g.term,
            arab: g.arab || '',
            def: g.def || ''
          });
        }
      });

      (book?.data?.chapters || []).forEach((ch, ci) => {
        const chTitleNorm = normalizeSearchText(`${ch.number || ''} ${ch.title || ''} ${ch.title_ar || ''}`);
        (ch.subtopics || []).forEach((sub, si) => {
          const subTitleNorm = normalizeSearchText(`${sub.title || ''} ${sub.title_ar || ''}`);
          const summaryNorm = normalizeSearchText((sub.summary_points || []).join(' '));
          const footnoteNorm = normalizeSearchText(
            (sub.footnotes || []).map((f) => `${f.ms || ''} ${f.ar || ''}`).join(' ')
          );

          const msTexts = (sub.malay_items || []).map((it) => it?.text || '').filter(Boolean);
          const arTexts = (sub.arabic_items || []).map((it) => it?.text || '').filter(Boolean);
          const bodyNorm = normalizeSearchText(`${msTexts.join(' ')} ${arTexts.join(' ')}`);

          let score = 0;
          let matchedTokens = 0;

          if (normPhrase.length >= 4) {
            if (subTitleNorm.includes(normPhrase)) score += 16;
            if (summaryNorm.includes(normPhrase)) score += 10;
            if (bodyNorm.includes(normPhrase)) score += 10;
          }

          for (const tok of tokens) {
            let hitThisTok = false;
            if (subTitleNorm.includes(tok)) { score += 8; hitThisTok = true; }
            if (chTitleNorm.includes(tok)) { score += 4; hitThisTok = true; }
            if (summaryNorm.includes(tok)) { score += 5; hitThisTok = true; }
            if (footnoteNorm.includes(tok)) { score += 3; hitThisTok = true; }
            if (bodyNorm.includes(tok)) {
              const occurrences = Math.min(4, bodyNorm.split(tok).length - 1);
              score += 2 + occurrences;
              hitThisTok = true;
            }
            if (hitThisTok) matchedTokens += 1;
          }

          const boostByIdx = subBoostMap.get(`idx:${ci}:${si}`);
          const boostById = subBoostMap.get(`id:${ch.id}:${sub.id}`);
          const bonusScore = (boostByIdx?.score || 0) + (boostById?.score || 0);
          score += bonusScore;

          if (score <= 0) return;
          score += matchedTokens * 3;

          const scoredParas = msTexts.map((txt, idx) => {
            const pNorm = normalizeSearchText(`${txt} ${arTexts[idx] || ''}`);
            let pScore = 0;
            for (const tok of tokens) {
              if (pNorm.includes(tok)) pScore += 1;
            }
            return { idx, txt, pScore };
          });

          const topParas = scoredParas
            .filter((p) => p.pScore > 0)
            .sort((a, b) => b.pScore - a.pScore || a.idx - b.idx)
            .slice(0, 6)
            .sort((a, b) => a.idx - b.idx)
            .map((p) => p.txt);

          const summaryBlock = (sub.summary_points || []).length
            ? `Inti Pati: ${(sub.summary_points || []).join(' ')}`
            : '';
          const bonusTexts = [
            ...(boostByIdx?.texts || []),
            ...(boostById?.texts || [])
          ];
          const excerptPieces = [
            summaryBlock,
            ...(topParas.length ? topParas : msTexts.slice(0, 4)),
            ...bonusTexts
          ].filter(Boolean);

          const fullExcerpt = excerptPieces.join('\n').slice(0, 2300);
          const snippetSource = topParas[0] || bonusTexts[0] || msTexts[0] || sub.summary_points?.[0] || '';

          candidates.push({
            bookId: bid,
            targetMode: 'layer1',
            ci,
            si,
            score,
            ref: `${rTag} • ${ch.number} • ${sub.title}, Hlm. ${sub.page_range || '-'}`,
            tag: `[${rTag}] ${ch.number} • ${sub.title} (Hlm. ${sub.page_range || '-'})`,
            snippet: snippetSource.slice(0, 175) + (snippetSource.length > 175 ? '...' : ''),
            text: fullExcerpt
          });
        });
      });
    }

    candidates.sort((a, b) => b.score - a.score);
    const results = candidates.slice(0, 4);

    if (glossaryMatches.length) {
      glossaryMatches.sort((a, b) => b.score - a.score);
      const topGloss = glossaryMatches.slice(0, 4);
      const firstGloss = topGloss[0];
      results.push({
        bookId: firstGloss.bookId,
        targetMode: 'glossary',
        ci: 0,
        si: 0,
        score: firstGloss.score,
        ref: `${firstGloss.rTag} • Glosari Istilah`,
        tag: `[${topGloss.map((g) => g.rTag).filter((v, i, a) => a.indexOf(v) === i).join('+')}] Glosari Istilah (${topGloss.map((g) => g.term).join(', ')})`,
        snippet: `${firstGloss.term} (${firstGloss.arab}): ${firstGloss.def}`.slice(0, 175),
        text: topGloss.map((g) => `[${g.rTag}] ${g.term} (${g.arab}): ${g.def}`).join('\n')
      });
    }

    return results;
  }

  function formatAskAnswerHtml(rawText) {
    const safe = esc(rawText);
    const withFormatting = safe
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[(R[12]\s*[•·][^\]\n]+)\]/g, '<span class="ask-cite-tag">[$1]</span>');
    return withFormatting
      .split(/\n{2,}/)
      .map((para) => `<p>${para.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  async function submitAskQuestion() {
    const q = String(askState.question || '').trim();
    if (q.length < 3) {
      askState.error = 'Sila taip soalan sekurang-kurangnya 3 aksara.';
      renderAskView();
      return;
    }

    if (!navigator.onLine) {
      askState.error = 'Anda sedang berada di luar talian (offline). Ciri Tanya Buku (AI) memerlukan sambungan internet, namun anda masih boleh menggunakan Carian Dwibahasa (Ctrl+K) secara offline.';
      renderAskView();
      return;
    }

    const passages = retrieveRelevantPassages(q, askState.scope);
    askState.sources = passages;
    askState.answer = '';
    askState.usedMode = '';
    askState.error = '';
    askState.model = '';

    if (askState.answerMode === 'strict' && !passages.length) {
      askState.error = 'Tiada petikan kata kunci yang sepadan ditemui dalam data kedua-dua risalah bagi mod Teks Buku Sahaja. Cuba tukar ke mod "Buku + Huraian Luas (AI)" atau gunakan kata kunci lain.';
      renderAskView();
      return;
    }

    askState.loading = true;
    renderAskView();

    try {
      const resp = await fetch('./api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: askState.answerMode,
          question: q,
          passages: passages.map((p) => ({ ref: p.ref, text: p.text }))
        })
      });

      const contentType = resp.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await resp.json().catch(() => null) : null;

      if (!resp.ok) {
        if (resp.status === 404 || resp.status === 405) {
          throw new Error('Endpoint /api/ask tidak ditemui di pelayan ini. Pastikan aplikasi dijalankan melalui Cloudflare Pages (atau wrangler pages dev secara tempatan).');
        }
        throw new Error(data?.error || `Permintaan gagal (status ${resp.status}).`);
      }

      askState.answer = data?.answer || '';
      askState.model = data?.model || '';
      askState.usedMode = data?.mode || askState.answerMode;
      if (!askState.answer) {
        askState.error = 'Tiada jawapan diterima daripada AI. Sila cuba lagi.';
      }
    } catch (err) {
      askState.error = err?.message || 'Gagal menghubungi perkhidmatan AI buat masa ini.';
    } finally {
      askState.loading = false;
      renderAskView();
    }
  }

  function renderAskView() {
    const samplePrompts = [
      'Apakah maksud wasatiyyah dan dua jalan yang membinasakan umat?',
      'Bagaimana mengaplikasikan konsep wasatiyyah dalam media sosial masa kini?',
      'Nyatakan lapan fiqh baharu yang digariskan oleh al-Qaradawi.',
      'Bagaimana Islam menyantuni hak warga minoriti bukan Islam?'
    ];

    const scopeOptions = [
      { id: 'all', label: 'Semua Risalah (R1 + R2)' },
      { id: 'book03', label: 'Risalah 1 · al-Qaraḍāwī' },
      { id: 'book05', label: 'Risalah 2 · al-Zuḥaylī' }
    ];

    const modeOptions = [
      { id: 'hybrid', label: 'Buku + Huraian Luas (AI)' },
      { id: 'strict', label: 'Teks Buku Sahaja (Ketat)' }
    ];

    const modeDesc = askState.answerMode === 'hybrid'
      ? 'Mengutamakan petikan Risalah 1 & 2 (termasuk Glosari, Modul, Infografik & Mutiara Hikmah), diikuti huraian lanjutan & aplikasi semasa oleh AI secara berlabel.'
      : 'Menjawab 100% hanya berdasarkan petikan yang ditemui dalam data Risalah 1 & 2 (termasuk Glosari, Modul & Mutiara Hikmah) tanpa tambahan luar.';

    const offlineNotice = !navigator.onLine
      ? `<div class="ask-status-banner info">Anda sedang berada di luar talian (offline). Sambungkan internet untuk menggunakan Tanya Buku (AI).</div>`
      : '';

    const errorHtml = askState.error
      ? `<div class="ask-status-banner error">${esc(askState.error)}</div>`
      : '';

    const loadingHtml = askState.loading
      ? `<div class="ask-status-banner info">Sedang menapis petikan risalah &amp; menyusun jawapan daripada Gemini...</div>`
      : '';

    const answerTitle = (askState.usedMode || askState.answerMode) === 'strict'
      ? 'Jawapan Ketat Berasaskan Teks Risalah'
      : 'Jawapan Berpaksikan Risalah + Huraian AI';

    const answerHtml = askState.answer
      ? `<section class="ask-answer-card" aria-live="polite">
          <div class="ask-answer-header">
            <span class="ask-answer-title">${answerTitle}</span>
            ${askState.model ? `<span class="ask-model-badge">Model: ${esc(askState.model)}</span>` : ''}
          </div>
          <div class="ask-answer-body">${formatAskAnswerHtml(askState.answer)}</div>
        </section>`
      : '';

    const sourcesHtml = askState.sources.length
      ? `<section aria-label="Petikan Rujukan yang Dipadankan">
          <h3 class="ask-sources-heading">Petikan Risalah yang Dirujuk (${askState.sources.length} padanan teratas — klik untuk buka sumber):</h3>
          <div class="ask-sources-grid">
            ${askState.sources.map((s) => `
              <div class="search-hit ask-source-hit" role="button" tabindex="0" data-hit-book="${esc(s.bookId)}" data-hit-mode="${esc(s.targetMode || 'layer1')}" data-hit-c="${s.ci}" data-hit-s="${s.si}">
                <div style="font-size:0.78rem;font-weight:700;color:var(--gold);margin-bottom:4px;">${esc(s.tag)}</div>
                <div style="font-size:0.84rem;color:var(--text-secondary);">${esc(s.snippet)}</div>
              </div>
            `).join('')}
          </div>
        </section>`
      : (askState.answer && !askState.error
          ? `<div class="ask-status-banner info">Tiada petikan kata kunci langsung ditemui dalam kedua-dua risalah bagi soalan ini; jawapan di atas dijana berdasarkan pengetahuan umum yang selari dengan manhaj wasaṭiyyah.</div>`
          : '');

    readerShell.innerHTML = `
      <div class="section-banner">
        <h2>Tanya Buku (AI) — Rujukan Risalah 1 &amp; 2</h2>
        <p>${modeDesc}</p>
      </div>

      ${offlineNotice}

      <section class="ask-panel">
        <div class="ask-scope-row" role="group" aria-label="Skop Carian Risalah">
          <span class="ask-scope-label">Skop carian:</span>
          ${scopeOptions.map((opt) => `
            <button class="ask-scope-pill ${askState.scope === opt.id ? 'active' : ''}" data-ask-scope="${opt.id}" type="button" ${askState.loading ? 'disabled' : ''}>${esc(opt.label)}</button>
          `).join('')}
        </div>

        <div class="ask-scope-row" role="group" aria-label="Mod Jawapan AI">
          <span class="ask-scope-label">Mod jawapan:</span>
          ${modeOptions.map((opt) => `
            <button class="ask-scope-pill ${askState.answerMode === opt.id ? 'active' : ''}" data-ask-mode="${opt.id}" type="button" ${askState.loading ? 'disabled' : ''}>${esc(opt.label)}</button>
          `).join('')}
        </div>

        <div class="ask-chips" aria-label="Contoh Soalan">
          ${samplePrompts.map((sp) => `
            <button class="ask-chip-btn" data-ask-sample="${esc(sp)}" type="button" ${askState.loading ? 'disabled' : ''}>${esc(sp)}</button>
          `).join('')}
        </div>

        <form id="askKitabForm">
          <textarea
            id="askQuestionInput"
            class="ask-textarea"
            rows="3"
            maxlength="700"
            placeholder="Taip soalan anda tentang kandungan Risalah 1, Risalah 2, atau aplikasi wasaṭiyyah masa kini..."
            ${askState.loading ? 'disabled' : ''}
          >${esc(askState.question)}</textarea>
          <div class="ask-form-actions">
            <div class="ask-btn-group">
              <button class="btn-primary-emerald" id="btnAskSubmit" type="submit" ${askState.loading ? 'disabled' : ''}>
                ${askState.loading ? 'Menjana Jawapan...' : 'Tanya Buku'}
              </button>
              <button class="btn-outline" id="btnAskClear" type="button" ${askState.loading ? 'disabled' : ''}>Kosongkan</button>
            </div>
            <span class="ask-hint">Tekan Ctrl+Enter untuk hantar • Semak nas asal pada rujukan di bawah</span>
          </div>
        </form>
      </section>

      ${loadingHtml}
      ${errorHtml}
      ${answerHtml}
      ${sourcesHtml}
    `;

    const inputEl = document.getElementById('askQuestionInput');
    inputEl?.addEventListener('input', (e) => {
      askState.question = e.target.value;
    });
    inputEl?.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !askState.loading) {
        e.preventDefault();
        submitAskQuestion();
      }
    });

    document.getElementById('askKitabForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!askState.loading) submitAskQuestion();
    });

    document.getElementById('btnAskClear')?.addEventListener('click', () => {
      askState.question = '';
      askState.answer = '';
      askState.usedMode = '';
      askState.error = '';
      askState.model = '';
      askState.sources = [];
      renderAskView();
      document.getElementById('askQuestionInput')?.focus();
    });

    readerShell.querySelectorAll('[data-ask-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        askState.scope = btn.dataset.askScope;
        renderAskView();
      });
    });

    readerShell.querySelectorAll('[data-ask-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        askState.answerMode = btn.dataset.askMode;
        renderAskView();
      });
    });

    readerShell.querySelectorAll('[data-ask-sample]').forEach((btn) => {
      btn.addEventListener('click', () => {
        askState.question = btn.dataset.askSample;
        renderAskView();
        document.getElementById('askQuestionInput')?.focus();
      });
    });

    readerShell.querySelectorAll('.ask-source-hit').forEach((el) => {
      const openSource = () => {
        const bid = el.dataset.hitBook;
        const targetMode = el.dataset.hitMode || 'layer1';
        const ci = Number(el.dataset.hitC);
        const si = Number(el.dataset.hitS);
        if (bid && bid !== state.bookId) switchBook(bid, ci, si, targetMode);
        else if (targetMode === 'glossary') setMode('glossary');
        else jumpToSubtopic(ci, si, 'layer1');
      };
      el.addEventListener('click', openSource);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openSource();
        }
      });
    });
  }

  function renderPeradabanView() {
    if (!readerShell) return;
    const isBook05 = state.bookId === 'book05';
    const pillars = [
      {
        num: '1. Tasawur & Akidah',
        desc: 'Tauhid murni bebas khurafat dan pengkafiran melulu; menyatukan hubungan insan dengan Allah, alam dan sesama manusia (Asas 1–3).'
      },
      {
        num: '2. Kepimpinan Berwibawa',
        desc: 'Kepimpinan berpandukan fiqh al-awlawiyyāt, fiqh al-wāqi‘, dan syura yang menolak keangkuhan kuasa (Mercu Tanda 11–18).'
      },
      {
        num: '3. Kedaulatan Syarak',
        desc: 'Penguasaan Lapan Fiqh Baharu dan kaedah raf‘ al-ḥaraj supaya syariat menjadi rahmat dan penyelesaian praktikal.'
      },
      {
        num: '4. Ekonomi Beretika',
        desc: 'Keseimbangan hak milik individu dan maslahat awam, pengagihan adil, serta sistem muamalat bebas riba (Horizon 9).'
      },
      {
        num: '5. Kesatuan Ummah',
        desc: 'Adab ikhtilaf (fiqh al-ikhtilāf), samāḥah sesama Muslim, dan perpaduan di atas perkara usul yang disepakati.'
      },
      {
        num: '6. Pertahanan & Keselamatan',
        desc: 'Prinsip keamanan antarabangsa berteraskan keadilan dan kesiapsiagaan mempertahankan kedaulatan tanpa pencerobohan (Horizon 8).'
      },
      {
        num: '7. Pendidikan & Modal Insan',
        desc: 'Reformasi kefahaman agama menggabungkan penguasaan turāth tulen dengan keterbukaan ilmu moden (Mercu Tanda 26–30).'
      },
      {
        num: '8. Integriti Sosial & Budaya',
        desc: 'Budaya dialog konstruktif dengan Ahli Kitab serta masyarakat majmuk berasaskan rahmat dan kemuliaan insan (5 Teras Toleransi).'
      }
    ];

    readerShell.innerHTML = `
      <div class="pbi-view">
        <div class="section-banner">
          <span class="pbi-kicker">Kerangka Wawasan UM · KN · PBI</span>
          <h2>Sumbangan Siri Asas Islam Wasatiy kepada Ummah Fadhilah, Kuasa Nasional &amp; Peradaban Baru Islam</h2>
          <p>Pemetaan strategik gabungan <strong>Risalah 1: <em>Kalimāt fī al-Wasaṭiyyah al-Islāmiyyah</em></strong> (Prof. Dr. Yūsuf al-Qaraḍāwī) dan <strong>Risalah 2: <em>Wasaṭiyyat al-Islām wa Samāḥatuh</em></strong> (Prof. Dr. Wahbah al-Zuḥaylī) dalam membina umat pertengahan yang seimbang antara keaslian nas (<em>thawābit</em>) dan dinamika zaman (<em>mutaghayyirāt</em>).</p>
          <div class="pbi-doc-actions">
            <a class="btn-primary-emerald" href="./docs/Sumbangan_Asas_Islam_Wasatiy_Dalam_Ummah_Fadhilah_Kuasa_Nasional_dan_PBI.pdf" target="_blank" rel="noopener">Muat Turun PDF Sumbangan Siri (267 KB)</a>
            <a class="btn-outline" href="./docs/Sumbangan_Asas_Islam_Wasatiy_Dalam_Ummah_Fadhilah_Kuasa_Nasional_dan_PBI.docx" download>Muat Turun DOCX Sumbangan Siri</a>
            <a class="btn-outline" href="./Gagasan_Ummah_Fadhilah_Kuasa_Nasional_dan_PBI.pdf" target="_blank" rel="noopener">Dokumen Am Gagasan UM, KN &amp; PBI (425 KB)</a>
          </div>
        </div>

        <section class="info-card">
          <h3>1. Kedudukan Strategik Kedua-dua Karya dalam Gagasan UM, KN &amp; PBI</h3>
          <p>Siri WebPWA Asas Islam Wasatiy menggabungkan dua karya induk ulama abad ke-21 yang saling melengkapi sebagai benteng epistemologi pembinaan umat: memelihara Ummah Fadhilah dan Kuasa Nasional daripada dua kutub kerosakan — ekstremisme melampau (<em>al-ghuluw</em>) dan pencairan identiti sekular (<em>al-tafrīṭ</em>).</p>
          <div class="pbi-domains-grid" style="margin-top:12px;">
            <article class="pbi-risalah-card ${!isBook05 ? 'active' : ''}">
              <span class="pbi-code-badge">Risalah 1 ${!isBook05 ? '· Sedang Dibuka' : ''}</span>
              <h3>Kalimāt fī al-Wasaṭiyyah al-Islāmiyyah wa Ma‘ālimuhā</h3>
              <p>Karya <strong>Prof. Dr. Yūsuf al-Qaraḍāwī</strong> yang merumuskan <strong>30 Mercu Tanda al-Wasaṭiyyah</strong> dan <strong>Lapan Cabang Fiqh Baharu</strong> (<em>maqāṣid, awlawiyyāt, sunan, muwāzanāt, ma’ālāt, ikhtilāf, wāqi‘, taghyīr</em>).</p>
              <button class="btn-outline" id="btnPbiOpenR1" type="button">Buka Risalah 1</button>
            </article>
            <article class="pbi-risalah-card ${isBook05 ? 'active' : ''}">
              <span class="pbi-code-badge">Risalah 2 ${isBook05 ? '· Sedang Dibuka' : ''}</span>
              <h3>Wasaṭiyyat al-Islām wa Samāḥatuh</h3>
              <p>Karya <strong>Prof. Dr. Wahbah al-Zuḥaylī</strong> yang membentangkan <strong>3 Asas Hubungan Islam</strong> (Tuhan, Alam &amp; Insan), <strong>13 Horizon Wasaṭiyyah</strong>, <strong>5 Teras Toleransi</strong> (<em>samāḥah</em>) dan <strong>2 Piagam Dialog al-Quran</strong>.</p>
              <button class="btn-outline" id="btnPbiOpenR2" type="button">Buka Risalah 2</button>
            </article>
          </div>
        </section>

        <section class="pbi-domains-grid" aria-label="Tiga Dimensi UM KN PBI">
          <article class="pbi-domain-card">
            <span class="pbi-code-badge">UM · Ummah Fadhilah</span>
            <h3>Akidah Seimbang, Akhlak &amp; Masyarakat Berlapang Dada</h3>
            <p>Membina keimanan yang rasional dan rohani yang aktif (al-Qaraḍāwī, Mercu Tanda 1–10) serta memelihara fitrah insan dan hubungan sosial yang penuh rahmat dan kelapangan jiwa (al-Zuḥaylī, 3 Asas Hubungan &amp; Horizon 1–6).</p>
          </article>
          <article class="pbi-domain-card">
            <span class="pbi-code-badge">KN · Kuasa Nasional</span>
            <h3>Tadbir Urus Maqāṣid, Keadilan Sivil &amp; Keamanan</h3>
            <p>Memandu pengurusan negara melalui Lapan Fiqh Baharu — khususnya <em>fiqh al-awlawiyyāt</em> dan <em>fiqh al-muwāzanāt</em> — bersama pemerintahan adil, ekonomi beretika, dan keadilan sivil terhadap masyarakat majmuk (Horizon 7–11 &amp; Mercu Tanda 15–25).</p>
          </article>
          <article class="pbi-domain-card">
            <span class="pbi-code-badge">PBI · Peradaban Baru Islam</span>
            <h3>Ummatan Wasaṭan, Tajdid &amp; Dialog Sejagat</h3>
            <p>Mengangkat kedudukan <em>Ummatan Wasaṭan</em> (al-Baqarah: 143) sebagai saksi keadilan dunia, memacu dialog tamadun berhikmah (al-Naḥl: 125 &amp; al-‘Ankabūt: 46), serta membebaskan ijtihad semasa tanpa mengorbankan <em>thawābit</em>.</p>
          </article>
        </section>

        <section class="info-card">
          <h3>2. Pemetaan dengan Lapan (8) Tonggak Kuasa Nasional</h3>
          <div class="pbi-table-wrap">
            <table class="pbi-table">
              <thead>
                <tr>
                  <th>Tonggak Kuasa Nasional</th>
                  <th>Pengisian Gabungan Kalimāt fī al-Wasaṭiyyah &amp; Wasaṭiyyat al-Islām</th>
                </tr>
              </thead>
              <tbody>
                ${pillars.map((item) => `
                  <tr>
                    <td><strong>${esc(item.num)}</strong></td>
                    <td>${esc(item.desc)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="info-card pbi-wasatiyyah-card">
          <span class="pbi-code-badge">Bahagian Akhir · Khusus Siri Asas Islam Wasatiy</span>
          <h3>3. Sumbangan Buku kepada Konsep Wasaṭiyyah</h3>
          <p>Dalam tradisi keilmuan Islam kontemporari, gandingan kedua-dua buku dalam Siri Asas Islam Wasatiy ini memberikan sumbangan konseptual yang amat besar dalam membumikan istilah <em>al-wasaṭiyyah</em> daripada slogan umum kepada disiplin ilmu yang terukur. Prof. Dr. Yūsuf al-Qaraḍāwī dalam <em>Kalimāt fī al-Wasaṭiyyah</em> menukarkan konsep wasaṭiyyah kepada 30 mercu tanda operasional — bermula daripada kefahaman syumul, keseimbangan antara roh dan jasad, ketegasan <em>thawābit</em> dengan keanjalan <em>mutaghayyirāt</em>, sehinggalah pembinaan lapan cabang fiqh baharu yang mengawal umat daripada sikap <em>taqdīs</em> melulu terhadap warisan silam mahupun penolakan total terhadap <em>turāth</em>.</p>
          <p>Sementara itu, Prof. Dr. Wahbah al-Zuḥaylī dalam <em>Wasaṭiyyat al-Islām wa Samāḥatuh</em> melengkapkan paksi tersebut dengan memadukan konsep <em>Ummatan Wasaṭan</em> bersama <em>samāḥah</em> (kelapangan dan toleransi syarak) merentasi 13 horizon kehidupan serta dua piagam dialog al-Quran. Sinergi kedua-dua karya ini memastikan konsep wasaṭiyyah tidak disalahertikan sebagai sikap pasif atau apologetik terhadap liberalisme; sebaliknya ia menjadi neraca keadilan rabbani yang menggerakkan pembinaan Ummah Fadhilah, mengukuhkan Kuasa Nasional yang berwibawa, dan menerajui Peradaban Baru Islam yang aman, adil, serta <em>raḥmatan lil-‘ālamīn</em>.</p>
          <ul class="pbi-keys-list">
            <li>Satukan <em>fiqh al-awlawiyyāt</em> dan <em>fiqh al-muwāzanāt</em> dalam setiap dasar masyarakat, dakwah, dan kenegaraan.</li>
            <li>Bezakan secara tegas antara <em>thawābit</em> syariat yang kekal dengan <em>mutaghayyirāt</em> wasilah pentadbiran semasa.</li>
            <li>Terjemahkan <em>samāḥah</em> Islam sebagai rahmat dan keadilan berprinsip, bukan pencairan akidah mahupun kekerasan melampau.</li>
          </ul>
        </section>
      </div>
    `;

    document.getElementById('btnPbiOpenR1')?.addEventListener('click', () => {
      switchBook('book03', 0, 0, 'layer1');
    });
    document.getElementById('btnPbiOpenR2')?.addEventListener('click', () => {
      switchBook('book05', 0, 0, 'layer1');
    });
  }

  function renderMain() {
    if (state.mode === 'layer1') renderReaderView();
    else if (state.mode === 'layer2') renderLayer2Summary();
    else if (state.mode === 'layer3') renderLayer3Quotes();
    else if (state.mode === 'infographics') renderInfographicsView();
    else if (state.mode === 'glossary') renderGlossaryView();
    else if (state.mode === 'archive') renderArchiveView();
    else if (state.mode === 'quiz') renderQuizView();
    else if (state.mode === 'ask') renderAskView();
    else if (state.mode === 'peradaban') renderPeradabanView();

    if (state.mode !== 'layer1') {
      const endBar = document.createElement('div');
      endBar.className = 'segment-end-bar';
      endBar.innerHTML = `
        <button class="btn-outline" id="btnBackToTopSegment" type="button">${ICONS.arrowUp}<span>Kembali ke Atas</span></button>
        <button class="btn-home-segment" id="btnModeHomeSegment" type="button">${ICONS.home}<span>Halaman Utama</span></button>
      `;
      readerShell.appendChild(endBar);
      document.getElementById('btnBackToTopSegment')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      document.getElementById('btnModeHomeSegment')?.addEventListener('click', () => {
        jumpToSubtopic(0, 0, 'layer1', { scrollTarget: 'top' });
      });
    }

    updateReadingProgress();
  }

  // ==================== MODALS & GLOBAL SEARCH ====================
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('show');
    document.body.style.overflow = '';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-overlay.show').forEach((m) => m.classList.remove('show'));
    document.body.style.overflow = '';
  }

  function openSpotlightModal() {
    const body = document.getElementById('spotlightBody');
    const titleEl = document.getElementById('spotlightTitle');
    const book = BOOKS[state.bookId];
    if (titleEl) titleEl.textContent = book.spotlightTitle;
    if (body) {
      if (state.bookId === 'book05') {
        const pillars05 = [
          "Asas 1: Wasaṭiyyah Islam — keseimbangan & keadilan antara dua ekstrem (al-ifrāṭ & al-tafrīṭ).",
          "Asas 2: Samāḥah Islam — kelapangan al-ḥanīfiyyah al-samḥah tanpa kesempitan mahupun paksaan.",
          "Asas 3: Dialog Konstruktif (al-Ḥiwār al-Bannā’) — hujah hikmah mengikut al-Naḥl: 125 & al-‘Ankabūt: 46."
        ];
        const horizons05 = [
          "1. Meraikan Fitrah Manusia (dīn al-fiṭrah: jasad & roh).",
          "2. Mengakui Naluri Manusia (hias & nikah halal; tolak kerahiban).",
          "3. Teras Akidah Seimbang (ikhtiar bebas dalam sunnatullah).",
          "4. Syariat Ibadah Mudah & Membina Solidariti Sosial.",
          "5. Kestabilan Keluarga Muslim (mīthāqan ghalīẓan).",
          "6. Tanggungjawab Sivil Adil & Jenayah (qisas, diat, maaf).",
          "7. Pengaruh Niat (al-umūr bi maqāṣidihā & sadd al-dharā’i‘).",
          "8. Hubungan Antarabangsa (perdamaian asas; beza keganasan vs jihad).",
          "9. Ekonomi Pertengahan (hak individu + zakat & lā ḍarar).",
          "10. Pemerintahan Soleh (keadilan, syura & tolak istibdād).",
          "11. Pendidikan Seimbang (tazkiyah jiwa, akal, ilmu & jasad).",
          "12. Dakwah Berterusan Penuh Hikmah & Qudwah Ḥasanah.",
          "13. Fiqh Peradaban (al-Fiqh al-Ḥaḍārī: aṣālah + mu‘āṣarah)."
        ];
        body.innerHTML = `
          <p class="modal-lead">Kerangka utama risalah <em>Wasaṭiyyat al-Islām wa Samāḥatuh</em> oleh <strong>Prof. Dr. Wahbah al-Zuḥaylī</strong> terbina di atas <strong>3 Asas Hubungan Islam</strong> dan <strong>13 Horizon Wasaṭiyyah</strong>:</p>
          <div style="display:grid;grid-template-columns:1fr;gap:8px;margin-bottom:12px;">
            ${pillars05.map((p) => `<div style="padding:9px 12px;border-radius:8px;background:rgba(245,196,81,0.12);border:1px solid var(--border-strong);font-size:0.86rem;font-weight:600;">${esc(p)}</div>`).join('')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;">
            ${horizons05.map((item) => `<div style="padding:8px 11px;border-radius:8px;background:var(--bg-elevated);border:1px solid var(--border-subtle);font-size:0.84rem;">${esc(item)}</div>`).join('')}
          </div>
          <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-primary-emerald" id="btnSpot05Bab3" type="button">Buka Bab 3 (13 Horizon)</button>
            <button class="btn-outline" id="btnSpot05Bab4" type="button">Buka Bab 4 (5 Teras Toleransi)</button>
            <button class="btn-outline" id="btnSpot05Bab5" type="button">Buka Bab 5 (Dialog Konstruktif)</button>
          </div>
        `;
        document.getElementById('btnSpot05Bab3')?.addEventListener('click', () => {
          closeAllModals();
          jumpToSubtopic(2, 0, 'layer1');
        });
        document.getElementById('btnSpot05Bab4')?.addEventListener('click', () => {
          closeAllModals();
          jumpToSubtopic(3, 1, 'layer1');
        });
        document.getElementById('btnSpot05Bab5')?.addEventListener('click', () => {
          closeAllModals();
          jumpToSubtopic(4, 0, 'layer1');
        });
      } else {
        const landmarksSummary = [
          "1. Kefahaman Islam syumul meliputi akidah, syariat, akhlak & tamadun.",
          "2. Rujukan utama: Al-Quran dan Al-Sunnah sahihah dalam kerangka maqāṣid.",
          "3. Penguasaan Bahasa Arab, balaghah & aliran pemikiran manusia.",
          "4. Nilai rabbāniyyah, tasawuf hakiki & kemuliaan akhlak individu-sosial.",
          "5. Pembaharuan fiqh al-Quran dan fiqh kenabian secara bersepadu.",
          "6. Mengamalkan Fiqh al-Awlawiyyāt & menghidupkan ijtihad muktabar.",
          "7. Mengimbangi perkara tetap (thawābit) & perkara berubah (mutaghayyirāt).",
          "8. Manhaj al-Taysīr dalam fatwa tanpa melampaui prinsip qat‘ī.",
          "9. Manhaj al-Tabsyīr (berita gembira) dalam dakwah berhikmah.",
          "10. Pendekatan beransur-ansur yang bijaksana (al-tadarruj al-ḥakīm).",
          "11. Kesepaduan keperluan roh, akal, jasad & emosi insan.",
          "12. Mengutamakan perdamaian sejagat dalam hubungan antarabangsa.",
          "13. Jihad sebagai pembela kebenaran, bukan pencerobohan.",
          "14. Mengiktiraf hak warga minoriti agama (muwāṭinūn).",
          "15. Memuliakan akal sebagai asas penerimaan wahyu.",
          "16. Tiada pertentangan antara al-naql al-ṣaḥīḥ dan al-‘aql al-ṣarīḥ.",
          "17. Nilai keadilan, syura, kebebasan sivil & masyarakat madani.",
          "18. Memuliakan wanita & memelihara institusi keluarga berpasangan.",
          "19. Hak rakyat memilih, memuhasabah & menukar pemerintah secara aman.",
          "20. Pembangunan ekonomi Islam berdikari & pengagihan adil.",
          "21. Kesatuan umat Islam & komitmen kesetiaan (al-walā’) sesama Muslim.",
          "22. Memperakui kepelbagaian (ta‘addudiyyah) sebagai sunnatullah.",
          "23. Mengharamkan sikap mudah mengkafir (takfīr) & memfasik (tafsīq).",
          "24. Membela minoriti Muslim menerusi fiqh khas tanpa keterasingan.",
          "25. Kewujudan bersama secara aman & dialog beradab (al-ta‘āyusy).",
          "26. Pengislahan masyarakat bermula dari pembaikan dalaman diri insan.",
          "27. Memakmurkan bumi, pembangunan lestari & pemeliharaan alam.",
          "28. Menyantuni kepelbagaian gerakan dakwah dengan timbangan adil.",
          "29. Mengamalkan 8 Fiqh Baharu (Sunan al-Kawn, Maqāṣid, Ma’ālāt, Muwāzanāt, Ikhtilāf, Ḥaḍārī, Taghyīr, al-Wāqi‘).",
          "30. Bersikap seimbang dan kritis terhadap warisan ilmu silam (al-turāth)."
        ];
        body.innerHTML = `
          <p class="modal-lead">Teras utama buku <em>Asas-asas Islam Wasatiy dan Ciri-cirinya</em> (<em>Kalimāt fī al-Wasaṭiyyah al-Islāmiyyah</em>) ialah penggarisan <strong>30 Mercu Tanda al-Wasaṭiyyah</strong> sebagai pedoman amali umat:</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:8px;">
            ${landmarksSummary.map((item) => `<div style="padding:8px 11px;border-radius:8px;background:var(--bg-elevated);border:1px solid var(--border-subtle);font-size:0.84rem;">${esc(item)}</div>`).join('')}
          </div>
          <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-primary-emerald" id="btnSpotReadBab6" type="button">Buka Bab 6 (Mercu Tanda 1–15)</button>
            <button class="btn-outline" id="btnSpotReadBab7" type="button">Buka Bab 7 (Mercu Tanda 16–30)</button>
          </div>
        `;
        document.getElementById('btnSpotReadBab6')?.addEventListener('click', () => {
          closeAllModals();
          jumpToSubtopic(5, 1, 'layer1');
        });
        document.getElementById('btnSpotReadBab7')?.addEventListener('click', () => {
          closeAllModals();
          jumpToSubtopic(6, 0, 'layer1');
        });
      }
    }
    openModal('modalSpotlight');
  }

  function openUsrahModal() {
    const chap = DATA.chapters[state.chapIdx];
    const sub = chap?.subtopics[state.subIdx];
    const area = document.getElementById('usrahTextArea');
    const status = document.getElementById('usrahCopyStatus');
    if (status) status.textContent = '';
    if (chap && sub && area) {
      const points = (sub.summary_points || []).map((p, i) => `${i + 1}. ${p}`).join('\n');
      area.value =
        `🌿 *MUTIARA USRAH: ${String(DATA.title_ms || DATA.title || '').toUpperCase()}*\n` +
        `📚 ${chap.number}: ${sub.title} (Hlm. ${sub.page_range})\n` +
        `✍️ Karya: ${DATA.author}\n\n` +
        `📝 *Inti Pati Utama:*\n${points}\n\n` +
        `✍️ _Suntingan & susunan web-PWA oleh @Nagieb.SY (Rujukan al-Wasaṭiyyah)_`;
    }
    openModal('modalUsrahCopy');
  }

  function runGlobalSearch(raw) {
    const q = String(raw || '').trim().toLowerCase();
    const meta = document.getElementById('globalSearchMeta');
    const resultsBox = document.getElementById('globalSearchResults');
    if (!meta || !resultsBox) return;

    if (q.length < 2) {
      meta.textContent = 'Taip sekurang-kurangnya 2 aksara untuk memulakan carian dwibahasa merentasi kedua-dua risalah.';
      resultsBox.innerHTML = '';
      return;
    }

    const hits = [];
    const searchOrder = state.bookId === 'book05' ? ['book05', 'book03'] : ['book03', 'book05'];
    for (const bid of searchOrder) {
      const book = BOOKS[bid];
      (book.data.chapters || []).forEach((ch, ci) => {
        (ch.subtopics || []).forEach((sub, si) => {
          if (hits.length >= 30) return;
          const msLen = sub.malay_items?.length || 0;
          for (let i = 0; i < msLen; i += 1) {
            const ms = sub.malay_items[i]?.text || '';
            const ar = sub.arabic_items?.[i]?.text || '';
            if (ms.toLowerCase().includes(q) || ar.includes(raw.trim()) || stripTasykil(ar).includes(stripTasykil(raw.trim()))) {
              hits.push({
                bookId: bid,
                tag: `[${book.shortLabel}] ${ch.number} • ${sub.title}`,
                snippet: ms.slice(0, 175) + (ms.length > 175 ? '...' : ''),
                ci,
                si
              });
              if (hits.length >= 30) break;
            }
          }
        });
      });
    }

    meta.textContent = `Ditemui ${hits.length} padanan teratas bagi "${raw.trim()}":`;
    resultsBox.innerHTML = hits.map((h) => `
      <div class="search-hit" data-hit-book="${esc(h.bookId)}" data-hit-c="${h.ci}" data-hit-s="${h.si}">
        <div style="font-size:0.78rem;font-weight:700;color:var(--gold);margin-bottom:4px;">${esc(h.tag)}</div>
        <div style="font-size:0.86rem;color:var(--text-secondary);">${esc(h.snippet)}</div>
      </div>
    `).join('') || '<div class="search-meta">Tiada hasil sepadan ditemui. Cuba kata kunci lain.</div>';

    resultsBox.querySelectorAll('.search-hit').forEach((el) => {
      el.addEventListener('click', () => {
        closeAllModals();
        const bid = el.dataset.hitBook;
        const ci = Number(el.dataset.hitC);
        const si = Number(el.dataset.hitS);
        if (bid && bid !== state.bookId) switchBook(bid, ci, si, 'layer1');
        else jumpToSubtopic(ci, si, 'layer1');
      });
    });
  }

  // ==================== INITIALIZATION & BINDINGS ====================
  function bindEvents() {
    mobileMenuToggle?.addEventListener('click', () => {
      if (appSidebar?.classList.contains('open')) closeSidebar();
      else openSidebar();
    });
    sidebarBackdrop?.addEventListener('click', closeSidebar);

    document.getElementById('brandHomeBtn')?.addEventListener('click', () => jumpToSubtopic(0, 0, 'layer1', { scrollTarget: 'top' }));
    document.getElementById('btnQuickCover')?.addEventListener('click', () => {
      jumpToSubtopic(0, 0, 'layer1', { scrollTarget: 'top' });
      closeSidebar();
    });
    document.getElementById('btnQuickUsrah')?.addEventListener('click', () => {
      closeSidebar();
      openUsrahModal();
    });

    document.querySelectorAll('.risalah-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        if (tab.dataset.book !== state.bookId) {
          switchBook(tab.dataset.book, 0, 0, 'layer1');
        }
      });
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const nextBook = state.bookId === 'book03' ? 'book05' : 'book03';
          switchBook(nextBook, 0, 0, 'layer1');
          document.querySelector(`.risalah-tab[data-book="${nextBook}"]`)?.focus();
        }
      });
    });

    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.addEventListener('click', () => setMode(tab.dataset.mode));
    });

    themeToggle?.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      applyThemeAndFonts();
    });

    document.getElementById('btnFontInc')?.addEventListener('click', () => {
      state.fontScale = Math.min(1.35, Number((state.fontScale + 0.08).toFixed(2)));
      localStorage.setItem(STORAGE_KEYS.fontScale, String(state.fontScale));
      applyThemeAndFonts();
    });

    document.getElementById('btnFontDec')?.addEventListener('click', () => {
      state.fontScale = Math.max(0.82, Number((state.fontScale - 0.08).toFixed(2)));
      localStorage.setItem(STORAGE_KEYS.fontScale, String(state.fontScale));
      applyThemeAndFonts();
    });

    searchInput?.addEventListener('input', () => {
      state.sidebarFilter = searchInput.value;
      if (btnClearSearch) btnClearSearch.style.display = state.sidebarFilter ? 'inline-block' : 'none';
      renderSidebar();
    });

    btnClearSearch?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      state.sidebarFilter = '';
      btnClearSearch.style.display = 'none';
      renderSidebar();
    });

    // Modals
    document.getElementById('openTranslitBtn')?.addEventListener('click', () => openModal('modalTranslit'));
    document.getElementById('closeTranslitBtn')?.addEventListener('click', () => closeModal('modalTranslit'));
    document.getElementById('btnHeaderSpotlight')?.addEventListener('click', openSpotlightModal);
    document.getElementById('closeSpotlightBtn')?.addEventListener('click', () => closeModal('modalSpotlight'));
    document.getElementById('btnHeaderSearch')?.addEventListener('click', () => {
      openModal('modalSearch');
      setTimeout(() => document.getElementById('globalSearchInput')?.focus(), 60);
    });
    document.getElementById('closeSearchBtn')?.addEventListener('click', () => closeModal('modalSearch'));
    document.getElementById('globalSearchInput')?.addEventListener('input', (e) => runGlobalSearch(e.target.value));
    document.getElementById('closeUsrahBtn')?.addEventListener('click', () => closeModal('modalUsrahCopy'));
    document.getElementById('btnCopyUsrahConfirm')?.addEventListener('click', async () => {
      const area = document.getElementById('usrahTextArea');
      const status = document.getElementById('usrahCopyStatus');
      if (!area) return;
      try {
        await navigator.clipboard.writeText(area.value);
        if (status) status.textContent = '✅ Teks berjaya disalin!';
      } catch (_) {
        area.select();
        document.execCommand('copy');
        if (status) status.textContent = '✅ Teks berjaya disalin!';
      }
    });

    document.getElementById('closeQuizLockBtn')?.addEventListener('click', () => closeModal('modalQuizLock'));
    document.getElementById('btnCancelUnlockSchema')?.addEventListener('click', () => closeModal('modalQuizLock'));
    document.getElementById('btnConfirmUnlockSchema')?.addEventListener('click', () => {
      if (pendingUnlockGroup) {
        quizState.schemaOpen[pendingUnlockGroup] = true;
        saveQuizState();
      }
      closeModal('modalQuizLock');
      renderQuizView();
    });

    document.querySelectorAll('.modal-overlay').forEach((ov) => {
      ov.addEventListener('click', (e) => {
        if (e.target === ov) closeAllModals();
      });
    });

    window.addEventListener('scroll', updateReadingProgress, { passive: true });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openModal('modalSearch');
        setTimeout(() => document.getElementById('globalSearchInput')?.focus(), 60);
      } else if (e.key === 'Escape') {
        closeAllModals();
        closeSidebar();
      }
    });
  }

  function registerSW() {
    if ('serviceWorker' in navigator && /^https?:/i.test(window.location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function init() {
    applyThemeAndFonts();
    syncBookChrome();
    setupResizeObserver();
    bindEvents();
    renderLastRead();
    renderSidebar();
    updateModeTabs();
    renderMain();
    loadR2AudioManifest();
    registerSW();
  }

  init();
})();
