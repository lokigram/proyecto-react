const imagenes = [
  { src: "/navidad0.jpg", titulo: "Luces Navideñas" },
  { src: "/navidad1.jpg", titulo: "Regalos bajo el árbol" },
  { src: "/navidad2.jpg", titulo: "Cena Familiar" },
  { src: "/navidad3.jpg", titulo: "Paisaje Invernal" },
  { src: "/navidad4.jpg", titulo: "Noche de Paz" },
  { src: "/navidad5.jpg", titulo: "Celebración" },
];

export function Galeria() {
  return (
    <div>
      <h2 className="fw-bold text-danger mb-3">Galería Navideña</h2>
      <div className="row g-3">
        {imagenes.map((img, index) => (
          <div className="col-sm-6 col-md-4" key={index}>
            <div className="card shadow-sm h-100">
              <img
                src={img.src}
                className="card-img-top object-fit-cover"
                style={{ height: "160px" }}
                alt={img.titulo}
              />
              <div className="card-body py-2 text-center">
                <small className="fw-semibold">{img.titulo}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
