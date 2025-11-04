package com.utp.arequipa.veterinaria.backend.model;


import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "movimientos_stock")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class MovimientoStock {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "producto_id", nullable = false)
    private Stock producto;

    @Enumerated(EnumType.STRING)
    private Tipo tipo;

    private Integer cantidad;

    private LocalDateTime fecha = LocalDateTime.now();

    private String referencia;

    public enum Tipo {
        ENTRADA, SALIDA
    }
}