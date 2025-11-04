import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../usuariosControl.css"; // puedes reutilizar estilos

interface Stock {
  id: number;
  productoNombre: string;
  cantidad: number;
  precioUnitario: number;
}

function StockPage() {
  const { isLogged, role } = useAuth();
  const navigate = useNavigate();
  const [stock, setStock] = useState<Stock[]>([]);
  const [editando, setEditando] = useState<Stock | null>(null);

  useEffect(() => {
    if (!isLogged || role !== "ADMIN") {
      navigate("/");
    } else {
      fetchStock();
    }
  }, [isLogged, role]);

  const fetchStock = async () => {
    const res = await fetch("http://localhost:8080/api/stock");
    const data = await res.json();
    setStock(data);
  };

  const guardar = async () => {
    if (!editando) return;
    await fetch(`http://localhost:8080/api/stock/${editando.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editando),
    });
    setEditando(null);
    fetchStock();
  };

  return (
    <div className="usuarios-container">
      <h2>📦 Gestión de Stock</h2>

      <table className="usuarios-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio Unitario</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {stock.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.productoNombre}</td>
              <td>{s.cantidad}</td>
              <td>S/ {s.precioUnitario.toFixed(2)}</td>
              <td>
                <button className="btn-edit" onClick={() => setEditando(s)}>
                  ✏️ Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal edición */}
      {editando && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Editar Stock</h3>
            <input
              type="text"
              value={editando.productoNombre}
              onChange={(e) => setEditando({ ...editando, productoNombre: e.target.value })}
            />
            <input
              type="number"
              value={editando.cantidad}
              onChange={(e) => setEditando({ ...editando, cantidad: Number(e.target.value) })}
            />
            <input
              type="number"
              step="0.01"
              value={editando.precioUnitario}
              onChange={(e) => setEditando({ ...editando, precioUnitario: Number(e.target.value) })}
            />
            <div className="acciones-modal">
              <button className="btn-main" onClick={guardar}>Guardar</button>
              <button className="btn-secundario" onClick={() => setEditando(null)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StockPage;
