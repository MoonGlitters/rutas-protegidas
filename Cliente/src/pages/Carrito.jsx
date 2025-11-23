import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { api } from "../conf/axiosClient.js";
import { AuthContext } from "../context/AuthContext.jsx";
import { toast } from "react-toastify";

export const Carrito = () => {
    const { cart, clearCart, setCart } = useContext(CartContext);
    const { auth } = useContext(AuthContext);
    const navigate = useNavigate();

    const checkout = async () => {
        try {
            const data = cart.map(item => ({
                id: item.id,
                cantidad: item.cantidad_compra,
            }));

            await api.post("/libros/checkout", { data });

            toast("Compra realizada con éxito");
            clearCart();

        } catch (error) {
            toast(error.response?.data?.error || "Error desconocido");
        }
    };

    const handleBuyClick = () => {
        if (!auth.isLogged) {
            toast("Debes estar logueado para comprar!");
            setTimeout(() => navigate("/login"), 1200);
            return;
        }
        checkout();
    };

    const onDel = (id) => {
        setCart(cart.filter( p => p.id != id ))
    };

    return (
        <>
        <div className="container mt-4">
            <h1>Carrito</h1>

            {cart.length === 0 && <p>No hay productos en el carrito.</p>}

            {cart.map(item => (
                <div key={item.id} className="mb-3">
                    <strong>{item.nombre}</strong> | {item.cantidad_compra} unidades  
                    <button className="btn btn-danger px-2 mx-2" onClick={() => onDel(item.id)}>
                    Eliminar
                    </button>
                </div>
            ))}

            {cart.length > 0 && (
                <button className="btn btn-success" onClick={handleBuyClick}>
                    Comprar
                </button>
            )}
        </div>
        </>
    );
};