type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    #reap = () => {
        // console.log("Reaping!");
        this.#cache.forEach((value, key) => {
            const created = value.createdAt;
            const age = Date.now() - this.#interval;
            // console.log(`Created is ${created} and age is ${age}`);
            if (created && created < age) {
                this.#cache.delete(key);
            }
        })
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(
            this.#reap, this.#interval
        );
    }

    add<T>(key: string, val: T) {
        this.#cache.set(key, { val, createdAt: Date.now() });
    }

    get<T>(key: string) {
        return this.#cache.get(key)?.val as T;
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}