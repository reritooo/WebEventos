const express = require('express');
const bcrypt = require('bcrypt');
const mysql = require('mysql');
const cors = require('cors');
const session = require('express-session');

const app = express();

// Configuración de conexión a la base de datos
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'gestion_eventos'
});

db.connect((err) => {
    if (err) {
        console.error('Error de conexión a la base de datos:', err.message);
        throw err;
    }
    console.log('Conectado a la base de datos MySQL');

    // Actualizar el campo `estado_temporal` al iniciar el servidor
    const actualizarEstadoQuery = `
        UPDATE eventos
        SET estado_temporal = 
            CASE 
                WHEN fecha < CURDATE() THEN 'finalizado'
                ELSE 'por realizar'
            END;
    `;

    db.query(actualizarEstadoQuery, (err, result) => {
        if (err) {
            console.error('Error al actualizar los estados de los eventos:', err.message);
        } else {
            console.log(`Estado de los eventos actualizado: ${result.affectedRows} filas modificadas.`);
        }
    });
});


// Middleware para asegurar una buena conexion
app.use(cors({ origin: 'http://127.0.0.1:5501', credentials: true })); // Permitir solicitudes con credenciales
app.use(express.json());
app.use(session({
    secret: 'mi_secreto_seguro', 
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } 
}));

// Endpoint usado para el login
app.post('/login', async (req, res) => {
    const { correo, contrasena } = req.body;

    // Validar que los campos no estén vacíos
    if (!correo || !contrasena) {
        return res.status(400).json({ message: 'Todos los campos son obligatorios.' });
    }

    try {
        // Consultar usuario en la base de datos
        const query = 'SELECT * FROM usuarios WHERE correo = ?';
        db.query(query, [correo], async (err, results) => {
            if (err) {
                console.error('Error en la base de datos:', err);
                return res.status(500).json({ message: 'Error en el servidor.' });
            }

            // Verificar si el usuario existe
            if (results.length === 0) {
                return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
            }

            const usuario = results[0];

            // Comparar contraseñas con bcrypt
            const isMatch = await bcrypt.compare(contrasena, usuario.contrasena);
            if (!isMatch) {
                return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
            }

            // Almacenar datos en la sesión
            req.session.usuario = {
                id_usuario: usuario.id_usuario,
                nombre_completo: usuario.nombre_usuario,
                correo: usuario.correo,
                rol: usuario.rol,
                tipo_usuario: usuario.tipo_usuario,
                titulacion: usuario.titulacion,
            };

            // Enviar respuesta exitosa
            res.status(200).json({
                message: `Bienvenido/a, ${usuario.nombre_usuario}`,
                id_usuario: usuario.id_usuario,
                nombre_completo: usuario.nombre_usuario,
                rol: usuario.rol,
                tipo_usuario: usuario.tipo_usuario,
                titulacion: usuario.titulacion,
            });
        });
        //Manejamos los errores
    } catch (error) {
        console.error('Error en el servidor:', error);
        res.status(500).json({ message: 'Error en el servidor.' });
    }
});


// Ruta para obtener los datos de sesión
app.get('/sesion', (req, res) => {
    if (req.session.usuario) {
        res.status(200).json({ exito: true, usuario: req.session.usuario });
    } else {
        res.status(401).json({ exito: false, mensaje: 'No hay usuario autenticado.' });
    }
});

