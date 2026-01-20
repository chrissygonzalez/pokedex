import { Cache } from "./pokecache.js";
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    static cache = new Cache(60000);
    constructor() { }
    async fetchLocations(pageURL) {
        const URL = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area/?offset=0&limit=20`;
        // console.log(`URL is ${URL}`);
        const cached = PokeAPI.cache.get(URL);
        if (cached) {
            // console.log("----- Found cached! -----");
            return cached;
        }
        const locations = await fetch(URL);
        const locJson = locations.json();
        PokeAPI.cache.add(URL, locJson);
        return locJson;
    }
    async fetchLocation(locationName) {
        const URL = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cached = PokeAPI.cache.get(URL);
        if (cached)
            return cached;
        const location = await fetch(URL);
        const locJson = location.json();
        PokeAPI.cache.add(URL, locJson);
        return locJson;
    }
    async fetchPokemon(name) {
        const URL = `${PokeAPI.baseURL}/pokemon/${name}`;
        const cached = PokeAPI.cache.get(URL);
        if (cached)
            return cached;
        const pokemon = await fetch(URL);
        const pokeJson = pokemon.json();
        PokeAPI.cache.add(URL, pokeJson);
        return pokeJson;
    }
    stopCacheReap() {
        PokeAPI.cache.stopReapLoop();
    }
}
