const express = require('express');
const bcrypt = require('bcrypt');
const mysql = require('mysql');
const cors = require('cors');

const app = express();

// Configuración de conexión a la base de datos
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'gestion_eventos'
});

// Conectar a la base de datos
db.connect((err) => {
    if (err) {
        console.error('Error de conexión a la base de datos:', err.message);
        throw err;
    }
    console.log('Conectado a la base de datos MySQL');
});

// Middleware
app.use(cors({ origin: 'http://127.0.0.1:5500' })); // Permitir solicitudes desde tu frontend
app.use(express.json());

// Endpoint para el login
app.post('/login', (req, res) => {
    const { correo, contrasena } = req.body;

    if (!correo || !contrasena) {
        return res.status(400).json({ exito: false, mensaje: 'Faltan datos para iniciar sesión' });
    }

    db.query('SELECT * FROM usuarios WHERE correo = ?', [correo], (err, results) => {
        if (err) {
            return res.status(500).json({ exito: false, mensaje: 'Error en la base de datos', error: err });
        }

        if (results.length === 0) {
            return res.status(404).json({ exito: false, mensaje: 'El usuario no existe' });
        }

        const usuario = results[0];

        bcrypt.compare(contrasena, usuario.contrasena, (err, esCorrecta) => {
            if (err) {
                return res.status(500).json({ exito: false, mensaje: 'Error al verificar la contraseña' });
            }

            if (esCorrecta) {
                res.json({
                    exito: true,
                    mensaje: 'Inicio de sesión exitoso',
                    usuario: {
                        id_usuario: usuario.id_usuario,
                        nombre_usuario: usuario.nombre_usuario,
                        correo: usuario.correo,
                        rol: usuario.rol,
                        tipo_usuario: usuario.tipo_usuario
                    }
                });
            } else {
                res.status(401).json({ exito: false, mensaje: 'Contraseña incorrecta' });
            }
        });
    });
});

// Endpoint para el registro
app.post('/registro', (req, res) => {
    const { nombre, expediente, correo, titulacion, contrasena } = req.body;

    if (!nombre || !expediente || !correo || !titulacion || !contrasena) {
        return res.status(400).json({ exito: false, mensaje: 'Faltan datos para registrar el usuario' });
    }

    bcrypt.hash(contrasena, 10, (err, hash) => {
        if (err) {
            return res.status(500).json({ exito: false, mensaje: 'Error al encriptar la contraseña', error: err });
        }

        const sql = `INSERT INTO usuarios (nombre_usuario, expediente, correo, titulacion, contrasena)
                     VALUES (?, ?, ?, ?, ?)`;
        db.query(sql, [nombre, expediente, correo, titulacion, hash], (err, result) => {
            if (err) {
                return res.status(500).json({ exito: false, mensaje: 'Error al registrar el usuario', error: err });
            }
            res.json({ exito: true, mensaje: 'Usuario registrado con éxito' });
        });
    });
});

// Iniciar el servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});

const express = require('express');
const mysql = require('mysql2');
const session = require('express-session');
const bodyParser = require('body-parser');


// Configuración de Express
app.use(bodyParser.json()); // Para poder recibir JSON en las peticiones POST
app.use(session({
  secret: 'clave_secreta',
  resave: false,
  saveUninitialized: false,
}));

// Ruta de inicio de sesión
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Consulta para verificar el usuario
  const query = 'SELECT rol FROM usuarios WHERE email = ? AND password = ?';
  db.query(query, [email, password], (err, results) => {
    if (err) return res.status(500).send('Error en el servidor');
    if (results.length > 0) {
      const userRole = results[0].rol; // Obtén el rol del usuario (admin o user)

      // Guarda el rol en la sesión
      req.session.userRole = userRole;

      // Responde con éxito
      res.json({ success: true, role: userRole });
    } else {
      res.status(401).send('Correo o contraseña incorrectos');
    }
  });
});

// Servidor
app.listen(3000, () => console.log('Servidor en http://localhost:3000'));

// Middleware para verificar si es admin
function isAdmin(req, res, next) {
    if (req.session.userRole === 'admin') {
      next(); // Si el usuario es admin, continúa con la siguiente función
    } else {
      res.status(403).send('Acceso denegado'); // Si no es admin, devuelve error
    }
  }
  
  // Ruta protegida para el admin
  app.get('/admin', isAdmin, (req, res) => {
    res.send('Bienvenido, Admin');
  });
  
