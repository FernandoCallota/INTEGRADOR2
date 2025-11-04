import "../styles.css";

function Contacto() {
  return (
    <section className="page contacto">
      <h1>CONTÁCTENOS</h1>
      <div className="contacto-card">
        <div className="contacto-grid">
          
          {/* Información de contacto */}
          <div className="contacto-info">
            <h3>📍 Dirección</h3>
            <p>Jirón Sebastian Barranca 316</p>

            <h3>📞 Teléfono</h3>
            <p>996 286 187</p>

            <h3>✉️ Correo</h3>
            <p>luciapavio@gmail.com</p>

            <h3>⏰ Horario</h3>
            <p>Lunes a Sábado: 8:00 am - 8:00 pm</p>
          </div>

          {/* Formulario de contacto */}
          <form className="contacto-form">
            <label>Nombre*</label>
            <input type="text" placeholder="Tu nombre" required />

            <label>Correo*</label>
            <input type="email" placeholder="Tu correo" required />

            <label>Mensaje*</label>
            <textarea placeholder="Escribe tu mensaje aquí..." rows={5} required></textarea>

            <button type="submit" className="btn-main">Enviar</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contacto;
