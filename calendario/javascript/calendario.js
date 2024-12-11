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

      // Formato de fecha dd-mm-yyyy
      const fechaDia = `${i < 10 ? '0' + i : i}-${mesActual + 1 < 10 ? '0' + (mesActual + 1) : mesActual + 1}-${anioActual}`;

      // Añadir el atributo de la fecha en formato dd-mm-yyyy
      dia.dataset.fecha = fechaDia;

      // Crear el punto rojo (indicador de evento) solo si hay eventos en el día
      if (existeEventoEnFecha(fechaDia)) {
        const puntoRojo = document.createElement('span');
        puntoRojo.classList.add('punto-rojo');
        dia.appendChild(puntoRojo);
      }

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

  // Función para verificar si existe un evento en la fecha dada
  function existeEventoEnFecha(fecha) {
    // Aquí realizarías una llamada a la base de datos o usarías eventos ya cargados
    // Para efectos de ejemplo, aquí tenemos un arreglo de eventos ficticios
    const eventos = [
      { fecha: '05-12-2024', titulo: 'Evento 1' },
      { fecha: '10-12-2024', titulo: 'Evento 2' },
      // Agregar más eventos según la base de datos
    ];

    // Buscar si la fecha tiene eventos
    return eventos.some(evento => evento.fecha === fecha);
  }

  // Función para cambiar el mes
  function cambiarMes(offset) {
    fechaActual.setMonth(fechaActual.getMonth() + offset); // Cambia al mes anterior o siguiente
    cargarCalendario(fechaActual);
  }

  // Añadir evento de clic a los días
  document.querySelector('.calendar-grid').addEventListener('click', function (e) {
    if (e.target.classList.contains('day-box')) {
      const fechaSeleccionada = e.target.dataset.fecha;

      // Aquí se debe hacer una llamada para obtener los eventos de ese día desde la base de datos
      obtenerEventosPorFecha(fechaSeleccionada);
    }
  });

  // Función para obtener eventos por fecha
  function obtenerEventosPorFecha(fecha) {
    // Aquí deberías realizar una llamada AJAX a tu servidor o consultar la base de datos
    // Ejemplo con fetch:
    fetch(`/api/eventos?fecha=${fecha}`)
      .then(response => response.json())
      .then(eventos => {
        mostrarDetallesEventos(eventos);
      })
      .catch(error => {
        console.error('Error al obtener los eventos:', error);
      });
  }

  // Mostrar los detalles de los eventos
  function mostrarDetallesEventos(eventos) {
    const contenedorDetalles = document.querySelector('#detalles-eventos');
    contenedorDetalles.innerHTML = '';

    eventos.forEach(evento => {
      const eventoCard = document.createElement('div');
      eventoCard.classList.add('evento-card');
      eventoCard.innerHTML = `
        <h3>${evento.titulo}</h3>
        <img src="${evento.imagen}" alt="${evento.titulo}" />
        <p>${evento.descripcion}</p>
        <p><strong>Fecha de inicio:</strong> ${evento.fecha_inicio}</p>
        <p><strong>Fecha de fin:</strong> ${evento.fecha_fin}</p>
        <p><strong>Ubicación:</strong> ${evento.ubicacion}</p>
        <p><strong>Estado:</strong> ${evento.estado}</p>
        <p><strong>Organizador:</strong> ${evento.organizador}</p>
        <img src="${evento.qr_registro}" alt="QR Registro" />
      `;
      contenedorDetalles.appendChild(eventoCard);
    });

    // Mostrar la ventana de detalles (si es un modal, activarlo aquí)
    document.querySelector('.ventana-detalles').classList.add('mostrar');
  }

// Función para redirigir al inicio
function redirigirInicio() {
  window.location.href = '../inicio/inicio.html'; // Redirige al inicio (puedes modificar esta URL si es necesario)
}

// Asignar el evento de clic al botón "CERRAR"
document.getElementById('cerrar-btn').addEventListener('click', redirigirInicio);

  // Cargar el mes actual al inicio
  cargarCalendario(fechaActual);

  // Eventos para cambiar el mes
  document.getElementById('prev-month').addEventListener('click', () => cambiarMes(-1));
  document.getElementById('next-month').addEventListener('click', () => cambiarMes(1));
}

// Llama a la función principal al cargar la página
window.onload = iniciarCalendario;
