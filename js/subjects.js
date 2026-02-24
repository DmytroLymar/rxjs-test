// ===================== SUBJECTS PLAYGROUND =====================
const { Subject, BehaviorSubject } = rxjs;

const subject$ = new Subject();
const bs$ = new BehaviorSubject('start');
let subjectSubCount = 0;
let bsSubCount = 0;

function now() {
    return new Date().toLocaleTimeString('uk-UA', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

function logEntry(logId, subLabel, subClass, val) {
    const log = document.getElementById(logId);
    log.querySelectorAll('.empty-state').forEach((e) => e.remove());
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerHTML = `
    <span class="log-time">${now()}</span>
    <span class="log-sub ${subClass}">[${subLabel}]</span>
    <span class="log-val">${JSON.stringify(val)}</span>`;
    log.appendChild(entry);
    log.scrollTop = log.scrollHeight;
}

function appendNote(logId, text) {
    const log = document.getElementById(logId);
    const note = document.createElement('div');
    note.style.cssText = 'font-size:0.72rem;color:var(--muted);padding:2px 0;';
    note.textContent = text;
    log.appendChild(note);
    log.scrollTop = log.scrollHeight;
}

export function addSubjectSub() {
    subjectSubCount++;
    const label = 'Sub' + subjectSubCount;
    const cls = subjectSubCount % 2 === 1 ? 'log-s1' : 'log-s2';
    subject$.subscribe((val) => logEntry('subjectLog', label, cls, val));
    appendNote('subjectLog', `↳ ${label} підписався (майбутні значення)`);
}

export function emitSubject() {
    const val = document.getElementById('subjectInput').value || '(порожньо)';
    subject$.next(val);
}

export function clearSubjectLog() {
    document.getElementById('subjectLog').innerHTML = '<div class="empty-state">Очищено</div>';
    subjectSubCount = 0;
}

export function addBSSub() {
    bsSubCount++;
    const label = 'BS' + bsSubCount;
    bs$.subscribe((val) => logEntry('bsLog', label, 'log-bs', val));
    document.getElementById('bsLog').scrollTop = document.getElementById('bsLog').scrollHeight;
}

export function emitBS() {
    const val = document.getElementById('bsInput').value || '(порожньо)';
    bs$.next(val);
    document.getElementById('bsCurrentVal').textContent = `"${val}"`;
}

export function clearBSLog() {
    document.getElementById('bsLog').innerHTML = '<div class="empty-state">Очищено</div>';
    bsSubCount = 0;
}
