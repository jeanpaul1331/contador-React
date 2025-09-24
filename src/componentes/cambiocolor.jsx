import React, { useState } from "react";

function TextoColor({ colorInicial, texto }) {
  // Estado inicial con el color recibido
  const [color, setColor] = useState(colorInicial);
  const [nuevoColor, setNuevoColor] = useState("");

  // Cambiar el color cuando se presiona el botón
  const cambiarColor = () => {
    if (nuevoColor !== "") {
      setColor(nuevoColor);
    }
  };

  return (
    <div className="m-4 p-3 border rounded">
      <h2 style={{ color: color }}>{texto}</h2>

      <input
        type="text"
        placeholder="Escribe un color (ej: red)"
        className="form-control my-2"
        onChange={(e) => setNuevoColor(e.target.value)}
      />

      <button className="btn btn-warning" onClick={cambiarColor}>
        Cambiar color
      </button>
    </div>
  );
}

export default TextoColor;
