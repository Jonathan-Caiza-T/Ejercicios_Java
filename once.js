//11.	Crea un arreglo con 5 números y calcula la suma total.

let numeros = [5, 10, 15, 20, 25];

let suma = 0;

// Sumamos todos los números del arreglo
for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
}

console.log("La suma total es: " + suma);
