import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// 🔹 Componente 1: Contador
function Contador({ paso }) {
  const [contador, setContador] = useState(0);

  return (
    <div className="card p-3 shadow-sm text-center">
      <h3>Contador: {contador}</h3>
      <button
        className="btn btn-primary mt-2"
        onClick={() => setContador(contador + paso)}
      >
        Sumar +{paso}
      </button>
    </div>
  );
}

// 🔹 Componente 2: TextoColor
function TextoColor({ colorInicial, texto }) {
  const [color, setColor] = useState(colorInicial);
  const [nuevoColor, setNuevoColor] = useState("");

  return (
    <div className="card p-3 shadow-sm text-center">
      <h3 style={{ color }}>{texto}</h3>
      <input
        type="text"
        placeholder="Escribe un color (ej: red, blue, #ff0000)"
        className="form-control my-2"
        value={nuevoColor}
        onChange={(e) => setNuevoColor(e.target.value)}
      />
      <button
        className="btn btn-warning"
        onClick={() => nuevoColor && setColor(nuevoColor)}
      >
        Cambiar color
      </button>
    </div>
  );
}

// 🔹 App principal con cambio de pestaña
function App() {
  // useEffect para escuchar el evento visibilitychange
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        document.title = "¡Regresa! ;)";
      } else {
        document.title = "Gracias por volver";
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    // limpiar evento al desmontar
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">📝 Taller React</h1>

      <div className="row">
        <div className="col-md-6 offset-md-3 mb-4">
          <Contador paso={1} />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 offset-md-3">
          <TextoColor colorInicial="black" texto="Hola Mundo" />
        </div>
      </div>
    </div>
  );
}

export default App;


