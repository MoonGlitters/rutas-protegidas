
export const error404 = (req, res, next) => {
    return res.status(404).json({ 
        success: false, 
        error: "Ruta no implementada"
    })
};