// Producto con descuento e IVA 19%

var precioUnitario = 85000;
var cantidad = 4;
var descuento = 0.10; // 10%
var iva = 0.19;       // 19%

var subtotal = precioUnitario * cantidad;
var valorConDescuento = subtotal - (subtotal * descuento);
var valorIva = valorConDescuento * iva;
var precioNeto = valorConDescuento + valorIva;

console.log("Subtotal sin descuento ni IVA: $" + subtotal.toFixed(2));
console.log("Valor del IVA (19%): $" + valorIva.toFixed(2));
console.log("Precio neto a pagar: $" + precioNeto.toFixed(2));