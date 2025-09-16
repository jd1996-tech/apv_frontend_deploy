import { useState } from "react";
import Alerta from "../components/Alerta";
import NavPerfil from "../components/NavPerfil";
import useAuth from "../hooks/useAuth";

const CambiarPassword = () => {
  const {actualizarPassword} = useAuth();
  const [alerta, setAlerta] = useState({});
  const [password, setPassword] = useState({"password": "", "password_nuevo": ""});

  // Al enviar el formulario
  const handleSubmit = async e =>{
    e.preventDefault();

   if(Object.values(password).some(campo => campo === "")){
    setAlerta({msg: "Todos los campos son obligatorios", error: true});
    return;
   }

   if(password.password.length < 6){
    setAlerta({msg: "La contraseña tiene que ser mínimo 6 caracteres", error: true});
    return;
   }

   if(password.password === password.password_nuevo){
     setAlerta({msg: "La contraseña no puede ser la misma", error: true});
    return;
   }

   const respuesta =  await actualizarPassword(password);
      
   setAlerta(respuesta);
  }

  const {msg} = alerta;

  return (
    <>
      <NavPerfil />
      <h2 className="text-center font-black text-3xl mt-5">Cambiar Password</h2>
      <p className="text-center mt-5 mb-10 text-xl">
        Modifica {""} <span className="text-indigo-600">tu password aquí</span>{" "}
      </p>

      <div className="flex justify-center">
        <div className="bg-white mx-5 md:mx-0 w-full md:w-1/2 shadow rounded-lg p-5">
          {msg && <Alerta alerta={alerta}/>}
          <form onSubmit={handleSubmit}>
            <div className="my-3">
              <label className="uppercase font-bold text-gray-600" htmlFor="password">
                Password Actual
              </label>
              <input type="password"
               className="w-full border p-2 bg-gray-50 mt-5 rounded-lg" 
               name="password"
              onChange={e => setPassword({
                ...password,
                [e.target.name] : e.target.value
              })}/>
            </div>
            <div className="my-3">
              <label className="uppercase font-bold text-gray-600" htmlFor="password">
                Password Nuevo
              </label>
              <input type="password" 
              className="w-full border p-2 bg-gray-50 mt-5 rounded-lg"
              name="password_nuevo"
              onChange={e => setPassword({
                ...password,
                [e.target.name]: e.target.value
              })} />
            </div>
            <input type="submit" 
            className="mt-3 w-full bg-indigo-600 text-white uppercase font-bold p-3 rounded-lg cursor-pointer hover:bg-indigo-800" />
          </form>
        </div>
      </div>
    </>
  );
};

export default CambiarPassword;
