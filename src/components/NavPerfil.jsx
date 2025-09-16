import { Link } from "react-router-dom"


const NavPerfil = () => {
  return (
    <>
        <nav className="flex gap-3">
            <Link className="text-gray-500 font-bold text-xl uppercase" to={"/admin/perfil"}>Perfil</Link>
            <Link className="text-gray-500 font-bold text-xl uppercase" to={"/admin/cambiar-password"}>Cambiar Password</Link>
        </nav>      

    </>
  )
}

export default NavPerfil