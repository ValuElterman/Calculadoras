let expresionActual = '';
let memoria = 0;

function agregarAlResultado(valor) {
    expresionActual += valor;
    document.getElementById('resultado').textContent = expresionActual;
}

function limpiarResultado() {
    expresionActual = '';
    document.getElementById('resultado').textContent = '';
}

function manejarBoton(botonTocado) {
    const valor = botonTocado.value;
    const resultadoDiv = document.getElementById('resultado');

    switch (valor) {
        case 'C':
            limpiarResultado();
            break;
        case '⌫':
            // Elimina el último carácter de la cadena
            expresionActual = expresionActual.slice(0, -1);
            resultadoDiv.textContent = expresionActual;
            break;
        case '=':
            if (expresionActual) 
            {
                const resultado = eval(expresionActual);
                resultadoDiv.textContent = resultado;
                expresionActual = resultado.toString();
            }
            break;
        case 'M+':
            if (expresionActual) 
            {
                memoria += (+(expresionActual));
            }
            break;
        case 'M-':
            if (expresionActual) 
            {
                memoria -= (+(expresionActual));
            }
            break;
        case 'MR': // Memory Recall
            expresionActual = memoria.toString();
            resultadoDiv.textContent = expresionActual;
            break;
        default:
            // For numbers and operators
            agregarAlResultado(valor);
            break;
    }
}