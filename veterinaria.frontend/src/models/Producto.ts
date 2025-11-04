export interface Variante {
  nombre: string;
  precio: number;
}

export class Producto {
  id: number;
  nombre: string;
  imagen: string;
  variantes: Variante[];

  constructor(
    id: number,
    nombre: string,
    imagen: string,
    variantes: Variante[]
  ) {
    this.id = id;
    this.nombre = nombre;
    this.imagen = imagen;
    this.variantes = variantes;
  }

  getPrecioVariante(nombreVariante: string): number {
    const variante = this.variantes.find((v) => v.nombre === nombreVariante);
    return variante ? variante.precio : 0;
  }

  setPrecioVariante(nombreVariante: string, nuevoPrecio: number) {
    const variante = this.variantes.find((v) => v.nombre === nombreVariante);
    if (variante) {
      variante.precio = nuevoPrecio;
    }
  }
}
