// Función para cargar categorías con IDs reales
async function cargarCategorias() {
    try {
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

// Función para cargar organizadores con IDs reales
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

        if (!titulo || !descripcion || !publicoObjetivo || !fecha || !hora || !ubicacion || !idCategoria || !idOrganizador) {
            alert("Por favor, completa todos los campos antes de continuar.");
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

        const evento = {
            titulo,
            descripcion,
            publico_objetivo: publicoObjetivo,
            fecha,
            hora,
            ubicacion,
            id_categoria: idCategoria,
            organizador: idOrganizador
        };

        try {
            const response = await fetch('http://localhost:3000/anadir-evento', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(evento)
            });

            const data = await response.json();
            if (response.ok) {
                alert("Evento añadido correctamente.");
                window.location.href = '../inicio/inicio.html';

            } else {
                alert(`Error al añadir el evento: ${data.mensaje}`);
            }
        } catch (error) {
            console.error('Error al enviar el evento:', error);
            alert("Error al conectar con el servidor.");
        }
    }

    // Evento para enviar el formulario
    botonAñadir.addEventListener("click", function (e) {
        e.preventDefault();
        if (validarCampos()) {
            enviarEvento();
        }
    });

    cargarCategorias();
    cargarOrganizadores();
});
