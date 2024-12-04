document.addEventListener('DOMContentLoaded', () => {
  // Botones del header
  const registroBtn = document.querySelector('.registro');
  const loginBtn = document.querySelector('.boton-inicio-sesion');
  const calendarioBtn = document.querySelector('.Calendario-header');
  const equipoBtn = document.querySelector('.equipo');
  const inicioBtnHeader = document.querySelector('.inicio');
  const uneteAhoraBtn = document.querySelector('.unete-ahora');
  const explorarEventosBtn = document.querySelector('.explorar-eventos');

  // Botones del footer
  const inicioBtnFooter = document.querySelector('.menu-pie .enlace-login'); // Ajusta si el selector no coincide
  const registroBtnFooter = document.querySelector('.menu-pie .enlace-registrarse');
  const calendarioBtnFooter = document.querySelector('.menu-pie .enlace-calendario');
  const eventosBtnFooter = document.querySelector('.menu-pie .enlace-eventos');
  const contactoBtnFooter = document.querySelector('.menu-pie .enlace-conocenos'); // Ahora será "Contacto"

  // Botones principales del header
  if (registroBtn) {
    registroBtn.addEventListener('click', () => {
      window.location.href = '../registro-hecho/registro.html';
    });
  }

  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      window.location.href = '../login-hecho/login.html';
    });
  }

  if (calendarioBtn) {
    calendarioBtn.addEventListener('click', () => {
      window.location.href = '../calendario-hecho/calendario.html';
    });
  }

  if (equipoBtn) {
    equipoBtn.addEventListener('click', () => {
      window.location.href = '../sobre-nosotros-hecho/sobre-nosotros.html';
    });
  }

  if (inicioBtnHeader) {
    inicioBtnHeader.addEventListener('click', () => {
      window.location.href = 'inicio.html'; // Misma página
    });
  }

  if (uneteAhoraBtn) {
    uneteAhoraBtn.addEventListener('click', () => {
      window.location.href = '../registro-hecho/registro.html';
    });
  }

  if (explorarEventosBtn) {
    explorarEventosBtn.addEventListener('click', () => {
      window.location.href = '../detalles-eventos-hecho/detalles-eventos.html';
    });
  }

  // Botones del footer
  if (inicioBtnFooter) {
    inicioBtnFooter.addEventListener('click', () => {
      window.location.href = '../login-hecho/login.html'; // Misma página
    });
  }

  if (registroBtnFooter) {
    registroBtnFooter.addEventListener('click', () => {
      window.location.href = '../registro-hecho/registro.html';
    });
  }

  if (calendarioBtnFooter) {
    calendarioBtnFooter.addEventListener('click', () => {
      window.location.href = '../calendario-hecho/calendario.html';
    });
  }

  if (eventosBtnFooter) {
    eventosBtnFooter.addEventListener('click', () => {
      window.location.href = '../detalles-eventos-hecho/detalles-eventos.html';
    });
  }

  if (contactoBtnFooter) {
    contactoBtnFooter.addEventListener('click', () => {
      window.location.href = '../contacto-hecho/contacto.html';
    });
  }
});
