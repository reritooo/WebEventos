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

// Función para resaltar los días con eventos en el calendario semanal
async function resaltarDiasConEventosSemana() {
    const eventos = JSON.parse(sessionStorage.getItem('eventos')) || []; 
    const eventosFinalizados = await cargarEventosFinalizados();
    const diasSemana = document.querySelectorAll('.week-days .day'); 

    diasSemana.forEach(dia => {
        const fechaDia = dia.getAttribute('data-date');
        const evento = eventos.find(evento => new Date(evento.fecha).toLocaleDateString('en-CA') === fechaDia); 
        const eventoFinalizado = eventosFinalizados.find(finalizado => new Date(finalizado.fecha).toLocaleDateString('en-CA') === fechaDia); 

        if (eventoFinalizado) {
     
            dia.classList.add('evento-finalizado'); 
            dia.title = `Finalizado: ${eventoFinalizado.titulo}`;
            dia.style.cursor = 'pointer'; 

            dia.addEventListener('click', async () => {
                await mostrarDetallesEvento(eventoFinalizado, fechaDia);
            });
        } else if (evento) {
            dia.classList.add('evento-dia');
            dia.title = evento.titulo;
            dia.style.cursor = 'pointer'; 

           
            dia.addEventListener('click', async () => {
                await mostrarDetallesEvento(evento, fechaDia);
            });
        }
    });
}

// Función para mostrar los detalles del evento
async function mostrarDetallesEvento(evento, fechaDia) {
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

  
    sessionStorage.setItem('tituloEvento', evento.titulo);
    sessionStorage.setItem('fechaEvento', fechaDia);


    window.location.href = '../detalles-eventos/detalles-eventos.html';
}


// Función principal para inicializar el calendario semanal
function iniciarCalendarioSemanal() {
    let fechaActual = new Date(); 

    async function cargarCalendarioSemanal(fecha) {
        const inicioSemana = new Date(fecha);
        inicioSemana.setDate(fecha.getDate() - fecha.getDay() + 1); 

        const semanaHeader = document.getElementById('semana-actual');
        const opcionesFecha = { day: 'numeric', month: 'long', year: 'numeric' };
        const inicioTexto = inicioSemana.toLocaleDateString('es-ES', opcionesFecha);
        const finSemana = new Date(inicioSemana);
        finSemana.setDate(inicioSemana.getDate() + 6);
        const finTexto = finSemana.toLocaleDateString('es-ES', opcionesFecha);

        semanaHeader.textContent = `${inicioTexto} - ${finTexto}`;

        const weekDaysContainer = document.querySelector('.week-days');
        weekDaysContainer.innerHTML = '';

        const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
        const hoy = new Date();

        for (let i = 0; i < 7; i++) {
            const dia = document.createElement('div');
            dia.classList.add('day');

            const fechaDia = new Date(inicioSemana);
            fechaDia.setDate(inicioSemana.getDate() + i);

            const diaNombre = document.createElement('span');
            diaNombre.classList.add('day-name');
            diaNombre.textContent = diasSemana[i];
            dia.appendChild(diaNombre);

            const diaFecha = document.createElement('span');
            diaFecha.classList.add('date');
            diaFecha.textContent = fechaDia.getDate();
            dia.setAttribute('data-date', fechaDia.toISOString().split('T')[0]);
            dia.appendChild(diaFecha);

            if (
                fechaDia.getDate() === hoy.getDate() &&
                fechaDia.getMonth() === hoy.getMonth() &&
                fechaDia.getFullYear() === hoy.getFullYear()
            ) {
                dia.classList.add('current-day');
            }

            weekDaysContainer.appendChild(dia);
        }


        resaltarDiasConEventosSemana();
    }

    function cambiarSemana(offset) {
        fechaActual.setDate(fechaActual.getDate() + offset * 7);
        cargarCalendarioSemanal(fechaActual);
    }

    // Cargar los eventos antes de generar el calendario
    async function inicializarCalendario() {
        await obtenerFechasEventos();
        cargarCalendarioSemanal(fechaActual);
    }

    inicializarCalendario();

    document.getElementById('prev-month').addEventListener('click', () => cambiarSemana(-1));
    document.getElementById('next-month').addEventListener('click', () => cambiarSemana(1));
}

// Llama a la función principal al cargar la página
document.addEventListener('DOMContentLoaded', iniciarCalendarioSemanal);
