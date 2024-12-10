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
      window.location.href = '../eventos-destacados/eventos-destacados.html';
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
      window.location.href = 'inicio.html'; // Misma página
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

// Obtén el rol desde localStorage
const userRole = localStorage.getItem('userRole');

// Selecciona la sección que solo puede ver el admin
const adminSection = document.querySelector('.seccion-contenido-2');

// Oculta la sección si el rol no es admin
if (userRole !== 'admin') {
  adminSection.style.display = 'none';
}
