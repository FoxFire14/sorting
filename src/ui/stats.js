const STORAGE_KEY = "sort_times";

export function loadStats() {
    const times = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!times.length) return;
    const last = times[times.length - 1];
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    document.getElementById("statLast").textContent = `${(last / 1000).toFixed(2)}s`;
    document.getElementById("statAvg").textContent = `${(avg / 1000).toFixed(2)}s`;
}

export function saveTime(ms) {
    const times = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    times.push(ms);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(times));

    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    document.getElementById("statLast").textContent = `${(ms / 1000).toFixed(2)}s`;
    document.getElementById("statAvg").textContent = `${(avg / 1000).toFixed(2)}s`;
}

export function startTicker(getElapsed, canvas = null) {
    const el = canvas
        ? canvas.closest(".compare-card")?.querySelector(".timer")
        : document.getElementById("statCurrent");

    const ticker = setInterval(() => {
        if (el) el.textContent = `${(getElapsed() / 1000).toFixed(2)}s`;
    }, 100);

    return function stopTicker() {
        clearInterval(ticker);
        if (el) el.textContent = "—";
    };
}
