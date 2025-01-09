document.addEventListener('DOMContentLoaded', () => {
    // Botones del header
    const registroBtn = document.querySelector('.registro');
    const loginBtn = document.querySelector('.boton-inicio-sesion');
    const calendarioBtn = document.querySelector('.Calendario-header');
    const equipoBtn = document.querySelector('.equipo');
    const inicioBtnHeader = document.querySelector('.inicio');
    const uneteAhoraBtn = document.querySelector('.unete-ahora');
    const BtnEventosImportantes = document.querySelector('.Eventos-Importantes');
    const BtnNotificaciones = document.querySelector('.Notificaciones');
    const BtnSolicitudes_Admin = document.querySelector('.Solicitudes');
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

    const verificarSesion = (rolRequerido, redirectUrl) => {
      const rolUsuario = sessionStorage.getItem('rol'); // Obtener el rol del usuario
      if (!rolUsuario) {
        Swal.fire({
          icon: 'warning',
          title: 'Acceso Restringido',
          text: 'Debe iniciar sesión (con un rol de administrador) para acceder a esta funcionalidad.',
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
      if (rolRequerido && rolUsuario !== rolRequerido) {
        Swal.fire({
          icon: 'error',
          title: 'Permiso Denegado',
          text: 'No tiene permisos para acceder a esta funcionalidad.',
          confirmButtonText: 'Entendido',
          confirmButtonColor: '#FF6B6B',
        });
        return false;
      }
      window.location.href = redirectUrl; // Redirige si cumple con los requisitos
    };
  
    if (BtnSolicitudes_Admin) {
      BtnSolicitudes_Admin.addEventListener('click', () => {
        verificarSesion(['Admin'], '../solicitudes-admin/Solicitudes-admin.html');
      });
    }
    

    if (BtnAnadir) {
      BtnAnadir.addEventListener('click', () => {
        verificarSesion('Admin', '../anadir-evento/anadir-evento.html');
      });
    }
    
    if (BtnModificar) {
      BtnModificar.addEventListener('click', () => {
        verificarSesion('Admin', '../modificar-evento/modificar-evento.html');
      });
    }
    
    if (BtnEliminar) {
      BtnEliminar.addEventListener('click', () => {
        verificarSesion('Admin', '../eliminar-evento/eliminar-evento.html');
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

      // Función para verificar si hay sesión activa
  const verificarSesionParaDetalles = () => {
    const rolUsuario = sessionStorage.getItem('rol'); // Obtener el rol del usuario
    if (!rolUsuario) {
      Swal.fire({
        icon: 'warning',
        title: 'Acceso Restringido',
        text: 'Debe iniciar sesión para ver los detalles de este evento.',
        showCancelButton: true,
        confirmButtonText: 'Iniciar Sesión',
        cancelButtonText: 'No Iniciar',
        confirmButtonColor: '#FF6B6B',
        cancelButtonColor: '#B0BEC5',
      }).then((result) => {
        if (result.isConfirmed) {
          // Redirige al login si elige "Iniciar Sesión"
          window.location.href = '../login/login.html';
        } else {
          // Mostrar una alerta informativa si elige "No Iniciar"
          Swal.fire({
            icon: 'info',
            title: 'Continuar sin Iniciar Sesión',
            text: 'Puedes explorar otras secciones, pero no podrás acceder a los detalles de los eventos.',
            confirmButtonText: 'Entendido',
            confirmButtonColor: '#FF6B6B',
          });
        }
      });
      return false; // Detener la acción del clic
    }
    return true; // Continuar si hay sesión activa
  };

  
 // Función para renderizar una página de eventos
 const renderizarEventos = () => {
  listaEventos.innerHTML = ''; // Limpiar eventos actuales

  const inicio = paginaActual * eventosPorPagina;
  const fin = inicio + eventosPorPagina;
  const eventosPagina = eventos.slice(inicio, fin);

  eventosPagina.forEach(evento => {
    const eventoDiv = document.createElement('div');
    eventoDiv.classList.add('evento');
  
    // Generar contenido del evento
    eventoDiv.innerHTML = `
      <div class="titulo-evento">${evento.titulo}</div>
      <div class="descripcion-evento">${evento.descripcion}</div>
      <div class="fecha-evento">Fecha: ${new Date(evento.fecha).toLocaleDateString()}</div>
    `;
  
    // Si el estado del evento es "finalizado", añadir el estado destacado
    if (evento.estado_temporal === 'finalizado') {
      const estadoDiv = document.createElement('div');
      estadoDiv.textContent = 'Evento Finalizado';
      estadoDiv.classList.add('estado-evento'); // Clase CSS para resaltar el estado
      eventoDiv.appendChild(estadoDiv);
    }
  
    // Agregar manejador de clic para redirigir y guardar el título en sessionStorage
    eventoDiv.addEventListener('click', () => {
      if (verificarSesionParaDetalles()) {
        sessionStorage.setItem('tituloEvento', evento.titulo); // Guardar el título del evento
        window.location.href = `../detalles-eventos/detalles-eventos.html`; // Redirigir
      }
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
      bienvenidaDiv.textContent = `Bienvenido/a, ${nombreCompleto} (${tipoUsuario}) (${rol})`;;
  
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
      window.location.href = '../inicio/inicio.html';
    });
  });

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


  // Obtener el rol y otros datos del usuario desde el sessionStorage
const rolUsuario = sessionStorage.getItem("rol");

// Seleccionar las secciones del HTML que deben mostrarse solo para usuarios Admin o cuando hay sesión activa
const seccionGestionEventos = document.querySelector(".seccion-contenido-2");

// Verificar si el usuario ha iniciado sesión
if (!rolUsuario) {
  // Si no hay sesión activa, ocultar la sección y redirigir al inicio de sesión
  seccionGestionEventos.style.display = "flex";
} else if (rolUsuario !== "Admin") {
  // Si el usuario ha iniciado sesión pero no es admin, ocultar la sección
  seccionGestionEventos.style.display = "none";
} else {
  // Mostrar la sección si el usuario es Admin
  seccionGestionEventos.style.display = "flex";
}

  
