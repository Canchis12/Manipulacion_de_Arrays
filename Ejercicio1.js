const prompt = require("prompt-sync")();

let total = parseFloat(prompt("Ingrese el valor total de la cuenta: "));
let porcentaje = parseFloat(prompt("Ingrese el porcentaje de propina: "));

function calcularPropinas(total, porcentaje){
    let total_propi = total * (porcentaje / 100);
    return total_propi;
}

let total_cuent = calcularPropinas(total, porcentaje) + total;

console.log("El valor a pagar es de $: $" + total_cuent.toFixed(2));
