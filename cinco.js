// 5.	Del ejercicio anterior indicar lo siguiente:
// •	10 = Satisfactorio (beca) y aprueba
// •	8 y 9 = Muy buena, y aprueba
// •	7 y 7.99 = Buena, y aprueba
// •	Menor 7 = regular y reprueba


function calcularPromedio() {
    const notaIngles = Number(document.getElementById("notaIngles").value);
    const notaMate = Number(document.getElementById("notaMate").value);
    const notaLengua = Number(document.getElementById("notaLengua").value);

    const promedio = (notaIngles + notaMate + notaLengua) / 3;

    let mensaje = `Promedio: ${promedio.toFixed(2)}<br>`;

    if (promedio === 10) {
        mensaje += "Calificación: Satisfactorio (Beca) – Aprobado";
    } else if (promedio >= 8 && promedio <= 9.99) {
        mensaje += "Calificación: Muy buena – Aprobado";
    } else if (promedio >= 7 && promedio <= 7.99) {
        mensaje += "Calificación: Buena – Aprobado";
    } else {
        mensaje += "Calificación: Regular – Reprobado";
    }

    document.getElementById("resultado").innerHTML = mensaje;
}
