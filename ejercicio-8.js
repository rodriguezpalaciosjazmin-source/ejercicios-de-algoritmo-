
// Cálculo de inversión

var capital = 800000;   // capital inicial
var tasaInteres = 0.04; // 4% de interés anual
var tiempo = 3;         // tiempo en años

var ganancia = capital * tasaInteres * tiempo;
var totalFinal = capital + ganancia;

console.log("Ganancia obtenida: $" + ganancia.toFixed(2));
console.log("Total al final del periodo: $" + totalFinal.toFixed(2));
