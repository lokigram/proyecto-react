export function CardNavidad({ imagen, titulo, descripcion, etiqueta }) {
  return (
    <div className="card h-100 shadow-sm border-success">
      <img
        src={imagen}
        className="card-img-top object-fit-cover"
        style={{ height: "180px" }}
        alt={titulo}
      />
      <div className="card-body">
        <span className="badge bg-danger mb-2">{etiqueta}</span>
        <h5 className="card-title fw-bold">{titulo}</h5>
        <p className="card-text">{descripcion}</p>
      </div>
    </div>
  );
}
