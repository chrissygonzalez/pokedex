import { State } from "./state.js";

export async function commandInspect(state: State, name: string) {
    const pokemon = state.pokedex[name];
    if (pokemon) {
        console.log(`Name: ${pokemon.name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log('Stats:');
        for (let stat of pokemon.stats) {
            console.log(`  -${stat.stat.name}: ${stat.base_stat}`)
        }
        console.log('Types:');
        for (let type of pokemon.types) {
            console.log(`  - ${type.type.name}`)
        }
    } else {
        console.log(`Your Pokedex doesn't contain ${name}!`);
    }
}