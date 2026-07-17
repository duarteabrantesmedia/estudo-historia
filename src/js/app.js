// State
let globalScore = parseInt(localStorage.getItem('hct_score_v4')) || 0;

// Module theme lookup
const MODULE_TEMAS = {
    m1: 'História da Ciência', m2: 'História da Ciência', m3: 'História da Ciência',
    m4: 'História da Ciência', m5: 'História da Ciência', m6: 'História da Ciência',
    m7: 'História da Ciência', m8: 'História da Ciência',
    m9: 'Informática', m10: 'Informática', m11: 'Informática',
    m13: 'Informática', m14: 'Informática', m15: 'Informática',
    m16: 'Informática', m17: 'Informática',
    m12: 'Informática'
};

const TEMA_OPTIONS = [
    { id: 'todos', label: 'Todos' },
    { id: 'História da Ciência', label: 'História da Ciência' },
    { id: 'Informática', label: 'Informática' },
    { id: 'Antiguidade e Medieval', label: 'Antiguidade e Medieval', mods: ['m1','m2'] },
    { id: 'Revolução Científica', label: 'Revolução Científica', mods: ['m3','m4','m5','m6'] },
    { id: 'Filosofia Moderna', label: 'Filosofia Moderna', mods: ['m7','m8'] },
    { id: 'Computadores e Arquitetura', label: 'Computadores e Arquitetura', mods: ['m9','m10','m11'] },
    { id: 'Redes e Internet', label: 'Redes e Internet', mods: ['m13'] },
    { id: 'Ética, Sociedade e Futuro', label: 'Ética, Sociedade e Futuro', mods: ['m12','m15','m16'] },
    { id: 'Multimédia e IA', label: 'Multimédia e IA', mods: ['m14','m17'] }
];

const SORT_OPTIONS = [
    { id: 'aulas', label: 'Ordem das Aulas' },
    { id: 'alfabetica', label: 'A-Z' },
    { id: 'reversa', label: 'Z-A' },
    { id: 'completas_topo', label: 'Completas ao Topo' },
    { id: 'completas_fim', label: 'Completas ao Fim' }
];

let currentModule = null;
let currentSectionIdx = 0;

// Quiz Queue State
let activeQuizQueue = [];
let currentQuizIdxInQueue = 0;
let attemptsThisQuestion = 0;
let pendingSectionAdvance = false;

// Boss State
let bossQuestions = [];
let currentBossIdx = 0;

// DOM Elements
const scoreEl = document.getElementById('global-score');
const mapView = document.getElementById('map-view');
const studyView = document.getElementById('study-view');
const bossView = document.getElementById('boss-view');
const levelsContainer = document.getElementById('levels-container');
const btnResetData = document.getElementById('btn-reset-data');
const btnSkipQuizzes = document.getElementById('btn-skip-quizzes');

// Study View Elements
const progressBar = document.getElementById('progress-bar');
const articleModuleTitle = document.getElementById('article-module-title');
const sectionContent = document.getElementById('section-content');
const btnPrevSection = document.getElementById('btn-prev-section');
const btnNextSection = document.getElementById('btn-next-section');
const btnBackMap = document.getElementById('btn-back-map');

// Sticky Image Elements
const imageColumn = document.querySelector('.image-column');
const activeImage = document.getElementById('active-image');
const imageCaption = document.getElementById('image-caption');

// Quiz Modal
const quizModal = document.getElementById('quiz-modal');
const quizQCurrent = document.getElementById('quiz-q-current');
const quizQTotal = document.getElementById('quiz-q-total');
const quizQuestion = document.getElementById('quiz-question');
const quizOptions = document.getElementById('quiz-options');
const quizFeedback = document.getElementById('quiz-feedback');
const btnQuizRetry = document.getElementById('btn-quiz-retry');
const btnQuizNext = document.getElementById('btn-quiz-next');
const btnCloseQuiz = document.getElementById('btn-close-quiz');

// Boss Elements
const bossQNum = document.getElementById('boss-q-current');
const bossQTotal = document.getElementById('boss-q-total');
const bossQText = document.getElementById('boss-question-text');
const bossOptions = document.getElementById('boss-options');
const bossFeedback = document.getElementById('boss-feedback');
const btnBossRetry = document.getElementById('btn-boss-retry');
const btnBossNext = document.getElementById('btn-boss-next');
const bossResultContainer = document.getElementById('boss-result-container');
const bossQuestionContainer = document.getElementById('boss-question-container');
const btnBossFinish = document.getElementById('btn-boss-finish');

document.getElementById('logo-btn').onclick = () => {
    if (currentModule && typeof pauseModuleTimer === 'function') {
        pauseModuleTimer(currentModule.id);
    }
    switchView('map-view');
};

btnResetData.onclick = () => {
    if (confirm("Tens a certeza que queres reiniciar todo o teu progresso e pontuação?")) {
        // Targeted reset: only remove this app's keys, never nuke the whole origin
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && (k.startsWith('hct_') || k.startsWith('passed_v4_') || k.startsWith('studyTimer_'))) {
                keysToRemove.push(k);
            }
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));
        globalScore = 0;
        updateScoreUI();
        switchView('map-view');
        renderMap();
    }
};

// Initialize
function init() {
    updateScoreUI();
    setupHeaderHeightVar();
    setupSidebarToggle();
    renderFilterSidebar();
    renderMap();
    setupDashboardCollapse();
    setupDashboardToggles();
    setupDashboardSort();
}

// Keep --header-h CSS var in sync with the real header height.
// Mobile views pad themselves by this var, so it must be exact.
function setupHeaderHeightVar() {
    const header = document.querySelector('.glass-header');
    if (!header) return;
    const update = () => {
        document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
    };
    update();
    if (typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(update).observe(header);
    }
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(update);
    }
}

// Sidebar Toggle
function setupSidebarToggle() {
    const sidebar = document.getElementById('module-filter');
    const toggleBtn = document.getElementById('btn-sidebar-toggle');
    const closeBtn = document.getElementById('btn-sidebar-close');

    if (!sidebar) return;

    const setOpen = (open) => {
        sidebar.classList.toggle('open', open);
        localStorage.setItem('hct_sidebar_open', open ? 'true' : 'false');
        // On mobile the sidebar is a full-screen drawer — lock body scroll
        document.body.classList.toggle('drawer-open', open);
    };

    // Restore previous state from localStorage (desktop remembers; mobile always starts closed)
    const wasOpen = localStorage.getItem('hct_sidebar_open') === 'true';
    if (wasOpen && window.innerWidth > 768) {
        sidebar.classList.add('open');
    }

    // Open on hamburger click
    if (toggleBtn) {
        toggleBtn.onclick = () => setOpen(true);
    }

    // Close on X click
    if (closeBtn) {
        closeBtn.onclick = () => setOpen(false);
    }

    // Close on backdrop click (mobile drawer only — the aside is the backdrop there)
    sidebar.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && e.target === sidebar && sidebar.classList.contains('open')) {
            setOpen(false);
        }
    });
}

function updateScore(points) {
    globalScore += points;
    localStorage.setItem('hct_score_v4', globalScore);
    updateScoreUI();
}

