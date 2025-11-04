package com.utp.arequipa.veterinaria.backend.dto;

import java.util.List;

public class PedidoRequest {

    private Long usuarioId;
    private Long zonaId;
    private List<DetalleRequest> detalles;


    public static class DetalleRequest {
        private Long productoId;
        private int cantidad;
        private double precio; // opcional, puedes calcularlo desde stock

        public Long getProductoId() {
            return productoId;
        }
        public void setProductoId(Long productoId) {
            this.productoId = productoId;
        }

        public int getCantidad() {
            return cantidad;
        }
        public void setCantidad(int cantidad) {
            this.cantidad = cantidad;
        }

        public double getPrecio() {
            return precio;
        }
        public void setPrecio(double precio) {
            this.precio = precio;
        }
    }

    public Long getUsuarioId() {
        return usuarioId;
    }
    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }

    public Long getZonaId() {
        return zonaId;
    }
    public void setZonaId(Long zonaId) {
        this.zonaId = zonaId;
    }

    public List<DetalleRequest> getDetalles() {
        return detalles;
    }
    public void setDetalles(List<DetalleRequest> detalles) {
        this.detalles = detalles;
    }
}