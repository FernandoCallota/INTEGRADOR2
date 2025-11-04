package com.utp.arequipa.veterinaria.backend.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "zonas_envio")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class ZonaEnvio {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;

    @Column(name = "costo_envio", nullable = false)
    private Double costoEnvio;
}