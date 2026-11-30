import { Carrusel } from "../componentes/Carrusel.jsx";

export function Eventos() {
  return (
    <div>
      <h2 className="fw-bold text-success mb-3">Eventos Navideños</h2>
      <p className="text-muted">
        Disfruta de nuestras actividades programadas para estas fiestas:
      </p>
      <Carrusel />
    </div>
  );
}
