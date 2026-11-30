import { useState } from "react";

export function Deseos() {
  const [nuevoDeseo, setNuevoDeseo] = useState("");
  const [lista, setLista] = useState([
    "Paz y salud para toda la familia",
    "Un libro de programación en React",
  ]);

  const agregarDeseo = (e) => {
    e.preventDefault();
    if (nuevoDeseo.trim() === "") return;
    setLista([...lista, nuevoDeseo]);
    setNuevoDeseo("");
  };

  const eliminarDeseo = (indice) => {
    setLista(lista.filter((_, i) => i !== indice));
  };

  return (
    <div>
      <h2 className="fw-bold text-success mb-3">
        Mi Carta de Deseos Navideños
      </h2>

      <form onSubmit={agregarDeseo} className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Escribe un deseo o regalo para esta Navidad..."
          value={nuevoDeseo}
          onChange={(e) => setNuevoDeseo(e.target.value)}
        />
        <button className="btn btn-danger" type="submit">
          Agregar
        </button>
      </form>

      <ul className="list-group shadow-sm">
        {lista.map((item, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span>🎄 {item}</span>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => eliminarDeseo(index)}
            >
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
