//3.	Sacar el promedio de las asignaturas de: inglés, matemática y lengua, el usuario ingresará los valores mediante teclado, 
// Indicar si el estudiante aprueba siempre que la nota sea mayor o igual a 7.

//Del ejercicio anterior, si la nota es menor que 7 indicar que el estudiante reprueba.


function calcularPromedio() {
    const notaIngles = Number(document.getElementById("notaIngles").value);
    const notaMate = Number(document.getElementById("notaMate").value);
    const notaLengua = Number(document.getElementById("notaLengua").value);

    const promedio = (notaIngles + notaMate + notaLengua) / 3;

    let mensaje = `Promedio: ${promedio.toFixed(2)}<br>`;

    if (promedio >= 7) {
        mensaje += "Estado: Aprobado";
    } else {
        mensaje += "Estado: Reprobado";
    }

    document.getElementById("resultado").innerHTML = mensaje;
}