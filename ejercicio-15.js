 // Venta con IVA y cálculo de cambio

var montoVenta = 320000;
var iva = 0.19; // 19%
var dineroRecibido = 400000;

var valorIva = montoVenta * iva;
var totalPagar = montoVenta + valorIva;
var cambio = dineroRecibido - totalPagar;

console.log("Monto de la venta: $" + montoVenta.toFixed(2));
console.log("IVA calculado: $" + valorIva.toFixed(2));
console.log("Total a pagar: $" + totalPagar.toFixed(2));
console.log("Dinero entregado por el cliente: $" + dineroRecibido.toFixed(2));
console.log("Cambio a devolver: $" + cambio.toFixed(2));