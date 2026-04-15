import { capitalizeFirstLetter } from "../utils/helper.js";

export class Column {
    constructor(propertyName) {
        this.th = document.createElement("th");
        this.th.scope = "col";
        this.th.innerHTML = capitalizeFirstLetter(propertyName).replace("_", " ");
        
        return this.th;
    }
}