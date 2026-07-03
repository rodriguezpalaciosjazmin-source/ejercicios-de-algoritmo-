 // Calificación final por porcentajes

var parcial1 = 3.8;
var parcial2 = 4.2;
var parcial3 = 3.5;
var examenFinal = 4.0;
var trabajoFinal = 4.5;

var promedioParciales = (parcial1 + parcial2 + parcial3) / 3;
var calificacionFinal = (promedioParciales * 0.55) + (examenFinal * 0.30) + (trabajoFinal * 0.15);

console.log("Promedio parciales: " + promedioParciales.toFixed(2));
console.log("Calificación final de la materia: " + calificacionFinal.toFixed(2));

