import express from 'express';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import cors from 'cors';

import { conectarDB } from './src/configuracion/db.js';
import { seedLibros } from './src/seeds/libros.seed.js';

import { usuarioRoute } from './src/routes/usuario.routes.js';
import { libroRoute } from './src/routes/libro.route.js';

import { validarJSON } from './src/middleware/validarJSON.js';
import { error404 } from './src/middleware/error404.js';

const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use(validarJSON);
app.use(cookieParser());
app.use(cors({
    origin: process.env.CLIENTE_HOST, 
    credentials: true,       
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

await conectarDB();
await seedLibros();

app.use('/api/usuarios', usuarioRoute);
app.use('/api/libros', libroRoute);
app.use(error404)

app.listen(PORT, () => {
    console.log(`Servidor en puerto: ${PORT}`);
})

