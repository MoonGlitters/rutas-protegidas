import { DataTypes, UUIDV4 } from "sequelize";
import { sequelize } from "../configuracion/db.js";
import bcrypt from 'bcrypt'

export const Usuario = sequelize.define("Usuario",
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: UUIDV4,
            allowNull: false,
            primaryKey: true
        },
        username: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
            validate: {
            notEmpty: true, 
            len: [3, 100],
            }
        },
        contraseña: {
            type: DataTypes.STRING,
            allowNull: false
        },
    },
    {
    hooks: {
        beforeSave: async (usuario) => {
        if (usuario.changed("contraseña")) {
            const salt = await bcrypt.genSalt(10);
            usuario.contraseña = await bcrypt.hash(usuario.contraseña, salt);
        }  
    }
    }}
);