// Endpoint para el registro
app.post('/registro', (req, res) => {
    const { nombre, expediente, correo, titulacion, contrasena, rol, tipo_usuario } = req.body;

    // Validación de campos obligatorios
    if (!nombre || !expediente || !correo || !titulacion || !contrasena || !rol || !tipo_usuario) {
        return res.status(400).json({ exito: false, mensaje: 'Faltan datos para registrar el usuario' });
    }

    // Hash de la contraseña
    bcrypt.hash(contrasena, 10, (err, hash) => {
        if (err) {
            return res.status(500).json({ exito: false, mensaje: 'Error al encriptar la contraseña', error: err });
        }

        // Consulta SQL para insertar los datos del usuario
        const sql = `INSERT INTO usuarios (nombre_usuario, expediente, correo, titulacion, contrasena, rol, tipo_usuario)
                     VALUES (?, ?, ?, ?, ?, ?, ?)`;
        db.query(sql, [nombre, expediente, correo, titulacion, hash, rol, tipo_usuario], (err, result) => {
            if (err) {
                return res.status(500).json({ exito: false, mensaje: 'Error al registrar el usuario', error: err });
            }
            res.json({ exito: true, mensaje: 'Usuario registrado con éxito' });
        });
    });
});

// Endpoint para obtener la informacion de los eventos que tendremos en la bbdd
app.get('/eventos-destacados', (req, res) => {
    const query = 'SELECT titulo, descripcion, estado_temporal, fecha FROM eventos WHERE estado = "aprobado" ORDER BY fecha ASC';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener los eventos:', err);
            return res.status(500).json({ mensaje: 'Error al obtener los eventos' });
        }

        res.status(200).json(results);
    });
});

