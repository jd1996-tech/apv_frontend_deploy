import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    // Esto es un fragment

    // El outlet es lo que se inyecta de otros componentes
    <>
      <main className="container mx-auto md:grid md:grid-cols-2  mt-12 gap-14 p-5 items-center">
        <Outlet />
      </main>
    </>
  );
};

export default AuthLayout;