// Lightweight toast (replaces alert())
let _toastEl = null;
let _toastTimer = null;
function showToast(message) {
    if (!_toastEl) {
        _toastEl = document.createElement('div');
        _toastEl.id = 'app-toast';
        _toastEl.className = 'app-toast';
        document.body.appendChild(_toastEl);
    }
    _toastEl.textContent = message;
    _toastEl.classList.add('visible');
    if (_toastTimer) clearTimeout(_toastTimer);
    _toastTimer = setTimeout(() => _toastEl.classList.remove('visible'), 2600);
}

function updateScoreUI() {
    scoreEl.innerText = globalScore + " pts";
    scoreEl.classList.remove('score-pop');
    void scoreEl.offsetWidth;
    scoreEl.classList.add('score-pop');
    updateHeaderTier();
}

// Map Rendering
function renderMap() {
    levelsContainer.innerHTML = '';
    const state = getFilterState();
    const selectedTema = getTemaFilter();
    let filteredData = appData.filter(mod => state[mod.id] !== false);
    
    // Apply theme filter
    const activeMods = getModsForTema(selectedTema);
    if (activeMods) {
        filteredData = filteredData.filter(mod => activeMods.includes(mod.id));
    }
    
    // Apply sorting
    const sortMode = getSortMode();
    if (sortMode === 'alfabetica') {
        filteredData.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortMode === 'reversa') {
        filteredData.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortMode === 'completas_topo' || sortMode === 'completas_fim') {
        const progressMap = {};
        filteredData.forEach(mod => {
            progressMap[mod.id] = typeof calculateModuleProgress === 'function'
                ? Math.round(calculateModuleProgress(mod.id, mod.sections.length)) : 0;
        });
        const completeFirst = sortMode === 'completas_topo';
        filteredData.sort((a, b) => {
            const pA = progressMap[a.id];
            const pB = progressMap[b.id];
            const aComplete = pA === 100;
            const bComplete = pB === 100;
            if (aComplete !== bComplete) {
                return completeFirst ? (aComplete ? -1 : 1) : (aComplete ? 1 : -1);
            }
            return appData.indexOf(a) - appData.indexOf(b);
        });
    }
    // 'aulas' = no sort needed (keep appData order)
    
    if (filteredData.length === 0) {
        levelsContainer.innerHTML = '<p style="text-align:center;padding:4rem 1rem;color:var(--text-light);font-family:\'Space Grotesk\',sans-serif;">Nenhum módulo encontrado. Ajusta os filtros ou seleciona módulos na barra lateral.</p>';
        return;
    }
    
    filteredData.forEach((mod, index) => {
        const card = document.createElement('div');
        const progress = typeof calculateModuleProgress === 'function' ? calculateModuleProgress(mod.id, mod.sections.length) : 0;
        const progressFormatted = Math.round(progress);
        const checkmark = progressFormatted === 100 ? `<span class="level-checkmark">✓</span>` : ``;
        const completeClass = progressFormatted === 100 ? ' level-card-complete' : '';
        const bossBadge = localStorage.getItem(`passed_v4_${mod.id}_boss`) === 'true'
            ? `<span class="level-boss-badge" title="Desafio final concluído">🏆</span>` : '';

        const elapsed = typeof getModuleTimerElapsed === 'function' ? getModuleTimerElapsed(mod.id) : 0;
        const aulaNum = mod.id.replace('m', '');

        card.className = `level-card glass-panel${completeClass}`;
        card.style.animationDelay = `${index * 0.04}s`;
        card.innerHTML = `
            <div class="level-card-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <span class="level-study-time">⏱ ${formatElapsed(elapsed)}</span>
                <span class="level-status" style="margin-bottom: 0; border-bottom: none; padding-bottom: 0; display: inline;">Progresso: ${progressFormatted}% ${checkmark}${bossBadge}</span>
            </div>
            <h3>${mod.title}</h3>
            <p>${mod.sections.length} Tópicos</p>
            <div class="level-progress-bar" style="--progress: ${progressFormatted}%"></div>
            <button class="btn-reset-module" data-mod-id="${mod.id}" title="Reiniciar este módulo">Reiniciar Módulo</button>
            <span class="level-aula-badge">Aula ${aulaNum}</span>
        `;
        card.onclick = (e) => {
            if (e.target.classList.contains('btn-reset-module')) return;
            startModule(mod.id);
        };
        card.querySelector('.btn-reset-module').onclick = (e) => {
            e.stopPropagation();
            resetModule(mod.id, mod.sections.length, mod.title);
        };
        levelsContainer.appendChild(card);
    });
    renderDashboard();
}

function resetModule(modId, numSections, modTitle) {
    if (!confirm(`Tens a certeza que queres reiniciar o progresso do módulo "${modTitle}"?`)) return;
    // Clear all section quiz keys for this module
    for (let i = 0; i < numSections; i++) {
        localStorage.removeItem(`passed_v4_${modId}_s${i}`);
    }
    // Also clear boss fight key if it exists
    localStorage.removeItem(`passed_v4_${modId}_boss`);
    // Reset module timer
    if (typeof pauseModuleTimer === 'function') pauseModuleTimer(modId);
    localStorage.removeItem('studyTimer_' + modId);
    if (studyTimers[modId]) {
        if (studyTimers[modId].intervalId) clearInterval(studyTimers[modId].intervalId);
        delete studyTimers[modId];
    }
    const stats = loadDashboardStats();
    if (stats[modId]) {
        delete stats[modId];
        saveDashboardStats(stats);
    }
    renderMap();
}

// Module Filter State
function getFilterState() {
    try {
        const saved = localStorage.getItem('hct_module_filter');
        if (saved) return JSON.parse(saved);
    } catch(e) {}
    const state = {};
    appData.forEach(mod => { state[mod.id] = true; });
    return state;
}

function saveFilterState(state) {
    localStorage.setItem('hct_module_filter', JSON.stringify(state));
}

function getTemaFilter() {
    return localStorage.getItem('hct_tema_filter') || 'todos';
}
function saveTemaFilter(tema) {
    localStorage.setItem('hct_tema_filter', tema);
}
function getSortMode() {
    return localStorage.getItem('hct_sort_mode') || 'aulas';
}
function saveSortMode(mode) {
    localStorage.setItem('hct_sort_mode', mode);
}

function getModsForTema(tema) {
    const opt = TEMA_OPTIONS.find(o => o.id === tema);
    if (!opt || tema === 'todos') return null;
    if (opt.mods) return opt.mods;
    // If no explicit mods, use the MODULE_TEMAS lookup
    return Object.keys(MODULE_TEMAS).filter(k => MODULE_TEMAS[k] === tema);
}

