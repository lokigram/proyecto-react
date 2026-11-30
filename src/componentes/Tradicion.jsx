import "../css/estilos.css";
import { useState } from "react";

export function Tradicion({
  nombre = "Nombre por defecto",
  titulo = "Título por defecto",
  descripcion = "Descripción por defecto",
  onLikeChange,
}) {
  const [meGusta, setMeGusta] = useState(false);
  const [like, setLike] = useState(0);

  function contador() {
    setMeGusta(!meGusta);
    if (meGusta) {
      setLike(like - 1);
      onLikeChange(-1);
    } else {
      setLike(like + 1);
      onLikeChange(1);
    }
  }

  return (
    <div className="targeta-tradicion">
      <h1>{titulo}</h1>
      <h4>{nombre}</h4>
      <p>{descripcion}</p>
      <button
        onClick={contador}
        style={{ backgroundColor: meGusta ? "green" : "red" }}
      >
        {meGusta ? "Me gusta" : "No me gusta"}
      </button>
      <p>{like} likes</p>
    </div>
  );
}
