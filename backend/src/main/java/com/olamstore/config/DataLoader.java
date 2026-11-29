package com.olamstore.config;

import com.olamstore.model.Producto;
import com.olamstore.repository.ProductoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Carga productos de ejemplo al iniciar (base de datos H2 en memoria). */
@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner cargarDatos(ProductoRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.save(new Producto("Proyector portátil HD", "Electrónicos",
                        "Proyector LED con entrada HDMI y USB para cine en casa.", 189900, 12));
                repo.save(new Producto("Cámara de seguridad WiFi", "Electrónicos",
                        "Cámara 1080p con visión nocturna y detección de movimiento.", 99900, 20));
                repo.save(new Producto("Perfume Aura 100 ml", "Perfumes",
                        "Fragancia inspirada en notas florales y vainilla.", 69900, 30));
                repo.save(new Producto("Perfume Noir 100 ml", "Perfumes",
                        "Fragancia amaderada con toques de cuero y especias.", 74900, 25));
                repo.save(new Producto("Audífonos inalámbricos", "Accesorios",
                        "Bluetooth 5.0 con estuche de carga.", 54900, 40));
                repo.save(new Producto("Soporte para celular de carro", "Accesorios",
                        "Soporte magnético ajustable para el panel.", 24900, 50));
            }
        };
    }
}
