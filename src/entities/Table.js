import { TableRow } from "./TableRow.js"

export const numericColumns = [];
export const stringColumns = [];
export let columns = 0;  

export class Table {
    constructor(data) {
        const lineWithoutValues = document.querySelector("#lineWithoutValues");
        const doublonsInput = document.querySelector("#doublonsInput");
        const manageValues = document.querySelector("#manageValues");

        for (let dataRow=0; dataRow < data.length; dataRow++) {
            const dataTable = data[dataRow];

            if (doublonsInput.checked) {
                if (document.querySelector(`#${dataTable["nom"]}`) && document.querySelector(`#${dataTable["prenom"]}`)) {
                    continue;
                } 
            }

            this.tr = document.createElement("tr");
            document.querySelector("tbody").appendChild(this.tr);

            for (const propertyName in dataTable) {
                if (dataTable[propertyName] != "" || dataTable[propertyName].slice(0, 7) != "invalid") {
                    if (numericColumns.includes(propertyName) == false && stringColumns.includes(propertyName) == false) {
                        if (!isNaN(parseInt(dataTable[propertyName]))) {
                            numericColumns.push(propertyName)
                        } else {
                            stringColumns.push(propertyName)
                        }
                    }   
                }

                if (lineWithoutValues.checked && manageValues.checked) {
                    if (dataTable[propertyName] == "" || dataTable[propertyName].slice(0, 7) == "invalid") {
                        this.tr.remove()
                        continue
                    }
                }
                
                if (lineWithoutValues.checked && manageValues.checked) {
                    if (dataTable[propertyName] == "" || dataTable[propertyName].slice(0, 7) == "invalid") {
                        this.tr.remove()
                        continue
                    }
                }

                const td = new TableRow(propertyName, dataTable[propertyName]);

                if (td) {
                    this.tr.appendChild(td);
                }
            }
        }
    }
}