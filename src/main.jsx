import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./componentes/Header.jsx";
import { Navegador } from "./componentes/Navegador.jsx";
import { RedesSociales } from "./componentes/RedesSociales.jsx";
import { Footer } from "./componentes/Footer.jsx";

import { Principal } from "./paginas/Principal.jsx";
import { Eventos } from "./paginas/Eventos.jsx";
import { Galeria } from "./paginas/Galeria.jsx";
import { Deseos } from "./paginas/Deseos.jsx";
import { Contacto } from "./paginas/Contacto.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        {/* 1. Sección de títulos */}
        <Header />

        {/* 2. Sección del menú */}
        <Navegador />

        {/* 3. Sección de Contenido + Sección de Redes Sociales */}
        <main className="container my-4 flex-grow-1">
          <div className="row g-4">
            <div className="col-md-8">
              <Routes>
                <Route path="/" element={<Principal />} />
                <Route path="/eventos" element={<Eventos />} />
                <Route path="/galeria" element={<Galeria />} />
                <Route path="/deseos" element={<Deseos />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="*" element={<h2>Página no encontrada</h2>} />
              </Routes>
            </div>

            <aside className="col-md-4">
              <RedesSociales />
            </aside>
          </div>
        </main>

        {/* 4. Sección de Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  </StrictMode>,
);
