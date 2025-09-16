import usePacientes from "../hooks/usePacientes";
import Paciente from "./Paciente";

const ListadoPacientes = () => {
  const { pacientes } = usePacientes();

  return <>
   {pacientes.length ?  (
    <>
        <h1 className="text-center text-3xl font-black mb-5">Listado Pacientes</h1>
        <p className="text-center text-xl mb-10">Administra tus {""}
        <span className="text-indigo-600 font-bold">Pacientes y Citas</span> 
        </p>
        {pacientes.map(paciente =>(
          <Paciente key ={paciente._id} paciente = {paciente}/>
        ))}
    </>
   )
   : 
   (
    <>
      <h1 className="text-center text-3xl font-black mb-5">No Hay Pacientes</h1>
      <p className="text-center text-xl mb-10">Comienza agregando pacientes y {""}
        <span className="text-indigo-600 font-bold">aparecerán en este lugar</span> 
      </p>
    </>
   )
   }
  </>;


};

export default ListadoPacientes;
