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
        const response = await fetch('http://localhost:3000/registro', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(datos),
        });
  
        const resultado = await response.json();
        alert(resultado.mensaje); // Mostrar el mensaje del servidor
  
        // Redirigir al inicio si el registro fue exitoso
        if (resultado.exito) {
          window.location.href = '../inicio/inicio.html'; // Cambia la ruta si es necesario
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Hubo un problema al registrar al usuario.');
      }
    });
  });
  