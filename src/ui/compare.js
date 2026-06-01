import { generateRand } from '../utils/generate.js';
import { draw } from './canvas.js';

const LABELS = {
    normalOrder:   "Insertion Sort",
    bubleSort:     "Bubble Sort",
    selectionSort: "Selection Sort",
    mergeSort:     "Merge Sort",
};

export function buildCompareView(selectedAlgos, setSize, algorithms, getDelay, countSlider) {
    const wrapper = document.getElementById("canvas-wrapper");
    wrapper.innerHTML = "";
    wrapper.classList.add("compare-mode");

    const cancels = [];
    const sharedSet = generateRand(setSize);

    selectedAlgos.forEach(algoKey => {
        const card = document.createElement("div");
        card.className = "compare-card";

        const label = document.createElement("div");
        label.className = "compare-label";
        label.textContent = LABELS[algoKey] || algoKey;

        const canvas = document.createElement("canvas");

        const timerRow = document.createElement("div");
        timerRow.className = "compare-timers";

        const timerEl = document.createElement("span");
        timerEl.className = "timer";
        timerEl.textContent = "—";

        const doneEl = document.createElement("span");
        doneEl.className = "done-time";

        timerRow.appendChild(timerEl);
        timerRow.appendChild(doneEl);

        card.appendChild(label);
        card.appendChild(timerRow);
        card.appendChild(canvas);
        wrapper.appendChild(card);

        requestAnimationFrame(() => {
            canvas.width  = card.clientWidth;
            canvas.height = card.clientHeight - label.clientHeight - timerRow.clientHeight;
            const cols = [...sharedSet];
            draw(cols, canvas);

            const cancel = algorithms[algoKey](cols, getDelay, countSlider, {
                canvas,
                onDone: (ms) => {
                    doneEl.textContent = `Done: ${(ms / 1000).toFixed(2)}s`;
                },
            });
            cancels.push(cancel);
        });
    });

    return function cancelAll() {
        cancels.forEach(c => c && c());
        wrapper.classList.remove("compare-mode");
    };
}

export function teardownCompareView(set) {
    const wrapper = document.getElementById("canvas-wrapper");
    wrapper.classList.remove("compare-mode");
    wrapper.innerHTML = '<canvas id="canvas"></canvas>';
    draw(set);
}
