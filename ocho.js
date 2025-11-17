//8.	Mostrar un arreglo en pantalla

function mostrarArreglo() {
    let arreglo = ["Manzana", "Pera", "Uva", "Banano", "Sandía"];

    document.getElementById("resultado").innerHTML =
        "Elementos del arreglo:<br>" + arreglo.join(", ");
}
