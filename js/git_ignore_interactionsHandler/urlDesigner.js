const URL_REGEX = /#[0-9a-f]{6}/gi;

/**
 * 
 * @param {String} url - Url est un HREF
 * @returns 
 */

export const getHashColorsArray = (url) => {
    return url.hash.match(URL_REGEX) || [];
};
export const addColorInUrl = (url, color) => {
    let currentHashColors = getHashColorsArray(url);
    currentHashColors.push(color);
    return currentHashColors.join("");
};
export const removeColorFromHash = (url, color) => {
    let currentHashColors = getHashColorsArray(url);
    console.log(currentHashColors.filter((c) => c !== color).join(""))
    return currentHashColors.filter((c) => c !== color).join("");
};

/*
let url = new URL(window.location.href);
const hashColorsOnload = UrlDesigner.getHashColorsArray(url);
const globalInteractionHandler = new InteractionHandler({
    appendAlert: document.querySelector("#alertZone"),
    data: url,
    alertComponent: AlertMessage,
    storageKey: 'link'
});
*/

/*
if(hashColorsOnload.length > 0) {
    hashColorsOnload.forEach(color => {
        let newCard = new ColorCard();
        initCard(newCard, color);
        cardContainer.append(newCard);
    })
}
*/