// _____ CARGA DE CONFIGURACIONES _____
require('dotenv').config(); 
const express = require("express");
const cors = require("cors");
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Importamos las rutas que creo que cree

const authRoutes = require('./src/routes/auth.routes');
const productoRoutes = require('./src/routes/producto.routes');

const app = express();

// _____ MIDDLEWARES GLOBALES _____

// Protección contra XSS y cabeceras seguras
app.use(helmet()); 

app.use(express.json());

// Registro de actividad (Logs / Monitoreo)
app.use((req, res, next) => {
    console.log(`>>> Actividad: ${req.method} ${req.url} - IP: ${req.ip}`);
    next();
});

// // Configuración de CORS con el protocolo http correcto
// const corsOptions = {
//     origin: ["http://localhost:5500"], //(origin: ["http://localhost:8080"],)
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     allowedHeaders: ["Content-Type", "Authorization"]
// };
// app.use(cors(corsOptions));

const corsOptions = {
    origin: [
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:8080"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));

// Límite de intentos (Rate limit)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 50, 
    message: {
        status: 429,
        msg: "Demasiados errores, intenta después de tomarte un té de tilo." 
    }
});
app.use(limiter);

// _____ CONEXIÓN DE RUTAS _____
// Le decimos a Express que use las rutas modularizadas
app.use(authRoutes);
app.use(productoRoutes);

// _____ SERVIDOR _____
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`>>> Servidor corriendo ordenadamente en http://localhost:${PORT}`);
});
