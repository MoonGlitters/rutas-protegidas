import { Router } from "express";
import { checkoutLibrosController, getLibrosController } from "../controllers/libro.controllers.js";
import { authenticateJWT } from "../middleware/authenticateJWT.js";

export const libroRoute = Router();

libroRoute.get('/', getLibrosController)
libroRoute.post('/checkout',authenticateJWT, checkoutLibrosController)