function renderFilterSidebar() {
    const list = document.getElementById('filter-list');
    if (!list) return;
    
    // Setup search filter
    const searchInput = document.getElementById('filter-search');
    if (searchInput) {
        searchInput.oninput = () => {
            const q = searchInput.value.toLowerCase();
            document.querySelectorAll('.filter-item').forEach(item => {
                const label = item.querySelector('label').innerText.toLowerCase();
                item.style.display = label.includes(q) ? 'flex' : 'none';
            });
        };
    }
    
    // Get current filter/sort state
    const state = getFilterState();
    const selectedTema = getTemaFilter();
    const selectedSort = getSortMode();
    const activeMods = getModsForTema(selectedTema);
    
    // Update button labels
    const temaLabel = TEMA_OPTIONS.find(o => o.id === selectedTema);
    const sortLabel = SORT_OPTIONS.find(o => o.id === selectedSort);
    const temaBtn = document.getElementById('btn-filter-tema');
    const sortBtn = document.getElementById('btn-filter-sort');
    if (temaBtn) temaBtn.innerHTML = `FILTRAR: ${temaLabel ? temaLabel.label : 'Todos'}`;
    if (sortBtn) sortBtn.innerHTML = `ORDENAR: ${sortLabel ? sortLabel.label : 'Aulas'}`;
    
    // Render checkbox list
    list.innerHTML = '';
    appData.forEach(mod => {
        const checked = state[mod.id] !== false;
        const muted = activeMods && !activeMods.includes(mod.id);
        const item = document.createElement('div');
        item.className = `filter-item${muted ? ' muted' : ''}`;
        item.innerHTML = `
            <input type="checkbox" id="chk-${mod.id}" ${checked ? 'checked' : ''} ${muted ? 'disabled' : ''}>
            <label for="chk-${mod.id}">${mod.title}</label>
        `;
        const checkbox = item.querySelector('input');
        if (!muted) {
            checkbox.addEventListener('change', () => {
                state[mod.id] = checkbox.checked;
                saveFilterState(state);
                renderMap();
            });
        }
        list.appendChild(item);
    });
    
    // Setup TODOS/LIMPAR
    const btnAll = document.getElementById('btn-filter-all');
    const btnNone = document.getElementById('btn-filter-none');
    if (btnAll) btnAll.onclick = () => {
        appData.forEach(mod => { state[mod.id] = true; });
        saveFilterState(state);
        renderFilterSidebar();
        renderMap();
    };
    if (btnNone) btnNone.onclick = () => {
        appData.forEach(mod => { state[mod.id] = false; });
        saveFilterState(state);
        renderFilterSidebar();
        renderMap();
    };
    
    // Setup popover toggle
    setupPopover();
}

// Popover logic (shared state so the document listener binds only once)
let activePopover = null;
let _popoverDocBound = false;

function setupPopover() {
    const temaBtn = document.getElementById('btn-filter-tema');
    const sortBtn = document.getElementById('btn-filter-sort');
    const popover = document.getElementById('filter-popover');

    const closePopover = () => {
        if (popover) { popover.classList.add('hidden'); popover.innerHTML = ''; }
        activePopover = null;
    };
    
    const openPopover = (type) => {
        if (!popover) return;
        if (activePopover === type) { closePopover(); return; }
        activePopover = type;
        
        const options = type === 'tema' ? TEMA_OPTIONS : SORT_OPTIONS;
        const current = type === 'tema' ? getTemaFilter() : getSortMode();

        popover.innerHTML = `
            <div class="popover-header">${type === 'tema' ? 'Filtrar por Tema' : 'Ordenar por'}</div>
            ${options.map(opt => `
                <div class="filter-popover-item${opt.id === current ? ' active' : ''}" data-value="${opt.id}">
                    ${opt.id === current ? '●' : '○'} ${opt.label}
                </div>
            `).join('')}
        `;
        
        popover.querySelectorAll('.filter-popover-item').forEach(el => {
            el.onclick = () => {
                const val = el.getAttribute('data-value');
                if (type === 'tema') {
                    saveTemaFilter(val);
                } else {
                    saveSortMode(val);
                }
                closePopover();
                renderFilterSidebar();
                renderMap();
            };
        });
        
        popover.classList.remove('hidden');
        popover.style.animation = 'none';
        void popover.offsetWidth;
        popover.style.animation = 'popoverFadeIn 0.2s ease-out forwards';
    };
    
    if (temaBtn) temaBtn.onclick = () => openPopover('tema');
    if (sortBtn) sortBtn.onclick = () => openPopover('sort');
    
    // Close popover on outside click (bind once — setupPopover re-runs on every filter change)
    if (!_popoverDocBound) {
        _popoverDocBound = true;
        document.addEventListener('click', (e) => {
            const pop = document.getElementById('filter-popover');
            if (!pop || pop.classList.contains('hidden')) return;
            if (!e.target.closest('#filter-popover') && !e.target.closest('#btn-filter-tema') && !e.target.closest('#btn-filter-sort')) {
                pop.classList.add('hidden');
                pop.innerHTML = '';
                activePopover = null;
            }
        });
    }
}

function switchView(viewId) {
    const currentActive = document.querySelector('.view.active');
    const nextView = document.getElementById(viewId);
    if (!nextView || nextView.classList.contains('active')) return;
    showHeader();

    let done = false;
    function showNext() {
        if (done) return;
        done = true;
        document.querySelectorAll('.view').forEach(v => {
            v.classList.remove('active');
            v.style.animation = '';
        });
        nextView.classList.add('active');
        window.scrollTo(0, 0);
    }

    if (currentActive) {
        currentActive.style.animation = 'fadeOutView 0.2s ease-out forwards';
        const handler = () => {
            currentActive.removeEventListener('animationend', handler);
            showNext();
        };
        currentActive.addEventListener('animationend', handler);
        // Fallback: if animationend never fires (reduced motion, hidden tab), don't freeze
        setTimeout(handler, 250);
    } else {
        showNext();
    }
}

var _studyScrollHandler = null;
var _studyLastScrollY = 0;

function showHeader() {
    var header = document.querySelector('.glass-header');
    if (header) header.classList.remove('header-hidden');
}

function setupStudyScroll() {
    if (_studyScrollHandler) {
        sectionContent.removeEventListener('scroll', _studyScrollHandler);
    }
    showHeader();
    _studyLastScrollY = 0;
    _studyScrollHandler = function () {
        var header = document.querySelector('.glass-header');
        if (!header) return;
        if (sectionContent.scrollTop > _studyLastScrollY && sectionContent.scrollTop > 50) {
            header.classList.add('header-hidden');
        } else {
            header.classList.remove('header-hidden');
        }
        _studyLastScrollY = sectionContent.scrollTop;
    };
    sectionContent.addEventListener('scroll', _studyScrollHandler);
}

// Start Module
function startModule(modId) {
    if (currentModule && currentModule.id !== modId && typeof pauseModuleTimer === 'function') {
        pauseModuleTimer(currentModule.id);
    }
    currentModule = appData.find(m => m.id === modId);
    currentSectionIdx = 0;
    
    articleModuleTitle.innerText = currentModule.title;
    renderSection();
    switchView('study-view');
    if (typeof startModuleTimer === 'function') startModuleTimer(modId);
    if (typeof updateTimerUI === 'function') updateTimerUI(modId);
    setupStudyScroll();
}

