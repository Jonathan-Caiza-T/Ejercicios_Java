// 6.	Calcular el área y el perímetro de un cuadrado, un rectángulo, 
// triángulo y círculo solicitando los valores al usuario. Si el usuario selecciona 
// triángulo además deberá calcular la hipotenusa.


const figuraSelect = document.getElementById("figura");
const inputsDiv = document.getElementById("inputs");

figuraSelect.addEventListener("change", mostrarInputs);
mostrarInputs();

function mostrarInputs() {
    const figura = figuraSelect.value;

    if (figura === "cuadrado") {
        inputsDiv.innerHTML = `
            <label>Lado:</label>
            <input type="number" id="lado">
        `;
    }
    else if (figura === "rectangulo") {
        inputsDiv.innerHTML = `
            <label>Base:</label>
            <input type="number" id="base">
            <br>
            <label>Altura:</label>
            <input type="number" id="altura">
        `;
    }
    else if (figura === "triangulo") {
        inputsDiv.innerHTML = `
            <label>Cateto A:</label>
            <input type="number" id="catetoA">
            <br>
            <label>Cateto B:</label>
            <input type="number" id="catetoB">
        `;
    }
    else if (figura === "circulo") {
        inputsDiv.innerHTML = `
            <label>Radio:</label>
            <input type="number" id="radio">
        `;
    }
}

function calcular() {
    const figura = figuraSelect.value;
    let area = 0, perimetro = 0, hipotenusa = null;

    if (figura === "cuadrado") {
        const lado = Number(document.getElementById("lado").value);
        area = lado * lado;
        perimetro = lado * 4;
    }

    else if (figura === "rectangulo") {
        const base = Number(document.getElementById("base").value);
        const altura = Number(document.getElementById("altura").value);
        area = base * altura;
        perimetro = 2 * (base + altura);
    }

    else if (figura === "triangulo") {
        const catetoA = Number(document.getElementById("catetoA").value);
        const catetoB = Number(document.getElementById("catetoB").value);

        // Área del triángulo rectángulo
        area = (catetoA * catetoB) / 2;

        // Hipotenusa
        hipotenusa = Math.sqrt(catetoA ** 2 + catetoB ** 2);

        // Perímetro
        perimetro = catetoA + catetoB + hipotenusa;
    }

    else if (figura === "circulo") {
        const radio = Number(document.getElementById("radio").value);
        area = Math.PI * (radio ** 2);
        perimetro = 2 * Math.PI * radio;
    }

    // Mostrar resultados
    let mensaje = `Área: ${area.toFixed(2)}<br>Perímetro: ${perimetro.toFixed(2)}`;

    if (hipotenusa !== null) {
        mensaje += `<br>Hipotenusa: ${hipotenusa.toFixed(2)}`;
    }

    document.getElementById("resultado").innerHTML = mensaje;
}