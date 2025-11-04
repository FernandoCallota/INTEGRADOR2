import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../pedidos.css";

interface Pedido {
  id: number;
  fecha: string;
  estado: string;
  total: number;
  zona: { id: number; nombre: string; costoEnvio: number };
  detalles: {
    id: number;
    cantidad: number;
    precio: number;
    producto: { id: number; nombre: string; tipo: string };
  }[];
}

function MisPedidos() {
  const { isLogged, role, userId } = useAuth();
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState<Pedido | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogged || role !== "CLIENTE") {
      navigate("/");
      return;
    }

    fetch(`http://localhost:8080/api/pedidos/usuario/${userId}`)
      .then((res) => res.json())
      .then((data) => setPedidos(data))
      .catch((err) => console.error("Error cargando pedidos:", err));
  }, [isLogged, role, userId, navigate]);

  return (
    <div className="pedidos-container">
      <h2>📦 Mis pedidos</h2>

      {pedidos.length === 0 ? (
        <p>No has realizado pedidos aún.</p>
      ) : (
        <table className="pedidos-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Total</th>
              <th>Detalles</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{new Date(p.fecha).toLocaleString()}</td>
                <td>
                  <span className={`rol-badge ${p.estado.toLowerCase()}`}>
                    {p.estado}
                  </span>
                </td>
                <td>S/ {p.total?.toFixed(2)}</td>
                <td>
                  <button
                    className="btn-detalles"
                    onClick={() => setPedidoSeleccionado(p)}
                  >
                    + Ver más
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

            {/* Modal de detalles */}
      {pedidoSeleccionado && (
        <div className="modal-overlay" onClick={() => setPedidoSeleccionado(null)}>
          <div className="modal-content resumen" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setPedidoSeleccionado(null)}
            >
              ✖
            </button>

            <h3>📑 Detalles del Pedido Nro {pedidoSeleccionado.id}</h3>

            <div className="resumen-info">
              <p><strong>Fecha:</strong> {new Date(pedidoSeleccionado.fecha).toLocaleString()}</p>
              <p>
                <strong>Estado:</strong>{" "}
                <span className={`rol-badge ${pedidoSeleccionado.estado.toLowerCase()}`}>
                  {pedidoSeleccionado.estado}
                </span>
              </p>
            </div>

            <h4>Productos</h4>
            <table className="resumen-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Tipo</th>
                  <th>Cantidad</th>
                  <th>Precio Unit.</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {pedidoSeleccionado.detalles.map((d) => (
                  <tr key={d.id}>
                    <td>{d.producto.nombre}</td>
                    <td>{d.producto.tipo}</td>
                    <td>{d.cantidad}</td>
                    <td>S/ {d.precio.toFixed(2)}</td>
                    <td><strong>S/ {(d.cantidad * d.precio).toFixed(2)}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="resumen-footer">
              <p><strong>Costo de envío:</strong> S/ {pedidoSeleccionado.zona.costoEnvio.toFixed(2)} ({pedidoSeleccionado.zona.nombre})</p>
              <h3>Total: <span className="total-resaltado">S/ {pedidoSeleccionado.total.toFixed(2)}</span></h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MisPedidos;