function renderSection() {
    const section = currentModule.sections[currentSectionIdx];
    
    // Progress Bar
    const progress = ((currentSectionIdx + 1) / currentModule.sections.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    // Fade out content
    sectionContent.style.opacity = '0';
    sectionContent.style.transform = 'translateY(8px)';
    activeImage.style.opacity = '0';
    imageCaption.style.opacity = '0';
    
    // Build and inject Text content after a brief delay
    setTimeout(() => {
        // Section text is already HTML (not Markdown) — inject as-is
        let htmlContent = `<h2>${section.title}</h2>`;
        htmlContent += section.text;
        sectionContent.innerHTML = htmlContent;
        sectionContent.scrollTop = 0;
        
        // Setup Sticky Image Column defaults
        if (section.images && section.images.length > 0) {
            if (imageColumn) imageColumn.classList.remove('no-images');
            delete activeImage.dataset.failed;
            activeImage.src = section.images[0];
            imageCaption.innerText = "Ilustração do Tópico";
            activeImage.style.opacity = '1';
        } else {
            // No images: hide the column entirely instead of loading an empty src
            if (imageColumn) imageColumn.classList.add('no-images');
            activeImage.removeAttribute('src');
            imageCaption.innerText = "";
        }
        
        // Fade in
        requestAnimationFrame(() => {
            sectionContent.style.opacity = '1';
            sectionContent.style.transform = 'translateY(0)';
            imageCaption.style.opacity = '1';
        });
        
        setupImageRefs();
    }, 150);

    activeImage.onerror = () => {
        if (activeImage.dataset.failed === 'true') return; // guard against error loops
        activeImage.dataset.failed = 'true';
        activeImage.removeAttribute('src');
        imageCaption.innerText = "Imagem não disponível";
        activeImage.style.opacity = '0.5';
    };
    
    // Update navigation button states
    btnPrevSection.disabled = (currentSectionIdx === 0);
    
    if (currentSectionIdx === currentModule.sections.length - 1) {
        btnNextSection.innerText = "DESAFIO FINAL";
    } else {
        btnNextSection.innerText = "PRÓXIMO";
    }
    
    // Update timer and progress display
    if (typeof updateTimerUI === 'function') updateTimerUI(currentModule.id);

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupImageRefs() {
    const refs = sectionContent.querySelectorAll('.img-ref');
    refs.forEach(ref => {
        const updateViewer = () => {
            const imgSrc = ref.getAttribute('data-img');
            const caption = ref.getAttribute('data-caption');
            
            refs.forEach(r => r.classList.remove('active-ref'));
            ref.classList.add('active-ref');
            
            activeImage.style.opacity = '0.3';
            setTimeout(() => {
                delete activeImage.dataset.failed;
                activeImage.src = imgSrc;
                imageCaption.innerText = caption || "Ilustração";
                activeImage.style.opacity = '1';
            }, 150);
        };
        
        ref.addEventListener('mouseenter', updateViewer);
        ref.addEventListener('click', updateViewer);
        ref.addEventListener('touchstart', updateViewer, { passive: true });
    });
}

// Navigation
btnPrevSection.onclick = () => {
    if (currentSectionIdx > 0) {
        currentSectionIdx--;
        renderSection();
    }
};

btnNextSection.onclick = () => {
    const section = currentModule.sections[currentSectionIdx];
    
    const passedKey = `passed_v4_${currentModule.id}_s${currentSectionIdx}`;
    let passedIndexes = [];
    try {
        passedIndexes = JSON.parse(localStorage.getItem(passedKey)) || [];
    } catch (e) {
        passedIndexes = [];
    }
    
    if (section.quizzes && section.quizzes.length > 0) {
        activeQuizQueue = [];
        section.quizzes.forEach((q, idx) => {
            if (!passedIndexes.includes(idx)) {
                activeQuizQueue.push({ quiz: shuffleQuizOptions(q), globalIdx: idx });
            }
        });
        
        if (activeQuizQueue.length > 0) {
            currentQuizIdxInQueue = 0;
            pendingSectionAdvance = true;
            runQuizQueue();
            return;
        }
    }
    
    advanceSection();
};

function advanceSection() {
    if (currentSectionIdx < currentModule.sections.length - 1) {
        currentSectionIdx++;
        renderSection();
    } else {
        startBossFight();
    }
}

btnSkipQuizzes.onclick = () => {
    advanceSection();
};

btnBackMap.onclick = () => {
    if (currentModule && typeof pauseModuleTimer === 'function') {
        pauseModuleTimer(currentModule.id);
    }
    switchView('map-view');
    renderMap();
};

// Shuffle quiz options so the answer position is random
function shuffleQuizOptions(quiz) {
    const correctOpt = quiz.options[quiz.answer];
    const shuffled = [...quiz.options];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const newAnswer = shuffled.indexOf(correctOpt);
    return { ...quiz, options: shuffled, answer: newAnswer };
}

// Easy Quiz Modal Queue
function runQuizQueue() {
    if (currentQuizIdxInQueue < activeQuizQueue.length) {
        const item = activeQuizQueue[currentQuizIdxInQueue];
        
        quizQCurrent.innerText = currentQuizIdxInQueue + 1;
        quizQTotal.innerText = activeQuizQueue.length;
        
        quizQuestion.style.opacity = '0';
        quizQuestion.style.transform = 'translateY(6px)';
        quizOptions.style.opacity = '0';
        quizFeedback.classList.add('hidden');
        btnQuizRetry.classList.add('hidden');
        btnQuizNext.classList.add('hidden');
        attemptsThisQuestion = 0;
        
        setTimeout(() => {
            quizQuestion.innerText = item.quiz.q;
            quizOptions.innerHTML = '';
            
            item.quiz.options.forEach((opt, idx) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.innerText = opt;
                btn.onclick = () => handleQuizAnswer(btn, idx, item.quiz, item.globalIdx);
                quizOptions.appendChild(btn);
            });
            
            requestAnimationFrame(() => {
                quizQuestion.style.opacity = '1';
                quizQuestion.style.transform = 'translateY(0)';
                quizOptions.style.opacity = '1';
            });
        }, 150);
        
        quizModal.classList.remove('hidden');
    } else {
        quizModal.classList.add('hidden');
        if (pendingSectionAdvance) {
            pendingSectionAdvance = false;
            advanceSection();
        }
    }
}

function handleQuizAnswer(btn, selectedIdx, quiz, globalIdx) {
    const allBtns = quizOptions.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.style.pointerEvents = 'none');
    
    if (selectedIdx === quiz.answer) {
        btn.classList.add('correct');
        quizFeedback.innerHTML = `<strong>Parabéns, acertaste!</strong><br><br>${quiz.explanation || 'Excelente trabalho!'}`;
        quizFeedback.className = 'feedback correct-text';
        quizFeedback.classList.remove('hidden');
        
        let points = attemptsThisQuestion === 0 ? 10 : 0;
        if (points > 0) updateScore(points);
        // Only first-try corrects count toward precision stats (wrong clicks already recorded on failure)
        if (attemptsThisQuestion === 0) recordQuizAnswer(currentModule.id, true, false);
        
        // Save state so it doesn't show again
        const passedKey = `passed_v4_${currentModule.id}_s${currentSectionIdx}`;
        let passed = [];
        try {
            passed = JSON.parse(localStorage.getItem(passedKey)) || [];
        } catch (e) {
            passed = [];
        }
        passed.push(globalIdx);
        localStorage.setItem(passedKey, JSON.stringify(passed));
        
        btnQuizNext.classList.remove('hidden');
    } else {
        attemptsThisQuestion++;
        recordQuizAnswer(currentModule.id, false, false);
        btn.classList.add('wrong');
        quizFeedback.innerHTML = `Incorreto. <br><em>Dica: ${quiz.hint}</em>`;
        quizFeedback.className = 'feedback wrong-text';
        quizFeedback.classList.remove('hidden');
        
        // Show Retry button instead of auto-timeout
        btnQuizRetry.classList.remove('hidden');
    }
}

