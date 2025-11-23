import { Usuario } from "../models/usuario.models.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'


export const getUsuarioService = async (id) => {
    try {
        const usuario = await Usuario.findOne({where:{id}});

        if (!usuario) {
            throw new Error("No se encontro usuario.");
        }
        return usuario;
    } catch (error) {
        throw new Error(error.message);
    }
};


export const crearUsuarioService = async (data) => {
    try {
        const usuario = await Usuario.findOne({where:{username:data.username}})
        if(usuario){
            throw new Error("Usuario ya esta en uso.");
        }
        const nuevoUsuario = await Usuario.create(data);
        if (!nuevoUsuario) {
            throw new Error("No se pudo crear el usuario.");
        }
        return nuevoUsuario;
    } catch (error) {
        throw new Error(error.message);
    }
};

export const loginUsuarioService = async (data) => {
    try {
        const usuario = await Usuario.findOne({where: {username: data.username}});
        if (!usuario) {
            throw new Error("Credenciales invalidas");
        }

        const isValid = await bcrypt.compare(data.contraseña, usuario.contraseña)
        if (!isValid) {
            throw new Error("Credenciales invalidas");
        }

        const token = jwt.sign({userid: usuario.id, username: usuario.username}, process.env.JWT_SECRET, {expiresIn:'1h'})
        
        return token;
    } catch (error) {
        throw new Error(error.message);
    }
};


