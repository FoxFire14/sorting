import { drawWithHighlight } from '../ui/canvas.js';
import { saveTime, startTicker } from '../ui/stats.js';
import { sweep } from './sweep.js';
import { createCancellable } from './cancellable.js';

export function insertionSort(cols, getDelay, countSlider, { canvas = null, onDone = null } = {}) {
    let i = 1;
    let j = 1;
    const startTime = performance.now();
    const stopTicker = startTicker(() => performance.now() - startTime, canvas);

    countSlider.disabled = true;

    const { isCancelled, cancel } = createCancellable(() => {
        stopTicker();
        countSlider.disabled = false;
    });

    function step() {
        if (isCancelled()) return;
        if (i >= cols.length) {
            stopTicker();
            const elapsed = performance.now() - startTime;
            saveTime(elapsed);
            if (onDone) onDone(elapsed);
            sweep(cols, { canvas, countSlider, isCancelled });
            return;
        }

        if (j > 0 && cols[j] < cols[j - 1]) {
            [cols[j], cols[j - 1]] = [cols[j - 1], cols[j]];
            drawWithHighlight(cols, j - 1, { highlightColor: "green", canvas });
            j--;
        } else {
            i++;
            j = i;
            drawWithHighlight(cols, i, { highlightColor: "green", canvas });
        }

        setTimeout(step, getDelay());
    }

    step();
    return cancel;
}
