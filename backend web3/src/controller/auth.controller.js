const jwt = require('jsonwebtoken');

// 1. "BASE DE DATOS" SIMULADA POR QUE REEAL NO ES 
const usuariosDB = [
    { id: 5907, nombre: 'Elizabeth', user: 'admin', pass: '94299', role: 'admin' },
    { id: 5908, nombre: 'Francisco', user: 'fran', pass: '5279', role: 'usuario' }
];

// 2. LÓGICA DE LOGIN
exports.login = (req, res) => {
    const { user, pass } = req.body;

    const usuarioEncontrado = usuariosDB.find(u => u.user === user && u.pass === pass);

    if (!usuarioEncontrado) {
        return res.status(401).json({
            status: 'error',
            msg: '¡Ups! Me parece que no sos de aca.'
        });
    }

    const payload = {
        id: usuarioEncontrado.id,
        role: usuarioEncontrado.role
    };

    // variables de entorno
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    });

    res.status(200).json({
        status: 'success',
        mensaje: `¡Hola ${usuarioEncontrado.nombre}! Bienvenido no te olvidaste la contraseña`,
        token: `Bearer ${token}`
    });
};