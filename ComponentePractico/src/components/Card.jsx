import { useState } from "react";

function Card(props) {

  const [mostrar, setMostrar] = useState(false);

  // Función normal
  function cambiarEstado() {

    // Condición IF
    if (mostrar === false) {
      setMostrar(true);
    } else {
      setMostrar(false);
    }
  }

  return (
    <div className="card">

      <h3>{props.titulo}</h3>

      <button onClick={cambiarEstado}>
        {mostrar ? "Ocultar" : "Ver más"}
      </button>

      {mostrar && (
        <p>{props.descripcion}</p>
      )}

    </div>
  );
}

export default Card;