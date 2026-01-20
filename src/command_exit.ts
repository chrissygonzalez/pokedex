import { State } from "./state.js";

export async function commandExit(state: State) {
    console.log("Closing the Pokedex... Goodbye!");
    state.rl.close();
    state.pokeAPI.stopCacheReap();
    process.exit(0);
};