btnQuizRetry.onclick = () => {
    btnQuizRetry.classList.add('hidden');
    quizFeedback.classList.add('hidden');
    
    const allBtns = quizOptions.querySelectorAll('.option-btn');
    allBtns.forEach(btn => {
        btn.classList.remove('wrong');
        btn.style.pointerEvents = 'auto';
    });
};

btnQuizNext.onclick = () => {
    currentQuizIdxInQueue++;
    runQuizQueue();
};

btnCloseQuiz.onclick = () => {
    quizModal.classList.add('hidden');
    pendingSectionAdvance = false;
};

// Boss Fight
function startBossFight() {
    const fightData = Array.isArray(currentModule.bossFight) ? currentModule.bossFight : [];
    if (fightData.length === 0) {
        // Module has no boss fight defined — mark as done and return to map
        localStorage.setItem(`passed_v4_${currentModule.id}_boss`, 'true');
        switchView('map-view');
        renderMap();
        return;
    }
    switchView('boss-view');
    bossQuestions = fightData.map(shuffleQuizOptions);
    currentBossIdx = 0;
    document.getElementById('boss-module-title').innerText = currentModule.title;
    
    bossQuestionContainer.classList.remove('hidden');
    bossResultContainer.classList.add('hidden');
    progressBar.style.width = `100%`;
    
    renderBossQuestion();
}

function renderBossQuestion() {
    const q = bossQuestions[currentBossIdx];
    bossQNum.innerText = currentBossIdx + 1;
    bossQTotal.innerText = bossQuestions.length;
    
    bossQText.style.opacity = '0';
    bossQText.style.transform = 'translateY(6px)';
    bossOptions.style.opacity = '0';
    bossFeedback.classList.add('hidden');
    btnBossRetry.classList.add('hidden');
    btnBossNext.classList.add('hidden');
    attemptsThisQuestion = 0;
    
    setTimeout(() => {
        bossQText.innerText = q.q;
        bossOptions.innerHTML = '';
        
        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            btn.onclick = () => handleBossAnswer(btn, idx, q);
            bossOptions.appendChild(btn);
        });
        
        requestAnimationFrame(() => {
            bossQText.style.opacity = '1';
            bossQText.style.transform = 'translateY(0)';
            bossOptions.style.opacity = '1';
        });
    }, 150);
}

function handleBossAnswer(btn, selectedIdx, question) {
    const allBtns = bossOptions.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.style.pointerEvents = 'none');
    
    if (selectedIdx === question.answer) {
        btn.classList.add('correct');
        bossFeedback.innerText = "Correto!";
        bossFeedback.className = 'feedback correct-text';
        bossFeedback.classList.remove('hidden');
        
        let points = attemptsThisQuestion === 0 ? 50 : 0;
        if (points > 0) updateScore(points);
        // Only first-try corrects count toward precision stats (wrong clicks already recorded on failure)
        if (attemptsThisQuestion === 0) recordQuizAnswer(currentModule.id, true, true);
        
        btnBossNext.classList.remove('hidden');
    } else {
        attemptsThisQuestion++;
        recordQuizAnswer(currentModule.id, false, true);
        btn.classList.add('wrong');
        bossFeedback.innerHTML = `Incorreto. <br><em>Dica: ${question.hint}</em>`;
        bossFeedback.className = 'feedback wrong-text';
        bossFeedback.classList.remove('hidden');
        
        // Show Retry button instead of auto-timeout
        btnBossRetry.classList.remove('hidden');
    }
}

btnBossRetry.onclick = () => {
    btnBossRetry.classList.add('hidden');
    bossFeedback.classList.add('hidden');
    
    const allBtns = bossOptions.querySelectorAll('.option-btn');
    allBtns.forEach(btn => {
        btn.classList.remove('wrong');
        btn.style.pointerEvents = 'auto';
    });
};

btnBossNext.onclick = () => {
    currentBossIdx++;
    if (currentBossIdx < bossQuestions.length) {
        renderBossQuestion();
    } else {
        finishBossFight();
    }
};

function finishBossFight() {
    // Persist boss completion (drives the 🏆 badge on map card + dashboard)
    localStorage.setItem(`passed_v4_${currentModule.id}_boss`, 'true');
    bossQuestionContainer.classList.add('hidden');
    bossResultContainer.classList.remove('hidden');
}

btnBossFinish.onclick = () => {
    if (currentModule && typeof pauseModuleTimer === 'function') {
        pauseModuleTimer(currentModule.id);
    }
    switchView('map-view');
    renderMap();
};

// --- NOVIDADES V2: INTEGRAÇÕES ---

// 1. Dark Mode
const btnThemeToggle = document.getElementById('btn-theme-toggle');
btnThemeToggle.onclick = () => {
    document.body.classList.add('theme-transition');
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    btnThemeToggle.innerText = isDark ? 'CLARO' : 'ESCURO';
    localStorage.setItem('hct_darkmode', isDark);
    // Remove the transition class after the animation — leaving it on would
    // force `transition: all !important` on every element forever
    setTimeout(() => document.body.classList.remove('theme-transition'), 350);
};
if (localStorage.getItem('hct_darkmode') === 'true') {
    document.body.classList.add('dark-theme');
    btnThemeToggle.innerText = 'CLARO';
}

// 2. Study Timer Pause/Resume
const btnStudyTimerPause = document.getElementById('btn-study-timer-pause');
if (btnStudyTimerPause) {
    btnStudyTimerPause.onclick = () => {
        if (!currentModule) return;
        if (studyTimers[currentModule.id] && studyTimers[currentModule.id].isRunning) {
            pauseModuleTimer(currentModule.id);
        } else {
            startModuleTimer(currentModule.id);
        }
    };
}

// 3. Search
const btnSearchToggle = document.getElementById('btn-search-toggle');
const searchModal = document.getElementById('search-modal');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

