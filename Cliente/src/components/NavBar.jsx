import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

export const Navbar = () => {
    const { auth, logout } = useContext(AuthContext);
    const { cart } = useContext(CartContext);

    return (
        <nav className="navbar navbar-dark bg-dark px-3 py-4">
            <Link to="/" className="navbar-brand">Tienda</Link>

            <div className="d-flex align-items-center gap-3">

                <Link to="/libros" className="nav-link text-white">
                    Libros
                </Link>

                <Link to="/carrito" className="nav-link text-white">
                    Carrito ({cart.length})
                </Link>

                {auth.isLogged ? (
                    <>
                        <span className="text-white">Hola {auth.username}</span>
                        <button
                            className="btn btn-outline-light btn-sm"
                            onClick={() => {
                                logout()
                                toast("Logout exitoso!");
                            }}
                        >
                            Cerrar sesión
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="nav-link text-white">Login</Link>
                        <Link to="/registro" className="nav-link text-white">Registro</Link>
                    </>
                )}
            </div>
        </nav>
    );
};