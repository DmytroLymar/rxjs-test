// ===================== STREAM VISUALIZER =====================
const { interval } = rxjs;
const { map } = rxjs.operators;

const MARBLE_COLORS = ['#7c5dfa', '#3fb950', '#f85149', '#d29922', '#58a6ff'];

let streamSubs = [];
let counters = { a: 0, b: 0 };

function addMarble(trackId, label, colorIdx) {
    const track = document.getElementById(trackId);
    const marble = document.createElement('div');
    marble.className = 'marble';
    marble.style.background = MARBLE_COLORS[colorIdx % MARBLE_COLORS.length];
    marble.textContent = label;
    track.appendChild(marble);
    setTimeout(() => marble.remove(), 2200);
}

function logStream(msg, color) {
    const log = document.getElementById('streamLog');
    log.innerHTML += `<span style="color:${color};font-family:'JetBrains Mono',monospace;font-size:0.75rem;">${msg}  </span>`;
    log.scrollTop = log.scrollHeight;
}

export function startStreams() {
    stopStreams();
    counters = { a: 0, b: 0 };
    document.getElementById('streamLog').innerHTML = '';

    const a$ = interval(600);
    const b$ = interval(1000);

    streamSubs.push(
        a$.subscribe(() => {
            counters.a++;
            addMarble('track-a', counters.a, 0);
            logStream(`A:${counters.a}`, 'var(--accent)');
        }),
        b$.subscribe(() => {
            counters.b++;
            addMarble('track-b', counters.b, 1);
            logStream(`B:${counters.b}`, 'var(--green)');
        }),
        a$.pipe(map((x) => (x + 1) * 2)).subscribe((v) => {
            addMarble('track-c', v, 2);
            logStream(`C:${v}`, 'var(--red)');
        })
    );
}

export function stopStreams() {
    streamSubs.forEach((s) => s.unsubscribe());
    streamSubs = [];
    ['track-a', 'track-b', 'track-c'].forEach((id) => {
        document.getElementById(id).innerHTML = '';
    });
}
