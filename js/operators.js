// ===================== OPERATORS PLAYGROUND =====================
const { of, interval, throwError, combineLatest, timer } = rxjs;
const { map, filter, take, scan, mergeMap, catchError, startWith } = rxjs.operators;

function appendOutput(id, val, color) {
    const el = document.getElementById(id);
    if (el.textContent === '—') el.textContent = '';
    el.innerHTML += `<span style="color:${color || 'var(--green)'}">${val} </span>`;
}

function resetOutput(id) {
    document.getElementById(id).textContent = '—';
}

export function runMap() {
    resetOutput('out-map');
    of(1, 2, 3, 4, 5)
        .pipe(map((x) => x * 2))
        .subscribe((v) => appendOutput('out-map', v));
}

export function runFilter() {
    resetOutput('out-filter');
    of(1, 2, 3, 4, 5, 6)
        .pipe(filter((x) => x % 2 === 0))
        .subscribe((v) => appendOutput('out-filter', v, 'var(--blue)'));
}

export function runTake() {
    resetOutput('out-take');
    const el = document.getElementById('out-take');
    interval(400)
        .pipe(take(5))
        .subscribe({
            next: (v) => appendOutput('out-take', `[${v}]`, 'var(--accent2)'),
            complete: () => {
                el.innerHTML += ' <span style="color:var(--muted)">✓ complete</span>';
            }
        });
}

export function runScan() {
    resetOutput('out-scan');
    of(1, 2, 3, 4, 5)
        .pipe(scan((acc, x) => acc + x, 0))
        .subscribe((v) => appendOutput('out-scan', v, 'var(--yellow)'));
}

export function runMergeMap() {
    resetOutput('out-mergeMap');
    of(1, 2, 3)
        .pipe(mergeMap((x) => timer(x * 400).pipe(map(() => `(${x}→${x * 10})`))))
        .subscribe((v) => appendOutput('out-mergeMap', v, 'var(--accent)'));
}

export function runCatchError() {
    const el = document.getElementById('out-catchError');
    el.textContent = '';
    throwError(() => new Error('Помилка!'))
        .pipe(catchError((err) => of(`🛡 Перехоплено: ${err.message}`)))
        .subscribe((v) => {
            el.innerHTML = `<span style="color:var(--red)">${v}</span>`;
        });
}

export function runCombineLatest() {
    resetOutput('out-combineLatest');
    combineLatest([of(1, 2, 3), of('a', 'b', 'c')]).subscribe(([a, b]) =>
        appendOutput('out-combineLatest', `[${a},${b}]`, 'var(--green)')
    );
}

export function runStartWith() {
    resetOutput('out-startWith');
    of(2, 3, 4)
        .pipe(startWith(0, 1))
        .subscribe((v) => appendOutput('out-startWith', v, 'var(--blue)'));
}
