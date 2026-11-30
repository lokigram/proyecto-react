import { Modal } from "./componentes/Modal.jsx";
import { Tradicion } from "./componentes/Tradicion.jsx";
import { useState } from "react";

export function Principal() {
  const [totalLikes, setTotalLikes] = useState(0);
  function handleLikeChange(likeChange) {
    setTotalLikes(totalLikes + likeChange);
  }
  return (
    <div>
      <h1>Principal</h1>
      <h4>cantidad total de me gusta: {totalLikes}</h4>
      <Tradicion
        titulo="Tradición 1"
        descripcion="Descripción de la tradición 1"
        nombre="Nombre 1"
        onLikeChange={handleLikeChange}
      />
      <Tradicion
        titulo="Tradición 2"
        descripcion="Descripción de la tradición 2"
        nombre="Nombre 2"
        onLikeChange={handleLikeChange}
      />
      <Tradicion
        titulo="Tradición 3"
        descripcion="Descripción de la tradición 3"
        nombre="Nombre 3"
        onLikeChange={handleLikeChange}
      />

      <Modal
        id="modal1"
        titulo="Modal 1"
        boton="Abrir Modal 1"
        contenido="Contenido del Modal 1"
      />
      <Modal
        id="modal2"
        titulo="Modal 2"
        boton="Abrir Modal 2"
        contenido="Contenido del Modal 2"
      />
      <Modal
        id="modal3"
        titulo="Modal 3"
        boton="Abrir Modal 3"
        contenido="Contenido del Modal 3"
      />
    </div>
  );
}
