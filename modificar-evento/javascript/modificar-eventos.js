// Función para cargar las categorías en el select de categorías
async function cargarCategorias() {
    try {
        const response = await fetch('http://localhost:3000/categorias');
        const categorias = await response.json();

        const selectCategorias = document.querySelector(".grupo-categoria select");
        categorias.forEach(categoria => {
            const option = document.createElement("option");
            option.value = categoria.id_categoria;
            option.textContent = categoria.nombre_categoria;
            selectCategorias.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar las categorías:', error);
    }
}

// Función para cargar los organizadores
async function cargarOrganizadores() {
    try {
        const response = await fetch('http://localhost:3000/usuarios-admin');
        const administradores = await response.json();

        const selectOrganizadores = document.querySelector(".grupo-organizador select");
        administradores.forEach(admin => {
            const option = document.createElement("option");
            option.value = admin.id_usuario;
            option.textContent = admin.nombre_usuario;
            selectOrganizadores.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar los organizadores:', error);
    }
}

// Función para cargar los datos de un evento seleccionado
async function cargarDatosEvento() {
    const idEvento = document.querySelector(".grupo-evento select").value;

    if (!idEvento) {
        alert("Por favor, selecciona un evento para modificar.");
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/eventos/${idEvento}`);
        const evento = await response.json();

        document.querySelector(".grupo-titulo input").value = evento.titulo;
        document.querySelector(".grupo-descripcion textarea").value = evento.descripcion;
        document.querySelector(".grupo-publico input").value = evento.publico_objetivo;
        document.querySelector(".grupo-fecha input").value = evento.fecha;
        document.querySelector(".grupo-hora input").value = evento.hora;
        document.querySelector(".grupo-ubicacion select").value = evento.ubicacion;
        document.querySelector(".grupo-categoria select").value = evento.id_categoria;
        document.querySelector(".grupo-organizador select").value = evento.organizador;
    } catch (error) {
        console.error('Error al cargar los datos del evento:', error);
    }
}

// Función para cargar los eventos en el select de eventos
async function cargarEventos() {
    try {
        const response = await fetch('http://localhost:3000/titulos-eventos');
        if (!response.ok) {
            throw new Error('Error al obtener los eventos');
        }

        const eventos = await response.json();

        const selectEventos = document.querySelector(".grupo-evento select");
        eventos.forEach(evento => {
            const option = document.createElement("option");
            option.value = evento.id_evento; // Asume que los eventos tienen un campo "id_evento"
            option.textContent = evento.titulo; // Asume que los eventos tienen un campo "titulo"
            selectEventos.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar los eventos:', error);
        alert('Hubo un problema al cargar los eventos. Inténtalo más tarde.');
    }
}

// Función para validar los campos antes de enviar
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

// Función para enviar los datos modificados al servidor
async function modificarEvento() {
    const idEvento = document.querySelector(".grupo-evento select").value;

    if (!idEvento) {
        alert("Por favor, selecciona un evento para modificar.");
        return;
    }

    const titulo = document.querySelector(".grupo-titulo input").value.trim();
    const descripcion = document.querySelector(".grupo-descripcion textarea").value.trim();
    const publicoObjetivo = document.querySelector(".grupo-publico input").value.trim();
    const fecha = document.querySelector(".grupo-fecha input").value;
    const hora = document.querySelector(".grupo-hora input").value;
    const ubicacion = document.querySelector(".grupo-ubicacion select").value;
    const idCategoria = document.querySelector(".grupo-categoria select").value;
    const idOrganizador = document.querySelector(".grupo-organizador select").value;

    const eventoModificado = {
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
        const response = await fetch(`http://localhost:3000/modificar-evento/${idEvento}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(eventoModificado)
        });

        const data = await response.json();
        if (response.ok) {
            alert("Evento modificado correctamente.");
            window.location.href = '../inicio/inicio.html';
        } else {
            alert(`Error al modificar el evento: ${data.mensaje}`);
        }
    } catch (error) {
        console.error('Error al modificar el evento:', error);
        alert("Error al conectar con el servidor.");
    }
}

// Configuración de eventos al cargar la página
document.addEventListener("DOMContentLoaded", function () {
    const botonCargar = document.querySelector(".boton-cargar");
    const botonModificar = document.querySelector(".boton-modificar");

    botonModificar.addEventListener("click", function (e) {
        e.preventDefault();
        if (validarCampos()) {
            modificarEvento();
        }
    });

    cargarCategorias();
    cargarOrganizadores();
    cargarEventos(); // Llamada a la función para cargar los eventos
});
