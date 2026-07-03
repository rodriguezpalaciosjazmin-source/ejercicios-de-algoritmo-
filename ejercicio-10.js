// Descuento del 15% en compra
var valorCompra = 450000;
var descuento = 0.15; // 15%

var valorDescuento = valorCompra * descuento;
var totalPagar = valorCompra - valorDescuento;

console.log("Valor de la compra: $" + valorCompra.toFixed(2));
console.log("Descuento aplicado: $" + valorDescuento.toFixed(2));
console.log("Total a pagar finalmente: $" + totalPagar.toFixed(2));