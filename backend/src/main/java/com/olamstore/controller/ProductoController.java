package com.olamstore.controller;

import com.olamstore.model.Producto;
import com.olamstore.repository.ProductoRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/productos")
@Tag(name = "Productos", description = "Catálogo de Olam Store")
public class ProductoController {

    private final ProductoRepository repo;

    public ProductoController(ProductoRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    @Operation(summary = "Lista los productos (opcionalmente por categoría)")
    public List<Producto> listar(@RequestParam(required = false) String categoria) {
        if (categoria != null && !categoria.isBlank()) {
            return repo.findByCategoriaIgnoreCase(categoria);
        }
        return repo.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Consulta un producto por su id")
    public Producto obtener(@PathVariable Long id) {
        return repo.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Crea un producto nuevo")
    public Producto crear(@Valid @RequestBody Producto producto) {
        producto.setId(null);
        return repo.save(producto);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualiza un producto existente")
    public Producto actualizar(@PathVariable Long id, @Valid @RequestBody Producto datos) {
        Producto p = obtener(id);
        p.setNombre(datos.getNombre());
        p.setCategoria(datos.getCategoria());
        p.setDescripcion(datos.getDescripcion());
        p.setPrecio(datos.getPrecio());
        p.setStock(datos.getStock());
        return repo.save(p);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Elimina un producto")
    public void eliminar(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado");
        }
        repo.deleteById(id);
    }
}
