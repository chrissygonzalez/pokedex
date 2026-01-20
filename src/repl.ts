import { initState } from './state.js';

export function cleanInput(input: string): string[] {
    const words = input.trim().toLowerCase().split(/\s+/);
    return words;
}

export async function startREPL() {
    const state = initState();

    state.rl.prompt();

    state.rl.on("line", async (input) => {
        const words = cleanInput(input);
        if (!words.length) {
            state.rl.prompt();
        }

        const [commandText, ...params] = words;
        const commandObj = state.commands[commandText];
        if (commandObj) {
            try {
                await commandObj.callback(state, ...params);
            } catch (err) {
                console.log(`Something went wrong: ${err}`);
            }
        } else {
            console.log("Unknown command");
        }
        state.rl.prompt();
    });
}