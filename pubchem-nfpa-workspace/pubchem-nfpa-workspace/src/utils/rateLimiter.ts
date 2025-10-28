export function rateLimit<T extends (...args: any[]) => Promise<any>>(func: T, limit: number, interval: number) {
    let lastCallTime = 0;
    let callQueue: Array<{ resolve: (value?: any) => void; reject: (reason?: any) => void; args: Parameters<T> }> = [];

    const processQueue = () => {
        if (callQueue.length === 0) return;

        const { resolve, reject, args } = callQueue.shift()!;
        func(...args)
            .then(resolve)
            .catch(reject)
            .finally(() => {
                lastCallTime = Date.now();
                setTimeout(processQueue, interval);
            });
    };

    return function (...args: Parameters<T>): Promise<ReturnType<T>> {
        return new Promise((resolve, reject) => {
            callQueue.push({ resolve, reject, args });
            if (callQueue.length === 1) {
                const now = Date.now();
                const timeSinceLastCall = now - lastCallTime;
                const delay = Math.max(0, interval - timeSinceLastCall);
                setTimeout(processQueue, delay);
            }
        });
    };
}