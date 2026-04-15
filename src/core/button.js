import { Table } from "../entities/Table.js";
import { TableColumn } from "../entities/TableColumn.js";
import { cleanTable, cleanTableColumn } from "../utils/helper.js";

// Constantes

const cleanButton = document.querySelector(".btn-clean");
const fileInput = document.querySelector("#fileInput");

// Functions

function onClick() {
    const file = fileInput.files[0];
    if (file) {
        Papa.parse(file, {
                header: true,
                complete: function(results) {
                    cleanTable();
                    cleanTableColumn();
                    const data = results.data.filter(row => row.id);
                    new TableColumn(data);
                    new Table(data);
                },  
                error: function(error) {
                console.error('Error parsing CSV:', error);
            }
        });
    }
}

cleanButton.addEventListener("click", onClick);