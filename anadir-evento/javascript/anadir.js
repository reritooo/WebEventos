// Función para cargar las categorías en el opcion categorias
async function cargarCategorias() {
    try {
        //Llamamos al endpoint para ob
        const response = await fetch('http://localhost:3000/categorias');
        const categorias = await response.json();

        const selectCategorias = document.querySelector(".grupo-categoria select");
        categorias.forEach(categoria => {
            const option = document.createElement("option");
            option.value = categoria.id_categoria; // Usar ID real de la base de datos
            option.textContent = categoria.nombre_categoria;
            selectCategorias.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar las categorías:', error);
    }
}

// Función para cargar los organizadores de manera muy parecida a las categorias
async function cargarOrganizadores() {
    try {
        const response = await fetch('http://localhost:3000/usuarios-admin');
        const administradores = await response.json();

        const selectOrganizadores = document.querySelector(".grupo-organizador select");
        administradores.forEach(admin => {
            const option = document.createElement("option");
            option.value = admin.id_usuario; // Usar ID real de la base de datos
            option.textContent = admin.nombre_usuario;
            selectOrganizadores.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar los organizadores:', error);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.querySelector(".formulario-anadir");
    const botonAñadir = document.querySelector(".boton-anadir");
    const rolUsuario = sessionStorage.getItem("rol"); // Obtener el rol del usuario desde el sessionStorage
    const nombreDemandante = sessionStorage.getItem("nombre_completo"); // Nombre del usuario desde sessionStorage
    const titulacionDemandante = sessionStorage.getItem("titulacion"); // Titulación del usuario desde sessionStorage

    // Obtener el input de fecha y configurar la fecha mínima
    const inputFecha = document.querySelector(".grupo-fecha input");
    const hoy = new Date().toISOString().split("T")[0]; // Fecha actual en formato YYYY-MM-DD
    inputFecha.setAttribute("min", hoy);

    // Función para validar campos vacíos
    function validarCampos() {
        const titulo = document.querySelector(".grupo-titulo input").value.trim();
        const descripcion = document.querySelector(".grupo-descripcion textarea").value.trim();
        const publicoObjetivo = document.querySelector(".grupo-publico input").value.trim();
        const fecha = document.querySelector(".grupo-fecha input").value;
        const hora = document.querySelector(".grupo-hora input").value;
        const ubicacion = document.querySelector(".grupo-ubicacion select").value;
        const idCategoria = document.querySelector(".grupo-categoria select").value;
        const idOrganizador = document.querySelector(".grupo-organizador select").value;

        // Validar fecha
        if (fecha < hoy) {
            Swal.fire({
                icon: 'error',
                title: 'Fecha inválida',
                text: 'La fecha del evento debe ser a partir del día actual.',
                confirmButtonText: 'Entendido',
                confirmButtonColor: '#FF6B6B',
            });
            return false;
        }

        if (!titulo || !descripcion || !publicoObjetivo || !fecha || !hora || !ubicacion || !idCategoria) {
            alert("Por favor, completa todos los campos antes de continuar.");
            return false;
        }

        // Validar que el campo organizador solo sea obligatorio para administradores
        if (rolUsuario === "Admin" && !idOrganizador) {
            alert("Por favor, selecciona un organizador.");
            return false;
        }

        return true;
    }

    // Función para enviar datos al servidor
    async function enviarEvento() {
        const titulo = document.querySelector(".grupo-titulo input").value.trim();
        const descripcion = document.querySelector(".grupo-descripcion textarea").value.trim();
        const publicoObjetivo = document.querySelector(".grupo-publico input").value.trim();
        const fecha = document.querySelector(".grupo-fecha input").value;
        const hora = document.querySelector(".grupo-hora input").value;
        const ubicacion = document.querySelector(".grupo-ubicacion select").value;
        const idCategoria = document.querySelector(".grupo-categoria select").value;
        const idOrganizador = document.querySelector(".grupo-organizador select").value;

        // Preparar los datos
        const evento = {
            titulo,
            descripcion,
            publico_objetivo: publicoObjetivo,
            fecha,
            hora,
            ubicacion,
            id_categoria: idCategoria,
        };

        // Si el usuario es "Admin", enviar directamente como evento
        if (rolUsuario === "Admin") {
            evento.organizador = idOrganizador; // Añadir organizador para eventos
        } else {
            // Si el usuario es "User", añadir los campos específicos para solicitudes
            evento.id_usuario = idOrganizador; // id del demandante
            evento.nombre_demandante = nombreDemandante;
            evento.titulacion_demandante = titulacionDemandante;
        }

        // Determinar el endpoint según el rol
        const endpoint =
            rolUsuario === "Admin" ? "http://localhost:3000/anadir-evento" : "http://localhost:3000/anadir-solicitud-evento";

        // Usamos el endpoint del server para enviar los datos a la BBDD
        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(evento)
            });

            const data = await response.json();
            if (response.ok) {
                // Mensaje bonito con SweetAlert2
                Swal.fire({
                    icon: 'success',
                    title: rolUsuario === "User" ? '¡Solicitud enviada!' : '¡Evento añadido!',
                    text: rolUsuario === "User"
                        ? 'Tu solicitud de evento ha sido enviada correctamente. Un administrador la gestionará.'
                        : 'El evento ha sido añadido correctamente al sistema.',
                    confirmButtonText: 'Entendido',
                    confirmButtonColor: '#FF6B6B',
                }).then(() => {
                    window.location.href = '../inicio/inicio.html';
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: `Error al procesar la solicitud: ${data.mensaje}`,
                    confirmButtonText: 'Entendido',
                    confirmButtonColor: '#FF6B6B',
                });
            }
        } catch (error) {
            console.error('Error al enviar la solicitud:', error);
            Swal.fire({
                icon: 'error',
                title: 'Error de conexión',
                text: 'No se pudo conectar con el servidor. Inténtalo de nuevo más tarde.',
                confirmButtonText: 'Entendido',
                confirmButtonColor: '#FF6B6B',
            });
        }
    }

    // Evento para enviar el formulario
    botonAñadir.addEventListener("click", function (e) {
        e.preventDefault();
        if (validarCampos()) {
            enviarEvento();
        }
    });

    // Llamamos a las funciones de cargar categorías y organizadores
    cargarCategorias();
    cargarOrganizadores();
});



