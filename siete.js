//7.	Generar la tabla de multiplicar del número que el usuario ingrese por teclado.


function generarTabla() {
    const num = Number(document.getElementById("numero").value);
    let texto = "";

    for (let i = 1; i <= 12; i++) {
        texto += `${num} x ${i} = ${num * i}\n`;
    }

    document.getElementById("resultado").textContent = texto;
}
