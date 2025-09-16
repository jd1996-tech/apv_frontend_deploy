import { useState, useEffect } from "react";
import Alerta from "../components/Alerta";
import { Link, useParams } from "react-router-dom";
import clienteAxios from "../config/axios";

const ReestablecerPassword = () => {
  // Capturar el id con useParams
  const token = useParams().token;

  const [alerta, setAlerta] = useState({});
  const [password, setPassword] = useState("");
  const [repetirPassword, setRepetirPassword] = useState("");
  const [tokenInvalido, setTokenInvalido] = useState(false);
  const [passwordReestablecido, setPasswordReestablecido] = useState(false);

  useEffect(() => {
    const validarToken = async () => {
      try {
        const url = `/veterinarios/reestablecer/${token}`;
        const respuesta = await clienteAxios(url);
      } catch (error) {
        setAlerta({ msg: "Hubo un error con el enlace", error: true });
        setTokenInvalido(true);
      }
    };
    validarToken();
  }, []);

  // Si el token es válido se procede a validar los campos y luego guardar la nueva contraseña
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validar los campos
    if ([password, repetirPassword].includes("")) {
      setAlerta({ msg: "Los campos son obligatorios", error: true });
      return;
    }

    if (password !== repetirPassword) {
      setAlerta({ msg: "Las contraseñas no coinciden", error: true });
      return;
    }

    if (password.length < 6 || repetirPassword.length < 6) {
      setAlerta({ msg: "Contraseña débil, mínimo 6 caracteres", error: true });
      return;
    }

    // Si todo esta bien se vacía el mensaje
    setAlerta({});

    // Guardar la nueva contraseña en la base de datos
    try {
      const url = `/veterinarios/reestablecer/${token}`;
      const { data } = await clienteAxios.post(url, { password });
      setAlerta({ msg: data.msg, error: false });

      // Reiniciando los campos
      setPassword("");
      setRepetirPassword("");

      // Se cambia el estado
      setPasswordReestablecido(true);
    } catch (error) {
      setAlerta({ msg: error.response.data.msg, error: true });
    }
  };

  const { msg } = alerta;
  return (
    <>
      <div>
        <h1 className="text-indigo-600 font-black text-6xl ">
          Reestablece tu password y no pierdas acceso a {""}
          <span className="text-black"> Tus Pacientes</span>
        </h1>
      </div>
      <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">
        {msg && <Alerta alerta={alerta} />}

        {/*Si el token es invalido no cargará el formulario */}
        {!tokenInvalido && (
          
          <form onSubmit={handleSubmit}>
            <div className="mt-16 md:mt-10">
              <label className="uppercase text-gray-600 block text-xl font-bold">
                Nuevo Password
              </label>
              <input
                type="password"
                placeholder="Escribe tu Nuevo Password"
                className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="mt-16 md:mt-10">
              <label className="uppercase text-gray-600 block text-xl font-bold">
                Repetir Password
              </label>
              <input
                type="password"
                placeholder="Repite el Password"
                className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
                value={repetirPassword}
                onChange={(e) => setRepetirPassword(e.target.value)}
              />
            </div>
            <input
              type="submit"
              className="bg-indigo-600 w-full p-3 rounded-xl uppercase font-bold text-white mt-5 hover:cursor-pointer hover:bg-indigo-400 md:w-auto"
              value="Reestablecer Password"
            />
          </form>
        )}

        <nav className="mt-10 lg:flex lg:justify-between">
          <Link className="block text-center my-5 text-gray-500" to="/">
            ¿Ya tienes una cuenta? Inicia Sesión
          </Link>
        </nav>
      </div>
    </>
  );
};

export default ReestablecerPassword;
