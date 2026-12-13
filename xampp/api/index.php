<?php
/**
 * Olam Store - API REST en PHP (para XAMPP)
 * Rutas:  GET/POST /api/productos   GET/PUT/DELETE /api/productos/{id}
 *         GET/POST /api/pedidos
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

function responder($datos, int $codigo = 200): void {
    http_response_code($codigo);
    if ($codigo !== 204) echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}
function fallo(int $codigo, string $mensaje): void { responder(['message' => $mensaje], $codigo); }

// ---------- Conexión y creación automática de la base de datos ----------
function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $sqlite = getenv('OLAM_SQLITE'); // solo para pruebas fuera de XAMPP
    if ($sqlite) {
        $pdo = new PDO('sqlite:' . $sqlite);
    } else {
        $c = require __DIR__ . '/config.php';
        $srv = new PDO("mysql:host={$c['host']};port={$c['port']};charset=utf8mb4", $c['user'], $c['pass']);
        $srv->exec("CREATE DATABASE IF NOT EXISTS `{$c['name']}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
        $pdo = new PDO("mysql:host={$c['host']};port={$c['port']};dbname={$c['name']};charset=utf8mb4", $c['user'], $c['pass']);
    }
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    crearTablas($pdo, (bool)$sqlite);
    return $pdo;
}

function crearTablas(PDO $pdo, bool $sqlite): void {
    $id = $sqlite ? 'INTEGER PRIMARY KEY AUTOINCREMENT' : 'INT AUTO_INCREMENT PRIMARY KEY';
    $pdo->exec("CREATE TABLE IF NOT EXISTS productos (
        id $id, nombre VARCHAR(120) NOT NULL, categoria VARCHAR(60) NOT NULL,
        descripcion VARCHAR(255) NULL, precio DECIMAL(12,2) NOT NULL, stock INT NOT NULL DEFAULT 0)");
    $pdo->exec("CREATE TABLE IF NOT EXISTS pedidos (
        id $id, cliente VARCHAR(120) NOT NULL, telefono VARCHAR(30) NOT NULL, direccion VARCHAR(200) NOT NULL,
        producto_id INT NOT NULL, producto_nombre VARCHAR(120) NOT NULL, cantidad INT NOT NULL,
        total DECIMAL(12,2) NOT NULL, fecha DATETIME NOT NULL)");
    if ((int)$pdo->query('SELECT COUNT(*) FROM productos')->fetchColumn() === 0) {
        $datos = [
            ['Proyector portátil HD','Electrónicos','Proyector LED con entrada HDMI y USB para cine en casa.',189900,12],
            ['Cámara de seguridad WiFi','Electrónicos','Cámara 1080p con visión nocturna y detección de movimiento.',99900,20],
            ['Perfume Aura 100 ml','Perfumes','Fragancia inspirada en notas florales y vainilla.',69900,30],
            ['Perfume Noir 100 ml','Perfumes','Fragancia amaderada con toques de cuero y especias.',74900,25],
            ['Audífonos inalámbricos','Accesorios','Bluetooth 5.0 con estuche de carga.',54900,40],
            ['Soporte para celular de carro','Accesorios','Soporte magnético ajustable para el panel.',24900,50],
        ];
        $st = $pdo->prepare('INSERT INTO productos (nombre,categoria,descripcion,precio,stock) VALUES (?,?,?,?,?)');
        foreach ($datos as $d) $st->execute($d);
    }
}

// ---------- Utilidades ----------
function productoOut(array $r): array {
    return ['id'=>(int)$r['id'],'nombre'=>$r['nombre'],'categoria'=>$r['categoria'],
            'descripcion'=>$r['descripcion'],'precio'=>(float)$r['precio'],'stock'=>(int)$r['stock']];
}
function pedidoOut(array $r): array {
    return ['id'=>(int)$r['id'],'cliente'=>$r['cliente'],'telefono'=>$r['telefono'],'direccion'=>$r['direccion'],
            'productoId'=>(int)$r['producto_id'],'productoNombre'=>$r['producto_nombre'],
            'cantidad'=>(int)$r['cantidad'],'total'=>(float)$r['total'],'fecha'=>str_replace(' ','T',$r['fecha'])];
}
function cuerpo(): array {
    $j = json_decode(file_get_contents('php://input'), true);
    if (!is_array($j)) fallo(400, 'El cuerpo de la petición debe ser JSON válido.');
    return $j;
}
function validarProducto(array $d): array {
    $nombre = trim((string)($d['nombre'] ?? ''));
    $cat = trim((string)($d['categoria'] ?? ''));
    if ($nombre === '') fallo(400, 'El nombre es obligatorio');
    if ($cat === '') fallo(400, 'La categoría es obligatoria');
    if (!isset($d['precio']) || !is_numeric($d['precio']) || $d['precio'] <= 0) fallo(400, 'El precio debe ser mayor que cero');
    if (!isset($d['stock']) || !is_numeric($d['stock']) || $d['stock'] < 0) fallo(400, 'El stock no puede ser negativo');
    return [$nombre, $cat, trim((string)($d['descripcion'] ?? '')), (float)$d['precio'], (int)$d['stock']];
}

// ---------- Enrutador ----------
$ruta = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$base = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/');
$ruta = trim(substr($ruta, strlen($base)), '/');
if (str_starts_with($ruta, 'index.php')) $ruta = trim(substr($ruta, 9), '/');
$partes = $ruta === '' ? [] : explode('/', $ruta);
$metodo = $_SERVER['REQUEST_METHOD'];
$recurso = $partes[0] ?? '';
$id = isset($partes[1]) ? (int)$partes[1] : null;

try {
    $pdo = db();
    if ($recurso === 'productos') {
        if ($metodo === 'GET' && $id === null) {
            $cat = trim((string)($_GET['categoria'] ?? ''));
            if ($cat !== '') { $st = $pdo->prepare('SELECT * FROM productos WHERE LOWER(categoria)=LOWER(?) ORDER BY id'); $st->execute([$cat]); }
            else $st = $pdo->query('SELECT * FROM productos ORDER BY id');
            responder(array_map('productoOut', $st->fetchAll()));
        }
        if ($metodo === 'GET') {
            $st = $pdo->prepare('SELECT * FROM productos WHERE id=?'); $st->execute([$id]);
            $r = $st->fetch(); if (!$r) fallo(404, 'Producto no encontrado');
            responder(productoOut($r));
        }
        if ($metodo === 'POST' && $id === null) {
            [$n,$c,$d,$p,$s] = validarProducto(cuerpo());
            $pdo->prepare('INSERT INTO productos (nombre,categoria,descripcion,precio,stock) VALUES (?,?,?,?,?)')->execute([$n,$c,$d,$p,$s]);
            $nuevo = (int)$pdo->lastInsertId();
            $st = $pdo->prepare('SELECT * FROM productos WHERE id=?'); $st->execute([$nuevo]);
            responder(productoOut($st->fetch()), 201);
        }
        if ($metodo === 'PUT' && $id !== null) {
            [$n,$c,$d,$p,$s] = validarProducto(cuerpo());
            $st = $pdo->prepare('UPDATE productos SET nombre=?,categoria=?,descripcion=?,precio=?,stock=? WHERE id=?');
            $st->execute([$n,$c,$d,$p,$s,$id]);
            $st = $pdo->prepare('SELECT * FROM productos WHERE id=?'); $st->execute([$id]);
            $r = $st->fetch(); if (!$r) fallo(404, 'Producto no encontrado');
            responder(productoOut($r));
        }
        if ($metodo === 'DELETE' && $id !== null) {
            $st = $pdo->prepare('DELETE FROM productos WHERE id=?'); $st->execute([$id]);
            if ($st->rowCount() === 0) fallo(404, 'Producto no encontrado');
            responder(null, 204);
        }
    }
    if ($recurso === 'pedidos') {
        if ($metodo === 'GET') {
            responder(array_map('pedidoOut', $pdo->query('SELECT * FROM pedidos ORDER BY id')->fetchAll()));
        }
        if ($metodo === 'POST') {
            $d = cuerpo();
            $cliente = trim((string)($d['cliente'] ?? '')); $tel = trim((string)($d['telefono'] ?? '')); $dir = trim((string)($d['direccion'] ?? ''));
            if ($cliente === '') fallo(400, 'El nombre del cliente es obligatorio');
            if ($tel === '') fallo(400, 'El teléfono es obligatorio');
            if ($dir === '') fallo(400, 'La dirección es obligatoria');
            if (empty($d['productoId'])) fallo(400, 'Debe indicar el producto');
            $cant = (int)($d['cantidad'] ?? 0);
            if ($cant <= 0) fallo(400, 'La cantidad debe ser mayor que cero');
            // Regla de negocio: validar stock, calcular total y descontar inventario (en una transacción)
            $pdo->beginTransaction();
            $forUpdate = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql' ? ' FOR UPDATE' : '';
            $st = $pdo->prepare('SELECT * FROM productos WHERE id=?' . $forUpdate); $st->execute([(int)$d['productoId']]);
            $p = $st->fetch();
            if (!$p) { $pdo->rollBack(); fallo(404, 'Producto no encontrado'); }
            if ($cant > (int)$p['stock']) { $pdo->rollBack(); fallo(400, 'Stock insuficiente. Disponible: ' . $p['stock']); }
            $pdo->prepare('UPDATE productos SET stock = stock - ? WHERE id=?')->execute([$cant, $p['id']]);
            $total = (float)$p['precio'] * $cant;
            $pdo->prepare('INSERT INTO pedidos (cliente,telefono,direccion,producto_id,producto_nombre,cantidad,total,fecha) VALUES (?,?,?,?,?,?,?,?)')
                ->execute([$cliente,$tel,$dir,$p['id'],$p['nombre'],$cant,$total,date('Y-m-d H:i:s')]);
            $nuevo = (int)$pdo->lastInsertId();
            $pdo->commit();
            $st = $pdo->prepare('SELECT * FROM pedidos WHERE id=?'); $st->execute([$nuevo]);
            responder(pedidoOut($st->fetch()), 201);
        }
    }
    fallo(404, 'Ruta no encontrada');
} catch (PDOException $e) {
    if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
    fallo(500, 'Error de base de datos. ¿Está MySQL encendido en XAMPP? (' . $e->getMessage() . ')');
}
