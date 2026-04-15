import { Column } from "./Column.js";

let lines = 0;

export class TableColumn {
    constructor(data) {
        const rowCount = document.querySelector("#rowCount");

        const dataTable = data[0];
        this.tr = document.createElement("tr");
        document.querySelector("thead").appendChild(this.tr);
        
        for (const propertyName in dataTable) {
            const th = new Column(propertyName);
            lines++;
            rowCount.innerHTML = lines;
            this.tr.appendChild(th);
        }
    }
}