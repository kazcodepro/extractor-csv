export function cleanTable() {
    const tbody = document.querySelector("tbody");
    const tr = document.querySelectorAll("tr");

    for (let i=0; i < tr.length; i++) {
        if (tr[i].parentNode == tbody) {
            tbody.removeChild(tr[i]);
        } 
    }
}

export function cleanTableColumn() {
    const thead = document.querySelector("thead");
    const tr = document.querySelectorAll("tr");

    for (let i=0; i < tr.length; i++) {
        if (tr[i].parentNode === thead) {
            thead.removeChild(tr[i]);
        } 
    }
}

export function capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}