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
  
    if (explorarEventosBtn) {
      explorarEventosBtn.addEventListener('click', () => {
        window.location.href = '../explorar-eventos/explorar-eventos.html';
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
  });

document.addEventListener('DOMContentLoaded', () => {
    // Seleccionar elementos del DOM
    const registroBtn = document.querySelector('.registro');
    const inicioSesionBtn = document.querySelector('.boton-inicio-sesion');
    const menuContainer = document.querySelector('.menu-container');
    const bienvenidaDiv = document.createElement('div'); // Crear un contenedor para el mensaje de bienvenida
    const cerrarSesionBtn = document.createElement('button'); // Crear un botón de cerrar sesión
    const inicioBtnFooter = document.querySelector('.menu-pie .enlace-login'); // Ajusta si el selector no coincide
    const registroBtnFooter = document.querySelector('.menu-pie .enlace-registrarse');
    const uneteAhoraBtn = document.querySelector('.unete-ahora');
  
    // Obtener los datos del usuario desde sessionStorage
    const nombreCompleto = sessionStorage.getItem('nombre_completo');
    const tipoUsuario = sessionStorage.getItem('tipo_usuario');
    const rol = sessionStorage.getItem('rol')

    // Si el usuario está logueado
    if (nombreCompleto && tipoUsuario) {
      // Crear el mensaje de bienvenida
      bienvenidaDiv.classList.add('mensaje-bienvenida');
      bienvenidaDiv.textContent = `Bienvenido/a, ${nombreCompleto} (${tipoUsuario}) (${rol})`;
  
      // Estilo del botón de cerrar sesión
      cerrarSesionBtn.textContent = 'Cerrar Sesión';
      cerrarSesionBtn.classList.add('cerrar-sesion-btn');
      cerrarSesionBtn.style.marginLeft = '10px';
  
      // Añadir el mensaje y el botón al contenedor
      const bienvenidaContainer = document.createElement('div');
      bienvenidaContainer.classList.add('bienvenida-container');
      bienvenidaContainer.appendChild(bienvenidaDiv);
      bienvenidaContainer.appendChild(cerrarSesionBtn);
  
      menuContainer.appendChild(bienvenidaContainer);
  
      // Ocultar botones de "Registro" e "Iniciar Sesión"
      if (registroBtn) registroBtn.style.display = 'none';
      if (inicioSesionBtn) inicioSesionBtn.style.display = 'none';
      if (inicioBtnFooter) inicioBtnFooter.style.display = 'none';
      if (registroBtnFooter) registroBtnFooter.style.display = 'none';
      if (uneteAhoraBtn) uneteAhoraBtn.style.display = 'none';
    }
  
    // Acción del botón de cerrar sesión
    cerrarSesionBtn.addEventListener('click', () => {
      // Eliminar datos del sessionStorage
      sessionStorage.clear();
  
      // Redirigir al usuario a la página de inicio de sesión
      window.location.href = '../login/login.html';
    });

    
    
    
    
  });

  document.addEventListener("DOMContentLoaded", function () {
    const solicitudList = document.querySelector(".solicitud-list");
    const prevButton = document.querySelector(".prev-button");
    const nextButton = document.querySelector(".next-button");

    const SOLICITUDES_POR_PAGINA = 2;
    let solicitudes = []; // Array para almacenar todas las solicitudes
    let paginaActual = 1;

// Cargar todas las solicitudes desde el servidor
async function cargarSolicitudes() {
  try {
      const response = await fetch("http://localhost:3000/solicitudes-eventos");
      const todasLasSolicitudes = await response.json();

      // Filtrar las solicitudes con estado 'pendiente'
      solicitudes = todasLasSolicitudes.filter((solicitud) => solicitud.estado_solicitud === "pendiente");

      renderizarSolicitudes(); // Mostrar las solicitudes de la primera página
      actualizarBotonesPaginacion(); // Actualizar el estado de los botones
  } catch (error) {
      console.error("Error al cargar las solicitudes:", error);
  }
}


    // Renderizar las solicitudes en la página actual
    function renderizarSolicitudes() {
        solicitudList.innerHTML = ""; // Limpiar la lista

        // Calcular el índice inicial y final de las solicitudes para la página actual
        const inicio = (paginaActual - 1) * SOLICITUDES_POR_PAGINA;
        const fin = inicio + SOLICITUDES_POR_PAGINA;

        const solicitudesPagina = solicitudes.slice(inicio, fin); // Obtener las solicitudes de la página actual

        // Renderizar las solicitudes
        solicitudesPagina.forEach((solicitud) => {
            const solicitudItem = document.createElement("li");
            solicitudItem.classList.add("solicitud-item");
            solicitudItem.innerHTML = `
                <div class="solicitud-header">
                    ${solicitud.titulo} - <strong>${solicitud.estado_solicitud}</strong>
                </div>
                <div class="solicitud-body">
                    ${solicitud.descripcion}
                    <br>Público objetivo: ${solicitud.publico_objetivo || "N/A"}
                    <br>Fecha: ${solicitud.fecha} Hora: ${solicitud.hora}
                    <br>Ubicación: ${solicitud.ubicacion || "N/A"}
                </div>
                <div class="solicitud-time">${formatearFecha(solicitud.fecha_solicitud)}</div>
                <div class="solicitud-actions">
                    <button class="aceptar-button" data-id="${solicitud.id_solicitud}">Aceptar</button>
                    <button class="rechazar-button" data-id="${solicitud.id_solicitud}">Rechazar</button>
                </div>
            `;
            solicitudList.appendChild(solicitudItem);
        });

        agregarEventListenersBotones();
    }

    // Actualizar el estado de los botones de paginación
    function actualizarBotonesPaginacion() {
        prevButton.disabled = paginaActual === 1;
        nextButton.disabled = paginaActual * SOLICITUDES_POR_PAGINA >= solicitudes.length;
    }

    // Función para manejar el clic en el botón "Anterior"
    function irPaginaAnterior() {
        if (paginaActual > 1) {
            paginaActual--;
            renderizarSolicitudes();
            actualizarBotonesPaginacion();
        }
    }

    // Función para manejar el clic en el botón "Siguiente"
    function irPaginaSiguiente() {
        if (paginaActual * SOLICITUDES_POR_PAGINA < solicitudes.length) {
            paginaActual++;
            renderizarSolicitudes();
            actualizarBotonesPaginacion();
        }
    }

    // Agregar eventos a los botones de acción
    function agregarEventListenersBotones() {
        const aceptarButtons = document.querySelectorAll(".aceptar-button");
        const rechazarButtons = document.querySelectorAll(".rechazar-button");

        aceptarButtons.forEach((button) => {
            button.addEventListener("click", () => aprobarSolicitud(button.dataset.id));
        });

        rechazarButtons.forEach((button) => {
            button.addEventListener("click", () => actualizarEstadoSolicitud(button.dataset.id, "rechazado"));
        });
    }

    // Función para aprobar una solicitud y crear un evento
    async function aprobarSolicitud(id) {
        try {
            const response = await fetch(`http://localhost:3000/aprobar-solicitud/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            const data = await response.json();

            if (response.ok) {
                Swal.fire({
                    icon: "success",
                    title: "Solicitud aprobada",
                    text: "La solicitud ha sido aprobada y el evento ha sido creado con éxito.",
                    confirmButtonColor: "#FF6B6B",
                });

                // Eliminar la solicitud aprobada del array y volver a renderizar
                solicitudes = solicitudes.filter((solicitud) => solicitud.id_solicitud !== parseInt(id));
                renderizarSolicitudes();
                actualizarBotonesPaginacion();
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: data.mensaje,
                    confirmButtonColor: "#FF6B6B",
                });
            }
        } catch (error) {
            console.error("Error al aprobar la solicitud:", error);
            Swal.fire({
                icon: "error",
                title: "Error de conexión",
                text: "No se pudo conectar con el servidor. Inténtalo de nuevo más tarde.",
                confirmButtonColor: "#FF6B6B",
            });
        }
    }

    // Función para rechazar una solicitud
    async function actualizarEstadoSolicitud(id, estado) {
        try {
            const response = await fetch(`http://localhost:3000/actualizar-solicitud/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ estado_solicitud: estado }),
            });

            const data = await response.json();

            if (response.ok) {
                Swal.fire({
                    icon: "success",
                    title: "Solicitud actualizada",
                    text: `La solicitud ha sido ${estado === "aprobado" ? "aprobada" : "rechazada"} con éxito.`,
                    confirmButtonColor: "#FF6B6B",
                });

                // Eliminar la solicitud rechazada del array y volver a renderizar
                solicitudes = solicitudes.filter((solicitud) => solicitud.id_solicitud !== parseInt(id));
                renderizarSolicitudes();
                actualizarBotonesPaginacion();
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: data.mensaje,
                    confirmButtonColor: "#FF6B6B",
                });
            }
        } catch (error) {
            console.error("Error al actualizar el estado:", error);
            Swal.fire({
                icon: "error",
                title: "Error de conexión",
                text: "No se pudo conectar con el servidor. Inténtalo de nuevo más tarde.",
                confirmButtonColor: "#FF6B6B",
            });
        }
    }

    // Formatear fecha
    function formatearFecha(fechaPublicacion) {
        const fecha = new Date(fechaPublicacion);
        const ahora = new Date();
        const diferencia = ahora - fecha;

        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor(diferencia / (1000 * 60 * 60));
        const minutos = Math.floor(diferencia / (1000 * 60));

        if (dias > 0) {
            return `Hace ${dias} día(s)`;
        } else if (horas > 0) {
            return `Hace ${horas} hora(s)`;
        } else {
            return `Hace ${minutos} minuto(s)`;
        }
    }

    // Añadir eventos a los botones de navegación
    prevButton.addEventListener("click", irPaginaAnterior);
    nextButton.addEventListener("click", irPaginaSiguiente);

    // Cargar las solicitudes al cargar la página
    cargarSolicitudes();
});





  
  