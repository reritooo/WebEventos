function iniciarCalendarioSemanal() {
    let fechaActual = new Date(); // Fecha inicial para mostrar

    // Función principal para cargar el calendario semanal
    function cargarCalendarioSemanal(fecha) {
        const inicioSemana = new Date(fecha);
        inicioSemana.setDate(fecha.getDate() - fecha.getDay() + 1); // Ajustar al lunes (inicio de la semana)

        const semanaHeader = document.getElementById('semana-actual');
        const opcionesFecha = { day: 'numeric', month: 'long', year: 'numeric' };
        const inicioTexto = inicioSemana.toLocaleDateString('es-ES', opcionesFecha);
        const finSemana = new Date(inicioSemana);
        finSemana.setDate(inicioSemana.getDate() + 6);
        const finTexto = finSemana.toLocaleDateString('es-ES', opcionesFecha);

        // Mostrar el rango de fechas de la semana
        semanaHeader.textContent = `${inicioTexto} - ${finTexto}`;

        // Limpiar los días de la semana
        const weekDaysContainer = document.querySelector('.week-days');
        weekDaysContainer.innerHTML = '';

        const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
        const hoy = new Date();

        // Crear los días de la semana
        for (let i = 0; i < 7; i++) {
            const dia = document.createElement('div');
            dia.classList.add('day');

            // Calcular la fecha del día
            const fechaDia = new Date(inicioSemana);
            fechaDia.setDate(inicioSemana.getDate() + i);

            // Añadir el nombre del día
            const diaNombre = document.createElement('span');
            diaNombre.classList.add('day-name');
            diaNombre.textContent = diasSemana[i];
            dia.appendChild(diaNombre);

            // Añadir la fecha del día
            const diaFecha = document.createElement('span');
            diaFecha.classList.add('date');
            diaFecha.textContent = fechaDia.getDate();
            dia.setAttribute('data-date', fechaDia.toISOString().split('T')[0]);
            dia.appendChild(diaFecha);

            // Resaltar el día actual
            if (
                fechaDia.getDate() === hoy.getDate() &&
                fechaDia.getMonth() === hoy.getMonth() &&
                fechaDia.getFullYear() === hoy.getFullYear()
            ) {
                dia.classList.add('current-day');
            }

            weekDaysContainer.appendChild(dia);
        }
    }

    // Función para cambiar la semana
    function cambiarSemana(offset) {
        fechaActual.setDate(fechaActual.getDate() + offset * 7); // Cambia a la semana anterior o siguiente
        cargarCalendarioSemanal(fechaActual);
    }

    // Cargar la semana actual al inicio
    cargarCalendarioSemanal(fechaActual);

    // Eventos para cambiar la semana
    document.getElementById('prev-month').addEventListener('click', () => cambiarSemana(-1));
    document.getElementById('next-month').addEventListener('click', () => cambiarSemana(1));
}

// Llama a la función principal al cargar la página
document.addEventListener('DOMContentLoaded', iniciarCalendarioSemanal);
