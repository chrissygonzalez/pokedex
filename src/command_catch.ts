import { State } from "./state.js";

export async function commandCatch(state: State, name: string) {
    console.log(`Throwing a Pokeball at ${name}...`);
    const pokemon = await state.pokeAPI.fetchPokemon(name);
    if (pokemon) {
        const chance = Math.floor(Math.random() * (pokemon.base_experience * 2));
        if (chance > pokemon.base_experience) {
            console.log(`${pokemon.name} was caught!`)
            console.log("You may now inspect it with the inspect command.");
            state.pokedex[pokemon.name] = pokemon;
        } else {
            console.log(`${pokemon.name} escaped!`)
        }
    } else {
        console.log('No Pokemon found');
    }
}