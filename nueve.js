//9.	Cree una función verificar, que pida al usuario un número y muestra si es par o impar.


function verificar() {
    let numero = Number(document.getElementById("numero").value);

    if (numero % 2 === 0) {
        document.getElementById("resultado").innerHTML = "El número " + numero + " es PAR";
    } else {
        document.getElementById("resultado").innerHTML = "El número " + numero + " es IMPAR";
    }
}
