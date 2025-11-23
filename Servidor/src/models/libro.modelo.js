import { DataTypes, UUIDV4 } from "sequelize";
import { sequelize } from "../configuracion/db.js";

export const Libro = sequelize.define("Libro",
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: UUIDV4,
            allowNull: false,
            primaryKey: true
        },
        nombre: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
            validate: {
            notEmpty: true, 
            len: [3, 100],
            }
        },
        cantidad_disponible: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 0,
                isInt:true
            }

        },
    },
);