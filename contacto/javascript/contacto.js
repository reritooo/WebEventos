document.addEventListener("DOMContentLoaded", () => {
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

// Botones del pie de página
const loginPieBtn = document.querySelector(".enlace-login");
const registroPieBtn = document.querySelector(".enlace-registrarse");
const contactoPieBtn = document.querySelector(".enlace-conocenos");
const eventosPieBtn = document.querySelector(".enlace-eventos");
const calendarioPieBtn = document.querySelector(".enlace-calendario");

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

    if (loginPieBtn) {
        loginPieBtn.addEventListener("click", () => {
            window.location.href = "../login/login.html";
        });
    }

    if (registroPieBtn) {
        registroPieBtn.addEventListener("click", () => {
            window.location.href = "../registro/registro.html";
        });
    }

    if (contactoPieBtn) {
        contactoPieBtn.addEventListener("click", () => {
            window.location.href = "../contacto/contacto.html";
        });
    }

    if (eventosPieBtn) {
        eventosPieBtn.addEventListener("click", () => {
            window.location.href = "../explorar-eventos/explorar-eventos.html";
        });
    }

    if (calendarioPieBtn) {
        calendarioPieBtn.addEventListener("click", () => {
            window.location.href = "../calendario/calendario.html";
        });
    }
});
