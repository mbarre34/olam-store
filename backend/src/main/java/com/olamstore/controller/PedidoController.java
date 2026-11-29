package com.olamstore.controller;

import com.olamstore.dto.PedidoRequest;
import com.olamstore.model.Pedido;
import com.olamstore.repository.PedidoRepository;
import com.olamstore.service.PedidoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
@Tag(name = "Pedidos", description = "Pedidos de los clientes")
public class PedidoController {

    private final PedidoService service;
    private final PedidoRepository repo;

    public PedidoController(PedidoService service, PedidoRepository repo) {
        this.service = service;
        this.repo = repo;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Registra un pedido y descuenta el stock")
    public Pedido crear(@Valid @RequestBody PedidoRequest request) {
        return service.crear(request);
    }

    @GetMapping
    @Operation(summary = "Lista todos los pedidos")
    public List<Pedido> listar() {
        return repo.findAll();
    }
}
