//13.	Crea un arreglo de números y muestra cuál es el mayor.

function encontrarMayor() {
    const input = document.getElementById("numeros").value;
    const resultado = document.getElementById("resultado");

    if (input.trim() === "") {
        resultado.textContent = "Por favor ingresa al menos un número.";
        return;
    }

    // Convertimos la cadena en arreglo de números
    const arreglo = input.split(",").map(num => Number(num.trim()));

    // Validación
    if (arreglo.some(isNaN)) {
        resultado.textContent = "Error: Solo se aceptan números.";
        resultado.style.color = "red";
        return;
    }

    // Encontrar el número mayor
    const mayor = Math.max(...arreglo);

    resultado.textContent = "El número mayor es: " + mayor;
    resultado.style.color = "green";
}
