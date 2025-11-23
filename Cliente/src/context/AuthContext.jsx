import { createContext, useState, useEffect } from "react";
import { api } from "../conf/axiosClient.js";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState({
        isLogged: false,
        username: null,
        userid: null,
        loading: true,
    });

    useEffect(() => {
        const checkSession = async () => {
            try {
                const res = await api.get("/usuarios");
                if (res.data.success) {
                    setAuth({
                        isLogged: true,
                        username: res.data.data.username,
                        userid: res.data.data.id,
                        loading: false,
                    });
                } else {
                    setAuth({
                        isLogged: false,
                        username: null,
                        userid: null,
                        loading: false,
                    });
                }
            } catch (e) {
                setAuth({
                    isLogged: false,
                    username: null,
                    userid: null,
                    loading: false,
                });
            }
        };

        checkSession();
    }, []);

    const login = async (username, contraseña) => {
        const res = await api.post("/usuarios/login", {
            username,
            contraseña,
        });

        if (res.data.success) {
            setAuth({
                isLogged: true,
                username: res.data.data?.username || username,
                userid: res.data.data?.userid,
                loading: false,
            });
        }

        return res.data;
    };

    const logout = async () => {
        await api.post("/usuarios/logout");
        setAuth({
            isLogged: false,
            username: null,
            userid: null,
            loading: false,
        });
    };

    return (
        <AuthContext.Provider value={{ auth, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};