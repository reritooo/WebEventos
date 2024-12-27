document.addEventListener('DOMContentLoaded', () => {
    // Botones del header
    const registroBtn = document.querySelector('.registro');
    const loginBtn = document.querySelector('.boton-inicio-sesion');
    const calendarioBtn = document.querySelector('.Calendario-header');
    const equipoBtn = document.querySelector('.equipo');
    const inicioBtnHeader = document.querySelector('.inicio');
    const uneteAhoraBtn = document.querySelector('.unete-ahora');
    const explorarEventosBtn = document.querySelector('.explorar-eventos');
    const BtnEventosImportantes = document.querySelector('.Eventos-Importantes');
    const BtnNotificaciones = document.querySelector('.Notificaciones');
    //Botones Eventos
    const BtnAnadir = document.querySelector('.btn-ir-anadir');
    const BtnModificar = document.querySelector('.btn-ir-modificar');
    const BtnEliminar = document.querySelector('.btn-ir-eliminar');

  
    // Botones del footer
    const inicioBtnFooter = document.querySelector('.menu-pie .enlace-login'); // Ajusta si el selector no coincide
    const registroBtnFooter = document.querySelector('.menu-pie .enlace-registrarse');
    const calendarioBtnFooter = document.querySelector('.menu-pie .enlace-calendario');
    const eventosBtnFooter = document.querySelector('.menu-pie .enlace-eventos');
    const contactoBtnFooter = document.querySelector('.menu-pie .enlace-conocenos'); // Ahora será "Contacto"
  
    // Botones principales del header
    if (registroBtn) {
      registroBtn.addEventListener('click', () => {
        window.location.href = '../registro/registro.html';
      });
    }
  
    if (loginBtn) {
      loginBtn.addEventListener('click', () => {
        window.location.href = '../login/login.html';
      });
    }
  
    if (calendarioBtn) {
      calendarioBtn.addEventListener('click', () => {
        window.location.href = '../calendario/calendario.html';
      });
    }
  
    if (BtnEventosImportantes) {
      BtnEventosImportantes.addEventListener('click', () => {
        window.location.href = '../explorar-eventos/explorar-eventos.html';
      });
    }
  
    if (BtnNotificaciones) {
      BtnNotificaciones.addEventListener('click', () => {
        window.location.href = '../notificaciones/notificaciones.html';
      });
    }
  
    if (equipoBtn) {
      equipoBtn.addEventListener('click', () => {
        window.location.href = '../sobre-nosotros/sobre-nosotros.html';
      });
    }
  
    if (inicioBtnHeader) {
      inicioBtnHeader.addEventListener('click', () => {
        window.location.href = '../inicio/inicio.html'; // Misma página
      });
    }
  
    if (uneteAhoraBtn) {
      uneteAhoraBtn.addEventListener('click', () => {
        window.location.href = '../registro/registro.html';
      });
    }

  
    // Botones del footer
    if (inicioBtnFooter) {
      inicioBtnFooter.addEventListener('click', () => {
        window.location.href = '../login/login.html'; // Misma página
      });
    }
  
    if (registroBtnFooter) {
      registroBtnFooter.addEventListener('click', () => {
        window.location.href = '../registro/registro.html';
      });
    }
  
    if (calendarioBtnFooter) {
      calendarioBtnFooter.addEventListener('click', () => {
        window.location.href = '../calendario/calendario.html';
      });
    }
  
    if (eventosBtnFooter) {
      eventosBtnFooter.addEventListener('click', () => {
        window.location.href = '../explorar-eventos/explorar-eventos.html';
      });
    }
  
    if (contactoBtnFooter) {
      contactoBtnFooter.addEventListener('click', () => {
        window.location.href = '../contacto/contacto.html';
      });
    }

    //Botones gestionar eventos

    if (BtnAnadir) {
      BtnAnadir.addEventListener('click', () => {
        window.location.href = '../anadir-evento/anadir-evento.html';
      });
    }

    if (BtnEliminar) {
      BtnEliminar.addEventListener('click', () => {
        window.location.href = '../eliminar-evento/eliminar-evento.html';
      });
    }

    if (BtnModificar) {
      BtnModificar.addEventListener('click', () => {
        window.location.href = '../modificar-evento/modificar-evento.html';
      });
    }
  });
  
  document.addEventListener('DOMContentLoaded', async () => {
    const eventosPorPagina = 6;
    let eventos = [];
    let paginaActual = 0;
  
    const listaEventos = document.querySelector('.lista-eventos');
    const flechaIzquierda = document.getElementById('flecha-izquierda');
    const flechaDerecha = document.getElementById('flecha-derecha');
  
    // Función para renderizar una página de eventos
    const renderizarEventos = () => {
      listaEventos.innerHTML = ''; // Limpiar eventos actuales
  
      const inicio = paginaActual * eventosPorPagina;
      const fin = inicio + eventosPorPagina;
      const eventosPagina = eventos.slice(inicio, fin);
  
      eventosPagina.forEach(evento => {
        const eventoDiv = document.createElement('div');
        eventoDiv.classList.add('evento');
        eventoDiv.innerHTML = `
          <div class="titulo-evento">${evento.titulo}</div>
          <div class="descripcion-evento">${evento.descripcion}</div>
          <div class="fecha-evento">Fecha: ${new Date(evento.fecha).toLocaleDateString()}</div>
        `;
  
        // Agregar manejador de clic para redirigir y guardar el título en sessionStorage
        eventoDiv.addEventListener('click', () => {
          sessionStorage.setItem('tituloEvento', evento.titulo); // Guardar el título del evento
          window.location.href = `../detalles-eventos/detalles-eventos.html`; // Redirigir
        });
  
        listaEventos.appendChild(eventoDiv);
      });
  
      // Habilitar o deshabilitar flechas según la página
      flechaIzquierda.disabled = paginaActual === 0;
      flechaDerecha.disabled = fin >= eventos.length;
    };
  
    // Cargar eventos desde el servidor
    const cargarEventos = async () => {
      try {
        const response = await fetch('http://localhost:3000/eventos-destacados');
        if (!response.ok) throw new Error('Error al obtener los eventos destacados');
  
        eventos = await response.json();
        renderizarEventos();
      } catch (error) {
        console.error('Error al cargar los eventos destacados:', error);
      }
    };
  
    // Manejar clic en flecha izquierda
    flechaIzquierda.addEventListener('click', () => {
      if (paginaActual > 0) {
        paginaActual--;
        renderizarEventos();
      }
    });
  
    // Manejar clic en flecha derecha
    flechaDerecha.addEventListener('click', () => {
      if ((paginaActual + 1) * eventosPorPagina < eventos.length) {
        paginaActual++;
        renderizarEventos();
      }
    });
  
    // Inicializar la carga de eventos
    cargarEventos();
  });
  
