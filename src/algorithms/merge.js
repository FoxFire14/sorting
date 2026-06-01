import { drawWithHighlight } from '../ui/canvas.js';
import { saveTime, startTicker } from '../ui/stats.js';
import { sweep } from './sweep.js';
import { createCancellable } from './cancellable.js';

export function mergeSort(cols, getDelay, countSlider, { canvas = null, onDone = null } = {}) {
    const startTime = performance.now();
    const stopTicker = startTicker(() => performance.now() - startTime, canvas);

    countSlider.disabled = true;

    const { isCancelled, cancel } = createCancellable(() => {
        stopTicker();
        countSlider.disabled = false;
    });

    const steps = [];
    const copy = [...cols];
    split(copy, 0, copy.length - 1, steps);

    let s = 0;
    function step() {
        if (isCancelled()) return;
        if (s >= steps.length) {
            stopTicker();
            const elapsed = performance.now() - startTime;
            saveTime(elapsed);
            if (onDone) onDone(elapsed);
            sweep(cols, { canvas, countSlider, isCancelled });
            return;
        }
        const { index, value } = steps[s];
        cols[index] = value;
        drawWithHighlight(cols, index, { canvas });
        s++;
        setTimeout(step, getDelay());
    }

    step();
    return cancel;
}

function split(cols, start, end, steps) {
    if (end <= start) return;
    const mid = Math.floor((start + end) / 2);
    split(cols, start, mid, steps);
    split(cols, mid + 1, end, steps);
    merge(cols, start, mid, end, steps);
}

function merge(cols, start, mid, end, steps) {
    const left  = cols.slice(start, mid + 1);
    const right = cols.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) { steps.push({ index: k, value: left[i] }); cols[k] = left[i++]; }
        else                     { steps.push({ index: k, value: right[j] }); cols[k] = right[j++]; }
        k++;
    }
    while (i < left.length)  { steps.push({ index: k, value: left[i] });  cols[k++] = left[i++]; }
    while (j < right.length) { steps.push({ index: k, value: right[j] }); cols[k++] = right[j++]; }
}
