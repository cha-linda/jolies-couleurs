import { initToolbar } from "../toolbar-component/ToolbarController.js";
import { TOOLBAR_CONTEXTS } from "../toolbar-component/toolbarContexts.js"

export const initCard = (card, color) => {
    card.setupColor(color);
    const toolbar = card.querySelector('toolbar-element');
    if (toolbar) {
        initToolbar(toolbar, TOOLBAR_CONTEXTS.CARD);
    } else {
        console.log("je n'ai pas trouvé la toolbar")
    }
}

export const handleCardInterractions = (container) => {
    container.addEventListener("toolbar-signal", (e) => {
        const action = e.detail.action;
        const card = e.target.closest('color-card');

        switch (action) {
            case "delete-card":
                card.remove();
                    break;
            case "export-color-context-to-coolors":
                const context = Object.values(card.colorContext);
                let contextString = context.map(c => c.slice(1)).join('-');
                const trigger = e.target.querySelector('a');
                trigger.setAttribute('target', '_blank');
                trigger.href = 'https://coolors.co/' + contextString;
                    break;
            case "copy-hex":
                async function copy() {
                    try {
                        await navigator.clipboard.writeText(card.colorContext.baseColor);

                    } catch(error) {
                        console.error(error);      
                    }
                }
                copy();
                    break;
        }
    });
}