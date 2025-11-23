import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../conf/axiosClient.js";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";

export const Registro = () => {
    const [form, setForm] = useState({
        username: "",
        contraseña: "",
    });

    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError(null);
        setSuccess(null);

        try {
            const res = await api.post("/usuarios/register", form);

            if (res.data.success) {
                setSuccess("Registro exitoso. Ahora puedes iniciar sesión.");
                toast("Registro exitoso!");
                setTimeout(() => navigate("/login"), 1500);
            } else {
                setError(res.data.error || "Error al registrarse");
            }

        } catch (err) {
            setError(err.response?.data?.error || "Error al registrarse");
        }
    };

    return (
        <>
        <div className="container mt-4" style={{ maxWidth: "400px" }}>
            <h2 className="mb-3">Registro</h2>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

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

                <button className="btn btn-success w-100">Registrarse</button>

            </form>
        </div>
        </>
    );
};