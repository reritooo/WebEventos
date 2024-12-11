const express = require('express');
const mysql = require('mysql');
const bcrypt = require('bcrypt');
const cors = require('cors');

const app = express();

// Configuración de la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'gestion_eventos',
});

db.connect((err) => {
  if (err) {
    console.error('Error al conectar a la base de datos:', err);
    throw err;
  }
  console.log('Conectado a MySQL');
});

app.use(cors({ origin: 'http://127.0.0.1:5500' }));
app.use(express.json());

// Registro de usuario
app.post('/registro', (req, res) => {
  const { nombre, expediente, correo, titulacion, contrasena } = req.body;

  if (!nombre || !expediente || !correo || !titulacion || !contrasena) {
    return res.status(400).json({ exito: false, mensaje: 'Todos los campos son obligatorios' });
  }

  bcrypt.hash(contrasena, 10, (err, hash) => {
    if (err) {
      return res.status(500).json({ exito: false, mensaje: 'Error al encriptar la contraseña' });
    }

    const sql = 'INSERT INTO usuarios (nombre_usuario, expediente, correo, titulacion, contrasena) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [nombre, expediente, correo, titulacion, hash], (err) => {
      if (err) {
        return res.status(500).json({ exito: false, mensaje: 'Error al registrar el usuario' });
      }
      res.json({ exito: true, mensaje: 'Usuario registrado con éxito' });
    });
  });
});

// Detalles de eventos
app.get('/evento-detalles', (req, res) => {
  const eventoId = req.query.id;
  const query = 'SELECT * FROM eventos WHERE id = ?';

  db.query(query, [eventoId], (err, results) => {
    if (err) return res.status(500).json({ mensaje: 'Error al consultar la base de datos' });
    if (results.length > 0) {
      res.json(results[0]);
    } else {
      res.status(404).json({ mensaje: 'Evento no encontrado' });
    }
  });
});

app.listen(3000, () => console.log('Servidor ejecutándose en http://localhost:3000'));
