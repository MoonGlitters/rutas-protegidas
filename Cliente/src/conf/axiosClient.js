import axios from "axios";

export const api = axios.create({
    baseURL: `${import.meta.env.VITE_SERVIDOR_HOST}/api`,
    withCredentials: true,
});