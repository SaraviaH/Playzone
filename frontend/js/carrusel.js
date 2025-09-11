
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del carrusel
    const contenedor = document.querySelector('.carrusel-pistas');
    const diapositivas = document.querySelectorAll('.carrusel-diapositiva');
    const botonesIndicadores = document.querySelectorAll('.indicador');
    const botonAnterior = document.querySelector('.carrusel-anterior');
    const botonSiguiente = document.querySelector('.carrusel-siguiente');
    const barraProgreso = document.querySelector('.progreso-valor');
    
    // Variables de estado
    let indiceActual = 0;
    let intervalo;
    const tiempoTransicion = 5000; // 5 segundos
    
    // Función para mover el carrusel a una diapositiva específica
    function moverAIndice(indice) {
        // Asegurarse de que el índice esté dentro de los límites
        if (indice < 0) {
            indice = diapositivas.length - 1;
        } else if (indice >= diapositivas.length) {
            indice = 0;
        }
        
        // Actualizar el índice actual
        indiceActual = indice;
        
        // Mover el carrusel
        contenedor.style.transform = `translateX(-${indiceActual * 100}%)`;
        
        // Actualizar indicadores
        botonesIndicadores.forEach((boton, i) => {
            if (i === indiceActual) {
                boton.classList.remove('opacity-50');
                boton.classList.add('opacity-100');
            } else {
                boton.classList.add('opacity-50');
                boton.classList.remove('opacity-100');
            }
        });
        
        // Reiniciar la animación de la barra de progreso
        reiniciarBarraProgreso();
    }
    
    // Función para reiniciar la barra de progreso
    function reiniciarBarraProgreso() {
        barraProgreso.style.animation = 'none';
        void barraProgreso.offsetWidth; // Forzar reflow
        barraProgreso.style.animation = `progreso ${tiempoTransicion}ms linear`;
    }
    
    // Función para avanzar a la siguiente diapositiva
    function siguienteDiapositiva() {
        moverAIndice(indiceActual + 1);
    }
    
    // Iniciar el intervalo para cambio automático
    function iniciarIntervalo() {
        intervalo = setInterval(siguienteDiapositiva, tiempoTransicion);
    }
    
    // Detener el intervalo
    function detenerIntervalo() {
        clearInterval(intervalo);
    }
    
    // Event listeners para los botones de navegación
    botonSiguiente.addEventListener('click', function() {
        detenerIntervalo();
        siguienteDiapositiva();
        iniciarIntervalo();
    });
    
    botonAnterior.addEventListener('click', function() {
        detenerIntervalo();
        moverAIndice(indiceActual - 1);
        iniciarIntervalo();
    });
    
    // Event listeners para los indicadores
    botonesIndicadores.forEach(boton => {
        boton.addEventListener('click', function() {
            detenerIntervalo();
            const indice = parseInt(this.getAttribute('data-indice'));
            moverAIndice(indice);
            iniciarIntervalo();
        });
    });
    
    // Pausar el carrusel cuando el mouse está sobre él
    const carrusel = document.querySelector('.carrusel-contenedor');
    carrusel.addEventListener('mouseenter', detenerIntervalo);
    carrusel.addEventListener('mouseleave', iniciarIntervalo);
    
    // Inicializar el carrusel
    moverAIndice(0);
    iniciarIntervalo();
});