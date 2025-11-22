// --- LONGITUD ---
function calcLongitud() {
    let tipo = document.getElementById("tipoLongitud").value;
    let valor = parseFloat(document.getElementById("valorLongitud").value);
    let resultado = "";

    switch (tipo) {
        case "m-cm":
            resultado = valor + " m → " + (valor * 100) + " cm";
            break;
        case "cm-m":
            resultado = valor + " cm → " + (valor / 100) + " m";
            break;
        case "km-m":
            resultado = valor + " km → " + (valor * 1000) + " m";
            break;
        case "m-km":
            resultado = valor + " m → " + (valor / 1000) + " km";
            break;
    }

    document.getElementById("resLongitud").textContent = resultado;
}

function limpiarLongitud() {
    document.getElementById("valorLongitud").value = "";
    document.getElementById("resLongitud").textContent = "";
}


// --- TEMPERATURA ---
function calcTemp() {
    let tipo = document.getElementById("tipoTemp").value;
    let valor = parseFloat(document.getElementById("valorTemp").value);
    let resultado = "";

    switch (tipo) {
        case "c-f":
            resultado = valor + " °C → " + ((valor * 9 / 5) + 32).toFixed(2) + " °F";
            break;
        case "f-c":
            resultado = valor + " °F → " + ((valor - 32) * 5 / 9).toFixed(2) + " °C";
            break;
        case "c-k":
            resultado = valor + " °C → " + (valor + 273.15).toFixed(2) + " K";
            break;
        case "k-c":
            resultado = valor + " K → " + (valor - 273.15).toFixed(2) + " °C";
            break;
    }

    document.getElementById("resTemp").textContent = resultado;
}

function limpiarTemp() {
    document.getElementById("valorTemp").value = "";
    document.getElementById("resTemp").textContent = "";
}
