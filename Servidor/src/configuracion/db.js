import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
    process.env.DB_URI,
    {
        dialect: process.env.DB_DIALECT,
        logging: false
    }
)


export const conectarDB = async () => {
    try {
        await sequelize.authenticate()
        await sequelize.sync({ force:true })
        console.log("Base de datos conectada y sincronizada");
    } catch (error) {
        throw new Error("Error al conectar la BD: " + error)
    }
}