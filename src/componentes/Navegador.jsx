import { useState } from "react";
import { NavLink } from "react-router-dom";

export function Navegador() {
  const [abierto, setAbierto] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success sticky-top shadow-sm">
      <div className="container">
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setAbierto(!abierto)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse justify-content-center ${abierto ? "show" : ""}`}
        >
          <ul className="navbar-nav gap-lg-3">
            <li className="nav-item">
              <NavLink
                className="nav-link fw-semibold"
                to="/"
                onClick={() => setAbierto(false)}
              >
                1. Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link fw-semibold"
                to="/eventos"
                onClick={() => setAbierto(false)}
              >
                2. Eventos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link fw-semibold"
                to="/galeria"
                onClick={() => setAbierto(false)}
              >
                3. Galería
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link fw-semibold"
                to="/deseos"
                onClick={() => setAbierto(false)}
              >
                4. Lista de Deseos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link fw-semibold"
                to="/contacto"
                onClick={() => setAbierto(false)}
              >
                5. Villancicos y Contacto
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
