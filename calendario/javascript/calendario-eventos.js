// Función para obtener las fechas y títulos de los eventos desde el endpoint y guardarlas
async function obtenerFechasEventos() {
    try {
        const response = await fetch('http://localhost:3000/fechas-eventos'); // Llamada al endpoint
        if (!response.ok) {
            throw new Error('Error al obtener los eventos');
        }

        const eventos = await response.json(); // Obtenemos el JSON con fechas y títulos
        sessionStorage.setItem('eventos', JSON.stringify(eventos)); // Guardamos eventos completos en sessionStorage
    } catch (error) {
        console.error('Error al obtener fechas de eventos:', error);
    }
}

// Función para resaltar los días con eventos
async function cargarEventosFinalizados() {
    try {
        const response = await fetch('http://localhost:3000/eventos-finalizados');
        if (!response.ok) {
            throw new Error('Error al obtener los eventos finalizados');
        }
        const eventosFinalizados = await response.json();
        return eventosFinalizados;
    } catch (error) {
        console.error('Error al cargar los eventos finalizados:', error);
        return [];
    }
}


// Función para asignar clics a los días con eventos
function asignarEventoClickADias() {
    const eventos = JSON.parse(sessionStorage.getItem('eventos')) || []; // Recuperamos eventos guardados
    const eventosFinalizados = JSON.parse(sessionStorage.getItem('eventosFinalizados')) || []; // Recuperamos eventos finalizados
    const diasConEventos = document.querySelectorAll('.calendar-grid .day-box:not(.empty-day)'); // Días válidos

    diasConEventos.forEach((dia) => {
        const fechaDia = dia.dataset.fecha; // Recuperamos la fecha asignada como dataset
        const evento = eventos.find(evento => new Date(evento.fecha).toLocaleDateString('en-CA') === fechaDia);
        const eventoFinalizado = eventosFinalizados.find(evento => new Date(evento.fecha).toLocaleDateString('en-CA') === fechaDia);

        if (evento || eventoFinalizado) {
            dia.style.cursor = 'pointer'; // Indicamos que el día es clicable

            dia.addEventListener('click', async () => {
                // Verificar si el usuario ha iniciado sesión
                const rolUsuario = sessionStorage.getItem('rol');
                if (!rolUsuario) {
                    // Mostrar alerta si no hay sesión activa
                    await Swal.fire({
                        icon: 'warning',
                        title: 'Acceso Restringido',
                        text: 'Debe iniciar sesión para ver los detalles de este evento.',
                        showCancelButton: true,
                        confirmButtonText: 'Iniciar Sesión',
                        cancelButtonText: 'Cancelar',
                        confirmButtonColor: '#FF6B6B',
                        cancelButtonColor: '#B0BEC5',
                    }).then((result) => {
                        if (result.isConfirmed) {
                            window.location.href = '../login/login.html'; // Redirige al login
                        }
                    });
                    return; // Salir de la función si no hay sesión
                }

                // Determinar si el evento es activo o finalizado
                const eventoSeleccionado = evento || eventoFinalizado;

                // Guardar título y fecha en sessionStorage
                sessionStorage.setItem('tituloEvento', eventoSeleccionado.titulo);
                sessionStorage.setItem('fechaEvento', fechaDia);

                // Redirigir a la página de detalles del evento
                window.location.href = '../detalles-eventos/detalles-eventos.html';
            });
        }
    });
}

async function resaltarDiasConEventos() {
    const eventos = JSON.parse(sessionStorage.getItem('eventos')) || [];
    const fechasCalendario = JSON.parse(sessionStorage.getItem('fechasCalendario')) || [];

    // Cargar los eventos finalizados desde el endpoint
    const eventosFinalizados = await cargarEventosFinalizados();
    sessionStorage.setItem('eventosFinalizados', JSON.stringify(eventosFinalizados)); // Guardar eventos finalizados en sessionStorage

    const diasDelCalendario = document.querySelectorAll('.calendar-grid .day-box:not(.empty-day)'); // Días válidos

    diasDelCalendario.forEach((dia, index) => {
        const fechaDia = fechasCalendario[index]; // Fecha en formato YYYY-MM-DD
        const evento = eventos.find(evento => new Date(evento.fecha).toLocaleDateString('en-CA') === fechaDia);
        const eventoFinalizado = eventosFinalizados.find(evento => new Date(evento.fecha).toLocaleDateString('en-CA') === fechaDia);

        if (eventoFinalizado) {
            // Resaltar días con eventos finalizados
            dia.classList.add('evento-finalizado'); // Clase especial para eventos finalizados
            dia.title = `Finalizado: ${eventoFinalizado.titulo}`; // Información adicional
            dia.dataset.fecha = fechaDia; // Guarda la fecha como dataset
        } else if (evento) {
            // Resaltar días con eventos activos
            dia.classList.add('evento-dia'); // Clase para eventos activos
            dia.title = evento.titulo; 
            dia.dataset.fecha = fechaDia; // Guarda la fecha como dataset
        }
    });

    // Asignar evento de clic después de resaltar
    asignarEventoClickADias();
}

// Actualizar los eventos y resaltar
async function actualizarEventosCalendario() {
    await obtenerFechasEventos();
    resaltarDiasConEventos();
}

// Llamadas a las funciones al cargar el DOM
document.addEventListener('DOMContentLoaded', async () => {
    await actualizarEventosCalendario();
});