btnSearchToggle.onclick = () => {
    searchModal.classList.toggle('active');
    if (searchModal.classList.contains('active')) {
        searchInput.focus();
    }
};
searchModal.onclick = (e) => {
    if (e.target === searchModal) searchModal.classList.remove('active');
};
searchInput.oninput = (e) => {
    const q = e.target.value;
    searchResults.innerHTML = '';
    if (q.length < 2) return;
    
    if (typeof searchModules === 'function') {
        const res = searchModules(q);
        res.forEach((item, index) => {
            const mod = appData.find(m => m.id === item.moduleId);
            if (!mod) return;
            const div = document.createElement('div');
            div.className = 'search-result-item';
            div.style.padding = '15px';
            div.style.borderBottom = '1px solid var(--glass-border)';
            div.style.cursor = 'pointer';
            div.style.animationDelay = `${index * 0.04}s`;
            const titleEl = document.createElement('strong');
            titleEl.textContent = mod.title;
            const snippetEl = document.createElement('small');
            snippetEl.textContent = item.matchSnippet;
            div.appendChild(titleEl);
            div.appendChild(document.createElement('br'));
            div.appendChild(snippetEl);
            div.onclick = () => {
                searchModal.classList.remove('active');
                startModule(mod.id);
                currentSectionIdx = item.sectionIdx;
                renderSection();
            };
            searchResults.appendChild(div);
        });
    }
};

// 4. Flashcards
const btnFlashcards = document.getElementById('btn-flashcards');
const flashcardModuleSelect = document.getElementById('flashcard-module-select');
const btnStartFlashcards = document.getElementById('btn-start-flashcards');
const flashcardDeck = document.getElementById('flashcard-deck');
const activeFlashcard = document.getElementById('active-flashcard');
const flashcardFront = document.getElementById('flashcard-front-text');
const flashcardBack = document.getElementById('flashcard-back-text');

let currentFlashcards = [];
let currentFlashcardIdx = 0;

btnFlashcards.onclick = () => {
    if (currentModule && typeof pauseModuleTimer === 'function') {
        pauseModuleTimer(currentModule.id);
    }
    switchView('flashcards-view');
    // Preencher dropdown se estiver vazio
    if (flashcardModuleSelect.options.length <= 1) {
        appData.forEach(mod => {
            const opt = document.createElement('option');
            opt.value = mod.id;
            opt.innerText = mod.title;
            flashcardModuleSelect.appendChild(opt);
        });
    }
    flashcardDeck.classList.add('hidden');
};

btnStartFlashcards.onclick = () => {
    const modId = flashcardModuleSelect.value;
    if (typeof generateFlashcards === 'function') {
        currentFlashcards = generateFlashcards(modId);
        // Shuffle
        for (let i = currentFlashcards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [currentFlashcards[i], currentFlashcards[j]] = [currentFlashcards[j], currentFlashcards[i]];
        }
        currentFlashcardIdx = 0;
        
        if (currentFlashcards.length > 0) {
            flashcardDeck.classList.remove('hidden');
            renderFlashcard();
        } else {
            showToast("Não há flashcards suficientes neste módulo.");
        }
    }
};

function renderFlashcard() {
    activeFlashcard.classList.remove('flipped');
    activeFlashcard.style.opacity = '0';
    const fc = currentFlashcards[currentFlashcardIdx];
    
    setTimeout(() => {
        flashcardFront.innerText = fc.front;
        flashcardBack.innerText = fc.back;
        requestAnimationFrame(() => {
            activeFlashcard.style.opacity = '1';
        });
    }, 200);
}

document.getElementById('btn-flip-flashcard').onclick = () => {
    activeFlashcard.classList.toggle('flipped');
};

document.getElementById('btn-prev-flashcard').onclick = () => {
    if (currentFlashcardIdx > 0) {
        currentFlashcardIdx--;
        renderFlashcard();
    }
};

document.getElementById('btn-next-flashcard').onclick = () => {
    if (currentFlashcardIdx < currentFlashcards.length - 1) {
        currentFlashcardIdx++;
        renderFlashcard();
    } else {
        showToast("Chegaste ao fim do baralho!");
    }
};

// ── DASHBOARD STATS TRACKING ─────────────────

const DASHBOARD_STATS_KEY = 'hct_stats';

function loadDashboardStats() {
    try {
        return JSON.parse(localStorage.getItem(DASHBOARD_STATS_KEY)) || {};
    } catch (e) { return {}; }
}

function saveDashboardStats(stats) {
    localStorage.setItem(DASHBOARD_STATS_KEY, JSON.stringify(stats));
}

function ensureModuleStats(stats, modId) {
    if (!stats[modId]) {
        stats[modId] = { quizCorrectFirstTry: 0, quizWrongClicks: 0, bossCorrectFirstTry: 0, bossWrongClicks: 0 };
    }
}

function recordQuizAnswer(modId, isCorrect, isBoss) {
    const stats = loadDashboardStats();
    ensureModuleStats(stats, modId);
    if (isCorrect) {
        if (isBoss) stats[modId].bossCorrectFirstTry++;
        else stats[modId].quizCorrectFirstTry++;
    } else {
        if (isBoss) stats[modId].bossWrongClicks++;
        else stats[modId].quizWrongClicks++;
    }
    saveDashboardStats(stats);
}

// ── TIER SYSTEM ──────────────────────────────

const TIERS = [
    { name: 'Bronze', emoji: '🥉', min: 0, max: 749 },
    { name: 'Prata', emoji: '🥈', min: 750, max: 2499 },
    { name: 'Ouro', emoji: '🥇', min: 2500, max: 6999 },
    { name: 'Platina', emoji: '💎', min: 7000, max: 12999 },
    { name: 'Mestre', emoji: '👑', min: 13000, max: Infinity }
];

function getTierForScore(score) {
    return TIERS.find(t => score >= t.min && score <= t.max) || TIERS[0];
}

function getTierProgress(score) {
    var tier = getTierForScore(score);
    var tierRange = tier.max - tier.min;
    if (tierRange === 0 || !isFinite(tierRange)) return 100;
    return ((score - tier.min) / tierRange) * 100;
}

function updateHeaderTier() {
    var tier = getTierForScore(globalScore);
    var progress = getTierProgress(globalScore);
    var tierText = document.getElementById('tier-text');
    var fill = document.getElementById('tier-progress-fill');
    if (tierText) tierText.textContent = tier.emoji + ' ' + tier.name;
    if (fill) fill.style.width = progress + '%';
}

// ── DASHBOARD HELPERS ────────────────────────

function getTotalTime() {
    var total = 0;
    appData.forEach(function (mod) {
        total += typeof getModuleTimerElapsed === 'function' ? getModuleTimerElapsed(mod.id) : 0;
    });
    return total;
}

function getGlobalProgress() {
    var mods = appData;
    if (mods.length === 0) return 0;
    var totalPct = 0;
    mods.forEach(function (mod) {
        totalPct += typeof calculateModuleProgress === 'function' ? calculateModuleProgress(mod.id, mod.sections.length) : 0;
    });
    return Math.round(totalPct / mods.length);
}

function getModuleAnswered(stats, modId) {
    if (!stats[modId]) return { correct: 0, wrong: 0, quizCorrect: 0, quizWrong: 0, bossCorrect: 0, bossWrong: 0 };
    var s = stats[modId];
    return {
        correct: (s.quizCorrectFirstTry || 0) + (s.bossCorrectFirstTry || 0),
        wrong: (s.quizWrongClicks || 0) + (s.bossWrongClicks || 0),
        quizCorrect: s.quizCorrectFirstTry || 0,
        quizWrong: s.quizWrongClicks || 0,
        bossCorrect: s.bossCorrectFirstTry || 0,
        bossWrong: s.bossWrongClicks || 0
    };
}

