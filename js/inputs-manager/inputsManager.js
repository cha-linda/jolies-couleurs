import { hexRegex } from "../helpers/helpers.js";

export const synchronizeColors = (inputs, onColorChange) => {

    const updateAll = (color, targetElement) => {
        inputs.forEach(input =>{
            input.setAttribute("value", color);
            if(input !== targetElement) {
                input.value = color;
                input.setAttribute("value", color);
                input.classList.remove('error');
            } 
        })

        if (typeof onColorChange === "function") onColorChange(color);

    }

    inputs.forEach(input => {
        input.addEventListener("input", () => {
            const newColor = input.value;

            if (input.type === "color") {
                updateAll(newColor, input);
                
            } else {
                if (hexRegex.test(newColor)) updateAll(newColor, input);
                input.classList.toggle("error", !hexRegex.test(newColor));
            }            

        })
    })
}




