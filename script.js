var pantalla = document.getElementById('pantalla');

function agregarNumero(valor) {
    if (pantalla.value === '0') {
        pantalla.value = valor; 
    } else {
        pantalla.value = pantalla.value + valor; 
    }
}

function agregarOperador(operador) {
    pantalla.value = pantalla.value + operador;
}

function limpiarPantalla() {
    pantalla.value = '0';
}

function calcular() {
    try {
        pantalla.value = eval(pantalla.value);
    } catch (error) {
        pantalla.value = 'Error';
        setTimeout(limpiarPantalla, 1500); 
    }
}