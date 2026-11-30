import { Link } from "react-router-dom";

export function Navegador() {
  return (
    <nav>
      <Link to="/">Principal</Link>
      <Link to="/eventos">Eventos</Link>
    </nav>
  );
}
