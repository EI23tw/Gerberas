/* script.js */

// Variable para saber si la música ya empezó
let musicaReproduciendo = false;

// --- Funciones para los mensajes cortos (Las flores normales) ---

function mostrarMensaje(mensaje) {
    // Tomamos el texto que configuraste en el HTML y lo ponemos en la caja
    document.getElementById('textoMensaje').innerText = mensaje;
    // Le quitamos la clase 'oculto' para que aparezca en pantalla
    document.getElementById('cajaMensaje').classList.remove('oculto');
    
    // Si la música no está sonando, la encendemos
    if (!musicaReproduciendo) {
        document.getElementById('musicaFondo').play();
        musicaReproduciendo = true;
    }
}

function cerrarMensaje() {
    // Volvemos a esconder la caja de la sorpresa pequeña
    document.getElementById('cajaMensaje').classList.add('oculto');
}


// --- Funciones para la Carta Larga (La flor especial) ---

function mostrarCarta() {
    // Le quitamos la clase 'oculto' a la caja de la carta
    document.getElementById('cajaCarta').classList.remove('oculto');
    
    // Si la música no está sonando, la encendemos
    if (!musicaReproduciendo) {
        document.getElementById('musicaFondo').play();
        musicaReproduciendo = true;
    }
}

function cerrarCarta() {
    // Volvemos a esconder la caja de la carta larga
    document.getElementById('cajaCarta').classList.add('oculto');
}