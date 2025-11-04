import "../styles.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Contacto */}
        <div className="footer-section">
          <h3>Contacto</h3>
          <p>📍 Jirón Sebastian Barranca 316</p>
          <p>📞 996 286 187</p>
          <p>✉️ luciapavio@gmail.com</p>
          <p>💬 WhatsApp: 996 286 187</p>
        </div>

        {/* Horario */}
        <div className="footer-section">
          <h3>Horario de Atención</h3>
          <p>Lunes a Sábado</p>
          <p>8:00 am - 8:00 pm</p>
        </div>

        {/* Redes sociales */}
        <div className="footer-section">
          <h3>Síguenos</h3>
          <div className="footer-socials">
            <a href="#" target="_blank" rel="noreferrer">🌐 Facebook</a>
            <a href="#" target="_blank" rel="noreferrer">📷 Instagram</a>
            <a href="#" target="_blank" rel="noreferrer">💬 WhatsApp</a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© 2025 PAVIO Veterinaria | Diseñado con ❤️ para el cuidado de tus mascotas</p>
      </div>
    </footer>
  );
}

export default Footer;
