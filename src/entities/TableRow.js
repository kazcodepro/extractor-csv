import { numericColumns } from "./Table.js";

export class TableRow {
    constructor(dataName, dataValue) {  
        const spaceInput = document.querySelector("#spaceInput");
        const replaceByVoid = document.querySelector("#replaceByVoid");
        const replaceByValue = document.querySelector("#replaceByValue");
        const manageValues = document.querySelector("#manageValues");

        this.td = document.createElement("td");
        this.td.id = dataName;
        this.td.innerHTML = dataValue;

        if (spaceInput.checked) {
            if (dataName != "date_inscription") {
                this.td.innerHTML = dataValue.replace(/[ .-]/g, "");
            }
        }

        if (replaceByVoid.checked && manageValues.checked) {
            if (dataValue == "" || dataValue.slice(0, 7) == "invalid") {
                this.td.innerHTML = ""
            }
        }

        if (replaceByValue.checked && manageValues.checked) {
            if (dataValue == "" || dataValue.slice(0, 7) == "invalid") {
                if (numericColumns.includes(dataName)) {
                    this.td.innerHTML = "0";
                } else {
                    this.td.innerHTML = "";
                }
            }
        }
        
        return this.td
    }
}