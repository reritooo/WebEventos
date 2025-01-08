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
  
    if (explorarEventosBtn) {
      explorarEventosBtn.addEventListener('click', () => {
        window.location.href = '../explorar-eventos/explorar-eventos.html';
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
      window.location.href = '../inicio/inicio.html';
    });
  });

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

        // Crear los días del mes y guardar las fechas
        const diasEnMes = new Date(anioActual, mesActual + 1, 0).getDate(); // Número de días en el mes
        const hoy = new Date(); // Fecha de hoy para resaltar el día actual

        const fechasDelCalendario = []; // Array para guardar fechas en formato YYYY-MM-DD

        for (let i = 1; i <= diasEnMes; i++) {
            const fechaCompleta = `${anioActual}-${String(mesActual + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            fechasDelCalendario.push(fechaCompleta);

            const dia = document.createElement('div');
            dia.classList.add('day-box');
            dia.textContent = i;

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

        // Guardar las fechas en sessionStorage
        sessionStorage.setItem('fechasCalendario', JSON.stringify(fechasDelCalendario));

        // Añadir días vacíos para completar la cuadrícula
        const totalCeldas = Math.ceil((diasEnMes + primerDia) / 7) * 7;
        for (let i = diasEnMes + primerDia; i < totalCeldas; i++) {
            const diaVacio = document.createElement('div');
            diaVacio.classList.add('day-box', 'empty-day');
            calendarioGrid.appendChild(diaVacio);
        }
    }

    // Función para cambiar el mes
    function cambiarMes(offset) {
        fechaActual.setMonth(fechaActual.getMonth() + offset); // Cambia al mes anterior o siguiente
        cargarCalendario(fechaActual); // Cargar el calendario del nuevo mes

        // Llamar a actualizarEventosCalendario para resaltar los eventos después de cambiar de mes
        if (typeof actualizarEventosCalendario === 'function') {
            actualizarEventosCalendario();
        }
    }


    // Botón "Cerrar" para cerrar el calendario y borrar sessionStorage
    const closeButton = document.querySelector('.sign-up');
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            sessionStorage.removeItem('fechasCalendario'); // Borrar las fechas guardadas
            window.location.href = '../inicio/inicio.html'; // Redirigir a la página predeterminada
        });
    }


    // Cargar el mes actual al inicio
    cargarCalendario(fechaActual);

    // Eventos para cambiar el mes
    document.getElementById('prev-month').addEventListener('click', () => cambiarMes(-1));
    document.getElementById('next-month').addEventListener('click', () => cambiarMes(1));
}

// Llama a la función principal al cargar la página
window.onload = iniciarCalendario;
