document.addEventListener('DOMContentLoaded', () => {
    // Obtener el parámetro 'id' de la URL
    const params = new URLSearchParams(window.location.search);
    const eventoId = params.get('id');
  
    // Seleccionar el contenedor donde se mostrarán los detalles del evento
    const detallesEventoContainer = document.querySelector('.detalles-evento');
  
    if (!eventoId) {
      detallesEventoContainer.innerHTML = '<p>Error: No se ha proporcionado un ID de evento.</p>';
      return;
    }
  
    // Función para obtener los detalles del evento desde el backend
    const obtenerDetallesEvento = async (id) => {
      try {
        const response = await fetch(`http://localhost:3000/evento-detalles?id=${id}`);
        if (!response.ok) {
          throw new Error('Error al obtener los detalles del evento');
        }
  
        const evento = await response.json();
        mostrarDetallesEvento(evento);
      } catch (error) {
        detallesEventoContainer.innerHTML = `<p>Error al cargar los detalles del evento: ${error.message}</p>`;
      }
    };
  
    // Función para mostrar los detalles del evento en la página
    const mostrarDetallesEvento = (evento) => {
      detallesEventoContainer.innerHTML = `
        <h2>${evento.titulo}</h2>
        <p>${evento.descripcion}</p>
        <p><strong>Fecha:</strong> ${evento.fecha || 'No disponible'}</p>
        <p><strong>Ubicación:</strong> ${evento.ubicacion || 'No disponible'}</p>
        <a href="inicio.html" class="btn-volver">Volver a eventos</a>
      `;
    };
  
    // Llamar a la función para obtener los detalles del evento
    obtenerDetallesEvento(eventoId);
  });
  