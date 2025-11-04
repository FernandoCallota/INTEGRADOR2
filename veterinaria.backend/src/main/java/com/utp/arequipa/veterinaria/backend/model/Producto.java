package com.utp.arequipa.veterinaria.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "productos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Producto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Nombre general del producto (ej: "Alimento balanceado")
    @Column(nullable = false)
    private String nombre;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Categoria categoria;


    @Column(nullable = false)
    private String tipo;

    @Column(nullable = false)
    private Double precioUnitario;

    @OneToOne(mappedBy = "producto", cascade = CascadeType.ALL)
    @JsonIgnore
    private Stock stock;

    public enum Categoria {
        GRANJA,
        MASCOTAS,
        MEDICINAS
    }
}
