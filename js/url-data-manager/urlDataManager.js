import { encodeUrl, decodeUrl } from "./urlDataMethods.js";

let colorCollection = [];

export const urlDataManager = {
    add(hex) {
        colorCollection.push(hex);
    },

    remove(hex) {
        colorCollection = colorCollection.filter(c => c !== hex);
    },

    updateUrl() {
        const encodedUrl = encodeUrl(colorCollection);
        const newUrl = colorCollection.length > 0 ? `?p=${encodedUrl}` : window.location.pathname;
        window.history.replaceState(null, "", newUrl);
    }

}
