package com.olamstore.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI olamOpenApi() {
        return new OpenAPI().info(new Info()
                .title("API de Olam Store")
                .version("1.0.0")
                .description("Servicios REST del emprendimiento Olam Store: productos y pedidos."));
    }
}
