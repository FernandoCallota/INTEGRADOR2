import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "../authStyles.css";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void; // 👈 nuevo
}

function LoginModal({ isOpen, onClose, onSwitchToRegister }: LoginModalProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    await login(username, password);

    setUsername("");
    setPassword("");

    onClose();
  } catch (err) {
    console.error("Error al iniciar sesión:", err);
  }
};
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">Iniciar Sesión</h2>
        <form className="login-form" onSubmit={handleSubmit}>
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

          <button type="submit" className="btn-main">Entrar</button>
          <button type="button" className="btn-secundario small" onClick={onClose}>
            Cerrar
          </button>
        </form>

        <div className="login-links">
          <p>
            ¿No tienes cuenta?{" "}
            <a href="#" onClick={onSwitchToRegister}>Regístrate</a> {/* 👈 cambia modal */}
          </p>
          <a href="#">Políticas de Privacidad</a>
        </div>
      </div>
    </div>
  );
}

export default LoginModal;
