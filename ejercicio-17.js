// Colilla de pago con deduccion
var salarioEmpleado = 1500000;
var ahorroProgramado = 80000;
var porcentajeSalud = 0.125; // 12.5%
var porcentajePension = 0.16; // 16%

var valorSalud = salarioEmpleado * porcentajeSalud;
var valorPension = salarioEmpleado * porcentajePension;
var totalDeducciones = ahorroProgramado + valorSalud + valorPension;
var totalRecibir = salarioEmpleado - totalDeducciones;

console.log("Salario del empleado: $" + salarioEmpleado.toFixed(2));
console.log("Ahorro mensual programado: $" + ahorroProgramado.toFixed(2));
console.log("Aporte a Salud (EPS): $" + valorSalud.toFixed(2));
console.log("Aporte a Fondo de Pensiones: $" + valorPension.toFixed(2));
console.log("Total a recibir: $" + totalRecibir.toFixed(2));
