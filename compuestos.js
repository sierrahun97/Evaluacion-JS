// 1. pida al usuario lo siguiente: { producto, precio, cantidad} mínimo 3 productos y muestre
// en el navegador la información pedida y el total a pagar de los 3 productos. (1)

let tienda = [];
let total = 0;

for (let i = 1; i <= 3; i++) {
    let nombreProducto = prompt(`Ingrese el nombre del producto #${i}:`);
    let precio = Number(prompt(`Ingrese el precio del producto #${i}: `));
    let cantidad = Number(prompt(`Ingrese la cantidad del producto #${i}: `));

    let totalPago = precio * cantidad;
    total += totalPago;

    tienda.push({
        nombreProducto: nombreProducto,
        precio: precio,
        cantidad: cantidad,
        totalPago: totalPago
    });

}

document.write("Productos ingresados:");

for (let i = 0; i < tienda.length; i++) {
    let p = tienda[i];
    document.write(
        `Producto: ${p.nombreProducto} <br>` +
        `Precio: $${p.precio} <br>` +
        `Cantidad: ${p.cantidad} <br>` +
        `Subtotal: $${p.subtotal} <br><br>`
    );
}

document.write(`Total a pagar: $${total}`)


// 2. Tomando en cuenta el ejercicio anterior, Un supermercado necesita registrar si sus
// clientes han superado el límite de compra permitido para obtener un descuento. Crea una
// función llamada calcularDescuento que reciba el valor total de una compra y
// devuelva un mensaje indicando si el cliente puede acceder al descuento o no. El
// descuento se aplica si la compra es de $100.000 o más. Si el cliente es elegible para el
// descuento, el mensaje debe ser: "Tienes un descuento del 10%". Si no, debe
// devolver "No tienes descuento". (1)

function calcularDescuento(totalCompra) {
    if (totalCompra >= 100000) {
        return "Tienes un descuento del 10%";
    } else {
        return "No tienes descuento";
    }
}


// 3. En una escuela, se necesita llevar un registro de las calificaciones de los estudiantes. Crea
// un programa que permita ingresar 3 las notas de 3 estudiantes, y luego utiliza una función
// llamada calcularPromedio que reciba el array de notas y devuelva el promedio de las
// calificaciones. El programa debe imprimir el promedio final de cada estudiante, y además,
// indicar si el promedio es suficiente para aprobar (el mínimo para aprobar es 3.0). (1)

function calcularPromedio(notas) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    return suma / 3;
}

for (let estudiante = 1; estudiante <= 3; estudiante++) {
    let notas = [];


    for (let i = 1; i <= 3; i++) {
        let nota = Number(prompt(`Ingrese la nota ${i} del estudiante ${estudiante} (0 a 5):`));
        notas.push(nota);
    }

    let promedio = calcularPromedio(notas);
    document.write(`Estudiante ${estudiante} - Promedio: ${promedio} - `);

    if (promedio >= 3.0) {
        document.write("Aprobado<br>");
    } else {
        document.write("Reprobado<br>");
    }
}