// Préstamo con interés anual 5%

var montoPrestamo = 3000000;
var tasaAnual = 0.05; // 5% anual
var plazoAnios = 5;

var interesAnual = montoPrestamo * tasaAnual;
var interesTrimestre = interesAnual / 4;
var interesMensual = interesAnual / 12;
var totalIntereses = interesAnual * plazoAnios;
var totalPagar = montoPrestamo + totalIntereses;

console.log("Intereses en 1 año: $" + interesAnual.toFixed(2));
console.log("Intereses en el tercer trimestre: $" + interesTrimestre.toFixed(2));
console.log("Intereses en el primer mes: $" + interesMensual.toFixed(2));
console.log("Total a pagar incluyendo intereses: $" + totalPagar.toFixed(2));