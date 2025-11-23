import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";

export const Login = () => {
    const [form, setForm] = useState({ username: "", contraseña: "" });
    const [error, setError] = useState(null);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError(null);

        try {
            const res = await login(form.username, form.contraseña);
            if (res.success) {
                toast("Login Exitoso!");
                setTimeout(() => {navigate("/libros"), 1000});
            } else {
                setError(res.error || "Error al iniciar sesión");
            }

        } catch (err) {
            setError(err.response?.data?.error || "Error al iniciar sesión");
        }
    };

    return (
        <>
        <div className="container mt-4" style={{ maxWidth: "400px" }}>
            <h2 className="mb-3">Iniciar Sesión</h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Usuario</label>
                    <input 
                        type="text" 
                        className="form-control"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Contraseña</label>
                    <input 
                        type="password" 
                        className="form-control"
                        name="contraseña"
                        value={form.contraseña}
                        onChange={handleChange}
                        required
                        />
                </div>

                <button className="btn btn-primary w-100">Ingresar</button>
            </form>
        </div>
        </>
    );
};