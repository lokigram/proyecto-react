export function RedesSociales() {
  return (
    <div className="card border-danger shadow-sm">
      <div className="card-header bg-danger text-white fw-bold text-center">
        Síguenos en Redes Sociales
      </div>
      <div className="card-body d-grid gap-2">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-primary"
        >
          Facebook Navideño
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-danger"
        >
          Instagram Oficial
        </a>
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-dark"
        >
          Canal de Villancicos
        </a>
        <div className="alert alert-warning mt-2 mb-0 text-center small">
          ¡Faltan pocos días para Nochebuena!
        </div>
      </div>
    </div>
  );
}
