import { getRandomHex } from "../helpers/helpers.js";

export function initColor(input, button) {
    let color = getRandomHex();
    input.value = color;
    button.style.backgroundColor = color;
}

export function updateOutputStyle(color, {output, prop="backgroundColor"}) {
    output.style[prop] = color;
}


