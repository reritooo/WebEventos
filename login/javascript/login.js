document.addEventListener('DOMContentLoaded', () => {
    // Seleccionar el formulario y elementos adicionales
    const loginForm = document.querySelector('.formulario-contenedor'); // Selector actualizado a la clase
    const bienvenidaDiv = document.querySelector('#bienvenida'); // Contenedor para el mensaje de bienvenida
    const enlaceRegistro = document.querySelector('.enlace-registro'); // Contenedor del enlace de registro

    if (loginForm) {
        loginForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const correo = document.getElementById('correo').value;
            const contrasena = document.getElementById('contrasena').value;

            try {
                const response = await fetch('http://localhost:3000/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ correo, contrasena }),
                });

                if (response.ok) {
                    const resultado = await response.json();

                    // Guardar datos del usuario en sessionStorage
                    sessionStorage.setItem('nombre_completo', resultado.nombre_completo);
                    sessionStorage.setItem('rol', resultado.rol);
                    sessionStorage.setItem('tipo_usuario', resultado.tipo_usuario); // Añadido tipo_usuario
                    sessionStorage.setItem('titulacion', resultado.titulacion); // Añadida titulacion

                    // Ocultar formulario y enlace de registro
                    loginForm.style.display = 'none';
                    enlaceRegistro.style.display = 'none';
                    window.location.href = '../inicio/inicio.html';

                    alert(resultado.message || 'Inicio de sesión exitoso');
                } else {
                    const errorMessage = await response.json();
                    alert(errorMessage.message || 'Credenciales incorrectas');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error al iniciar sesión.');
            }
        });
    }
});
