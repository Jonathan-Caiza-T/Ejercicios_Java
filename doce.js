//12.	Crea un arreglo con nombres de estudiantes. Pide al usuario uno y muestra si está en la lista.


// Arreglo
const estudiantes = ["Ana", "Luis", "Pedro", "María", "Sofía"];

function verificarEstudiante() {
    const nombreIngresado = document.getElementById("nombre").value.trim();
    const resultado = document.getElementById("resultado");

    if (nombreIngresado === "") {
        resultado.textContent = "Por favor ingresa un nombre.";
        return;
    }

    // Verificamos si está en el arreglo
    if (estudiantes.includes(nombreIngresado)) {
        resultado.textContent = nombreIngresado + " SÍ está en la lista.";
        resultado.style.color = "green";
    } else {
        resultado.textContent = nombreIngresado + " NO está en la lista.";
        resultado.style.color = "red";
    }
}
