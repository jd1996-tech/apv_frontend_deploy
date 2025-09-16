import { createContext, useState, useEffect } from "react";
import clienteAxios from "../config/axios";
import useAuth from "../hooks/useAuth";

const PacientesContext = createContext();

export const PacientesProvider = ({ children }) => {
  const [pacientes, setPacientes] = useState([]);
  // State que permite insertarlo al Context de pacientes
  const [paciente, setPaciente] = useState({});

  const {auth} = useAuth();

  // Al cargar la página se muestran los pacientes del veterinario
  useEffect(() => {
    const obtenerPacientes = async () => {
      try {
        // Obtener todos los pacientes
        const url = "/pacientes";

        const token = localStorage.getItem("token");

        const config = {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
        const { data } = await clienteAxios(url, config);

        setPacientes(data);
      } catch (error) {
        console.log(error);
      }
    };

    obtenerPacientes();
  }, [auth]);

  // Función que permiter guardar un paciente en la BD
  const guardarPaciente = async (paciente) => {
    const token = localStorage.getItem("token");
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    // Si hay un id significa que se quiere editar
    if (paciente.id) {
      try {
        const url = `/pacientes/paciente/${paciente.id}`;
        const { data } = await clienteAxios.put(url, paciente, config);   
        

        // Actualizando el registro en la vista
        const pacientesActualizado = pacientes.map(pacienteState => paciente._id === data._id ? data : pacienteState);
        setPacientes(pacientesActualizado);      
        
      } catch (error) {
        console.log(error);
      }
    } else {
      try {
        // Guardar el paciente en la bd
        const { data } = await clienteAxios.post(
          "/pacientes",
          paciente,
          config
        );

        // Quitando los campos que no se necesitan para ponerlos en el context
        const { createdAt, updatedAt, __v, ...pacienteAlmacenado } = data;

        // Poniendo el paciente en el context
        setPacientes([pacienteAlmacenado, ...pacientes]);
      } catch (error) {
        console.log(error);
      }
    }
  };

  // Función para editar a los pacientes
  const setEdicion = (paciente) => {
    setPaciente(paciente);
  };

  // Función para eliminar a un paciente
  const eliminarPaciente = async (id)=>{    
    const token = localStorage.getItem("token");
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const url = `/pacientes/paciente/${id}`
      const {data} = await clienteAxios.delete(url, config);
      setPacientes(pacientes.filter(paciente => paciente._id !== id));
     
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <PacientesContext.Provider
      value={{ pacientes, guardarPaciente, setEdicion, paciente, eliminarPaciente }}
    >
      {children}
    </PacientesContext.Provider>
  );
};

export default PacientesContext;
