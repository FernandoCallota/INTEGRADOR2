import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 para redirigir
import { useAuth } from "../context/AuthContext"; // 👈 contexto de auth
import "../usuariosControl.css";

interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  username: string;
  rol: string;
}

function Usuarios() {
  const { isLogged, role } = useAuth(); // 👈 verificar sesión y rol
  const navigate = useNavigate();

  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);
  const [usuarioEditando, setUsuarioEditando] = useState<Usuario | null>(null);

  const usuariosPorPagina = 5;

  // 👇 Redirigir si no es admin
  useEffect(() => {
    if (!isLogged || role !== "ADMIN") {
      navigate("/"); // redirige al inicio
    }
  }, [isLogged, role, navigate]);

  // === Cargar usuarios ===
  const fetchUsuarios = () => {
    fetch("http://localhost:8080/api/usuarios")
      .then((res) => res.json())
      .then((data) => setUsuarios(data))
      .catch((err) => console.error("Error al cargar usuarios:", err));
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // === Eliminar ===
  const eliminarUsuario = async (id: number) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;
    await fetch(`http://localhost:8080/api/usuarios/${id}`, {
      method: "DELETE",
    });
    fetchUsuarios();
  };

  // === Guardar edición ===
  const guardarUsuario = async () => {
    if (!usuarioEditando) return;
    await fetch(`http://localhost:8080/api/usuarios/${usuarioEditando.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuarioEditando),
    });
    setUsuarioEditando(null);
    fetchUsuarios();
  };

  // === Filtros y paginación ===
  const usuariosFiltrados = usuarios.filter((u) =>
    `${u.nombre} ${u.apellido} ${u.username} ${u.email} ${u.rol}`
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

  const indexUltimo = paginaActual * usuariosPorPagina;
  const indexPrimero = indexUltimo - usuariosPorPagina;
  const usuariosPagina = usuariosFiltrados.slice(indexPrimero, indexUltimo);
  const totalPaginas = Math.ceil(usuariosFiltrados.length / usuariosPorPagina);

  return (
    <div className="usuarios-container">
      <h2>👥 Gestión de Usuarios</h2>

      {/* Buscador */}
      <input
        type="text"
        placeholder="🔍 Buscar por nombre, usuario, email o rol..."
        className="buscador"
        value={busqueda}
        onChange={(e) => {
          setBusqueda(e.target.value);
          setPaginaActual(1);
        }}
      />

      {/* Tabla */}
      <table className="usuarios-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Email</th>
            <th>Usuario</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuariosPagina.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.apellido}</td>
              <td>{u.email}</td>
              <td>{u.username}</td>
              <td>
                <span className={`rol-badge ${u.rol.toLowerCase()}`}>
                  {u.rol}
                </span>
              </td>
              <td>
                <button
                  className="btn-edit"
                  onClick={() => setUsuarioEditando(u)}
                >
                  ✏️ Editar
                </button>
                <button
                  className="btn-delete"
                  onClick={() => eliminarUsuario(u.id)}
                >
                  🗑️ Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Paginación */}
      <div className="paginacion">
        <button
          onClick={() => setPaginaActual((p) => Math.max(p - 1, 1))}
          disabled={paginaActual === 1}
        >
          ◀ Anterior
        </button>
        <span>
          Página {paginaActual} de {totalPaginas}
        </span>
        <button
          onClick={() =>
            setPaginaActual((p) => Math.min(p + 1, totalPaginas))
          }
          disabled={paginaActual === totalPaginas}
        >
          Siguiente ▶
        </button>
      </div>

      {/* === Modal de Edición === */}
      {usuarioEditando && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3> Editar Usuario</h3>
            <input
              type="text"
              value={usuarioEditando.nombre}
              onChange={(e) =>
                setUsuarioEditando({
                  ...usuarioEditando,
                  nombre: e.target.value,
                })
              }
            />
            <input
              type="text"
              value={usuarioEditando.apellido}
              onChange={(e) =>
                setUsuarioEditando({
                  ...usuarioEditando,
                  apellido: e.target.value,
                })
              }
            />
            <input
              type="email"
              value={usuarioEditando.email}
              onChange={(e) =>
                setUsuarioEditando({
                  ...usuarioEditando,
                  email: e.target.value,
                })
              }
            />
            <input
              type="text"
              value={usuarioEditando.username}
              onChange={(e) =>
                setUsuarioEditando({
                  ...usuarioEditando,
                  username: e.target.value,
                })
              }
            />

            {/* Selector de rol */}
            <select
              value={usuarioEditando.rol}
              onChange={(e) =>
                setUsuarioEditando({
                  ...usuarioEditando,
                  rol: e.target.value,
                })
              }
            >
              <option value="CLIENTE">Cliente</option>
              <option value="ADMIN">Administrador</option>
            </select>

            <div className="acciones-modal">
              <button className="btn-main" onClick={guardarUsuario}>
                Guardar
              </button>
              <button
                className="btn-secundario"
                onClick={() => setUsuarioEditando(null)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Usuarios;