app.get('/todos-eventos', (req, res) => {
    const query = `
        SELECT e.id_evento, e.titulo, e.imagen, e.descripcion, e.publico_objetivo, 
               e.fecha, e.hora, e.ubicacion, e.estado, 
               e.estado_temporal,
               c.nombre_categoria AS categoria, 
               u.nombre_usuario AS organizador, 
               e.qr_registro
        FROM eventos AS e
        JOIN categorias AS c ON e.id_categoria = c.id_categoria
        JOIN usuarios AS u ON e.organizador = u.id_usuario
        WHERE e.estado = "aprobado"
        ORDER BY e.fecha ASC
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener los eventos:', err);
            return res.status(500).json({ mensaje: 'Error al obtener la información completa de los eventos' });
        }

        res.status(200).json(results);
    });
});


// Endpoint para obtener toda la informacion de las categorías
app.get('/categorias', (req, res) => {
    const query = 'SELECT * FROM categorias';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener las categorías:', err);
            return res.status(500).json({ mensaje: 'Error al obtener las categorías' });
        }
        res.status(200).json(results);
    });
});


// Endpoint para obtener usuarios con rol "Admin"
app.get('/usuarios-admin', (req, res) => {
    const query = 'SELECT id_usuario, nombre_usuario FROM usuarios WHERE rol = "Admin"';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener los usuarios admin:', err);
            return res.status(500).json({ mensaje: 'Error al obtener los usuarios administradores' });
        }
        res.status(200).json(results);
    });
});

// Endpoint para añadir eventos y crear notificación automáticamente
app.post('/anadir-evento', (req, res) => {
    const {
        titulo,
        descripcion,
        publico_objetivo,
        fecha,
        hora,
        ubicacion,
        id_categoria,
        organizador
    } = req.body;

    // Validación de campos obligatorios
    if (
        !titulo ||
        !descripcion ||
        !publico_objetivo ||
        !fecha ||
        !hora ||
        !ubicacion ||
        !id_categoria ||
        !organizador
    ) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }

    // Consulta SQL para insertar un evento
    const queryEvento = `
        INSERT INTO eventos (titulo, imagen, descripcion, publico_objetivo, fecha, hora, ubicacion, id_categoria, estado, organizador, qr_registro)
        VALUES (?, NULL, ?, ?, ?, ?, ?, ?, 'pendiente', ?, NULL)
    `;

    db.query(
        queryEvento,
        [
            titulo,
            descripcion,
            publico_objetivo,
            fecha,
            hora,
            ubicacion,
            id_categoria,
            organizador
        ],
        (err, resultEvento) => {
            if (err) {
                console.error('Error al insertar el evento:', err);
                return res.status(500).json({ mensaje: 'Error al añadir el evento' });
            }

            const idEvento = resultEvento.insertId;

            // Crear notificación asociada al evento
            const queryNotificacion = `
                INSERT INTO notificaciones (id_evento, id_usuario, contenido, fecha_publicacion, titulo)
                VALUES (?, ?, ?, NOW(), ?)
            `;

            const contenido = `Se ha añadido un nuevo evento: "${titulo}"`;
            const tituloNotificacion = 'Evento Creado';

            db.query(
                queryNotificacion,
                [idEvento, organizador, contenido, tituloNotificacion],
                (err, resultNotificacion) => {
                    if (err) {
                        console.error('Error al insertar la notificación:', err);
                        return res.status(500).json({ mensaje: 'Error al añadir la notificación' });
                    }

                    res.status(201).json({
                        mensaje: 'Evento y notificación añadidos con éxito',
                        id_evento: idEvento,
                        id_notificacion: resultNotificacion.insertId
                    });
                }
            );
        }
    );
});

// Endpoint para añadir solicitudes de eventos y crear notificación automáticamente
app.post('/anadir-solicitud-evento', (req, res) => {
    const {
        titulo,
        descripcion,
        publico_objetivo,
        fecha,
        hora,
        ubicacion,
        id_categoria,
        id_usuario, // Usuario que está haciendo la solicitud
        nombre_demandante, // Nuevo campo
        titulacion_demandante // Nuevo campo
    } = req.body;

    // Validación de campos obligatorios
    if (
        !titulo ||
        !descripcion ||
        !publico_objetivo ||
        !fecha ||
        !hora ||
        !ubicacion ||
        !id_categoria ||
        !id_usuario ||
        !nombre_demandante
    ) {
        return res.status(400).json({ mensaje: 'Todos los campos obligatorios deben ser completados' });
    }

    // Consulta SQL para insertar una solicitud de evento
    const querySolicitud = `
        INSERT INTO solicitudes_eventos 
        (titulo, imagen, descripcion, publico_objetivo, fecha, hora, ubicacion, id_categoria, estado_solicitud, id_usuario, nombre_demandante, titulacion_demandante, fecha_solicitud)
        VALUES (?, NULL, ?, ?, ?, ?, ?, ?, 'pendiente', ?, ?, ?, NOW())
    `;

    db.query(
        querySolicitud,
        [
            titulo,
            descripcion,
            publico_objetivo,
            fecha,
            hora,
            ubicacion,
            id_categoria,
            id_usuario,
            nombre_demandante,
            titulacion_demandante || null // Acepta NULL si no se proporciona titulación
        ],
        (err, resultSolicitud) => {
            if (err) {
                console.error('Error al insertar la solicitud de evento:', err);
                return res.status(500).json({ mensaje: 'Error al añadir la solicitud de evento' });
            }

            const idSolicitud = resultSolicitud.insertId;

            // Crear notificación asociada a la solicitud
            const queryNotificacion = `
                INSERT INTO notificaciones (id_evento, id_usuario, contenido, fecha_publicacion, titulo)
                VALUES (NULL, ?, ?, NOW(), ?)
            `;

            const contenido = `Se ha creado una nueva solicitud de evento: "${titulo}" por ${nombre_demandante}`;
            const tituloNotificacion = 'Solicitud Creada';

            db.query(
                queryNotificacion,
                [id_usuario, contenido, tituloNotificacion],
                (err, resultNotificacion) => {
                    if (err) {
                        console.error('Error al insertar la notificación:', err);
                        return res.status(500).json({ mensaje: 'Error al añadir la notificación' });
                    }

                    res.status(201).json({
                        mensaje: 'Solicitud de evento y notificación añadidas con éxito',
                        id_solicitud: idSolicitud,
                        id_notificacion: resultNotificacion.insertId
                    });
                }
            );
        }
    );
});






// Endpoint para seleccionar los titulos de los eventos
app.get('/titulos-eventos', (req, res) => {
    const query = 'SELECT titulo FROM eventos';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener los títulos de eventos:', err);
            return res.status(500).json({ mensaje: 'Error al obtener los títulos de eventos' });
        }

        res.status(200).json(results);
    });
});

// Endpoint para obtener las fechas de los eventos, solo la fecha
app.get('/fechas-eventos', (req, res) => {
    const query = 'SELECT fecha, titulo FROM eventos';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener las fechas de eventos:', err);
            return res.status(500).json({ mensaje: 'Error al obtener las fechas de eventos' });
        }

        res.status(200).json(results);
    });
});


// Endpoint para obtener la información completa de un evento por título
app.get('/evento-por-titulo', (req, res) => {
    const { titulo } = req.query;

    // Validación de parámetros
    if (!titulo) {
        return res.status(400).json({ mensaje: 'El título del evento es obligatorio' });
    }

    // Consulta SQL para obtener el evento por título
    const query = `
        SELECT 
            e.id_evento, 
            e.titulo, 
            e.imagen, 
            e.descripcion, 
            e.publico_objetivo, 
            e.fecha, 
            e.hora, 
            e.ubicacion, 
            e.estado, 
            e.id_categoria, 
            e.organizador, 
            c.nombre_categoria, 
            u.nombre_usuario, 
            e.qr_registro
        FROM eventos AS e
        JOIN categorias AS c ON e.id_categoria = c.id_categoria
        JOIN usuarios AS u ON e.organizador = u.id_usuario
        WHERE e.titulo = ?
    `;

    db.query(query, [titulo], (err, results) => {
        if (err) {
            console.error('Error al obtener el evento:', err);
            return res.status(500).json({ mensaje: 'Error al obtener la información del evento' });
        }

        if (results.length === 0) {
            return res.status(404).json({ mensaje: 'Evento no encontrado' });
        }

        // Devolver los IDs y también los nombres para referencia si se necesitan
        const evento = results[0];
        res.status(200).json({
            id_evento: evento.id_evento,
            titulo: evento.titulo,
            imagen: evento.imagen,
            descripcion: evento.descripcion,
            publico_objetivo: evento.publico_objetivo,
            fecha: evento.fecha,
            hora: evento.hora,
            ubicacion: evento.ubicacion,
            estado: evento.estado,
            id_categoria: evento.id_categoria, // Devuelve el ID de la categoría
            id_organizador: evento.organizador, // Devuelve el ID del organizador
            nombre_categoria: evento.nombre_categoria,
            nombre_organizador: evento.nombre_usuario,
            qr_registro: evento.qr_registro
        });
    });
});


// Endpoint para modificar un evento existente por título
app.put('/modificar-evento', (req, res) => {
    const {
        titulo,
        descripcion,
        publico_objetivo,
        fecha,
        hora,
        ubicacion,
        id_categoria,
        organizador
    } = req.body;

    // Validación de campos obligatorios
    if (
        !titulo ||
        !descripcion ||
        !publico_objetivo ||
        !fecha ||
        !hora ||
        !ubicacion ||
        !id_categoria ||
        !organizador
    ) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios para modificar el evento' });
    }

    // Consulta SQL para actualizar el evento basado en el título
    const query = `
        UPDATE eventos
        SET 
            descripcion = ?,
            publico_objetivo = ?,
            fecha = ?,
            hora = ?,
            ubicacion = ?,
            id_categoria = ?,
            organizador = ?
        WHERE titulo = ?
    `;

    db.query(
        query,
        [descripcion, publico_objetivo, fecha, hora, ubicacion, id_categoria, organizador, titulo],
        (err, result) => {
            if (err) {
                console.error('Error al modificar el evento:', err);
                return res.status(500).json({ mensaje: 'Error al modificar el evento' });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Evento no encontrado' });
            }

            res.status(200).json({ mensaje: 'Evento modificado correctamente' });
        }
    );
});



// Endpoint para obtener todas las notificaciones
app.get('/notificaciones', (req, res) => {
    const query = `
        SELECT n.id_notificaciones, n.id_evento, n.id_usuario, n.contenido, 
               n.fecha_publicacion, n.titulo, 
               e.titulo AS titulo_evento, 
               u.nombre_usuario AS nombre_usuario
        FROM notificaciones AS n
        LEFT JOIN eventos AS e ON n.id_evento = e.id_evento
        LEFT JOIN usuarios AS u ON n.id_usuario = u.id_usuario
        ORDER BY n.fecha_publicacion DESC
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener las notificaciones:', err);
            return res.status(500).json({ mensaje: 'Error al obtener las notificaciones' });
        }

        res.status(200).json(results);
    });
});


