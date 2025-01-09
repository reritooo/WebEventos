// Función para obtener las fechas y títulos de los eventos desde el endpoint y guardarlas
async function obtenerFechasEventos() {
    try {
        const response = await fetch('http://localhost:3000/fechas-eventos'); 
        if (!response.ok) {
            throw new Error('Error al obtener los eventos');
        }

        const eventos = await response.json();
        sessionStorage.setItem('eventos', JSON.stringify(eventos)); 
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
    const eventos = JSON.parse(sessionStorage.getItem('eventos')) || []; 
    const eventosFinalizados = JSON.parse(sessionStorage.getItem('eventosFinalizados')) || []; 
    const diasConEventos = document.querySelectorAll('.calendar-grid .day-box:not(.empty-day)'); 

    diasConEventos.forEach((dia) => {
        const fechaDia = dia.dataset.fecha; 
        const evento = eventos.find(evento => new Date(evento.fecha).toLocaleDateString('en-CA') === fechaDia);
        const eventoFinalizado = eventosFinalizados.find(evento => new Date(evento.fecha).toLocaleDateString('en-CA') === fechaDia);

        if (evento || eventoFinalizado) {
            dia.style.cursor = 'pointer';

            dia.addEventListener('click', async () => {
                
                const rolUsuario = sessionStorage.getItem('rol');
                if (!rolUsuario) {
                    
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
                            window.location.href = '../login/login.html';
                        }
                    });
                    return; 
                }

                
                const eventoSeleccionado = evento || eventoFinalizado;

                sessionStorage.setItem('tituloEvento', eventoSeleccionado.titulo);
                sessionStorage.setItem('fechaEvento', fechaDia);

                window.location.href = '../detalles-eventos/detalles-eventos.html';
            });
        }
    });
}

//Funcion para resaltar los dias con eventos tanto por hacer como finalizados
async function resaltarDiasConEventos() {
    const eventos = JSON.parse(sessionStorage.getItem('eventos')) || [];
    const fechasCalendario = JSON.parse(sessionStorage.getItem('fechasCalendario')) || [];

    const eventosFinalizados = await cargarEventosFinalizados();
    sessionStorage.setItem('eventosFinalizados', JSON.stringify(eventosFinalizados)); 

    const diasDelCalendario = document.querySelectorAll('.calendar-grid .day-box:not(.empty-day)'); 

    diasDelCalendario.forEach((dia, index) => {
        const fechaDia = fechasCalendario[index]; 
        const evento = eventos.find(evento => new Date(evento.fecha).toLocaleDateString('en-CA') === fechaDia);
        const eventoFinalizado = eventosFinalizados.find(evento => new Date(evento.fecha).toLocaleDateString('en-CA') === fechaDia);

        if (eventoFinalizado) {
            
            dia.classList.add('evento-finalizado'); 
            dia.title = `Finalizado: ${eventoFinalizado.titulo}`; 
            dia.dataset.fecha = fechaDia; 
        } else if (evento) {
            dia.classList.add('evento-dia'); 
            dia.title = evento.titulo; 
            dia.dataset.fecha = fechaDia;
        }
    });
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
