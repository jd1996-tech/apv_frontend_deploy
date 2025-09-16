import { useState, useEffect, createContext, act } from "react";
import clienteAxios from "../config/axios";

// Nombre del Context
const AuthContext = createContext();

// Aquí nace el estado de los datos, el state que esta definido en el authProvider estará disponible en todos los hijo

const AuthProvider = ({ children }) => {
  const [cargando, setCargando] = useState(true);
  // State que esta disponible globalmente
  const [auth, setAuth] = useState({});

  // Cuando cargue la app, revisa si el usuario esta autenticado o no
  useEffect(() => {
    const autenticarUsuario = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setCargando(false);
        return;
      }

      // Configuracion del header, se envian antes de toda la petición
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };

      // Se solicita la petición
      try {
        const url = `/veterinarios/perfil`;
        const { data } = await clienteAxios(url, config);
        // Se guarda la información del perfil en el context
        setAuth(data);
      } catch (error) {
        setAuth({});
      }

      setCargando(false);
    };
    autenticarUsuario();
  }, []);

  // Función para cerrar la sesión
  const cerrarSesion = () => {
    // Borrar la información del localStorage
    localStorage.removeItem("token");
    //El state de auth lo devolvemos a un array vacío
    setAuth({});
  };

  // Función para actualizar los datos del usuario
  const actualizarDatos = async (perfil) => {
    const token = localStorage.getItem("token");
    if (!token) {
      setCargando(false);
      return;
    }

    // Configuracion del header, se envian antes de toda la petición
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const url = `/veterinarios/actualizar-perfil/${perfil._id}`;
      const {data} = await clienteAxios.put(url, perfil, config);
      return {
        msg: "Almacenado Correctamente",
        error: true
      }
    } catch (error) {
      return {
        msg: error.response.data.msg,
        error: true
      }
    }
  };

  // Función para actualizar la contraseña
  const actualizarPassword = async (datos)=>{
    const token = localStorage.getItem("token");
    if (!token) {
      setCargando(false);
      return;
    }

    // Configuracion del header, se envian antes de toda la petición
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const url = `/veterinarios/actualizar-password`;
      const {data} = await clienteAxios.put(url, datos, config);
      return{
        msg: data.msg,
        error: false
      }
    } catch (error) {
      return{
        msg: error.response.data.msg,
        error : true
      }
    }
  }

  return (
    <AuthContext.Provider
      value={{ auth, setAuth, cargando, cerrarSesion, actualizarDatos, actualizarPassword }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Este es el que contiene los datos, se usa en app.jsx
export { AuthProvider };

export default AuthContext;
