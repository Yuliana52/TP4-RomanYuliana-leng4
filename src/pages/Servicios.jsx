import "./Servicios.css";
import suite1 from "../assets/suite1.jpg";
import suite2 from "../assets/suite2.jpg";
import suite3 from "../assets/suite3.jpg";

function Servicios() {
  const habitaciones = [
    {
      id: 1,
      nombre: "Suite Ejecutiva",
      descripcion: "Amplia habitación con cama king size, área de estar con sofá y balcón privado. Ideal para viajes de negocios o placer.",
      precio: "$120 / noche",
      imagen: suite1,
    },
    {
      id: 2,
      nombre: "Suite Standard",
      descripcion: "Cómoda habitación doble con cama queen, decoración moderna y luminosidad natural. Perfecta para parejas.",
      precio: "$80 / noche",
      imagen: suite2,
    },
    {
      id: 3,
      nombre: "Suite Premium",
      descripcion: "Habitación de lujo con cama king size, sala de estar, escritorio y vista panorámica. Incluye acceso a spa.",
      precio: "$150 / noche",
      imagen: suite3,
    },
  ];

  return (
    <div className="servicios-container">
      <h1>Nuestras Habitaciones</h1>
      <div className="habitaciones">
        {habitaciones.map((hab) => (
          <div key={hab.id} className="card">
            <img src={hab.imagen} alt={hab.nombre} />
            <h2>{hab.nombre}</h2>
            <p>{hab.descripcion}</p>
            <span className="precio">{hab.precio}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Servicios;
