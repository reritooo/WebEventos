document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.querySelector('.formulario-contenedor');
  const selectRol = document.querySelector('#rol');
  const passwordAdmin = 'admin123'; 


  selectRol.addEventListener('change', async () => {
      if (selectRol.value === 'Admin') {
          let intentos = 0;
          let contrasenaCorrecta = false;

          // Función para mostrar la alerta de contraseña
          const pedirContrasena = async () => {
              const { value: inputContrasena, isConfirmed } = await Swal.fire({
                  title: 'Validación de Administrador',
                  text: 'Introduce la contraseña para ser Administrador:',
                  input: 'password',
                  inputPlaceholder: 'Contraseña de administrador',
                  showCancelButton: true,
                  confirmButtonText: 'Aceptar',
                  cancelButtonText: 'Cancelar',
                  confirmButtonColor: '#FF6B6B',
                  cancelButtonColor: '#B0BEC5',
                  customClass: {
                      input: 'custom-swal-input',
                  },
                  inputValidator: (value) => {
                      if (!value) {
                          return 'Por favor, introduce una contraseña.';
                      }
                  },
              });

              if (!isConfirmed) {
                  selectRol.value = ''; 
                  return false;
              }

      
              if (inputContrasena === passwordAdmin) {
                  Swal.fire({
                      icon: 'success',
                      title: 'Acceso concedido',
                      text: 'Contraseña correcta. Puedes registrarte como Administrador.',
                      confirmButtonColor: '#FF6B6B',
                  });
                  return true;
              } else {
                  intentos++;
                  if (intentos >= 2) {
                      Swal.fire({
                          icon: 'error',
                          title: 'Acceso denegado',
                          text: 'Has agotado los intentos. No puedes registrarte como Administrador.',
                          confirmButtonColor: '#FF6B6B',
                      });
                      selectRol.value = '';
                      return false;
                  } else {
                      Swal.fire({
                          icon: 'error',
                          title: 'Contraseña incorrecta',
                          text: `Intento ${intentos} de 2.`,
                          confirmButtonColor: '#FF6B6B',
                      });
                      return await pedirContrasena(); 
                  }
              }
          };

          contrasenaCorrecta = await pedirContrasena();
          if (!contrasenaCorrecta) {
              selectRol.value = ''; 
          }
      }
  });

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
          Swal.fire({
              icon: resultado.exito ? 'success' : 'error',
              title: resultado.exito ? 'Registro exitoso' : 'Error en el registro',
              text: resultado.mensaje,
              confirmButtonColor: '#FF6B6B',
          });

          
          if (resultado.exito) {
              window.location.href = '../inicio/inicio.html';
          }
      } catch (error) {
          console.error('Error:', error);
          Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Hubo un problema al registrar al usuario.',
              confirmButtonColor: '#FF6B6B',
          });
      }
  });
});
