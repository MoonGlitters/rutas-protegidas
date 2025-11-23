import { Router } from "express";
import {
    getUsuarioController,
    registerUsuarioController,
    loginUsuarioController,
    logoutController,
} from '../controllers/usuario.controllers.js'
import { validarCrearUsuario } from "../middleware/validationCreateUsuario.js";
import { authenticateJWT } from "../middleware/authenticateJWT.js";

export const usuarioRoute = Router();

usuarioRoute.post('/login', loginUsuarioController)
usuarioRoute.post('/register', validarCrearUsuario, registerUsuarioController)
usuarioRoute.post('/logout', logoutController)


usuarioRoute.get('/', authenticateJWT, getUsuarioController)
