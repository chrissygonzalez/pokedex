export async function commandMapBack(state) {
    if (state.prevLocationsURL) {
        const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
        state.nextLocationsURL = locations.next;
        state.prevLocationsURL = locations.previous;
        console.log(locations.results.map(location => location.name).join("\n"));
    }
    else {
        console.log("You're on the first page");
    }
}
