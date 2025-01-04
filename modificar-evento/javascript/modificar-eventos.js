// Función para cargar las categorías en el select
async function cargarCategorias() {
    try {
        const response = await fetch('http://localhost:3000/categorias');
        const categorias = await response.json();

        const selectCategorias = document.querySelector("#categoria");
        selectCategorias.innerHTML = '<option value="">Seleccionar categoría</option>'; // Reinicia opciones
        categorias.forEach(categoria => {
            const option = document.createElement("option");
            option.value = categoria.id_categoria; // Asegúrate de que id_categoria es un número o string consistente
            option.textContent = categoria.nombre_categoria;
            selectCategorias.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar las categorías:', error);
    }
}

// Función para cargar los organizadores en el select
async function cargarOrganizadores() {
    try {
        const response = await fetch('http://localhost:3000/usuarios-admin');
        const administradores = await response.json();

        const selectOrganizadores = document.querySelector("#organizador");
        selectOrganizadores.innerHTML = '<option value="">Seleccionar organizador</option>'; // Reinicia opciones
        administradores.forEach(admin => {
            const option = document.createElement("option");
            option.value = admin.id_usuario; // Asegúrate de que id_usuario es consistente
            option.textContent = admin.nombre_usuario;
            selectOrganizadores.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar los organizadores:', error);
    }
}

// Función para cargar los datos de un evento seleccionado
async function cargarDatosEvento() {
    const selectEventos = document.querySelector(".grupo-evento select");
    const idEvento = selectEventos.value;

    if (!idEvento) {
        alert("Por favor, selecciona un evento para cargar sus datos.");
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/evento-por-titulo?titulo=${encodeURIComponent(selectEventos.selectedOptions[0].text)}`);
        if (!response.ok) {
            throw new Error("Error al obtener los datos del evento.");
        }

        const evento = await response.json();
                // Asegúrate de que el backend devuelve los datos correctos
        console.log("Datos del evento desde backend:", evento);

        // Cargar los datos del evento en los campos
        document.querySelector(".grupo-titulo input").value = evento.titulo || "";
        document.querySelector(".grupo-descripcion textarea").value = evento.descripcion || "";
        document.querySelector(".grupo-publico input").value = evento.publico_objetivo || "";

        if (evento.fecha) {
            const fechaFormateada = new Date(evento.fecha).toISOString().split("T")[0];
            document.querySelector(".grupo-fecha input").value = fechaFormateada;
        }

        document.querySelector(".grupo-hora input").value = evento.hora || "";

        const selectUbicacion = document.querySelector(".grupo-ubicacion select");
        selectUbicacion.value = evento.ubicacion || "";

        const selectCategoria = document.querySelector("#categoria");
        const categoriaOption = [...selectCategoria.options].find(option => option.value === String(evento.id_categoria));
        if (categoriaOption) {
            selectCategoria.value = categoriaOption.value;
        } else {
            console.error(`Categoría no encontrada: ${evento.id_categoria}`);
        }
        
        const selectOrganizador = document.querySelector("#organizador");
        const organizadorOption = [...selectOrganizador.options].find(
            option => option.value === String(evento.id_organizador)
        );
        if (organizadorOption) {
            selectOrganizador.value = organizadorOption.value;
        } else {
            console.error(`Organizador no encontrado: ${evento.id_organizador}`);
            console.log("Opciones disponibles:", [...selectOrganizador.options].map(opt => opt.value));
        }
        
        
        
    } catch (error) {
        console.error("Error al cargar los datos del evento:", error);
        alert("Hubo un problema al cargar los datos del evento. Inténtalo más tarde.");
    }
}

// Función para cargar los eventos en el select de eventos
async function cargarTitulosEventos() {
    try {
        const response = await fetch('http://localhost:3000/titulos-eventos');
        if (!response.ok) {
            throw new Error('Error al obtener los eventos');
        }

        const eventos = await response.json();

        const selectEventos = document.querySelector(".grupo-evento select");
        selectEventos.innerHTML = '<option value="">Seleccionar un evento</option>'; // Reinicia opciones
        eventos.forEach(evento => {
            const option = document.createElement("option");
            option.value = evento.id_evento; // Asume que los eventos tienen un campo "id_evento"
            option.textContent = evento.titulo; // Asume que los eventos tienen un campo "titulo"
            selectEventos.appendChild(option);
        });

        // Agregar event listener al select para cargar los datos del evento cuando se seleccione
        selectEventos.addEventListener("change", cargarDatosEvento);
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
    const selectEventos = document.querySelector(".grupo-evento select");
    const tituloOriginal = selectEventos.selectedOptions[0]?.text; // Obtén el título del evento seleccionado

    if (!tituloOriginal) {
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
        titulo: tituloOriginal, // Usa el título original como identificador
        descripcion,
        publico_objetivo: publicoObjetivo,
        fecha,
        hora,
        ubicacion,
        id_categoria: idCategoria,
        organizador: idOrganizador
    };

    try {
        const response = await fetch(`http://localhost:3000/modificar-evento`, {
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
// Configuración inicial al cargar la página
document.addEventListener("DOMContentLoaded", async function () {
    await cargarCategorias();
    await cargarOrganizadores();
    cargarTitulosEventos();

    const botonModificar = document.querySelector(".boton-modificar");
    botonModificar.addEventListener("click", function (e) {
        e.preventDefault();
        if (validarCampos()) {
            modificarEvento();
        }
    });
});
