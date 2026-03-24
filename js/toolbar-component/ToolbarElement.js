export class ToolbarElement extends HTMLElement {

    #buttons = [];

    constructor() {
        super();
        this.role = "toolbar";
        this.addEventListener("click", this.#signalEvent.bind(this));
    }
    /**
     * 
     * @param {Array} config - tableau défini dans toolbarContexts.js
     * @returns 
     */
    fill(config) {
        if (!Array.isArray(config)) return; 
        this.#buttons = config;
        this.#render();
    }
    #render() {
        //this.innerHTML = '';
        const fragment = document.createDocumentFragment();
        this.#buttons.forEach(item => {
            const btn = document.createElement(item.tag);
            btn.classList.add("btn", item.class);
            btn.dataset.action = item.action;
            btn.innerHTML = `
                <i class="${item.iClass}" aria-hidden="true"></i>
                <span class="tooltip">${item.tooltip}</span>
            `;
            fragment.appendChild(btn);
        })
        this.appendChild(fragment);
    }

    #signalEvent(event) {
        const button = event.target.closest(".btn");
        if (!button) return;
        const action = button.dataset.action;
        const toolbarSignal = new CustomEvent("toolbar-signal", {
            bubbles: true,
            detail: {
                action: action
            },
        });

        this.dispatchEvent(toolbarSignal);
    }
}

customElements.define("toolbar-element", ToolbarElement);

