// Tiempo para subir montaña

// 7 metros en 5 horas → velocidad = 7/5 = 1.4 metros por hora
var alturaMontana = 7;
var tiempoTotal = 5;
var velocidad = alturaMontana / tiempoTotal; // metros por hora

var alturaDeseada = 12; // ejemplo de altura diferente
var tiempoNecesario = alturaDeseada / velocidad;

console.log("Velocidad de ascenso: " + velocidad.toFixed(2) + " m/h");
console.log("Para subir " + alturaDeseada + " metros tarda: " + tiempoNecesario.toFixed(2) + " horas");

