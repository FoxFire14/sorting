import { drawWithHighlight } from '../ui/canvas.js';
import { saveTime, startTicker } from '../ui/stats.js';
import { sweep } from './sweep.js';
import { createCancellable } from './cancellable.js';

export function selectionSort(cols, getDelay, countSlider, { canvas = null, onDone = null } = {}) {
    let i = 0;
    let j = 1;
    let minIdx = 0;
    const startTime = performance.now();
    const stopTicker = startTicker(() => performance.now() - startTime, canvas);

    countSlider.disabled = true;

    const { isCancelled, cancel } = createCancellable(() => {
        stopTicker();
        countSlider.disabled = false;
    });

    function step() {
        if (isCancelled()) return;

        if (i >= cols.length - 1) {
            stopTicker();
            const elapsed = performance.now() - startTime;
            saveTime(elapsed);
            if (onDone) onDone(elapsed);
            sweep(cols, { canvas, countSlider, isCancelled });
            return;
        }

        if (j < cols.length) {
            if (cols[j] < cols[minIdx]) minIdx = j;
            drawWithHighlight(cols, j, { highlightColor: "orange", sortedTo: i, canvas });
            j++;
        } else {
            [cols[i], cols[minIdx]] = [cols[minIdx], cols[i]];
            i++;
            j = i + 1;
            minIdx = i;
        }

        setTimeout(step, getDelay());
    }

    step();
    return cancel;
}
