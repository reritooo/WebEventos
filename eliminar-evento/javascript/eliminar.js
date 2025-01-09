document.addEventListener("DOMContentLoaded", async () => {
    const selectElement = document.querySelector(".campo-titulo select");
    const eliminarButton = document.querySelector(".boton-anadir");

    try {
        const response = await fetch('http://localhost:3000/titulos-eventos');
        if (!response.ok) {
            throw new Error('Error al obtener los títulos de eventos');
        }

        const data = await response.json();

        data.forEach(evento => {
            const option = document.createElement("option");
            option.value = evento.titulo;
            option.textContent = evento.titulo;
            selectElement.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar los títulos:', error);
        alert('Hubo un problema al cargar los títulos de los eventos. Inténtalo más tarde.');
    }

    eliminarButton.addEventListener("click", async () => {
        const tituloSeleccionado = selectElement.value;

        if (!tituloSeleccionado) {
            Swal.fire({
                icon: 'warning',
                title: 'Campo vacío',
                text: 'Por favor, selecciona un título antes de eliminar.',
            });
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/eliminar-evento', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ titulo: tituloSeleccionado }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.mensaje || 'No se pudo eliminar el evento');
            }

            Swal.fire({
                icon: 'success',
                title: '¡Éxito!',
                text: 'El evento ha sido eliminado correctamente.',
            }).then(() => {
                // Redirigir a la página de inicio
                window.location.href = result.redireccion;
            });
        } catch (error) {
            console.error('Error al eliminar el evento:', error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'No se pudo eliminar el evento. Inténtalo más tarde.',
            });
        }
    });
});
