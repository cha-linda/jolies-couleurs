export class AlertMessage extends HTMLElement {
    constructor() {
        super();
        this.isError = false;
        this.classList.add("alert-message");
        this.setAttribute("role", "alert");
    }
    connectedCallback() {
        const status = this.isError ? "error" : "success";
        this.classList.add(`${status}`);

        this.lifeCycle = setTimeout(() => {
            let animation = this.animate(
                [
                    { opacity: "1" },
                    { opacity: "0" }
                ], 
                {
                    duration: 300,
                    easing: "ease-in",
                    fill: "forwards"
                },
            );
            animation.onfinish = () => {
                this.remove();
            };
        }, 300000);
    }
    disconnectedCallback() {
        clearTimeout(this.lifeCycle);
    }
}
customElements.define('alert-message', AlertMessage);