export async function commandExplore(state, location) {
    console.log(`Exploring ${location}...`);
    const loc = await state.pokeAPI.fetchLocation(location);
    if (loc) {
        console.log(`Found Pokemon:`);
        const names = loc.pokemon_encounters.map(entry => `- ${entry.pokemon.name}`);
        console.log(names.join("\n"));
    }
    else {
        console.log('No Pokemon found');
    }
}
