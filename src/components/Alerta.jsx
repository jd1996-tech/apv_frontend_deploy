const Alerta = ({ alerta }) => {
  return (
    <div
      className={`${
        alerta.error
          ? "from-red-400 to-red-600"
          : "from-indigo-400 from-indigo-600"
      } bg-gradient-to-r text-center text-white p-3 rounded-xl font-black uppercase text-sm mb-10`}
    >
      {alerta.msg}
    </div>
  );
};

export default Alerta;
