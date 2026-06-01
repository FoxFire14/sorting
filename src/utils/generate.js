export function generateRand(size) {
    return Array.from({length: size}, (_, i) => i + 1)
        .sort(() => Math.random() - 0.5);
}
