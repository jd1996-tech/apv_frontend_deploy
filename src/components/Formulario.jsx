import { useState,useEffect } from "react";
import Alerta from "./Alerta";
import usePacientes from "../hooks/usePacientes";


const Formulario = () => {
  // State para los campos
  const [nombre, setNombre] = useState("");
  const [propietario, setPropietario] = useState("");
  const [email, setEmail] = useState("");
  const [fecha, setFecha] = useState("");
  const [sintomas, setSintomas] = useState("");
  const [id, setId] = useState(null);

  const [alerta, setAlerta] = useState({});

  const {guardarPaciente, paciente} = usePacientes();

  // Este effect se usa cuando se le da click al boton de editar
  useEffect(()=>{
    // Formatear la fecha al formato que se pide "yyyy-MM-dd"
    const fechaFormato = paciente.fecha ? paciente.fecha.split("T")[0]: "";    
   
    if(paciente?.nombre){
      setNombre(paciente.nombre);
      setPropietario(paciente.propietario);
      setEmail(paciente.email);
      setFecha(fechaFormato);
      setSintomas(paciente.sintomas);
      setId(paciente._id);
    }  
    
  },[paciente])

  // Esto se ejecuta al enviar el formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validando el formulario
    if ([nombre, propietario, email, fecha, sintomas].includes("")) {
      setAlerta({ msg: "Todos los campos son obligatorios", error: true });

      setTimeout(() => {
        setAlerta({});
      }, 3000);

      return;
    }

    // Si pasa la validación, se usa la función del context para guardar el paciente
    guardarPaciente({nombre, propietario, email, fecha, sintomas, id});
    setAlerta({msg: "Guardado Correctamente", error:false});

    // Reiniciar los campos
    setNombre("");
    setEmail("");
    setPropietario("");
    setFecha("");
    setSintomas("");
    setId("");

    setTimeout(() => {
      setAlerta({})
    }, 3000);
  };

  const { msg } = alerta;

  return (
    <>      
      <h1 className="text-center text-3xl font-black mb-5">Administrador de Pacientes</h1>
        <p className="text-center text-xl mb-10">Añade tus pacientes y {""}
        <span className="text-indigo-600 font-bold">Administralos</span> 
        </p>

      <form
        className="bg-white py-10 px-5 mb-10 lg:mb-0 shadow-md rounded-md"
        onSubmit={handleSubmit}
      >
        {msg && <Alerta alerta={alerta} />}
        <div>
          <label
            htmlFor="mascota"
            className="text-gray-700 uppercase font-bold"
          >
            Nombre Mascota
          </label>
          <input
            type="text"
            id="mascota"
            placeholder="Nombre de la Mascota"
            className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>
        <div>
          <label
            htmlFor="propietario"
            className="text-gray-700 uppercase font-bold"
          >
            Nombre Propietario
          </label>
          <input
            type="text"
            id="propietario"
            placeholder="Nombre Propietario"
            className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
            value={propietario}
            onChange={(e) => setPropietario(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="email" className="text-gray-700 uppercase font-bold">
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Email del Propietario"
            className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="fecha" className="text-gray-700 uppercase font-bold">
            Fecha Alta
          </label>
          <input
            type="date"
            id="fecha"
            className="border-2 w-full p-2 mt-2 placeholder-gray-400 rounded-md"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </div>
        <div>
          <label
            htmlFor="sintomas"
            className="text-gray-700 uppercase font-bold"
          >
            Sintomas
          </label>
          <textarea
            id="sintomas"
            className="w-full border-2 rounded-md p-2"
            placeholder="Describe los Sintomas"
            value={sintomas}
            onChange={(e) => setSintomas(e.target.value)}
          ></textarea>
        </div>

        <input
          type="submit"
          value={id ? "Guardar Cambios" : "Agregar Paciente"}
          className="bg-indigo-600 text-white p-2 cursor-pointer mt-4 font-bold w-full uppercase hover:bg-indigo-800 transition-colors"
        />
      </form>
    </>
  );
};

export default Formulario;
