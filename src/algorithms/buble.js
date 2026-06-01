import { drawWithHighlight } from '../ui/canvas.js';
import { saveTime, startTicker } from '../ui/stats.js';
import { sweep } from './sweep.js';
import { createCancellable } from './cancellable.js';

export function bubleSort(cols, getDelay, countSlider, { canvas = null, onDone = null } = {}) {
    let i = 0;
    let pass = 0;
    let swapped = false;
    const startTime = performance.now();
    const stopTicker = startTicker(() => performance.now() - startTime, canvas);

    countSlider.disabled = true;

    const { isCancelled, cancel } = createCancellable(() => {
        stopTicker();
        countSlider.disabled = false;
    });

    function step() {
        if (isCancelled()) return;

        const limit = cols.length - 1 - pass;

        if (i < limit) {
            if (cols[i] > cols[i + 1]) {
                [cols[i], cols[i + 1]] = [cols[i + 1], cols[i]];
                swapped = true;
            }
            drawWithHighlight(cols, i, { highlightColor: "orange", sortedFrom: limit + 1, canvas });
            i++;
        } else {
            if (!swapped) {
                stopTicker();
                const elapsed = performance.now() - startTime;
                saveTime(elapsed);
                if (onDone) onDone(elapsed);
                sweep(cols, { canvas, countSlider, isCancelled });
                return;
            }
            pass++;
            i = 0;
            swapped = false;
        }

        setTimeout(step, getDelay());
    }

    step();
    return cancel;
}
