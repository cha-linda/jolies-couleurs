import { ColorCard } from "./js/color-card-component/colorCard.js";
import { initCard, handleCardInterractions } from "./js/color-card-component/colorCardController.js";
import { ToolbarElement } from "./js/toolbar-component/ToolbarElement.js"
import { initInputsModule } from "./js/inputs-manager/index.js"
import { urlDataManager  } from "./js/url-data-manager/urlDataManager.js";

const cardContainer = document.querySelector(".card-container");

initInputsModule();

document.addEventListener("DOMContentLoaded", () => {

    addColor.addEventListener("click", (e) => {
        e.preventDefault();
        let newCard = new ColorCard();
        const selectedColor = colorPicker.value;
        urlDataManager.add(selectedColor)
        urlDataManager.updateUrl(selectedColor);
        initCard(newCard,selectedColor);
        cardContainer.prepend(newCard);

    })

    handleCardInterractions(cardContainer);

});






