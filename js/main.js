// ===================== MAIN ENTRY POINT =====================
// Imports all component modules and wires up global event handlers.

import { initSearch } from './search.js';
import {
    runMap,
    runFilter,
    runTake,
    runScan,
    runMergeMap,
    runCatchError,
    runCombineLatest,
    runStartWith
} from './operators.js';
import { addSubjectSub, emitSubject, clearSubjectLog, addBSSub, emitBS, clearBSLog } from './subjects.js';
import { startStreams, stopStreams } from './streams.js';

// ---- Tabs ----
document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
});

// ---- Init components ----
initSearch();

// ---- Expose functions to HTML onclick handlers ----
// (ES modules are scoped, so we attach to window explicitly)
Object.assign(window, {
    runMap,
    runFilter,
    runTake,
    runScan,
    runMergeMap,
    runCatchError,
    runCombineLatest,
    runStartWith,
    addSubjectSub,
    emitSubject,
    clearSubjectLog,
    addBSSub,
    emitBS,
    clearBSLog,
    startStreams,
    stopStreams
});
