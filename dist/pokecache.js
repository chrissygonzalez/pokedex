export class Cache {
    #cache = new Map();
    #reapIntervalId = undefined;
    #interval;
    constructor(interval) {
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
        });
    };
    #startReapLoop() {
        this.#reapIntervalId = setInterval(this.#reap, this.#interval);
    }
    add(key, val) {
        this.#cache.set(key, { val, createdAt: Date.now() });
    }
    get(key) {
        return this.#cache.get(key)?.val;
    }
    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}
