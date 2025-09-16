import { useEffect, useState } from "react";
import NavPerfil from "../components/NavPerfil"
import useAuth from "../hooks/useAuth";
import Alerta from "../components/Alerta"
const Perfil = () => {
  // Se obtienen los datos del AuthProvider
  const {auth, actualizarDatos} = useAuth();
  const [perfil, setPerfil] = useState({});
  const [alerta, setAlerta] = useState({});

  
  // Useeffect para llenar los campos del formulario con la info del perfil
  useEffect(()=>{
    setPerfil(auth);
  },[auth])
  
  
  // Al enviar el formulario
  const handleSubmit = async e =>{
    e.preventDefault();

    const {email, nombre} = perfil;

    // Validar el formulario
    if([nombre, email].some(campo => campo === "")){
      setAlerta({msg: "Email y Nombre son Obligatorios", error: true});

      // Quitar la alerta después de 3 segundos
      setTimeout(() => {
        setAlerta({});
      }, 3000);
      return;
    }

    // Si todo esta bien se manda a llamar la función del AuthProvider
    const respuesta = await actualizarDatos(perfil);
    setAlerta(respuesta);
  }

  const {msg} = alerta;

  return (
    <>
      <NavPerfil />
      <h2 className="text-center font-black text-3xl mt-5">Editar Perfil</h2>
      <p className="text-center mt-5 mb-10 text-xl">
        Modifica {""} <span className="text-indigo-600">tu perfil aquí</span>{" "}
      </p>

      <div className="flex justify-center">
        <div className="mx-5 md:mx-0 w-full md:w-1/2 bg-white shadow rounded-lg p-5">
          {msg && <Alerta alerta ={alerta}/>}
          <form onSubmit={handleSubmit}>
            <div className="my-3">
              <label htmlFor="nombre" className="uppercase font-bold text-gray-600">Nombre:</label>
              <input
                className="w-full border bg-gray-50 p-2 mt-5 rounded-lg"
                type="text"
                id="nombre"
                name="nombre"
                value={perfil.nombre || ""}
                onChange={e => setPerfil({
                  ...perfil,
                  [e.target.name] : e.target.value
                })}
              />
            </div>
            <div className="my-3">
              <label htmlFor="web" className="uppercase font-bold text-gray-600">Sitio Web:</label>
              <input
                className="w-full border bg-gray-50 p-2 mt-5 rounded-lg"
                type="text"
                id="web"
                name="web"
                value={perfil.web || ""}
                onChange={e =>setPerfil({
                  ...perfil,
                  [e.target.name]: e.target.value
                })}
              />
            </div>
            <div className="my-3">
              <label htmlFor="telefono" className="uppercase font-bold text-gray-600">Teléfono:</label>
              <input
                className="w-full border bg-gray-50 p-2 mt-5 rounded-lg"
                type="text"
                id="telefono"
                name="telefono"
                value={perfil.telefono || ""}
                onChange={e => setPerfil({
                  ...perfil,
                  [e.target.name] : e.target.value
                })}
              />
            </div>
            <div className="my-3">
              <label htmlFor="email" className="uppercase font-bold text-gray-600">Email:</label>
              <input
                className="w-full border bg-gray-50 p-2 mt-5 rounded-lg"
                type="text"
                id="email"
                name="email"
                value={perfil.email || ""}
                onChange={e =>setPerfil({
                  ...perfil,
                  [e.target.name] : e.target.value
                })}
              />
            </div>
            <input type="submit" value="Guardar Cambios" className="w-full mt-5 bg-indigo-700 uppercase text-white p-3 font-bold rounded-lg cursor-pointer hover:bg-indigo-900" />
          </form>
        </div>
      </div>
    </>
  );
}

export default Perfil