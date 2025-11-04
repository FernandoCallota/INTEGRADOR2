import "../styles.css";

function Servicios() {
  return (
    <section className="page">
      <h1>SERVICIOS BRINDADOS</h1>
      <div className="servicios-grid">
        <div className="servicio-card">
          <h3>Consulta Veterinaria 🩺</h3>
          <p>Atención experimentada para mantener la salud de tus mascotas y animales.</p>
        </div>
        <div className="servicio-card">
          <h3>Venta de  Medicamentos💉</h3>
          <p>Protección completa contra enfermedades comunes en los animales.</p>
        </div>
        <div className="servicio-card">
          <h3>Desparasitación 🐕🐈</h3>
          <p>Tratamientos efectivos para el bienestar de mascotas y animales de granja.</p>
        </div>
        <div className="servicio-card">
          <h3>Nutrición y Dieta 🥗</h3>
          <p>Asesoría en alimentación balanceada y suplementos.</p>
        </div>
        
      </div>
    </section>
  );
}

export default Servicios;

