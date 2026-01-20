import { State } from "./state.js";

export async function commandMap(state: State) {
    let locations;
    if (state.nextLocationsURL) {
        locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    } else {
        locations = await state.pokeAPI.fetchLocations();
    }
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    console.log(locations.results.map(location => location.name).join("\n"));
}