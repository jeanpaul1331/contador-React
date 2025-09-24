import React, { useState } from "react";

function Contador({ paso }) {
  // Estado inicial en 0
  const [numero, setNumero] = useState(0);

  // Función para sumar
  const sumar = () => {
    setNumero(numero + paso);
  };

  return (
    <div className="m-4 p-3 border rounded">
      <h2>Contador: {numero}</h2>
      <button className="btn btn-primary" onClick={sumar}>
        Sumar +{paso}
      </button>
    </div>
  );
}

export default Contador;
