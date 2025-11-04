import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import "../../styles.css";

interface Variante {
  nombre: string;
  precio: number;
}

interface Producto {
  id: number;
  nombre: string;
  imagen: string;
  variantes: Variante[];
}

function Mascotas() {
  const { isLogged, role } = useAuth();

  const [productos, setProductos] = useState<Producto[]>([
    {
      id: 1,
      nombre: "Alimento para perros",
      imagen: "/perro.jpg",
      variantes: [
        { nombre: "Cachorro", precio: 50 },
        { nombre: "Adulto", precio: 70 },
      ],
    },
    {
      id: 2,
      nombre: "Alimento para gatos",
      imagen: "/gato.png",
      variantes: [
        { nombre: "Cachorro", precio: 45 },
        { nombre: "Adulto", precio: 65 },
      ],
    },
  ]);

  const [seleccion, setSeleccion] = useState<{ [key: number]: Variante }>({});

  return (
    <section className="page">
      <h1>Alimentos para mascotas</h1>
      <div className="productos-grid">
        {productos.map((prod) => {
          const varianteSeleccionada =
            seleccion[prod.id] || prod.variantes[0];

          return (
            <div className="producto-card" key={prod.id}>
              <img src={prod.imagen} alt={prod.nombre} />
              <h3>{prod.nombre}</h3>

              <select
                value={varianteSeleccionada.nombre}
                onChange={(e) =>
                  setSeleccion({
                    ...seleccion,
                    [prod.id]: prod.variantes.find(
                      (v) => v.nombre === e.target.value
                    )!,
                  })
                }
              >
                {prod.variantes.map((v) => (
                  <option key={v.nombre} value={v.nombre}>
                    {v.nombre}
                  </option>
                ))}
              </select>

              <p>S/ {varianteSeleccionada.precio.toFixed(2)}</p>

              {isLogged && role === "CLIENTE" && (
                <div className="acciones">
                  <button className="btn-secundario">Agregar al carrito</button>
                  <button className="btn-main">Pagar</button>
                </div>
              )}

              {isLogged && role === "ADMIN" && (
                <div className="acciones">
                  <button className="btn-admin">Editar</button>
                  <button className="btn-danger">Eliminar</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Mascotas;
