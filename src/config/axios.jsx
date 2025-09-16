import axios from "axios";

// Función que permite crear una url base para usarla en todos los endpoints

const clienteAxios = axios.create({
    baseURL: `${import.meta.env.VITE_BACKEND_URL}/api`
})


export default clienteAxios;