function getGlobalPrecision(stats) {
    var totalCorrect = 0;
    var totalWrong = 0;
    appData.forEach(function (mod) {
        var a = getModuleAnswered(stats, mod.id);
        totalCorrect += a.correct;
        totalWrong += a.wrong;
    });
    var total = totalCorrect + totalWrong;
    return total === 0 ? 0 : Math.round((totalCorrect / total) * 100);
}

// ── DASHBOARD SORT ───────────────────────────

var DASHBOARD_SORT_OPTIONS = [
    { id: 'aulas', label: 'Ordem das Aulas' },
    { id: 'alfabetica', label: 'A-Z' },
    { id: 'reversa', label: 'Z-A' },
    { id: 'completas_topo', label: 'Completas ao Topo' },
    { id: 'completas_fim', label: 'Completas ao Fim' }
];

function getDashboardSortMode() {
    return localStorage.getItem('hct_dashboard_sort') || 'aulas';
}

function saveDashboardSortMode(mode) {
    localStorage.setItem('hct_dashboard_sort', mode);
}

function getSortedDashboardModules(sortMode) {
    var mods = appData.slice();
    if (sortMode === 'alfabetica') {
        mods.sort(function (a, b) { return a.title.localeCompare(b.title); });
    } else if (sortMode === 'reversa') {
        mods.sort(function (a, b) { return b.title.localeCompare(a.title); });
    } else if (sortMode === 'completas_topo' || sortMode === 'completas_fim') {
        var completeFirst = sortMode === 'completas_topo';
        mods.sort(function (a, b) {
            var pA = typeof calculateModuleProgress === 'function' ? Math.round(calculateModuleProgress(a.id, a.sections.length)) : 0;
            var pB = typeof calculateModuleProgress === 'function' ? Math.round(calculateModuleProgress(b.id, b.sections.length)) : 0;
            var aComplete = pA === 100;
            var bComplete = pB === 100;
            if (aComplete !== bComplete) {
                return completeFirst ? (aComplete ? -1 : 1) : (aComplete ? 1 : -1);
            }
            return appData.indexOf(a) - appData.indexOf(b);
        });
    }
    return mods;
}

function updateDashboardSortLabel(mode) {
    var opt = DASHBOARD_SORT_OPTIONS.find(function (o) { return o.id === mode; });
    var btn = document.getElementById('btn-dashboard-sort');
    if (btn) btn.textContent = 'ORDENAR: ' + (opt ? opt.label : 'Aulas') + ' ▾';
}

function setupDashboardSort() {
    var btn = document.getElementById('btn-dashboard-sort');
    var popover = document.getElementById('dashboard-sort-popover');
    if (!btn || !popover) return;

    btn.onclick = function () {
        if (popover.classList.contains('hidden')) {
            var current = getDashboardSortMode();
            popover.innerHTML = DASHBOARD_SORT_OPTIONS.map(function (opt) {
                return '<div class="filter-popover-item' + (opt.id === current ? ' active' : '') + '" data-value="' + opt.id + '">' +
                    (opt.id === current ? '●' : '○') + ' ' + opt.label + '</div>';
            }).join('');
            popover.querySelectorAll('.filter-popover-item').forEach(function (el) {
                el.onclick = function () {
                    var val = el.getAttribute('data-value');
                    saveDashboardSortMode(val);
                    updateDashboardSortLabel(val);
                    popover.classList.add('hidden');
                    renderDashboard();
                };
            });
            popover.classList.remove('hidden');
            popover.style.animation = 'none';
            void popover.offsetWidth;
            popover.style.animation = 'popoverFadeIn 0.2s ease-out forwards';
        } else {
            popover.classList.add('hidden');
        }
    };

    document.addEventListener('click', function (e) {
        if (!popover || popover.classList.contains('hidden')) return;
        if (!e.target.closest('#dashboard-sort-popover') && !e.target.closest('#btn-dashboard-sort')) {
            popover.classList.add('hidden');
        }
    });
}

// ── DASHBOARD RENDER ─────────────────────────

function renderDashboard() {
    var section = document.getElementById('dashboard-section');
    if (!section) return;

    var stats = loadDashboardStats();
    var wasCollapsed = localStorage.getItem('hct_dashboard_collapsed') === 'true';
    var viewMode = localStorage.getItem('hct_dashboard_view') || 'cards';
    var sortMode = getDashboardSortMode();

    var body = document.getElementById('dashboard-body');
    if (body) {
        if (wasCollapsed) body.classList.add('collapsed');
        else body.classList.remove('collapsed');
    }
    var collapseBtn = document.getElementById('btn-dashboard-collapse');
    if (collapseBtn) collapseBtn.textContent = wasCollapsed ? '▼' : '▲';

    renderDashboardOverview(stats);
    renderDashboardDisciplines(stats);

    var btnCards = document.getElementById('btn-toggle-cards');
    var btnGraphs = document.getElementById('btn-toggle-graphs');
    if (btnCards) { btnCards.classList.toggle('active', viewMode === 'cards'); }
    if (btnGraphs) { btnGraphs.classList.toggle('active', viewMode === 'graphs'); }

    updateDashboardSortLabel(sortMode);

    if (viewMode === 'cards') {
        renderDashboardCards(stats, sortMode);
    } else {
        renderDashboardGraphs(stats, sortMode);
    }
}

function renderDashboardOverview(stats) {
    var container = document.getElementById('dashboard-overview');
    if (!container) return;

    var tier = getTierForScore(globalScore);
    var totalTime = getTotalTime();
    var globalProgress = getGlobalProgress();
    var precision = getGlobalPrecision(stats);

    container.innerHTML =
        '<div class="overview-card">' +
            '<div class="ov-label">Nível</div>' +
            '<div class="ov-value ov-tier">' + tier.emoji + ' ' + tier.name + '</div>' +
            '<div class="ov-sub">' + globalScore + ' pts</div>' +
        '</div>' +
        '<div class="overview-card">' +
            '<div class="ov-label">Tempo Total</div>' +
            '<div class="ov-value">⏱ ' + (typeof formatElapsed === 'function' ? formatElapsed(totalTime) : '0:00') + '</div>' +
            '<div class="ov-sub">de estudo</div>' +
        '</div>' +
        '<div class="overview-card">' +
            '<div class="ov-label">Progresso Global</div>' +
            '<div class="ov-value">' + globalProgress + '%</div>' +
            '<div class="ov-sub">média dos módulos</div>' +
        '</div>' +
        '<div class="overview-card">' +
            '<div class="ov-label">Precisão</div>' +
            '<div class="ov-value">🎯 ' + precision + '%</div>' +
            '<div class="ov-sub">acerto à 1ª</div>' +
        '</div>';
}

