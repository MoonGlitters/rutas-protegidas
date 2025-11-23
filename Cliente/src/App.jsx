import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ToastContainer } from "react-toastify";

import { Navbar } from "./components/Navbar";

import { Home } from "./pages/Home";
import { Libros } from "./pages/Libros";
import { Carrito } from "./pages/Carrito";
import { Login } from "./pages/Login";
import { Registro } from "./pages/Registro";

function App() {
    return (
        <AuthProvider>
        <CartProvider>
            <BrowserRouter>
                <Navbar />
                <ToastContainer />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/libros" element={<Libros />} />
                    <Route path="/carrito" element={<Carrito />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/registro" element={<Registro />} />
                </Routes>
            </BrowserRouter>
        </CartProvider>
        </AuthProvider>
    );
}

export default App;
