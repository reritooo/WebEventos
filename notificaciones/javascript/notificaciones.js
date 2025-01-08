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
    const BtnSolicitudes_Admin = document.querySelector('.Solicitudes');
  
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
        window.location.href = 'notificaciones.html';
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
    const verificarSesion = (rolesPermitidos, redirectUrl) => {
      const rolUsuario = sessionStorage.getItem('rol'); // Obtener el rol del usuario
      
      if (!rolUsuario) {
        Swal.fire({
          icon: 'warning',
          title: 'Acceso Restringido',
          text: 'Debe iniciar sesión para acceder a esta funcionalidad.',
          showCancelButton: true,
          confirmButtonText: 'Iniciar Sesión',
          cancelButtonText: 'No Iniciar',
          confirmButtonColor: '#FF6B6B',
          cancelButtonColor: '#B0BEC5',
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.href = '../login/login.html'; // Redirige al login si elige "Iniciar Sesión"
          } else {
            Swal.fire({
              icon: 'info',
              title: 'Continuar sin Iniciar Sesión',
              text: 'Puedes explorar otras secciones, pero algunas funcionalidades estarán restringidas.',
              confirmButtonText: 'Entendido',
              confirmButtonColor: '#FF6B6B',
            });
          }
        });
        return false;
      }
    
      // Verificar si el rol del usuario está en los roles permitidos
      if (!rolesPermitidos.includes(rolUsuario)) {
        Swal.fire({
          icon: 'error',
          title: 'Permiso Denegado',
          text: 'No tiene permisos para acceder a esta funcionalidad.',
          confirmButtonText: 'Entendido',
          confirmButtonColor: '#FF6B6B',
        });
        return false;
      }
    
      // Redirige si cumple con los requisitos
      window.location.href = redirectUrl;
    };
  
    if (BtnSolicitudes_Admin) {
      BtnSolicitudes_Admin.addEventListener('click', () => {
        verificarSesion(['Admin'], '../solicitudes-admin/Solicitudes-admin.html');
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

    const verificarSesion = (rolesPermitidos, redirectUrl) => {
      const rolUsuario = sessionStorage.getItem('rol'); // Obtener el rol del usuario
      
      if (!rolUsuario) {
        Swal.fire({
          icon: 'warning',
          title: 'Acceso Restringido',
          text: 'Debe iniciar sesión para acceder a esta funcionalidad.',
          showCancelButton: true,
          confirmButtonText: 'Iniciar Sesión',
          cancelButtonText: 'No Iniciar',
          confirmButtonColor: '#FF6B6B',
          cancelButtonColor: '#B0BEC5',
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.href = '../login/login.html'; // Redirige al login si elige "Iniciar Sesión"
          } else {
            Swal.fire({
              icon: 'info',
              title: 'Continuar sin Iniciar Sesión',
              text: 'Puedes explorar otras secciones, pero algunas funcionalidades estarán restringidas.',
              confirmButtonText: 'Entendido',
              confirmButtonColor: '#FF6B6B',
            });
          }
        });
        return false;
      }
    
      // Verificar si el rol del usuario está en los roles permitidos
      if (!rolesPermitidos.includes(rolUsuario)) {
        Swal.fire({
          icon: 'error',
          title: 'Permiso Denegado',
          text: 'No tiene permisos para acceder a esta funcionalidad.',
          confirmButtonText: 'Entendido',
          confirmButtonColor: '#FF6B6B',
        });
        return false;
      }
    
      // Redirige si cumple con los requisitos
      window.location.href = redirectUrl;
    };

    if (BtnSolicitudes_Admin) {
      BtnSolicitudes_Admin.addEventListener('click', () => {
        verificarSesion(['Admin'], '../solicitudes-admin/Solicitudes-admin.html');
      });
    }
  
    // Acción del botón de cerrar sesión
    cerrarSesionBtn.addEventListener('click', () => {
      // Eliminar datos del sessionStorage
      sessionStorage.clear();
  
      // Redirigir al usuario a la página de inicio de sesión
      window.location.href = '../login/login.html';
    });

    
    
    
    
  });
document.addEventListener('DOMContentLoaded', () => {
    const NOTIFICATIONS_PER_PAGE = 4; // Número de notificaciones por página
    let currentPage = 1; // Página actual
    let notificaciones = []; // Array para almacenar todas las notificaciones
  
    const cargarNotificaciones = async () => {
      try {
        // Llamar al endpoint para obtener todas las notificaciones
        const response = await fetch('http://localhost:3000/notificaciones');
        if (!response.ok) {
          throw new Error('Error al obtener las notificaciones');
        }
  
        notificaciones = await response.json(); // Guardar todas las notificaciones
        renderizarPagina(); // Renderizar la primera página
      } catch (error) {
        console.error('Error al cargar las notificaciones:', error.message);
      }
    };
  
    const renderizarPagina = () => {
      // Calcular el índice de inicio y fin para la página actual
      const startIndex = (currentPage - 1) * NOTIFICATIONS_PER_PAGE;
      const endIndex = startIndex + NOTIFICATIONS_PER_PAGE;
      const notificacionesPagina = notificaciones.slice(startIndex, endIndex);
  
      // Seleccionar el contenedor de la lista
      const notificationList = document.querySelector('.notification-list');
      if (notificationList) {
        // Limpiar la lista
        notificationList.innerHTML = '';
  
        // Renderizar las notificaciones de la página actual
        notificacionesPagina.forEach((notificacion) => {
          const notificationItem = document.createElement('li');
          notificationItem.classList.add('notification-item');
          notificationItem.innerHTML = `
            <div class="notification-header">${notificacion.titulo || 'Sin título'}</div>
            <div class="notification-body">${notificacion.contenido || 'Sin contenido'}</div>
            <div class="notification-time">${formatearFecha(notificacion.fecha_publicacion)}</div>
          `;
          notificationList.appendChild(notificationItem);
        });
  
        // Actualizar el estado de los botones de paginación
        actualizarBotonesPaginacion();
      }
    };
  
    const actualizarBotonesPaginacion = () => {
      const prevButton = document.querySelector('.prev-button');
      const nextButton = document.querySelector('.next-button');
  
      // Habilitar o deshabilitar los botones según la página actual
      prevButton.disabled = currentPage === 1;
      nextButton.disabled = currentPage * NOTIFICATIONS_PER_PAGE >= notificaciones.length;
    };
  
    // Función para manejar el botón "Anterior"
    const irPaginaAnterior = () => {
      if (currentPage > 1) {
        currentPage--;
        renderizarPagina();
      }
    };
  
    // Función para manejar el botón "Siguiente"
    const irPaginaSiguiente = () => {
      if (currentPage * NOTIFICATIONS_PER_PAGE < notificaciones.length) {
        currentPage++;
        renderizarPagina();
      }
    };
  
    // Función para formatear la fecha de publicación
    const formatearFecha = (fechaPublicacion) => {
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
    };
  
    // Añadir eventos a los botones de paginación
    document.querySelector('.prev-button').addEventListener('click', irPaginaAnterior);
    document.querySelector('.next-button').addEventListener('click', irPaginaSiguiente);
  
    // Cargar las notificaciones al cargar la página
    cargarNotificaciones();
  });


  
  