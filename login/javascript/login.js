document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.querySelector('.formulario-contenedor');

    formulario.addEventListener('submit', async (e) => {
        e.preventDefault();

        const datos = {
            correo: document.querySelector('#correo').value,
            contrasena: document.querySelector('#contrasena').value, // Nota: ajustamos la clave "contrasena"
        };

        try {
            const response = await fetch('http://localhost:3000/login', { // URL del endpoint en Node.js
                method: 'POST', // Método POST
                headers: {
                    'Content-Type': 'application/json', // Especificamos que enviamos JSON
                },
                body: JSON.stringify(datos), // Convertimos los datos a JSON
            });

            const resultado = await response.json(); // Interpretamos la respuesta como JSON

            if (resultado.exito) {
                alert('Inicio de sesión exitoso');
                window.location.href = '../inicio-hecho/inicio.html'; // Redireccionamos en caso de éxito
            } else {
                alert(resultado.mensaje || 'Credenciales incorrectas');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Hubo un problema al iniciar sesión.');
        }
    });
});
