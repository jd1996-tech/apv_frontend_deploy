// Para crear enlaces se tiene que usar un componente de React llamado Link, hay que importarlo
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { useState } from "react";
import Alerta from "../components/Alerta";
import clienteAxios from "../config/axios";

function Login() {
  // State para los campos
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alerta, setAlerta] = useState({});
  const {setAuth}= useAuth();
  
  // Redirecciona al usuario
  const navigate = useNavigate();

  // Al enviar el formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar el formulario
    if ([email, password].includes("")) {
      setAlerta({ msg: "Los campos son obligatorios", error: true });
      return;
    }

    // Si todo esta bien se elimina la alerta
    setAlerta({});

    // Se consultan los datos en la api
    try {
      const url = `/veterinarios/login/`;
      const { data } = await clienteAxios.post(url, { email, password });

      // Se guarda el token que devuelve el {data} en el localstorage
      localStorage.setItem("token", data.token);

     setAuth(data);

      // Redireccionar al usuario al admin
      navigate("/admin");
    } catch (error) {
      setAlerta({ msg: error.response.data.msg, error: true });
    }
  };

  const { msg } = alerta;

  return (
    <>
      <div>
        <h1 className="text-indigo-600 font-black text-6xl ">
          Inicia Sesión y Administra tus{""}
          <span className="text-black">Pacientes</span>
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
              placeholder="Email de Registro"
              className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="my-5">
            <label className="uppercase text-gray-600 block text-xl font-bold">
              Password
            </label>
            <input
              type="password"
              placeholder="*******"
              className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <input
            type="submit"
            className="bg-indigo-600 w-full p-3 rounded-xl uppercase font-bold text-white mt-5 hover:cursor-pointer hover:bg-indigo-400 md:w-auto"
            value="Iniciar Sesión"
          />
        </form>

        <nav className="mt-10 lg:flex lg:justify-between">
          <Link
            className="block text-center my-5 text-gray-500"
            to="/registrar"
          >
            ¿No tienes una cuenta? Registrate
          </Link>
          <Link
            className="block text-center my-5 text-gray-500"
            to="/olvide-password"
          >
            Olvide mi Password
          </Link>
        </nav>
      </div>
    </>
  );
}

export default Login;
