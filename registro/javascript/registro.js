document.addEventListener('DOMContentLoaded', () => {
    
    const formulario = document.querySelector('.formulario-contenedor');

    formulario.addEventListener('submit', async (e) => {
        e.preventDefault();

        const datos = {
            nombre: document.querySelector('#nombre').value,
            expediente: document.querySelector('#expediente').value,
            correo: document.querySelector('#correo').value,
            titulacion: document.querySelector('#titulacion').value,
            contrasena: document.querySelector('#contrasena').value,
            rol: document.querySelector('#rol').value,
            tipo_usuario: document.querySelector('#tipo_usuario').value,
        };

        try {
            const response = await fetch('http://localhost:3000/registro', { // URL del endpoint de Node.js
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }, // Especificar JSON como formato
                body: JSON.stringify(datos), // Convertir los datos a JSON
            });

            const resultado = await response.json(); // Interpretar la respuesta como JSON
            alert(resultado.mensaje); // Mostrar el mensaje del servidor
        } catch (error) {
            console.error('Error:', error);
            alert('Hubo un problema al registrar al usuario.');
        }
    });
});
