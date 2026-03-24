import { hexToRgb, rgbToHex } from "../helpers/helpers.js";

const getRelativeLuminance = (hex) => {
    let rgbArray = hexToRgb(hex);
    // 1. Normalisation (0 à 1)
    let rgbNormalized = rgbArray.map(val => val / 255);
    // 2. Linéarisation (Correction Gamma)- On transforme le sRGB en RGB linéaire
    const linearize = (col) => {
        return col <= 0.03928 
            ? col / 12.92 
            : Math.pow((col + 0.055) / 1.055, 2.4);
    };
    const [r, g, b] = rgbNormalized.map(linearize);
    // 3. Calcul de la Luminance Relative - Formule officielle WCAG
    const relativeLuminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    // 4. Seuil de décision - Le seuil standard est souvent 0.179 (basé sur la racine carrée de 0.05)
    return relativeLuminance;

}

export const isLightColor = (hex) => {
    const lux = getRelativeLuminance(hex);
    // Le seuil APCA pour basculer vers le texte noir est souvent autour de 0.36
    // En dessous de 0.36, la couleur est perçue comme "sombre" (donc texte blanc)
    return lux > 0.179;
}

export const calcComplementaryRGB = (hex) => {
    let rgbArray = hexToRgb(hex);
    const [r, g, b] = rgbArray.map(val => 255 - val);
    return rgbToHex([r,g,b]);
}

export const getShade = (hex, isLight) => {
    let rgbArray = hexToRgb(hex);
    const mixColor = isLight ? 0 : 255;
    const factor = 0.3;
    const [r, g, b] = rgbArray.map(val => 
        Math.round(val + (mixColor - val) * factor)
    );
    return rgbToHex([r,g,b]);
}

export const getAPCALuminance = (hex) => {
    const [r, g, b] = hexToRgb(hex);

    // 1. Coefficients de perception APCA (SAPC)
    // On n'utilise pas la simple linéarisation Gamma 2.4 ici
    const tr = Math.pow(r / 255, 2.21);
    const tg = Math.pow(g / 255, 2.21);
    const tb = Math.pow(b / 255, 2.21);

    // 2. Calcul de la luminance perçue (Y)
    const y = (tr * 0.2126729) + (tg * 0.7151522) + (tb * 0.0721750);

    // 3. Normalisation (ajustement pour le noir)
    return y < 0.022 ? y + Math.pow(0.022 - y, 1.414) : y;
}



const getHSP = (hex) => {
    const [r, g, b] = hexToRgb(hex);
    // Formule HSP (Highly Sensitive Perceptual)
    // On utilise les carrés pour pondérer la perception humaine
    const hsp = Math.sqrt(
        0.299 * (r * r) +
        0.587 * (g * g) +
        0.114 * (b * b)
    );

    // Le seuil standard pour HSP est 127.5 (la moitié de 255)
    // Pour être plus sévère sur les rouges, on peut monter à 135-140
    return hsp;
}