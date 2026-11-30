import { CardNavidad } from "../componentes/CardNavidad.jsx";
import { Modal } from "../componentes/Modal.jsx";

export function Principal() {
  return (
    <div>
      <div className="alert alert-primary" role="alert">
        <h3>¡Bienvenido a nuestro sitio navideño!</h3>
      </div>
      <div className="alert alert-danger" role="alert">
        Explora nuestras tradiciones, eventos especiales, galería de fotos y
        arma tu lista de deseos para esta Navidad.
      </div>

      <div className="row g-3">
        <div className="card col-lg-4">
          <img src="navidad0.jpg" className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">El arbol de Navidad</h5>
            <p className="card-text">
              Conoce el significado de las luces, esferas y la estrella que
              ilumina nuestros hogares.
            </p>
            <Modal
              boton="saber mas..."
              titulo="El arbol navideño"
              id="card0"
              contenido="Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa, velit ducimus. Quaerat, illo error dignissimos nobis officiis animi eum ipsam debitis? Sit inventore eos tenetur ipsa nemo dolor a consectetur."
            />
          </div>
        </div>
        <div className="card col-lg-4">
          <img src="navidad1.jpg" className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">Cena de Nochebuena</h5>
            <p className="card-text">
              Recetas tradicionales, chocolate caliente y panetón para compartir
              en familia.
            </p>
            <Modal
              boton="saber mas..."
              titulo="Cena de Nochebuena"
              id="card1"
              contenido="Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur, rem ipsam maxime ducimus quidem quaerat modi repellendus sequi id accusantium!"
            />
          </div>
        </div>
        <div className="card col-lg-4">
          <img src="navidad2.jpg" className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">Los villancicos</h5>
            <p className="card-text">
              La dulcura de los niños bailando canciones navideñas.
            </p>
            <Modal
              boton="saber mas..."
              titulo="Los Villancicos"
              id="card2"
              contenido="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, rerum!"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
