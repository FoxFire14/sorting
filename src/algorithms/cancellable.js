export function createCancellable(onCancel) {
    let cancelled = false;
    return {
        isCancelled: () => cancelled,
        cancel: () => {
            if (cancelled) return;
            cancelled = true;
            onCancel();
        },
    };
}
