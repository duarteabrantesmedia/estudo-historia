/**
 * study_tools.js
 * Contains logic for searching modules and generating flashcards for the study app.
 */

// Strip HTML tags so snippets never slice a tag in half
function stripHtml(html) {
    return (html || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function searchModules(query) {
    const results = [];
    if (!query || typeof appData === 'undefined') return results;

    const lowerQuery = query.toLowerCase();

    appData.forEach(module => {
        if (!module.sections) return;

        module.sections.forEach((section, sectionIdx) => {
            const lowerTitle = (section.title || "").toLowerCase();
            const plainText = stripHtml(section.text);
            const lowerText = plainText.toLowerCase();

            if (lowerTitle.includes(lowerQuery) || lowerText.includes(lowerQuery)) {
                let snippet = "";

                const matchIdx = lowerText.indexOf(lowerQuery);
                if (matchIdx !== -1) {
                    const startIdx = Math.max(0, matchIdx - 30);
                    const endIdx = Math.min(plainText.length, matchIdx + query.length + 30);
                    snippet = plainText.substring(startIdx, endIdx);
                    if (startIdx > 0) snippet = "..." + snippet;
                    if (endIdx < plainText.length) snippet += "...";
                } else {
                    snippet = "Correspondência no título: " + section.title;
                }

                results.push({
                    moduleId: module.id,
                    sectionIdx: sectionIdx,
                    matchSnippet: snippet
                });
            }
        });
    });

    return results;
}

function generateFlashcards(moduleId) {
    const flashcards = [];
    if (typeof appData === 'undefined') return flashcards;

    appData.forEach(module => {
        if (moduleId !== 'all' && module.id !== moduleId) return;
        
        // 1. Quizzes from sections
        if (module.sections && Array.isArray(module.sections)) {
            module.sections.forEach(section => {
                if (section.quizzes && Array.isArray(section.quizzes)) {
                    section.quizzes.forEach(quiz => {
                        const front = quiz.q;
                        const correctOpt = quiz.options && typeof quiz.answer !== 'undefined' ? quiz.options[quiz.answer] : "";
                        const back = correctOpt + (quiz.explanation ? "\n\nExplicação: " + quiz.explanation : "");
                        if (front && back) {
                            flashcards.push({ front, back });
                        }
                    });
                }
            });
        }
        
        // 2. Quizzes from Boss Fight
        if (module.bossFight && Array.isArray(module.bossFight)) {
            module.bossFight.forEach(quiz => {
                const front = quiz.q;
                const correctOpt = quiz.options && typeof quiz.answer !== 'undefined' ? quiz.options[quiz.answer] : "";
                const back = correctOpt + (quiz.explanation ? "\n\nExplicação: " + quiz.explanation : "");
                if (front && back) {
                    flashcards.push({ front, back });
                }
            });
        }
    });

    return flashcards;
}

// Export for module systems or just available in global scope if loaded as a script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { searchModules, generateFlashcards };
}
