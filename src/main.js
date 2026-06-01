import { generateRand } from './utils/generate.js';
import { draw, redrawLast } from './ui/canvas.js';
import { loadStats } from './ui/stats.js';
import { buildCompareView, teardownCompareView } from './ui/compare.js';
import { insertionSort } from './algorithms/insertion.js';
import { bubleSort } from './algorithms/buble.js';
import { selectionSort } from './algorithms/selection.js';
import { mergeSort } from './algorithms/merge.js';

const algorithms = {
    normalOrder:   insertionSort,
    bubleSort:     bubleSort,
    selectionSort: selectionSort,
    mergeSort:     mergeSort,
};

const speedSlider    = document.getElementById("speed");
const speedVal       = document.getElementById("speedVal");
const countSlider    = document.getElementById("count");
const countVal       = document.getElementById("countVal");
const compareBtn     = document.getElementById("compareBtn");

const maxDelay = 200;
let delay      = maxDelay - Number(speedSlider.value) + 1;
speedVal.textContent = `${delay}ms`;
let setSize      = Number(countSlider.value);
let set          = generateRand(setSize);
let displaySet   = set;
let selectedAlgo = "normalOrder";
let cancelSort   = null;
let compareMode  = false;
const compareSelected = new Set();

speedSlider.addEventListener("input", () => {
    delay = maxDelay - Number(speedSlider.value) + 1;
    speedVal.textContent = `${delay}ms`;
});

countSlider.addEventListener("input", () => {
    setSize = Number(countSlider.value);
    countVal.textContent = setSize;
    set = generateRand(setSize);
    displaySet = set;
    if (!compareMode) draw(displaySet);
});

compareBtn.addEventListener("click", () => {
    compareMode = !compareMode;
    compareSelected.clear();
    compareBtn.classList.toggle("active", compareMode);
    document.querySelectorAll(".algo-btn").forEach(b => b.classList.remove("active", "compare-selected"));

    if (!compareMode) {
        if (cancelSort) { cancelSort(); cancelSort = null; }
        teardownCompareView(set);
    }
});

document.querySelectorAll(".algo-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        if (compareMode) {
            const key = btn.dataset.algo;
            if (compareSelected.has(key)) {
                compareSelected.delete(key);
                btn.classList.remove("compare-selected");
            } else {
                compareSelected.add(key);
                btn.classList.add("compare-selected");
            }
        } else {
            document.querySelectorAll(".algo-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedAlgo = btn.dataset.algo;
            topbarTitle.textContent = btn.textContent;
            closeAll();
        }
    });
});

window.addEventListener("resize", () => { if (!compareMode) redrawLast(); });

document.getElementById("play").addEventListener("click", () => {
    if (compareMode) {
        if (compareSelected.size < 2) {
            alert("Select at least 2 algorithms to compare.");
            return;
        }
        if (cancelSort) { cancelSort(); }
        cancelSort = buildCompareView([...compareSelected], setSize, algorithms, () => delay, countSlider);
    } else {
        if (cancelSort) { cancelSort(); cancelSort = null; draw(displaySet); }
        displaySet = set;
        const sort = algorithms[selectedAlgo];
        if (sort) cancelSort = sort(displaySet, () => delay, countSlider);
        set = generateRand(setSize);
    }
});

document.getElementById("reset").addEventListener("click", () => {
    if (cancelSort) { cancelSort(); cancelSort = null; }
    if (compareMode) {
        teardownCompareView(set);
        compareMode = false;
        compareBtn.classList.remove("active");
        compareSelected.clear();
        document.querySelectorAll(".algo-btn").forEach(b => b.classList.remove("compare-selected"));
    }
    set = generateRand(setSize);
    displaySet = set;
    draw(displaySet);
});

draw(displaySet);
loadStats();

// Mobile UI
const overlay        = document.getElementById("overlay");
const topbarTitle    = document.getElementById("topbarTitle");
const menuToggle     = document.getElementById("menuToggle");
const controlsToggle = document.getElementById("controlsToggle");
const menuEl         = document.getElementById("menu");
const controlsEl     = document.getElementById("controls");

function closeAll() {
    menuEl.classList.remove("open");
    controlsEl.classList.remove("open");
    overlay.classList.add("hidden");
}

menuToggle.addEventListener("click", () => {
    const opening = !menuEl.classList.contains("open");
    closeAll();
    if (opening) { menuEl.classList.add("open"); overlay.classList.remove("hidden"); }
});

controlsToggle.addEventListener("click", () => {
    const opening = !controlsEl.classList.contains("open");
    closeAll();
    if (opening) { controlsEl.classList.add("open"); overlay.classList.remove("hidden"); }
});

overlay.addEventListener("click", closeAll);

document.getElementById("resetMobile").addEventListener("click", () => document.getElementById("reset").click());
document.getElementById("playMobile").addEventListener("click",  () => document.getElementById("play").click());
