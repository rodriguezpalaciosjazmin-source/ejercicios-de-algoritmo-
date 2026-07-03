// Sueldo base + comisión por ventas

var sueldoBase = 1200000;
var venta1 = 800000;
var venta2 = 500000;
var venta3 = 950000;
var comision = 0.10; // 10%

var totalVentas = venta1 + venta2 + venta3;
var valorComision = totalVentas * comision;
var totalRecibir = sueldoBase + valorComision;

console.log("Total de ventas: $" + totalVentas.toFixed(2));
console.log("Comisión por ventas: $" + valorComision.toFixed(2));
console.log("Total a recibir en el mes: $" + totalRecibir.toFixed(2));
