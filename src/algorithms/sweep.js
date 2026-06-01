import { drawWithHighlight } from '../ui/canvas.js';

export function sweep(cols, { canvas = null, onDone = null, countSlider = null, isCancelled = () => false } = {}) {
    let k = 0;
    function sweepStep() {
        if (isCancelled()) return;
        if (k >= cols.length) {
            if (countSlider) countSlider.disabled = false;
            if (onDone) onDone();
            return;
        }
        drawWithHighlight(cols, k, { canvas, sortedTo: k + 1 });
        k++;
        setTimeout(sweepStep, 5);
    }
    sweepStep();
}
