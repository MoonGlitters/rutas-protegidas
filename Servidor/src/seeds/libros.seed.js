import { Libro } from '../models/libro.modelo.js';  // Ajusta la ruta a tu modelo

export const seedLibros = async () => {

    await Libro.bulkCreate(
        [
            {
                nombre: "Cien Años de Soledad",
                cantidad_disponible: 10,
            },
            {
                nombre: "El Señor de los Anillos: La Comunidad del Anillo",
                cantidad_disponible: 7,
            },
            {
                nombre: "1984",
                cantidad_disponible: 15,
            },
            {
                nombre: "Harry Potter y la Piedra Filosofal",
                cantidad_disponible: 12,
            },
            {
                nombre: "Don Quijote de la Mancha",
                cantidad_disponible: 6,
            },
            {
                nombre: "El Principito",
                cantidad_disponible: 20,
            }
        ]
    );

    console.log("Seeds de libros insertados correctamente.");
};