//14.	Crea un arreglo con varios números y muestra los elementos en orden inverso.


function mostrarInverso() {
    const input = document.getElementById("numeros").value;
    const resultado = document.getElementById("resultado");

    if (input.trim() === "") {
        resultado.textContent = "Por favor ingresa números.";
        return;
    }

    // Convertir
    const arreglo = input.split(",").map(num => Number(num.trim()));

    // Validación
    if (arreglo.some(isNaN)) {
        resultado.textContent = "Error: Solo se aceptan números.";
        resultado.style.color = "red";
        return;
    }

    // Invertir
    const inverso = arreglo.reverse();

    resultado.textContent = "Arreglo en orden inverso: " + inverso.join(", ");
    resultado.style.color = "blue";
}
