import { useState } from "react";
import { Link } from "react-router-dom";
import Alerta from "../components/Alerta";
import clienteAxios from "../config/axios";

const OlvidePassword = () => {

  // State para el email
  const [email, setEmail] = useState("");

  const [alerta, setAlerta] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar que haya un email
    if (email === "") {
      setAlerta({ msg: "El campo email es obligatorio", error: true });
      return;
    }

    // Si todo esta bien se vacía el mensaje
    setAlerta({});

    // Se envían los datos a la api

    try {
      const url = `/veterinarios/olvide`;
      const {data} = await clienteAxios.post(url, { email });

      // Mostrar mensaje que el correo se ha enviado a su bandeja de entrada
      setAlerta({ msg: data.msg, error: false });

      setEmail("");
    } catch (error) {
      setAlerta({ msg: error.response.data.msg, error: true });
    }
  };

  const { msg } = alerta;

  return (
    <>
      <div>
        <h1 className="text-indigo-600 font-black text-6xl ">
          Recupera tu Acceso y no Pierdas{""}
          <span className="text-black"> Tus Pacientes</span>
        </h1>
      </div>
      <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">
        {msg && <Alerta alerta={alerta} />}
        <form onSubmit={handleSubmit}>
          <div className="mt-16 md:mt-10">
            <label className="uppercase text-gray-600 block text-xl font-bold">
              Email
            </label>
            <input
              type="email"
              placeholder="Escribe tu Email"
              className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <input
            type="submit"
            className="bg-indigo-600 w-full p-3 rounded-xl uppercase font-bold text-white mt-5 hover:cursor-pointer hover:bg-indigo-400 md:w-auto"
            value="Enviar Instrucciones"
          />
        </form>

        <nav className="mt-10 lg:flex lg:justify-between">
          <Link
            className="block text-center my-5 text-gray-500"
            to="/registrar"
          >
            ¿No tienes una cuenta? Registrate
          </Link>
          <Link className="block text-center my-5 text-gray-500" to="/">
            ¿Ya tienes una cuenta? Inicia Sesión
          </Link>
        </nav>
      </div>
    </>
  );
};

export default OlvidePassword;
