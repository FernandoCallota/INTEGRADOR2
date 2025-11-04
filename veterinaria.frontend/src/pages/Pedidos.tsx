import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../pedidosadmin.css"; 

interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  username: string;
}

interface Zona {
  id: number;
  nombre: string;
  costoEnvio: number;
}

interface Producto {
  nombre: string;
  id: number;
  productoNombre: string;
}

interface DetallePedido {
  id: number;
  producto: Producto;
  cantidad: number;
  precio: number;
}

interface Pedido {
  id: number;
  usuario: Usuario;
  zona: Zona;
  fecha: string;
  estado: "PENDIENTE" | "PREPARADO" | "ENVIADO" | "ENTREGADO";
  total: number;
  detalles: DetallePedido[];
}

function Pedidos() {
  const { isLogged, role } = useAuth();
  const navigate = useNavigate();
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState<Pedido | null>(null);

  // Redirigir si no es admin
  useEffect(() => {
    if (!isLogged || role !== "ADMIN") {
      navigate("/");
    }
  }, [isLogged, role, navigate]);

  const fetchPedidos = async () => {
    const res = await fetch("http://localhost:8080/api/pedidos");
    const data = await res.json();
    setPedidos(data);
  };

  useEffect(() => {
    fetchPedidos();
  }, []);

  const cambiarEstado = async (id: number, nuevoEstado: string) => {
    await fetch(`http://localhost:8080/api/pedidos/${id}/estado?estado=${nuevoEstado}`, {
      method: "PUT",
    });
    fetchPedidos();
  };

  return (
    <div className="pedidos-admin-container">
      <h2 className="titulo-pedidos">📦 Gestión de Pedidos</h2>

      <table className="pedidos-admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Cliente</th>
            <th>Zona</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th>Total</th>
            <th>Detalles</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.usuario?.nombre} {p.usuario?.apellido}</td>
              <td>{p.zona?.nombre}</td>
              <td>{new Date(p.fecha).toLocaleString()}</td>
              <td>
                <span className={`estado-badge ${p.estado.toLowerCase()}`}>
                  {p.estado}
                </span>
              </td>
              <td>S/ {p.total.toFixed(2)}</td>
              <td>
                <button className="btn-ver" onClick={() => setPedidoSeleccionado(p)}>
                  🔍 Ver más
                </button>
              </td>
              <td>
                {p.estado === "PENDIENTE" && (
                  <button onClick={() => cambiarEstado(p.id, "PREPARADO")} className="btn-edit">
                    ✅ Preparar
                  </button>
                )}
                {p.estado === "PREPARADO" && (
                  <button onClick={() => cambiarEstado(p.id, "ENVIADO")} className="btn-edit">
                    🚚 Enviar
                  </button>
                )}
                {p.estado === "ENVIADO" && (
                  <button onClick={() => cambiarEstado(p.id, "ENTREGADO")} className="btn-main">
                    📦 Entregar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal de detalles */}
      {pedidoSeleccionado && (
        <div className="modal-overlay" onClick={() => setPedidoSeleccionado(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setPedidoSeleccionado(null)}>✖</button>
            <h3>📑 Detalles del Pedido Nro {pedidoSeleccionado.id}</h3>
            <p><strong>Cliente:</strong> {pedidoSeleccionado.usuario.nombre} {pedidoSeleccionado.usuario.apellido}</p>
            <p><strong>Fecha:</strong> {new Date(pedidoSeleccionado.fecha).toLocaleString()}</p>
            <p>
              <strong>Estado:</strong> 
              <span className={`estado-badge ${pedidoSeleccionado.estado.toLowerCase()}`}>
                {pedidoSeleccionado.estado}
              </span>
            </p>
            <hr />
            <h4>🛒 Productos:</h4>
            <table className="detalle-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Precio Unit.</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {pedidoSeleccionado.detalles.map((d) => (
                  <tr key={d.id}>
                    <td>{d.producto?.nombre}</td>
                    <td>{d.cantidad}</td>
                    <td>S/ {d.precio.toFixed(2)}</td>
                    <td>S/ {(d.precio * d.cantidad).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p><strong>Costo de envío:</strong> S/ {pedidoSeleccionado.zona?.costoEnvio.toFixed(2)} ({pedidoSeleccionado.zona?.nombre})</p>
            <h3>Total: S/ {pedidoSeleccionado.total.toFixed(2)}</h3>
          </div>
        </div>
      )}
    </div>
  );
}

export default Pedidos;
