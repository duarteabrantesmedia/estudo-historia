// Module study timer state
const studyTimers = {};

function loadModuleTimer(moduleId) {
    try {
        return parseInt(localStorage.getItem('studyTimer_' + moduleId)) || 0;
    } catch(e) { return 0; }
}

function saveModuleTimer(moduleId, seconds) {
    localStorage.setItem('studyTimer_' + moduleId, seconds);
}

function startModuleTimer(moduleId) {
    if (studyTimers[moduleId] && studyTimers[moduleId].isRunning) return;

    const elapsed = loadModuleTimer(moduleId);
    studyTimers[moduleId] = { elapsed, isRunning: true, intervalId: null, lastTick: Date.now() };

    // Timestamp-based: survives setInterval throttling in background tabs
    studyTimers[moduleId].intervalId = setInterval(() => {
        const now = Date.now();
        const delta = Math.round((now - studyTimers[moduleId].lastTick) / 1000);
        if (delta >= 1) {
            studyTimers[moduleId].elapsed += delta;
            studyTimers[moduleId].lastTick = now;
            if (studyTimers[moduleId].elapsed % 10 < delta) {
                saveModuleTimer(moduleId, studyTimers[moduleId].elapsed);
            }
            updateTimerUI(moduleId);
        }
    }, 1000);

    updateTimerUI(moduleId);
}

function pauseModuleTimer(moduleId) {
    if (!studyTimers[moduleId] || !studyTimers[moduleId].isRunning) return;

    clearInterval(studyTimers[moduleId].intervalId);
    // Flush any partial seconds accumulated since the last tick
    const delta = Math.round((Date.now() - studyTimers[moduleId].lastTick) / 1000);
    if (delta >= 1) studyTimers[moduleId].elapsed += delta;
    studyTimers[moduleId].isRunning = false;
    saveModuleTimer(moduleId, studyTimers[moduleId].elapsed);
    updateTimerUI(moduleId);
}

// Persist all running timers before the page closes
window.addEventListener('beforeunload', () => {
    Object.keys(studyTimers).forEach(id => {
        const t = studyTimers[id];
        if (t && t.isRunning) {
            const delta = Math.round((Date.now() - t.lastTick) / 1000);
            if (delta >= 1) t.elapsed += delta;
            saveModuleTimer(id, t.elapsed);
        }
    });
});

function getModuleTimerElapsed(moduleId) {
    if (studyTimers[moduleId]) return studyTimers[moduleId].elapsed;
    return loadModuleTimer(moduleId);
}

function formatElapsed(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    if (h > 0) return h + ':' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
    return String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
}

function updateTimerUI(moduleId) {
    const display = document.getElementById('study-timer-display');
    if (display) {
        const elapsed = getModuleTimerElapsed(moduleId);
        display.textContent = '⏱ ' + formatElapsed(elapsed);
    }
    const btn = document.getElementById('btn-study-timer-pause');
    if (btn && studyTimers[moduleId]) {
        btn.textContent = studyTimers[moduleId].isRunning ? '⏸' : '▶';
    }
    const progressEl = document.getElementById('study-progress-display');
    if (progressEl && typeof calculateModuleProgress === 'function') {
        const pct = Math.round(calculateModuleProgress(moduleId));
        progressEl.textContent = 'Progresso: ' + pct + '%';
    }
}

// Progress Logic
function calculateModuleProgress(moduleId, totalSections = null) {
    if (typeof appData === 'undefined') return 0;
    const mod = appData.find(m => m.id === moduleId);
    if (!mod || !mod.sections) return 0;
    
    // Count only content-bearing sections (skip decorative "Fim do Módulo" sections)
    const contentSections = mod.sections.filter(s => !(s.title && s.title.startsWith("Fim do Módulo")));
    const total = contentSections.length;
    if (total === 0) return 100;
    
    let passedSectionsCount = 0;

    // Use original section indices for localStorage key lookup
    for (let sIdx = 0; sIdx < mod.sections.length; sIdx++) {
        const section = mod.sections[sIdx];
        if (section.title && section.title.startsWith("Fim do Módulo")) continue;
        
        const key = `passed_v4_${moduleId}_s${sIdx}`;
        try {
            const totalQuizzes = (section.quizzes && Array.isArray(section.quizzes)) ? section.quizzes.length : 0;
            
            if (totalQuizzes === 0) {
                passedSectionsCount++;
            } else {
                const storedVal = localStorage.getItem(key);
                if (storedVal) {
                    const parsedArr = JSON.parse(storedVal);
                    if (Array.isArray(parsedArr) && parsedArr.length >= totalQuizzes) {
                        passedSectionsCount++;
                    }
                }
            }
        } catch (e) {
            console.error(`Error parsing localStorage key ${key}`, e);
        }
    }
    
    const percentage = (passedSectionsCount / total) * 100;
    return Math.min(100, Math.max(0, percentage)); // Clamp between 0-100
}
