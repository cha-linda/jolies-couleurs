export class InteractionHandler {
    constructor({appendAlert, data, alertComponent, storageKey} = {}) {
        this.data = data;
        this.appendAlert = appendAlert;
        this.alertComponent = alertComponent;
        this.storageKey = storageKey;
    }
    _renderAlert(message, isError=false) {
        const alertComponent = new this.alertComponent();
        alertComponent.innerText = message;
        alertComponent.isError = isError;
        console.log(isError);
        this.appendAlert.append(alertComponent);
    }
    async copy() {
        try {
            await navigator.clipboard.writeText(this.data);
            this._renderAlert("Lien copié dans le presse papier avec succès !", false);

        } catch(error) {
            this._renderAlert("Oops, le lien nn'a pas été copié.", false);
            console.error(error);      
        }

    }
    save() {
        try {
            localStorage.clear();
            localStorage.setItem(this.storageKey, this.data);
            this._renderAlert("Enregistré avec succès dans le navigateur !");
        } catch(error) {
            this._renderAlert("Oops, l'enregistrement à échoué :(", true);
            console.error(error); 
        }
    }

    exportFromUrl(eventTarget) {
        try {
            let colors = this.data.hash.replaceAll("#", "-").slice(1);
            console.log(eventTarget, colors)
            eventTarget.href = "https://coolors.co/" + colors;
        } catch(error) {
            this._renderAlert("Oops, une erreur est survennue :(");
            console.error(error); 
        }
    }

    exportFromCard(eventTarget) {
        try {
            let colors = Object.values(this.data).join('').replaceAll("#", "-").slice(1);
            console.log(eventTarget, colors)
            eventTarget.href = "https://coolors.co/" + colors;
        } catch(error) {
            this._renderAlert("Oops, une erreur est survennue :(");
            console.error(error); 
        }        
    }


}