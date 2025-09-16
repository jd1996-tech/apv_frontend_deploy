import { Link } from "react-router-dom"
import useAuth from "../hooks/useAuth";

const Header = () => {
  // Para cerrar la sesión
  const {cerrarSesion} = useAuth();

  return (
    <header className="py-10 bg-indigo-600">
        <div className="container mx-auto flex flex-col lg:flex-row md:justify-between items-center">
            <h1 className="text-2xl font-bold text-center text-indigo-200">Administrador de Pacientes de {""} <span className="text-white">Veterinaria</span> </h1>
            <nav className="flex flex-col mt-5 md:flex-row md:mt-0 gap-4 items-center">
                <Link to="/admin" className="text-white  uppercase font-bold">Pacientes</Link>
                <Link to="/admin/perfil" className="text-white  uppercase font-bold">Perfil</Link>
                <button type="button" className="text-white  uppercase font-bold cursor-pointer" onClick={cerrarSesion}>Cerrar Sesión</button>
            </nav>

        </div>
    </header>
  )
}

export default Header