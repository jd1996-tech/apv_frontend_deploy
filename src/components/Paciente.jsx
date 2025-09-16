import usePacientes from "../hooks/usePacientes"
import Swal from "sweetalert2";
const Paciente = ({paciente}) => {
  const { setEdicion, eliminarPaciente } = usePacientes();

  const { _id, nombre, propietario, email, fecha, sintomas } = paciente;

  // Formatear la fecha
  const formatearFecha = (fecha) => {
    let nuevaFecha = new Date(fecha);
    nuevaFecha.setMinutes(
      nuevaFecha.getMinutes() + nuevaFecha.getTimezoneOffset()
    );
    return new Intl.DateTimeFormat("es-ES", { dateStyle: "full" }).format(
      nuevaFecha
    );
  };

  // Eliminar el usuario
  const eliminar = (id) => {
    Swal.fire({
      title: "¿Quieres eliminar a este paciente?",
      icon: "error",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await eliminarPaciente(id);
          Swal.fire({
            title: "Eliminado!",
            text: "Paciente Eliminado con exito.",
            icon: "success",
          });
        } catch (error) {
          Swal.fire({
            title: "Error!",
            text: "No se pudo eliminar el paciente",
            icon: "error",
          });
        }
      }
    });
  };

  return (
    <div className="mx-5 my-10 bg-white px-5 py-10 shadow-md rounded-xl">
      <p className="my-2 uppercase font-bold text-indigo-600">
        Nombre:
        <span className="font-normal normal-case text-black"> {nombre} </span>
      </p>
      <p className="my-2 uppercase font-bold text-indigo-600">
        Propietario:
        <span className="font-normal normal-case text-black">
          {" "}
          {propietario}{" "}
        </span>
      </p>
      <p className="my-2 uppercase font-bold text-indigo-600">
        Email:
        <span className="font-normal normal-case text-black"> {email} </span>
      </p>
      <p className="my-2 uppercase font-bold text-indigo-600">
        Fecha:
        <span className="font-normal normal-case text-black">
          {" "}
          {formatearFecha(fecha)}{" "}
        </span>
      </p>
      <p className="my-2 uppercase font-bold text-indigo-600">
        Sintomas:
        <span className="font-normal normal-case text-black"> {sintomas} </span>
      </p>

      <div className="flex justify-between my-5">
        <button
          type="button"
          className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white uppercase font-bold cursor-pointer rounded-lg"
          onClick={() => setEdicion(paciente)}
        >
          Editar
        </button>
        <button
          type="button"
          className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white uppercase font-bold cursor-pointer rounded-lg"
          onClick={() => eliminar(_id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default Paciente