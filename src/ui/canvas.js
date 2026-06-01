let lastDraw = null;

export function redrawLast() {
    if (lastDraw) lastDraw();
}

export function draw(set, canvas = document.getElementById("canvas")) {
    const wrapper = canvas.parentElement;
    canvas.width  = wrapper.clientWidth;
    canvas.height = wrapper.clientHeight;

    const ctx = canvas.getContext("2d");
    const maxValue = Math.max(...set);
    const barWidth = canvas.width / set.length;
    const gap = 1.5;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < set.length; i++) {
        const h = (set[i] / maxValue) * canvas.height;
        ctx.fillStyle = "#333";
        ctx.fillRect(i * barWidth + gap / 2, canvas.height - h, barWidth - gap, h);
    }

    lastDraw = () => draw(set, canvas);
}

export function drawWithHighlight(cols, highlightIndex, { highlightColor = "green", sortedFrom = null, sortedTo = null, canvas = null } = {}) {
    const c = canvas || document.getElementById("canvas");
    const ctx = c.getContext("2d");
    const maxValue = Math.max(...cols);
    const barWidth = c.width / cols.length;
    const gap = 1.5;

    ctx.clearRect(0, 0, c.width, c.height);

    for (let k = 0; k < cols.length; k++) {
        const h = (cols[k] / maxValue) * c.height;
        if (k === highlightIndex)                        ctx.fillStyle = highlightColor;
        else if (sortedFrom !== null && k >= sortedFrom) ctx.fillStyle = "green";
        else if (sortedTo   !== null && k <  sortedTo)   ctx.fillStyle = "green";
        else                                             ctx.fillStyle = "#333";
        ctx.fillRect(k * barWidth + gap / 2, c.height - h, barWidth - gap, h);
    }

    lastDraw = () => drawWithHighlight(cols, highlightIndex, { highlightColor, sortedFrom, sortedTo, canvas });
}
