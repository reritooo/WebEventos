document.addEventListener('DOMContentLoaded', async () => {
    const tituloGuardado = sessionStorage.getItem('tituloEvento');
    const botonSalir = document.getElementById('boton-salir');

    // Elementos HTML
    const tituloEvento = document.getElementById('titulo-evento');
    const descripcionEvento = document.getElementById('descripcion-evento');
    const fechaEvento = document.getElementById('fecha-evento');
    const horaEvento = document.getElementById('hora-evento');
    const ubicacionEvento = document.getElementById('ubicacion-evento');
    const publicoEvento = document.getElementById('publico-evento');
    const categoriaEvento = document.getElementById('categoria-evento');
    const organizadorEvento = document.getElementById('organizador-evento');
    const qrCodigo = document.getElementById('qr-codigo');
    const Estado_Temporal = document.getElementById('estado-evento');

    const obtenerEventos = async () => {
        try {
            const response = await fetch('http://localhost:3000/todos-eventos');
            if (!response.ok) throw new Error('Error al obtener los eventos');
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    };

    const buscarEventoPorTitulo = (eventos, titulo) => {
        return eventos.find(evento => evento.titulo === titulo);
    };

    const mostrarEvento = (evento) => {
        tituloEvento.textContent = evento.titulo;
        descripcionEvento.innerHTML = `<strong>Descripción:</strong> ${evento.descripcion}`;
        fechaEvento.innerHTML = `<strong>Fecha:</strong> ${new Date(evento.fecha).toLocaleDateString()}`;
        horaEvento.innerHTML = `<strong>Hora:</strong> ${evento.hora}`;
        ubicacionEvento.innerHTML = `<strong>Ubicación:</strong> ${evento.ubicacion}`;
        publicoEvento.innerHTML = `<strong>Público Objetivo:</strong> ${evento.publico_objetivo}`;
        categoriaEvento.innerHTML = `<strong>Categoría:</strong> ${evento.categoria}`;
        organizadorEvento.innerHTML = `<strong>Organizador:</strong> ${evento.organizador}`;
        Estado_Temporal.innerHTML = `<strong>Estado-Temporal:</strong> ${evento.estado_temporal}`;

        // Generar QR para el enlace del evento
        new QRCode(qrCodigo, {
            text: evento.qr_registro,
            width: 120,
            height: 120
        });
    };

    botonSalir.addEventListener('click', () => {
        if (document.referrer) {
            window.history.back();
        } else {
            window.location.href = '../inicio/inicio.html';
        }
    });

    const cargarDetallesEvento = async () => {
        if (!tituloGuardado) {
            console.warn('No se encontró un título de evento en sessionStorage.');
            window.location.href = '../inicio/inicio.html';
            return;
        }

        const eventos = await obtenerEventos();
        const eventoSeleccionado = buscarEventoPorTitulo(eventos, tituloGuardado);

        if (eventoSeleccionado) {
            mostrarEvento(eventoSeleccionado);
        } else {
            tituloEvento.textContent = 'Evento no encontrado';
            descripcionEvento.textContent = 'No se pudo cargar la información del evento.';
        }
    };

    cargarDetallesEvento();
});
