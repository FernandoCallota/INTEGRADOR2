import { useState } from "react";
import "../authStyles.css";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function RegisterModal({ isOpen, onClose }: RegisterModalProps) {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState("CLIENTE"); 

  if (!isOpen) return null;

      const handleRegister = async (e: React.FormEvent) => {
      e.preventDefault();
      try {
        const response = await fetch("http://localhost:8080/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nombre, apellido, email, username, password, rol }),
        });

        if (!response.ok) throw new Error("Error en registro");
        const data = await response.json();

        alert(` Usuario ${data.username} registrado como ${data.rol}`);

        
        setNombre("");
        setApellido("");
        setEmail("");
        setUsername("");
        setPassword("");
        setRol("CLIENTE");

        onClose(); 
      } catch (err) {
        console.error("Registro fallido:", err);
        alert(" No se pudo registrar !!");
      }
    };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">Registro</h2>
        <form className="login-form" onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Apellido"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Selector de rol */}
          <select value={rol} onChange={(e) => setRol(e.target.value)}>
            <option value="CLIENTE">Cliente</option>
            <option value="ADMIN">Admin</option>
          </select>

          <button type="submit" className="btn-main">
            Registrarse
          </button>
          <button type="button" className="btn-secundario small" onClick={onClose}>
            Cancelar
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterModal;
