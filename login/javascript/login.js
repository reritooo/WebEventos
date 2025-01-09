document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('.formulario-contenedor');
    const bienvenidaDiv = document.querySelector('#bienvenida');
    const enlaceRegistro = document.querySelector('.enlace-registro');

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

                    sessionStorage.setItem('nombre_completo', resultado.nombre_completo);
                    sessionStorage.setItem('rol', resultado.rol);
                    sessionStorage.setItem('tipo_usuario', resultado.tipo_usuario);
                    sessionStorage.setItem('titulacion', resultado.titulacion);

                    loginForm.style.display = 'none';
                    enlaceRegistro.style.display = 'none';

                    Swal.fire({
                        icon: 'success',
                        title: 'Inicio de sesión exitoso',
                        text: resultado.message || 'Bienvenido a la plataforma',
                        confirmButtonColor: '#FF6B6B'
                    }).then(() => {
                        window.location.href = '../inicio/inicio.html';
                    });
                } else {
                    const errorMessage = await response.json();
                    Swal.fire({
                        icon: 'error',
                        title: 'Error de inicio de sesión',
                        text: errorMessage.message || 'Credenciales incorrectas',
                        confirmButtonColor: '#FF6B6B'
                    });
                }
            } catch (error) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error de conexión',
                    text: 'Hubo un problema al conectar con el servidor.',
                    confirmButtonColor: '#FF6B6B'
                });
            }
        });
    }
});
