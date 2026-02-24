// ===================== SEARCH AUTOCOMPLETE =====================
const { Subject, throwError, timer, of } = rxjs;
const { debounceTime, distinctUntilChanged, switchMap, catchError, filter, map } = rxjs.operators;

const DB = [
    { id: 1, title: 'Apple iPhone 15', category: 'phones' },
    { id: 2, title: 'Apple MacBook Pro', category: 'laptops' },
    { id: 3, title: 'Samsung Galaxy S24', category: 'phones' },
    { id: 4, title: 'Sony WH-1000XM5', category: 'audio' },
    { id: 5, title: 'Dell XPS 15', category: 'laptops' },
    { id: 6, title: 'Bose QC45', category: 'audio' }
];

const catIcons = { phones: '📱', laptops: '💻', audio: '🎧' };
const catColors = { phones: 'cat-phones', laptops: 'cat-laptops', audio: 'cat-audio' };

function fakeApi(query) {
    if (query === 'ERROR') return throwError(() => new Error('Server error'));
    const results = DB.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()));
    return timer(200).pipe(map(() => results));
}

function renderResults(results) {
    return results
        .map(
            (r) => `
    <div class="result-item">
      <div class="result-icon ${catColors[r.category]}">${catIcons[r.category]}</div>
      <div>
        <div class="result-title">${r.title}</div>
        <div class="result-cat">${r.category}</div>
      </div>
    </div>`
        )
        .join('');
}

export function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchStatus = document.getElementById('searchStatus');
    const resultsList = document.getElementById('resultsList');

    const keystrokes$ = new Subject();
    searchInput.addEventListener('input', (e) => keystrokes$.next(e.target.value));

    keystrokes$
        .pipe(
            debounceTime(300),
            distinctUntilChanged(),
            switchMap((query) => {
                if (!query.trim()) return of('CLEAR');
                searchStatus.textContent = `⏳ Пошук: "${query}"…`;
                return fakeApi(query).pipe(
                    map((results) => ({ type: 'results', results, query })),
                    catchError((err) => of({ type: 'error', message: err.message }))
                );
            })
        )
        .subscribe((data) => {
            if (data === 'CLEAR') {
                resultsList.innerHTML = '';
                searchStatus.textContent = 'Очікування введення…';
                return;
            }
            if (data.type === 'error') {
                resultsList.innerHTML = `<div class="result-item"><span class="error-badge">⚠ ${data.message}</span></div>`;
                searchStatus.textContent = '❌ Помилка — стрім не зламано, catchError спрацював';
                return;
            }
            const { results, query } = data;
            searchStatus.textContent = results.length
                ? `✅ Знайдено ${results.length} результат(ів) для "${query}"`
                : `🔎 Нічого не знайдено для "${query}"`;
            resultsList.innerHTML = results.length
                ? renderResults(results)
                : '<div class="empty-state">Нічого не знайдено</div>';
        });
}
