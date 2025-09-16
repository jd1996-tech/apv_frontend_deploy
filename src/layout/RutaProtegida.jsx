import { Outlet, Navigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import useAuth from "../hooks/useAuth";

const RutaProtegida = () => {
  // Desestructuración del state de Auth
  const { auth, cargando } = useAuth();

  if (cargando) return "...cargando";

  return (
    <>
      <Header />
      {/*Evaluar si el usuario está autenticado, sino se redireccioná al login */}
      {auth?._id 
      ? 
      (
        <main className="container mx-auto mt-10">
          <Outlet />
        </main>
      ) : 
      (
        <Navigate to="/" />
      )
      }
      <Footer />
    </>
  );
};

export default RutaProtegida;
