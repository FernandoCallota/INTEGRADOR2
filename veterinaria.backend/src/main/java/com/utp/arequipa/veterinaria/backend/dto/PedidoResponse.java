package com.utp.arequipa.veterinaria.backend.dto;

import java.util.List;

public class PedidoResponse {

    private Long id;
    private String estado;
    private Double total;
    private String usuario;
    private String zona;
    private List<DetalleResponse> detalles;

    // --- clase interna para detalles ---
    public static class DetalleResponse {
        private String producto;
        private int cantidad;
        private double precio;
        private double subtotal;

        // getters y setters
        public String getProducto() {
            return producto;
        }
        public void setProducto(String producto) {
            this.producto = producto;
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
        public double getSubtotal() {
            return subtotal;
        }
        public void setSubtotal(double subtotal) {
            this.subtotal = subtotal;
        }
    }

    // --- getters y setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }

    public Double getTotal() { return total; }
    public void setTotal(Double total) { this.total = total; }

    public String getUsuario() { return usuario; }
    public void setUsuario(String usuario) { this.usuario = usuario; }

    public String getZona() { return zona; }
    public void setZona(String zona) { this.zona = zona; }

    public List<DetalleResponse> getDetalles() { return detalles; }
    public void setDetalles(List<DetalleResponse> detalles) { this.detalles = detalles; }
}
