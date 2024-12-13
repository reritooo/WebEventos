function iniciarCalendario() {
    let fechaActual = new Date(); // Fecha inicial para mostrar

    // Función principal para cargar el calendario
    function cargarCalendario(fecha) {
        const mesActual = fecha.getMonth(); // 0 es enero
        const anioActual = fecha.getFullYear();

        // Establecemos el nombre del mes y el año
        const opcionesMes = { month: 'long', year: 'numeric' };
        const nombreMes = fecha.toLocaleDateString('es-ES', opcionesMes).toUpperCase();
        document.getElementById('mes-actual').textContent = nombreMes;

        // Limpiar el calendario
        const calendarioGrid = document.querySelector('.calendar-grid');
        calendarioGrid.innerHTML = '';

        // Crear los días vacíos hasta el primer día del mes
        const primerDia = (new Date(anioActual, mesActual, 1).getDay() + 6) % 7; // Ajuste para que el lunes sea el inicio de la semana
        for (let i = 0; i < primerDia; i++) {
            const diaVacio = document.createElement('div');
            diaVacio.classList.add('day-box', 'empty-day');
            calendarioGrid.appendChild(diaVacio);
        }

        // Crear los días del mes
        const diasEnMes = new Date(anioActual, mesActual + 1, 0).getDate(); // Número de días en el mes
        const hoy = new Date(); // Fecha de hoy para resaltar el día actual

        for (let i = 1; i <= diasEnMes; i++) {
            const dia = document.createElement('div');
            dia.classList.add('day-box');
            dia.textContent = i;

            // Resaltar el día actual
            if (
                i === hoy.getDate() &&
                mesActual === hoy.getMonth() &&
                anioActual === hoy.getFullYear()
            ) {
                dia.classList.add('current-day');
            }

            calendarioGrid.appendChild(dia);
        }

        // Añadir días vacíos para completar la cuadrícula
        const totalCeldas = Math.ceil((diasEnMes + primerDia) / 7) * 7;
        for (let i = diasEnMes + primerDia; i < totalCeldas; i++) {
            const diaVacio = document.createElement('div');
            diaVacio.classList.add('day-box', 'empty-day');
            calendarioGrid.appendChild(diaVacio);
        }
    }

    // Función para cambiar el mes
    function cambiarMes(offset) {
        fechaActual.setMonth(fechaActual.getMonth() + offset); // Cambia al mes anterior o siguiente
        cargarCalendario(fechaActual);
    }

    // Botón "Cerrar" para cerrar el calendario
    const closeButton = document.querySelector('.sign-up');
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            if (window.history.length > 1) {
                window.history.back(); // Vuelve a la página anterior
            } else {
                window.location.href = '../explorar-eventos/explorar-eventos.html'; // Página predeterminada
            }
        });
    }

    // Cargar el mes actual al inicio
    cargarCalendario(fechaActual);

    // Eventos para cambiar el mes
    document.getElementById('prev-month').addEventListener('click', () => cambiarMes(-1));
    document.getElementById('next-month').addEventListener('click', () => cambiarMes(1));
}

// Llama a la función principal al cargar la página
window.onload = iniciarCalendario;
