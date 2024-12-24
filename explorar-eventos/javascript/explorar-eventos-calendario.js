// Obtener las fechas y títulos de los eventos y almacenarlos
async function obtenerFechasEventosExplorar() {
    try {
        const response = await fetch('http://localhost:3000/fechas-eventos'); // Llamada al endpoint
        if (!response.ok) {
            throw new Error('Error al obtener los eventos');
        }

        const eventos = await response.json();
        sessionStorage.setItem('eventosExplorar', JSON.stringify(eventos));
    } catch (error) {
        console.error('Error al obtener fechas de eventos para explorar:', error);
    }
}

// Función para asignar clics a los días con eventos
function asignarEventoClickADias() {
    const eventos = JSON.parse(sessionStorage.getItem('eventos')) || []; // Recuperamos eventos guardados
    const diasConEventos = document.querySelectorAll('.calendar-grid .evento-dia'); // Días resaltados

    diasConEventos.forEach((dia, index) => {
        const fechaDia = dia.dataset.fecha; // Recuperamos la fecha asignada como dataset
        const evento = eventos.find(evento => new Date(evento.fecha).toLocaleDateString('en-CA') === fechaDia);

        if (evento) {
            dia.style.cursor = 'pointer'; // Indicamos que el día es clicable
            dia.addEventListener('click', () => {
                // Guardar título y fecha en sessionStorage
                sessionStorage.setItem('tituloEvento', evento.titulo);
                sessionStorage.setItem('fechaEvento', fechaDia);

                // Redirigir a la página de detalles
                window.location.href = '../detalles-eventos/detalles-eventos.html';
            });
        }
    });
}

// Resaltar los días de la semana con eventos
function resaltarDiasConEventosSemanal() {
    const eventos = JSON.parse(sessionStorage.getItem('eventosExplorar')) || [];
    const diasSemana = document.querySelectorAll('.week-days .day'); // Selecciona los días del calendario semanal

    diasSemana.forEach(dia => {
        const diaFechaTexto = dia.querySelector('.date').textContent;
        const nombreMes = fechaActual.toLocaleString('es-ES', { month: '2-digit' });
        const fechaDia = `${fechaActual.getFullYear()}-${nombreMes}-${diaFechaTexto.padStart(2, '0')}`;
        
        const evento = eventos.find(evento => evento.fecha === fechaDia);

        if (evento) {
            dia.classList.add('evento-dia'); // Añade clase para destacar
            dia.title = evento.titulo; // Muestra el título como tooltip

            // Asignar evento de clic al día
            dia.style.cursor = 'pointer';
            dia.addEventListener('click', () => {
                sessionStorage.setItem('tituloEvento', evento.titulo);
                sessionStorage.setItem('fechaEvento', evento.fecha);
                window.location.href = '../detalles-eventos/detalles-eventos.html'; // Redirige a detalles
            });
        }
    });
}

// Actualizar el calendario semanal con eventos
async function actualizarEventosSemanal() {
    await obtenerFechasEventosExplorar();
    resaltarDiasConEventosSemanal();
}

// Llama a las funciones al cargar la página
document.addEventListener('DOMContentLoaded', async () => {
    await actualizarEventosSemanal();
});
