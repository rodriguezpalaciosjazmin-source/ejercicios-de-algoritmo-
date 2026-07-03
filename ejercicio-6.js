// Compra con descuento e IVA
var valorCompra = 250000;
var descuento = 0.10; // 10%
var iva = 0.19;       // 19%

var valorConDescuento = valorCompra - (valorCompra * descuento);
var valorIva = valorConDescuento * iva;
var totalFactura = valorConDescuento + valorIva;

console.log("Valor de la compra: $" + valorCompra.toFixed(2));
console.log("Valor con descuento: $" + valorConDescuento.toFixed(2));
console.log("Valor del IVA: $" + valorIva.toFixed(2));
console.log("Total a pagar: $" + totalFactura.toFixed(2));
