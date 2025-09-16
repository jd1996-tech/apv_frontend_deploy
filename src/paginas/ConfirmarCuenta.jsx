import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Alerta from "../components/Alerta";
import clienteAxios from "../config/axios";

const ConfirmarCuenta = () => {
  // Se captura el id de la url usando useParams de react-router-dom
  const params = useParams();
  const id = params.id;

  // State para validar si la cuenta esta confirmada
  const [cuentaConfirmada, setCuentaConfirmada] = useState(false);
  // State para cuando la petición se este cargando
  const [cargando, setCargando] = useState(true);
  const [alerta, setAlerta] = useState("");

  // Se usa un useEffect para ejecutar el código una vez
  useEffect(() => {
    const confirmarCuenta = async () => {
      try {
        const url = `/veterinarios/confirmar/${id}`;
        const { data } = await clienteAxios(url);
        // Si la petición es exitosa, actualiza el estado y muestra un mensaje de alerta
        setCuentaConfirmada(true);
        setAlerta({ msg: data.msg, error: false });
      } catch (error) {
        // Si hay error, se captura el mensaje del backend y lo muestra como alerta de error
        setAlerta({ msg: error.response.data.msg, error: true });
      }

      setCargando(false);
    };
    confirmarCuenta();
  }, []);

  return (
    <>
      <div>
        <h1 className="text-indigo-600 font-black text-6xl ">
          Confirma tu Cuenta y Comienza a Administrar{" "}
          <span className="text-black"> tus Pacientes</span>
        </h1>
      </div>

      <div className="mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white">
        {/* Si ya se dejo de cargar la consulta a la api, se muestra la alerta */}
        {!cargando && <Alerta alerta={alerta} />}

        {/* Si la cuenta ya se confirmó, se muestra el mensaje*/}
        {cuentaConfirmada && (
          <Link
            className="text-center my-5  bg-indigo-600 text-white p-3 font-bold"
            to="/"
          >
            Iniciar Sesión
          </Link>
        )}
      </div>
    </>
  );
};

export default ConfirmarCuenta;
