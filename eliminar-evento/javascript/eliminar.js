document.addEventListener("DOMContentLoaded", async () => {
    const selectElement = document.querySelector(".campo-titulo select");

    try {
        // Endpoint actualizado a '/titulos eventos'
        const response = await fetch('http://localhost:3000/titulos-eventos');
        if (!response.ok) {
            throw new Error('Error al obtener los títulos de eventos');
        }

        const data = await response.json();

        // Iterar sobre los resultados y añadirlos al select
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
});
