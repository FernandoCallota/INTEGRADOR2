package com.utp.arequipa.veterinaria.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ProductoConStockDTO {
    private Long productoId;
    private String nombre;
    private String categoria;
    private String tipo;
    private Double precioUnitario;
    private Integer cantidad; // stock
}