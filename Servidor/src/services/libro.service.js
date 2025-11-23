import { sequelize } from "../configuracion/db.js";
import { Libro } from "../models/libro.modelo.js";


export const getLibrosService = async () => {
    try {
        const libros = await Libro.findAll();
        return libros;
    } catch (error) {
        throw new Error("Error al obtener libros: " + error.message);
    }
};


export const checkoutLibrosService = async (data) => {
    let t;
    try {
        t = await sequelize.transaction();
        for (const l of data ){
            const libro = await Libro.findByPk(l.id, {transaction: t })
            if (!libro){
                throw new Error("Libro no encontrado")
            }
            if (libro.cantidad_disponible < l.cantidad){
                throw new Error("No existe Stock suficiente del producto")
            }
            await libro.update(
                { cantidad_disponible: libro.cantidad_disponible - l.cantidad },
                { transaction: t }
            );
        }
        await t.commit();

    } catch (error) {
        if (t) await t.rollback();
        throw new Error(error.message);
    }
};