// Endpoint para obtener todas las solicitudes de eventos
app.get('/solicitudes-eventos', (req, res) => {
    // Consulta SQL para obtener todas las solicitudes con sus detalles
    const query = `
        SELECT 
            s.id_solicitud,
            s.titulo,
            s.descripcion,
            s.publico_objetivo,
            s.fecha,
            s.hora,
            s.ubicacion,
            s.id_categoria,
            c.nombre_categoria AS categoria,
            s.estado_solicitud,
            s.nombre_demandante,
            s.titulacion_demandante,
            s.fecha_solicitud
        FROM solicitudes_eventos s
        LEFT JOIN categorias c ON s.id_categoria = c.id_categoria
        ORDER BY s.fecha_solicitud DESC
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener las solicitudes de eventos:', err);
            return res.status(500).json({ mensaje: 'Error al obtener las solicitudes de eventos' });
        }

        res.status(200).json(results);
    });
});


// Endpoint para actualizar el estado de una solicitud
app.put('/actualizar-solicitud/:id', (req, res) => {
    const { id } = req.params; // ID de la solicitud
    const { estado_solicitud } = req.body; // Nuevo estado (aceptado o rechazado)

    // Validar que el estado sea válido
    if (!['aprobado', 'rechazado'].includes(estado_solicitud)) {
        return res.status(400).json({ mensaje: 'Estado no válido' });
    }

    // Consulta SQL para actualizar el estado de la solicitud
    const query = `UPDATE solicitudes_eventos SET estado_solicitud = ? WHERE id_solicitud = ?`;

    db.query(query, [estado_solicitud, id], (err, result) => {
        if (err) {
            console.error('Error al actualizar el estado de la solicitud:', err);
            return res.status(500).json({ mensaje: 'Error al actualizar la solicitud' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
        }

        res.status(200).json({ mensaje: 'Estado de la solicitud actualizado con éxito' });
    });
});

// Endpoint para aprobar una solicitud y crear un evento
app.put('/aprobar-solicitud/:id', (req, res) => {
    const { id } = req.params; // ID de la solicitud

    // Consulta para obtener los datos de la solicitud
    const queryObtenerSolicitud = `
        SELECT 
            titulo, descripcion, publico_objetivo, fecha, hora, ubicacion, id_categoria, id_usuario AS organizador 
        FROM solicitudes_eventos 
        WHERE id_solicitud = ?
    `;

    db.query(queryObtenerSolicitud, [id], (err, resultados) => {
        if (err) {
            console.error('Error al obtener la solicitud:', err);
            return res.status(500).json({ mensaje: 'Error al obtener la solicitud' });
        }

        if (resultados.length === 0) {
            return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
        }

        const solicitud = resultados[0]; // Datos de la solicitud
        const qr = ''

        // Consulta para insertar en la tabla eventos
        const queryInsertarEvento = `
            INSERT INTO eventos (titulo, descripcion, imagen, publico_objetivo, fecha, hora, ubicacion, id_categoria, estado, organizador, qr_registro)
            VALUES (?, ?, 'logo_uem.png', ?, ?, ?, ?, ?, 'aprobado', ?, 'https://universidadeuropea.com/eventos/')
        `;

        db.query(
            queryInsertarEvento,
            [
                solicitud.titulo,
                solicitud.descripcion,
                solicitud.publico_objetivo,
                solicitud.fecha,
                solicitud.hora,
                solicitud.ubicacion,
                solicitud.id_categoria,
                solicitud.organizador,
            ],
            (errInsert, resultadoInsert) => {
                if (errInsert) {
                    console.error('Error al insertar en la tabla eventos:', errInsert);
                    return res.status(500).json({ mensaje: 'Error al crear el evento' });
                }

                // Actualizar el estado de la solicitud a 'aprobado'
                const queryActualizarSolicitud = `
                    UPDATE solicitudes_eventos 
                    SET estado_solicitud = 'aprobado' 
                    WHERE id_solicitud = ?
                `;

                db.query(queryActualizarSolicitud, [id], (errUpdate) => {
                    if (errUpdate) {
                        console.error('Error al actualizar la solicitud:', errUpdate);
                        return res.status(500).json({ mensaje: 'Error al actualizar la solicitud' });
                    }

                    res.status(200).json({
                        mensaje: 'Solicitud aprobada y evento creado con éxito',
                        id_evento: resultadoInsert.insertId, // ID del evento creado
                    });
                });
            }
        );
    });
});


// Endpoint para obtener eventos con estado_temporal = 'finalizado'
app.get('/eventos-finalizados', (req, res) => {
    const query = `
        SELECT * 
        FROM eventos
        WHERE estado_temporal = 'finalizado'
        ORDER BY fecha DESC; 
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener los eventos finalizados:', err.message);
            return res.status(500).json({ mensaje: 'Error al obtener los eventos finalizados' });
        }

        res.status(200).json(results);
    });
});


