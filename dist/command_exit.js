export async function commandExit(state) {
    console.log("Closing the Pokedex... Goodbye!");
    state.rl.close();
    state.pokeAPI.stopCacheReap();
    process.exit(0);
}
;
