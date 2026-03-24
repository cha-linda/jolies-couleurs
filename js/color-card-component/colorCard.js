import * as Methods from "./colorCardMethods.js";

export class ColorCard extends HTMLElement {
  
  #colorContext;
  #isLight;

  constructor() {
    super();
    this.#isLight = false;
    this.#colorContext = {
      baseColor: "",
      shadeColor: "",
      complementaryColor: "",
    };
    this.innerHTML = `
        <p class="color-hex"></p>
        <div class="tints complementary"></div>
        <div class="tints shade"></div>
        <toolbar-element></toolbar-element>

    `;
  }

  setupColor(hex) {
    this.#isLight = Methods.isLightColor(hex);
    this.#colorContext = {
      baseColor: hex,
      shadeColor: Methods.getShade(hex, this.#isLight),
      complementaryColor: Methods.calcComplementaryRGB(hex),
    };
    this.style.setProperty("--baseColor", this.#colorContext.baseColor);
    this.classList.toggle("light-color", this.#isLight);
    this.classList.toggle("dark-color", !this.#isLight);
    this.querySelector(".color-hex").innerText = this.#colorContext.baseColor;
    this.querySelector(".complementary").style.setProperty(
      "--complementaryColor",
      this.#colorContext.complementaryColor,
    );
    this.querySelector(".shade").style.setProperty(
      "--shadeColor",
      this.#colorContext.shadeColor,
    );
  }

  get colorContext() { return this.#colorContext; }
}
customElements.define("color-card", ColorCard);
/*
  deleteColor() {
  const deleteEvent = new CustomEvent("color-deleted", {
    detail: { hex: this.#colorContext.baseColor },
    bubbles: true,
  });
  this.dispatchEvent(deleteEvent);
copyColor() {
  const copyEvent = new CustomEvent("copy-color", {
    detail: { hex: this.#colorContext.baseColor },
    bubbles: true,
  });
  this.dispatchEvent(deleteEvent);
}
exportColor() {
  const copyEvent = new CustomEvent("export-color", {
    detail: { hex: this.#colorContext.join() },
    bubbles: true,
  });
  this.dispatchEvent(deleteEvent);
}*/


