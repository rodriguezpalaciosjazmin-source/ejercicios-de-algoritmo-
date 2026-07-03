//  Estudiante con 5 notas y promedio

var nombre = "Carlos Pérez";
var programa = "Análisis y Desarrollo de Software";
var ficha = "2876543";
var nota1 = 3.5;
var nota2 = 4.0;
var nota3 = 3.8;
var nota4 = 4.2;
var nota5 = 3.9;

var promedioFinal = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;

console.log("Nombre del estudiante: " + nombre);
console.log("Programa de formación: " + programa);
console.log("Número de ficha: " + ficha);
console.log("Promedio final: " + promedioFinal.toFixed(2));