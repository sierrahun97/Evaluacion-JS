// Ejercicios Arrays
// 1. Guarda en un Array 6 frutas y muestra en el navegador cuales están guardadas en las
// posiciones pares e impares. (0,5) usar prompt, ciclo y condicional
let frutas = [];
for (let i = 0; i < 6; i++) {
    frutas[i] = prompt("Ingresa la fruta #: " + (i + 1));

}


for (let i = 0; i < frutas.length; i++) {
    if (i % 2 === 0) {
        document.write(i + ":" + frutas[i] + " es una fruta PAR. <br> ")
    } else {
        document.write(i + ":" + frutas[i] + " es una fruta IMPAR. <br> ")
    }
}
// 2. Llene un array con mínimo 5 números al azar ingresandolos por el navegador, y
// muestre cual es el mayor, cuál es el menor y el promedio de los números
// ingresados. (0,5) usar prompt, ciclo y condicional o Math

let numeros = [];
for (let i = 0; i < 5; i++) {
    numeros[i] = Number(prompt("Ingresa el número al azar #: " + (i + 1)));
}
let mayor = Math.max(...numeros);
let menor = Math.min(...numeros);
let suma = 0;
for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
}

let promedio = suma / 5;

document.write(`El numero mayor es:  + ${mayor} <br>
                El numero menor es: " + ${menor} <br>
                El promedio de los numero es: ${promedio}<br>`);



// 3. Del siguiente arreglo [“zanahoria”,”banano”,”manzana”,”pera”,”cebolla”,”papa”,”fresas”,”Ajo”,”Sandia”]
//  muestre solo las frutas en el navegador. (0,5) usar ciclo y condicional
let alimentos = ["zanahoria", "banano", "manzana", "pera", "cebolla", "papa", "fresas", "Ajo", "Sandia"]
for (let i = 0; i < alimentos.length; i++) {
    if (
        alimentos[i] === "banano" ||
        alimentos[i] === "manzana" ||
        alimentos[i] === "pera" ||
        alimentos[i] === "fresas" ||
        alimentos[i] === "Sandia"
    ) {
        document.write(alimentos[i] + "<br>");
    }
}


// 4. Del arreglo empleados = [
// {nombre:”pedro”, salario:5.000.000, profesión: “Abogado”} ,
// {nombre:”Angie”, salario:3.900.000, profesión: “Odontóloga”} ,
// {nombre:”Luis”, salario:2.500.000, profesión: “Asesor Bancario”},
// {nombre:”Lina”, salario:4.500.000, profesión: “Psicoloca”}
// ]
// Muestre en el navegador la suma total de los salarios, corrija el nombre de la
// profesión de Lina, agregue una clave llamada area_de_trabajo y asígnele un
// área. (1) no modificar el arreglo empleado.

let empleados = [
    { nombre: "pedro", salario: 5000000, profesión: "Abogado" },
    { nombre: "Angie", salario: 3900000, profesión: "Odontóloga" },
    { nombre: "Luis", salario: 2500000, profesión: "Asesor Bancario" },
    { nombre: "Lina", salario: 4500000, profesión: "Psicoloca" }
]
let suma_salarios = 0;

for (let i = 0; i < empleados.length; i++) {
    let empleado = { ...empleados[i] };

    if (empleado.nombre === "Lina") {
        empleado.profesión = "Psicóloga";
    }

    if (empleado.profesión === "Abogado") {
        empleado.area_de_trabajo = "Legal";
    } else if (empleado.profesión === "Odontóloga") {
        empleado.area_de_trabajo = "Salud";
    } else if (empleado.profesión === "Asesor Bancario") {
        empleado.area_de_trabajo = "Finanzas";
    } else if (empleado.profesión === "Psicóloga") {
        empleado.area_de_trabajo = "Recursos Humanos";
    }
    suma_salarios += empleado.salario;

    document.write(
        `Nombre: ${empleado.nombre}<br>` +
        `Salario: $${empleado.salario}<br>` +
        `Profesión: ${empleado.profesión}<br>` +
        `Área de trabajo: ${empleado.area_de_trabajo}<br><br>`
    );
}
document.write(`Suma total de salarios: $${suma_salarios} <br><br>`);


// // 5. Del ejercicio anterior ordene de mayor a menor los empleados teniendo en cuenta
// // el salario. (0,5) usar métodos de los arrays

let empleadosOrdenados = empleados.slice();

empleadosOrdenados.sort(function (a, b) {
    return b.salario - a.salario;
});

document.write("Empleados ordenados por salario (mayor a menor) <br>");

for (let i = 0; i < empleadosOrdenados.length; i++) {
    let empleado = { ...empleadosOrdenados[i] };

    if (empleado.nombre === "Lina") {
        empleado.profesión = "Psicóloga";
    }

    if (empleado.profesión === "Abogado") {
        empleado.area_de_trabajo = "Legal";
    } else if (empleado.profesión === "Odontóloga") {
        empleado.area_de_trabajo = "Salud";
    } else if (empleado.profesión === "Asesor Bancario") {
        empleado.area_de_trabajo = "Finanzas";
    } else if (empleado.profesión === "Psicóloga") {
        empleado.area_de_trabajo = "Recursos Humanos";
    }


    document.write(
        `Nombre: ${empleado.nombre}<br>` +
        `Salario: $${empleado.salario}<br>` +
        `Profesión: ${empleado.profesión}<br>` +
        `Área de trabajo: ${empleado.area_de_trabajo}<br><br>`
    );
}