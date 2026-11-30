import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Principal } from "./Principal.jsx";
import { Eventos } from "./Eventos.jsx";
import { Navegador } from "./componentes/Navegador.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Navegador />
      <Routes>
        <Route path="/" element={<Principal />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
