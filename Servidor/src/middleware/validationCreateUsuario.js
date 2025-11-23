import { body, validationResult } from "express-validator";

export const validarCrearUsuario = [
    body("username")
        .isString().withMessage("El username debe ser texto.")
        .notEmpty().withMessage("El username no puede estar vacío."),
    body("contraseña")
        .isString().withMessage("La contraseña debe ser texto.")
        .notEmpty().withMessage("Contraseña no puede estar vacío."),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
        return res.status(400).json({ 
            success: false, 
            errors: errors.array() 
        });
        }
        next(); 
    }
];