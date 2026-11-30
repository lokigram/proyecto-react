export function Contacto() {
  return (
    <div>
      <h2 className="fw-bold text-danger mb-3">Envía tu Saludo Navideño</h2>
      <div className="card p-4 shadow-sm">
        <div className="mb-3">
          <label className="form-label fw-semibold">Tu Nombre</label>
          <input
            type="text"
            className="form-control"
            placeholder="Ej. Guillermo"
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold">
            Mensaje para esta Navidad
          </label>
          <textarea
            className="form-control"
            rows="3"
            placeholder="¡Feliz Navidad a todos!"
          ></textarea>
        </div>
        <button type="button" className="btn btn-success">
          Enviar Saludo
        </button>
      </div>
    </div>
  );
}
