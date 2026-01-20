import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private static cache = new Cache(60000);

    constructor() { }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const URL = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area/?offset=0&limit=20`;
        // console.log(`URL is ${URL}`);
        const cached: ShallowLocations = PokeAPI.cache.get(URL);
        if (cached) {
            // console.log("----- Found cached! -----");
            return cached;
        }

        const locations = await fetch(URL);
        const locJson = locations.json();
        PokeAPI.cache.add(URL, locJson);
        return locJson;
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const URL = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cached: Location = PokeAPI.cache.get(URL);
        if (cached) return cached;

        const location = await fetch(URL);
        const locJson = location.json();
        PokeAPI.cache.add(URL, locJson);
        return locJson;
    }

    async fetchPokemon(name: string): Promise<Pokemon> {
        const URL = `${PokeAPI.baseURL}/pokemon/${name}`;
        const cached: Pokemon = PokeAPI.cache.get(URL);
        if (cached) return cached;

        const pokemon = await fetch(URL);
        const pokeJson = pokemon.json();
        PokeAPI.cache.add(URL, pokeJson);
        return pokeJson;
    }

    stopCacheReap() {
        PokeAPI.cache.stopReapLoop();
    }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous: string;
    results: Location[];
};

export type Location = {
    id: number;
    name: string;
    pokemon_encounters: { pokemon: { name: string, url: string } }[];
};

export type Pokemon = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    weight: number;
    stats: {
        base_stat: number;
        stat: {
            name: string;
        }
    }[];
    types: {
        type: {
            name: string;
        }
    }[];
}