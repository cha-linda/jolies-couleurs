export const hexRegex =  /^#[0-9A-F]{6}$/i;

export function noHashHex(hex) {
    return hex.startsWith('#') ? hex.slice(1) : hex;
}
export function hexToRgb(hex) {
    const cleanedHex = noHashHex(hex);
    let red= parseInt(cleanedHex.slice(0,2), 16);
    let green = parseInt(cleanedHex.slice(2,4), 16);
    let blue = parseInt(cleanedHex.slice(4,6), 16);
    return [red, green, blue];
}

export function rgbToHex([r,g,b]) {
    const array = [r,g,b].map(c => {
        let hex = c.toString(16);
        return hex.length == 1 ? "0" + hex : hex;
    });
    return '#' + array.join('');
}

export function getRandomHex() {
    const hex = [];
    const hexChars = Array.from({length: 16}, (value, index) => index.toString(16));
    for (let i = 0; i < 6; i++ ) {
        hex.push(hexChars[Math.floor(Math.random() * hexChars.length)]);
    }
    return '#' + hex.join('');
}
