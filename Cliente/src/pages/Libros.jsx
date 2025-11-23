import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { api } from '../conf/axiosClient.js'
import { toast } from 'react-toastify';

export const Libros = () => {
    const [ libros, setLibros ] = useState([]);
    const { addToCart, cantidades, setCantidades } = useContext(CartContext);

    useEffect(() => {
        const fetchLibros = async () => {
            const res = await api.get("/libros"); 
            setLibros(res.data.data);
        };

        fetchLibros();
    }, []);

    const handleCantidad = (e, id) => {
        setCantidades(prev => ({
        ...prev,
        [id]: Number(e.target.value)
    }));
    }

    return (
        <>
        <div className="container mt-4">
            <h1>Libros</h1>
            <div className="row">
                {libros.map(prod => (
                    <div key={prod.id} className="col-4 mb-3">
                        <div className="card p-3">
                            <h5>{prod.nombre}</h5>
                            <p>Stock: {prod.cantidad_disponible}</p>
                            <input
                                type="number"
                                min={0}
                                value={cantidades[prod.id] || 1}
                                onChange={(e) => handleCantidad(e, prod.id)}
                            />
                            <button
                                className="btn btn-primary mt-2"
                                onClick={() => {
                                    const qty = Number(cantidades[prod.id]) || 1;

                                    addToCart(prod, qty);
                                    toast("Producto agregado al carrito");
                                }}
                            >
                                Agregar al carrito
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        </>
    );
};