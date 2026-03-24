export const TOOLBAR_CONTEXTS = {
    CARD: [
        {
            tag: "button",
            class: "copy-btn",
            iClass: "i-copy",
            tooltip: "Copier le code hex",
            action: "copy-hex"
        },
        {
            tag: "a",
            class: "export-btn",
            iClass: "i-export",
            tooltip: "Exporter vers Coolors",
            action: "export-color-context-to-coolors"        
        },
        {
            tag: "button",
            class: "delete-btn",
            iClass: "i-delete",
            tooltip: "Supprimer",
            action: "delete-card"        
        }      
    ]

}