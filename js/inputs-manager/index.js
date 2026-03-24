import * as Methods from "./inputsMethods.js";
import * as InputsManager from "./inputsManager.js";

export function initInputsModule() {
    
    const colorPicker = document.querySelector("#colorPicker");
    const colorInputs = document.querySelectorAll('.form input');
    const sample = document.querySelector("#sample");
    const addColor = document.querySelector("#addColor");

    /* INIT ONLOAD */
    Methods.initColor(colorPicker, sample);
    InputsManager.synchronizeColors(colorInputs, (hex) => {
        Methods.updateOutputStyle(hex, {output: sample});
    });
    
}

