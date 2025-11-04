import "../styles.css";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <header
        className="hero"
        style={{ backgroundImage: "url('/banner.jpg')" }}
      >
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Alimentos y cuidados para tus mascotas 🐾</h1>
            <p>Nutrición balanceada, servicios de calidad y atención confiable</p>
            
          </div>
        </div>
      </header>

      {/* Productos destacados */}
      <section className="productos">
        <h2>Nuestros Socios</h2>
        <div className="productos-grid">
          <div className="producto-card">
            <img src="/vitamax.jpg" alt="Producto 1" />
            <h3>VITAMAX PRO</h3>
            <p>Nutrición balanceada para tus animales de granja</p>
            <button className="btn-secundario">Ver más</button>
          </div>

          <div className="producto-card">
            <img src="/purina.png" alt="Producto 2" />
            <h3>PURINA</h3>
            <p>Cuidado digestivo y pelaje saludable para tus engreidos de la casa</p>
            <button className="btn-secundario">Ver más</button>
          </div>

          <div className="producto-card">
            <img src="/romi.jpg" alt="Producto 3" />
            <h3>ROMY</h3>
            <p>Medicinas efectivas para enfermedades en tus animales</p>
            <button className="btn-secundario">Ver más</button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
