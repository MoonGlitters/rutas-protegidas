import {
    crearUsuarioService,
    loginUsuarioService,
} from '../services/usuario.service.js'

export const getUsuarioController = async (req, res) => {
    try {
        const { userid, username } = req.user 
        return res.status(200).json({ success: true, data: {userid, username} });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
};


export const registerUsuarioController = async (req, res) => {
    try {
        const { username, email, contraseña } = req.body;
        const nuevoUsuario = await crearUsuarioService({ username, email, contraseña });
        return res.status(201).json({ success: true, message: "Usuario registrado correctamente.", data: { username: nuevoUsuario.username, email: nuevoUsuario.email } });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
};

export const loginUsuarioController = async (req, res) => {
    try {
        const { username, contraseña } = req.body;

        const token = await loginUsuarioService({username, contraseña})

        res.cookie("token", token, {
            httpOnly: true,       
            secure: false,        
            sameSite: "lax",
            maxAge: 3600000        
        });

        return res.status(201).json({ success: true, message: "Usuario logueado correctamente.", token });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
};

export const logoutController = (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: false, 
            sameSite: "lax",
        });

        return res.status(200).json({
            success: true,
            message: "Sesión cerrada correctamente."
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

