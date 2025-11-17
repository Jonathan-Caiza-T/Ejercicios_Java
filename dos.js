//2.	Calcular el área de un cuadrado, un rectángulo, triángulo y círculo solicitando los valores al usuario.

function calcularAreas() {
    const lado = Number(document.getElementById("ladoCuadrado").value);
    const baseRect = Number(document.getElementById("baseRect").value);
    const alturaRect = Number(document.getElementById("alturaRect").value);
    const baseTri = Number(document.getElementById("baseTri").value);
    const alturaTri = Number(document.getElementById("alturaTri").value);
    const radio = Number(document.getElementById("radio").value);

    const areaCuadrado = lado * lado;
    const areaRectangulo = baseRect * alturaRect;
    const areaTriangulo = (baseTri * alturaTri) / 2;
    const areaCirculo = Math.PI * (radio ** 2);

    document.getElementById("resultado").innerHTML = `
        Área del cuadrado: ${areaCuadrado}<br>
        Área del rectángulo: ${areaRectangulo}<br>
        Área del triángulo: ${areaTriangulo}<br>
        Área del círculo: ${areaCirculo.toFixed(2)}
    `;
}
