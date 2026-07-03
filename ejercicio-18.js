// Matrícula en 4 cuotas

var valorMatricula = 2200000;
var cuota1 = 0.40; // 40%
var cuota2 = 0.25; // 25%
var cuota3 = 0.20; // 20%
var cuota4 = 0.15; // 15%

var valorCuota1 = valorMatricula * cuota1;
var valorCuota2 = valorMatricula * cuota2;
var valorCuota3 = valorMatricula * cuota3;
var valorCuota4 = valorMatricula * cuota4;

console.log("Valor total de la matrícula: $" + valorMatricula.toFixed(2));
console.log("Primera cuota (40%): $" + valorCuota1.toFixed(2));
console.log("Segunda cuota (25%): $" + valorCuota2.toFixed(2));
console.log("Tercera cuota (20%): $" + valorCuota3.toFixed(2));
console.log("Cuarta cuota (15%): $" + valorCuota4.toFixed(2));
