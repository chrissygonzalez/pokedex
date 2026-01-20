import { createInterface } from "readline";
import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';
import { PokeAPI } from "./pokeapi.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
function getCommands() {
    return {
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit,
        },
        map: {
            name: "map",
            description: "Next page of location areas",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Prev page of location areas",
            callback: commandMapBack,
        },
        explore: {
            name: "explore",
            description: "Explore a location area",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Try to catch a Pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspect pokemon in Pokedex",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "List contents of Pokedex",
            callback: commandPokedex,
        }
    };
}
export function initState() {
    const pokeAPI = new PokeAPI();
    return {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: "Pokedex > ",
        }),
        commands: getCommands(),
        pokeAPI,
        pokedex: {},
        nextLocationsURL: "",
        prevLocationsURL: "",
    };
}
