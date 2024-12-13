document.addEventListener("DOMContentLoaded", () => {
    // Botones del header
    const calendarioHeaderBtn = document.querySelector(".Calendario-header");
    const inicioHeaderBtn = document.querySelector(".inicio");
    const registroHeaderBtn = document.querySelector(".registro");
    const loginHeaderBtn = document.querySelector(".boton-inicio-sesion");
    const uneteAhoraBtn = document.querySelector(".unete-ahora");
    const explorarEventosBtn = document.querySelector(".explorar-eventos");

    // Botones del pie de página
    const loginPieBtn = document.querySelector(".enlace-login");
    const registroPieBtn = document.querySelector(".enlace-registrarse");
    const contactoPieBtn = document.querySelector(".enlace-conocenos");
    const eventosPieBtn = document.querySelector(".enlace-eventos");
    const calendarioPieBtn = document.querySelector(".enlace-calendario");

    // Redireccionar al hacer clic
    if (calendarioHeaderBtn) {
        calendarioHeaderBtn.addEventListener("click", () => {
            window.location.href = "../calendario-hecho/calendario.html";
        });
    }

    if (inicioHeaderBtn) {
        inicioHeaderBtn.addEventListener("click", () => {
            window.location.href = "../inicio-hecho/inicio.html"; // Redirige a esta misma página
        });
    }

    if (registroHeaderBtn) {
        registroHeaderBtn.addEventListener("click", () => {
            window.location.href = "../registro-hecho/registro.html";
        });
    }

    if (loginHeaderBtn) {
        loginHeaderBtn.addEventListener("click", () => {
            window.location.href = "../login-hecho/login.html";
        });
    }

    if (uneteAhoraBtn) {
        uneteAhoraBtn.addEventListener("click", () => {
            window.location.href = "../registro-hecho/registro.html";
        });
    }

    if (explorarEventosBtn) {
        explorarEventosBtn.addEventListener("click", () => {
            window.location.href = "../detalles-eventos-hecho/detalles-eventos.html";
        });
    }

    if (loginPieBtn) {
        loginPieBtn.addEventListener("click", () => {
            window.location.href = "../login-hecho/login.html";
        });
    }

    if (registroPieBtn) {
        registroPieBtn.addEventListener("click", () => {
            window.location.href = "../registro-hecho/registro.html";
        });
    }

    if (contactoPieBtn) {
        contactoPieBtn.addEventListener("click", () => {
            window.location.href = "../contacto-hecho/contacto.html";
        });
    }

    if (eventosPieBtn) {
        eventosPieBtn.addEventListener("click", () => {
            window.location.href = "../detalles-eventos-hecho/detalles-eventos.html";
        });
    }

    if (calendarioPieBtn) {
        calendarioPieBtn.addEventListener("click", () => {
            window.location.href = "../calendario-hecho/calendario.html";
        });
    }
});
