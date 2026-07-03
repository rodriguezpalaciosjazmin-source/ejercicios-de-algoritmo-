// Factura con 4 artículos + IVA 19%

var articulo1 = 25000;
var cantidad1 = 2;
var articulo2 = 18000;
var cantidad2 = 3;
var articulo3 = 42000;
var cantidad3 = 1;
var articulo4 = 12000;
var cantidad4 = 5;
var iva = 0.19; // 19%

var subtotal = (articulo1 * cantidad1) + (articulo2 * cantidad2) + (articulo3 * cantidad3) + (articulo4 * cantidad4);
var valorIva = subtotal * iva;
var totalFactura = subtotal + valorIva;

console.log("Subtotal sin IVA: $" + subtotal.toFixed(2));
console.log("Valor del IVA: $" + valorIva.toFixed(2));
console.log("Total de la factura: $" + totalFactura.toFixed(2));

