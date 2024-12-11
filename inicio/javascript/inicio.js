document.addEventListener('DOMContentLoaded', () => {
  const botones = {
    registroBtn: '.registro',
    loginBtn: '.boton-inicio-sesion',
    calendarioBtn: '.Calendario-header',
    equipoBtn: '.equipo',
    inicioBtnHeader: '.inicio',
    uneteAhoraBtn: '.unete-ahora',
    explorarEventosBtn: '.explorar-eventos',
    BtnEventosImportantes: '.Eventos-Importantes',
    BtnNotificaciones: '.Notificaciones',
    BtnAnadir: '.btn-ir-anadir',
    BtnModificar: '.btn-ir-modificar',
    BtnEliminar: '.btn-ir-eliminar',
    inicioBtnFooter: '.menu-pie .enlace-login',
    registroBtnFooter: '.menu-pie .enlace-registrarse',
    calendarioBtnFooter: '.menu-pie .enlace-calendario',
    eventosBtnFooter: '.menu-pie .enlace-eventos',
    contactoBtnFooter: '.menu-pie .enlace-conocenos',
  };

  const redirecciones = {
    registroBtn: '../registro/registro.html',
    loginBtn: '../login/login.html',
    calendarioBtn: '../calendario/calendario.html',
    equipoBtn: '../sobre-nosotros/sobre-nosotros.html',
    inicioBtnHeader: 'inicio.html',
    uneteAhoraBtn: '../registro/registro.html',
    explorarEventosBtn: '../eventos-destacados/eventos-destacados.html',
    BtnEventosImportantes: '../eventos-destacados/eventos-destacados.html',
    BtnNotificaciones: '../notificaciones/notificaciones.html',
    BtnAnadir: '../anadir-evento/anadir-evento.html',
    BtnModificar: '../modificar-evento/modificar-evento.html',
    BtnEliminar: '../eliminar-evento/eliminar-evento.html',
    inicioBtnFooter: '../login/login.html',
    registroBtnFooter: '../registro/registro.html',
    calendarioBtnFooter: '../calendario/calendario.html',
    eventosBtnFooter: '../eventos-destacados/eventos-destacados.html',
    contactoBtnFooter: '../contacto/contacto.html',
  };

  for (const [boton, selector] of Object.entries(botones)) {
    const element = document.querySelector(selector);
    if (element) {
      element.addEventListener('click', () => {
        window.location.href = redirecciones[boton];
      });
    }
  }

  const userRole = localStorage.getItem('userRole');
  const adminSection = document.querySelector('.seccion-contenido-2');
  if (adminSection && userRole !== 'admin') {
    adminSection.style.display = 'none';
  }
});
