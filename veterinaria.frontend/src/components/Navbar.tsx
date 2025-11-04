import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext"; 
import LoginModal from "./LoginModal";
import RegisterModal from "./RegisterModal";
import LowStockAlert from "./LowStockAlert";
import "../userMenu.css";

function Navbar() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const { isLogged, role, logout, username } = useAuth();
  const { items } = useCart();
  const [openProductDropdown, setOpenProductDropdown] = useState(false);
  const [openUserDropdown, setOpenUserDropdown] = useState(false);
  
  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">🐾 PAVIO</Link>
          <ul className="navbar-menu">
            <li><Link to="/" className="nav-link">Inicio</Link></li>

            {/* Dropdown de productos */}
            <li
              className="nav-dropdown"
              onMouseEnter={() => setOpenProductDropdown(true)}
              onMouseLeave={() => setOpenProductDropdown(false)}
            >
              <span className="nav-link">Productos ▾</span>
              {openProductDropdown && (
                <ul className="dropdown-menu">
                  <li>
                    <Link 
                      to="/productos/granja" 
                      className="dropdown-link"
                      onClick={() => setOpenProductDropdown(false)}
                    >
                      Animales de granja
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/productos/mascotas" 
                      className="dropdown-link"
                      onClick={() => setOpenProductDropdown(false)}
                    >
                      Mascotas
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/productos/medicinas" 
                      className="dropdown-link"
                      onClick={() => setOpenProductDropdown(false)}
                    >
                      Medicinas
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li><Link to="/servicios" className="nav-link">Servicios</Link></li>
            <li><Link to="/contacto" className="nav-link">Contáctenos</Link></li>

            

            {/* Carrito 🛒 SOLO CLIENTE */}
            {isLogged && role === "CLIENTE" && (
              <li>
                <Link to="/carrito" className="nav-link cart-link">
                  Carrito 🛒
                  {items.length > 0 && (
                    <span className="cart-badge">{items.length}</span>
                  )}
                </Link>
              </li>
            )}

            {/* Usuario */}
            <li>
              {isLogged ? (
                <div className="user-dropdown">
                  <div
                    className="user-info"
                    onClick={() => setOpenUserDropdown(!openUserDropdown)}
                  >
                    <span className="user-avatar">👤</span>
                    <div className="user-text">
                      <p className="user-name">Hola, <b>{username}</b></p>
                      <p className="user-role">{role}</p>
                    </div>
                    <span className="arrow">{openUserDropdown ? "▲" : "▼"}</span>
                  </div>

                  {openUserDropdown && (
                    <ul className="user-menu">
                      
                      {role === "ADMIN" && (
                        <>
                          <li>
                            <Link to="/usuarios" onClick={() => setOpenUserDropdown(false)}>
                              👥 Usuarios
                            </Link>
                          </li>
                          <li>
                            <Link to="/stock" onClick={() => setOpenUserDropdown(false)}>
                              📦 Stock
                            </Link>
                          </li>
                          <li>
                            <Link to="/pedidos" onClick={() => setOpenUserDropdown(false)}>
                              📑 Pedidos
                            </Link>
                          </li>
                          <li>
                            <LowStockAlert />
                          </li>
                        </>
                      )}

                      {role === "CLIENTE" && (
                        <>
                          <li>
                            <Link to="/mis-pedidos" onClick={() => setOpenUserDropdown(false)}>
                              📦 Mis pedidos
                            </Link>
                          </li>
                        </>
                      )}

                      <li>
                        <button
                          onClick={() => {
                            logout();
                            setOpenUserDropdown(false);
                          }}
                        >
                          🚪 Cerrar sesión
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
              ) : (
                <button
                  className="btn-login"
                  onClick={() => setIsLoginOpen(true)}
                >
                  Iniciar Sesión
                </button>
              )}
            </li>
          </ul>
        </div>
      </nav>

      {/* Modales */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSwitchToRegister={() => {
          setIsLoginOpen(false);
          setIsRegisterOpen(true);
        }}
      />

      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />
    </>
  );
  
}

export default Navbar;
