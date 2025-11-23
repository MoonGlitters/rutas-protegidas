import { checkoutLibrosService, getLibrosService } from "../services/libro.service.js";


export const getLibrosController = async (req, res) => {
    try {
        const libros = await getLibrosService();
        return res.status(200).json({ success: true, data: libros });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
};

export const checkoutLibrosController = async (req, res) => {
    try {
        const { data } = req.body
        await checkoutLibrosService(data);
        return res.status(200).json({ success: true, message:"Compra realizada con exito"});
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
};


