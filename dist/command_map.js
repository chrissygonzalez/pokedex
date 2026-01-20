export async function commandMap(state) {
    let locations;
    if (state.nextLocationsURL) {
        locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    }
    else {
        locations = await state.pokeAPI.fetchLocations();
    }
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    console.log(locations.results.map(location => location.name).join("\n"));
}