app.delete('/eliminar-evento', (req, res) => {
    const { titulo } = req.body;

    if (!titulo) {
        return res.status(400).json({ mensaje: 'El título del evento es obligatorio para eliminarlo' });
    }

    // Consulta para obtener el ID del evento basado en el título
    const obtenerIdEventoQuery = `SELECT id_evento FROM eventos WHERE titulo = ?`;

    db.query(obtenerIdEventoQuery, [titulo], (err, results) => {
        if (err) {
            console.error('Error al obtener el ID del evento:', err);
            return res.status(500).json({ mensaje: 'Error al obtener el evento' });
        }

        if (results.length === 0) {
            return res.status(404).json({ mensaje: 'Evento no encontrado' });
        }

        const idEvento = results[0].id_evento;

        // Eliminar notificaciones asociadas al evento
        const eliminarNotificacionesQuery = `DELETE FROM notificaciones WHERE id_evento = ?`;

        db.query(eliminarNotificacionesQuery, [idEvento], (err) => {
            if (err) {
                console.error('Error al eliminar notificaciones:', err);
                return res.status(500).json({ mensaje: 'Error al eliminar las notificaciones del evento' });
            }

            // Eliminar el evento
            const eliminarEventoQuery = `DELETE FROM eventos WHERE id_evento = ?`;

            db.query(eliminarEventoQuery, [idEvento], (err, result) => {
                if (err) {
                    console.error('Error al eliminar el evento:', err);
                    return res.status(500).json({ mensaje: 'Error al eliminar el evento' });
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({ mensaje: 'Evento no encontrado' });
                }

                // Agregar una nueva notificación indicando que el evento fue eliminado
                const agregarNotificacionQuery = `
                    INSERT INTO notificaciones (id_evento, id_usuario, contenido, fecha_publicacion, titulo)
                    VALUES (NULL, NULL, ?, NOW(), 'Evento Eliminado')
                `;

                const contenido = `Se ha eliminado el evento: "${titulo}"`;

                db.query(agregarNotificacionQuery, [contenido], (err) => {
                    if (err) {
                        console.error('Error al agregar la notificación:', err);
                        return res.status(500).json({ mensaje: 'Error al registrar la notificación de eliminación' });
                    }

                    res.status(200).json({
                        mensaje: 'Evento eliminado y notificación registrada',
                        redireccion: '../inicio/inicio.html',
                    });
                });
            });
        });
    });
});




// Iniciar el servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
