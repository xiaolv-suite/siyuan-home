/** Coalesce concurrent work and repeat it if the state key changed mid-run. */
export function createSingleFlightUntilStable(key: () => string, run: () => Promise<void>): () => Promise<void> {
    let task: Promise<void> | undefined;
    return () => {
        if (task) return task;
        let current: Promise<void>;
        current = Promise.resolve().then(async () => {
            let before: string;
            do {
                before = key();
                await run();
            } while (before !== key());
        }).finally(() => {
            if (task === current) task = undefined;
        });
        task = current;
        return current;
    };
}

/**
 * Keyed single-flight: overlapping calls with the same key share one run (and
 * its result); once it settles, the next call starts fresh.  Used by ledger
 * provisioning so two entry points (startup provisioning, repair module) can
 * never add the same AV/column twice within the same second.
 */
export function createKeyedSingleFlight(): <T>(key: string, run: () => Promise<T>) => Promise<T> {
    const tasks = new Map<string, Promise<unknown>>();
    return <T>(key: string, run: () => Promise<T>): Promise<T> => {
        const existing = tasks.get(key);
        if (existing) return existing as Promise<T>;
        let task: Promise<T>;
        task = Promise.resolve().then(run).finally(() => {
            if (tasks.get(key) === task) tasks.delete(key);
        });
        tasks.set(key, task);
        return task;
    };
}
