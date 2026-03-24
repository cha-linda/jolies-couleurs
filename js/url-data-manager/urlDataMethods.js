import { hexToRgb, rgbToHex, noHashHex } from "../helpers/helpers.js";

function toBase64Url(string) {
    /* Remplace les caractères réservés dans une string produite à partir d'un UintARray*/
    const map = { '/': '_', '+': '-' };
    return string.replace(/[\/+=]/g, m => map[m] || '');
}

export function encodeUrl(array) {
    const flatRGB = array.flatMap(c => hexToRgb(c));
    const uInt8Color = new Uint8Array(flatRGB);
    const uInt8Str = String.fromCharCode(...uInt8Color);
    const base64Str = btoa(uInt8Str);

    return toBase64Url(base64Str);    
}

export function decodeUrl() {

}

/*
    //let mapTestArray = testArray.toBase64({omitPadding: true});
*/
