// Declaración de variables
let num1 = 15;
let num2 = 4;

// Realización de las operaciones requeridas
let suma = num1 + num2;
let resta = num1 - num2;
let division = num1 / num2;
let exponente = num1 ** num2;

// Referencia al elemento HTML donde imprimiremos
const contenedor = document.getElementById('resultados');

// Inyección de resultados en el DOM
contenedor.innerHTML = `
    <p>Valor A: <span>${num1}</span></p>
    <p>Valor B: <span>${num2}</span></p>
    <hr>
    <p>Suma: <span>${suma}</span></p>
    <p>Resta: <span>${resta}</span></p>
    <p>División: <span>${division.toFixed(2)}</span></p>
    <p>Exponencial: <span>${exponente}</span></p>
`;