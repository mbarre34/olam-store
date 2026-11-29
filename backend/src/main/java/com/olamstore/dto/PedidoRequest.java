package com.olamstore.dto;

import jakarta.validation.constraints.*;

public record PedidoRequest(
        @NotBlank(message = "El nombre del cliente es obligatorio") String cliente,
        @NotBlank(message = "El teléfono es obligatorio") String telefono,
        @NotBlank(message = "La dirección es obligatoria") String direccion,
        @NotNull(message = "Debe indicar el producto") Long productoId,
        @Positive(message = "La cantidad debe ser mayor que cero") int cantidad) {
}