function renderDashboardDisciplines(stats) {
    var container = document.getElementById('dashboard-disciplines');
    if (!container) return;

    function calcDiscipline(modIds) {
        var completeCount = 0;
        var totalPct = 0;
        modIds.forEach(function (id) {
            var mod = appData.find(function (m) { return m.id === id; });
            if (mod) {
                var pct = typeof calculateModuleProgress === 'function' ? calculateModuleProgress(mod.id, mod.sections.length) : 0;
                totalPct += pct;
                if (Math.round(pct) === 100) completeCount++;
            }
        });
        var avg = modIds.length > 0 ? Math.round(totalPct / modIds.length) : 0;
        return { avg: avg, completeCount: completeCount, total: modIds.length };
    }

    var hct = calcDiscipline(['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8']);
    var inf = calcDiscipline(['m9', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'm17']);

    container.innerHTML =
        '<div class="discipline-bar">' +
            '<span class="disc-label">Hist. da Ciência</span>' +
            '<div class="disc-track"><div class="disc-fill" style="width: ' + hct.avg + '%"></div></div>' +
            '<span class="disc-stat">' + hct.avg + '% (' + hct.completeCount + '/' + hct.total + ')</span>' +
        '</div>' +
        '<div class="discipline-bar">' +
            '<span class="disc-label">Informática</span>' +
            '<div class="disc-track"><div class="disc-fill" style="width: ' + inf.avg + '%"></div></div>' +
            '<span class="disc-stat">' + inf.avg + '% (' + inf.completeCount + '/' + inf.total + ')</span>' +
        '</div>';
}

function renderDashboardCards(stats, sortMode) {
    var container = document.getElementById('dashboard-content');
    if (!container) return;

    var mods = getSortedDashboardModules(sortMode);

    container.className = 'dashboard-table';
    container.innerHTML = '';

    mods.forEach(function (mod, index) {
        var aulaNum = mod.id.replace('m', '');
        var progress = typeof calculateModuleProgress === 'function' ? Math.round(calculateModuleProgress(mod.id, mod.sections.length)) : 0;
        var elapsed = typeof getModuleTimerElapsed === 'function' ? getModuleTimerElapsed(mod.id) : 0;
        var answered = getModuleAnswered(stats, mod.id);
        var totalAnswered = answered.correct + answered.wrong;
        var precision = totalAnswered > 0 ? Math.round((answered.correct / totalAnswered) * 100) : null;

        var badgeHtml = '';
        if (progress === 100) {
            badgeHtml = '<span class="dt-badge mastered">Dominado</span>';
        } else if (precision !== null && precision < 50) {
            badgeHtml = '<span class="dt-badge review">A Rever</span>';
        }
        if (localStorage.getItem('passed_v4_' + mod.id + '_boss') === 'true') {
            badgeHtml += ' <span class="dt-badge boss-done" title="Desafio final concluído">🏆</span>';
        }

        var row = document.createElement('div');
        row.className = 'dt-row';
        row.style.animationDelay = (index * 0.03) + 's';
        row.innerHTML =
            '<span class="dt-cell dt-aula">Aula ' + aulaNum + '</span>' +
            '<span class="dt-cell dt-title">' + mod.title + '</span>' +
            '<span class="dt-cell dt-progress">' +
                '<div class="dt-bar"><div class="dt-bar-fill" style="width: ' + progress + '%"></div></div>' +
                '<span class="dt-bar-text">' + progress + '%</span>' +
            '</span>' +
            '<span class="dt-cell dt-time">⏱ ' + formatElapsed(elapsed) + '</span>' +
            '<span class="dt-cell dt-precision">' +
                (precision !== null ? answered.correct + '/' + totalAnswered + ' — ' + precision + '%' : '—') +
                '<small style="display:block;font-size:0.6rem;color:var(--text-light)">Quiz: ' + answered.quizCorrect + '/' + (answered.quizCorrect + answered.quizWrong) + ' | Boss: ' + answered.bossCorrect + '/' + (answered.bossCorrect + answered.bossWrong) + '</small>' +
            '</span>' +
            '<span class="dt-cell dt-action">' + badgeHtml + '</span>';
        container.appendChild(row);
    });
}

function renderDashboardGraphs(stats, sortMode) {
    var container = document.getElementById('dashboard-content');
    if (!container) return;

    var mods = getSortedDashboardModules(sortMode);

    container.className = 'dashboard-graphs';
    container.innerHTML = '<h3 style="margin:1rem 0;font-size:1.2rem;text-transform:uppercase;letter-spacing:1px;font-family:\'Bebas Neue\',sans-serif;">Progresso por Módulo</h3>';

    mods.forEach(function (mod, index) {
        var aulaNum = mod.id.replace('m', '');
        var progress = typeof calculateModuleProgress === 'function' ? Math.round(calculateModuleProgress(mod.id, mod.sections.length)) : 0;

        var row = document.createElement('div');
        row.className = 'graph-row';
        row.style.animationDelay = (index * 0.03) + 's';
        row.innerHTML =
            '<span class="graph-label">Aula ' + aulaNum + '</span>' +
            '<div class="graph-bar"><div class="graph-fill" style="width: ' + progress + '%"></div></div>' +
            '<span class="graph-pct">' + progress + '%</span>';
        container.appendChild(row);
    });

    container.innerHTML += '<h3 style="margin:1.5rem 0 1rem;font-size:1.2rem;text-transform:uppercase;letter-spacing:1px;font-family:\'Bebas Neue\',sans-serif;">Precisão por Módulo</h3>';

    mods.forEach(function (mod, index) {
        var aulaNum = mod.id.replace('m', '');
        var answered = getModuleAnswered(stats, mod.id);
        var totalAnswered = answered.correct + answered.wrong;
        var precision = totalAnswered > 0 ? Math.round((answered.correct / totalAnswered) * 100) : 0;

        var barColor;
        if (precision >= 70) barColor = 'var(--primary-color)';
        else if (precision >= 40) barColor = '#c9a234';
        else barColor = '#c94444';

        var row = document.createElement('div');
        row.className = 'graph-row';
        row.style.animationDelay = ((mods.length + index) * 0.03) + 's';
        row.innerHTML =
            '<span class="graph-label">Aula ' + aulaNum + '</span>' +
            '<div class="graph-bar"><div class="graph-fill" style="width: ' + precision + '%; background: ' + barColor + ';"></div></div>' +
            '<span class="graph-pct">' + precision + '%</span>';
        container.appendChild(row);
    });
}

// ── DASHBOARD COLLAPSE ───────────────────────

function setupDashboardCollapse() {
    var header = document.getElementById('dashboard-header');
    var body = document.getElementById('dashboard-body');
    var btn = document.getElementById('btn-dashboard-collapse');
    if (!header || !body) return;

    header.onclick = function () {
        var collapsed = body.classList.toggle('collapsed');
        localStorage.setItem('hct_dashboard_collapsed', collapsed);
        if (btn) btn.textContent = collapsed ? '▼' : '▲';
    };
}

// ── DASHBOARD VIEW TOGGLES ───────────────────

function setupDashboardToggles() {
    var btnCards = document.getElementById('btn-toggle-cards');
    var btnGraphs = document.getElementById('btn-toggle-graphs');

    if (btnCards) {
        btnCards.onclick = function () {
            localStorage.setItem('hct_dashboard_view', 'cards');
            renderDashboard();
        };
    }
    if (btnGraphs) {
        btnGraphs.onclick = function () {
            localStorage.setItem('hct_dashboard_view', 'graphs');
            renderDashboard();
        };
    }
}

init();
