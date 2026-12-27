<?php
// =========================================================
// FORMULARIO DE CONTACTO · mmsint.cl
// Recibe los datos del formulario de la página y los envía por correo.
// Este archivo va en la carpeta public/ del proyecto: al hacer
// "npm run build" queda en dist/ y en el hosting como mmsint.cl/contacto.php
//
// ⚠️ Solo funciona en el hosting (necesita PHP). En "npm run dev" no envía.
// =========================================================

// ---------- CONFIGURACIÓN (lo único que normalmente hay que cambiar) ----------

// A qué correo llegan los mensajes del formulario
const CORREO_DESTINO = 'pdunstan@mmsint.cl';

// Desde qué correo salen (debe ser un correo de @mmsint.cl para no caer en spam)
const CORREO_REMITENTE = 'pdunstan@mmsint.cl';
const NOMBRE_REMITENTE = 'Página web Monte Sinaí';

// Máximo de mensajes por persona (misma IP) cada hora, contra el spam
const MAXIMO_POR_HORA = 5;

// -----------------------------------------------------------------------------

date_default_timezone_set('America/Santiago');
header('Content-Type: application/json; charset=utf-8');

function responder(bool $ok, string $mensaje, int $codigo = 200): void
{
    http_response_code($codigo);
    echo json_encode(['ok' => $ok, 'mensaje' => $mensaje], JSON_UNESCAPED_UNICODE);
    exit;
}

// Solo se aceptan envíos del formulario (POST)
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responder(false, 'Método no permitido.', 405);
}

// Trampa anti-robots: este campo está oculto en la página. Si viene lleno,
// lo llenó un robot. Se responde "ok" para que no intente de nuevo.
if (!empty($_POST['sitio_web'])) {
    responder(true, 'Mensaje enviado.');
}

// Leer y limpiar los datos
$limpiar = fn($texto) => trim(strip_tags((string)($texto ?? '')));
$nombre   = $limpiar($_POST['nombre'] ?? '');
$telefono = $limpiar($_POST['telefono'] ?? '');
$email    = trim((string)($_POST['email'] ?? ''));
$mensaje  = $limpiar($_POST['mensaje'] ?? '');

// Quitar saltos de línea de lo que va en los encabezados del correo
// (evita que alguien use el formulario para mandar spam a otros)
$sinSaltos = fn($texto) => str_replace(["\r", "\n", "%0a", "%0d"], ' ', $texto);
$nombre = preg_replace('/\s+/u', ' ', $sinSaltos($nombre)); // sin espacios dobles
$telefono = $sinSaltos($telefono);
$email = $sinSaltos($email);

// Validaciones (las mismas reglas que el formulario de la página)
$largo = fn($texto) => mb_strlen($texto, 'UTF-8');

// Nombre: solo letras (con tildes y ñ), espacios, apóstrofo, punto y guion
if ($largo($nombre) < 2 || $largo($nombre) > 100) {
    responder(false, 'Escribe tu nombre (entre 2 y 100 caracteres).', 422);
}
if (!preg_match("/^\\p{L}[\\p{L}\\s'.-]*$/u", $nombre)) {
    responder(false, 'El nombre solo puede tener letras.', 422);
}

// Email: formato válido y con dominio (ej: nombre@gmail.com)
$dominio = substr(strrchr($email, '@') ?: '', 1);
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || !str_contains($dominio, '.') || $largo($email) > 150) {
    responder(false, 'Revisa tu correo electrónico, parece que no es válido.', 422);
}

// Teléfono (opcional): solo números, espacios, +, ( ) y guion; entre 8 y 15 dígitos
if ($telefono !== '') {
    $digitos = strlen(preg_replace('/\\D/', '', $telefono));
    if (!preg_match('/^[\\d\\s+()-]+$/', $telefono) || $digitos < 8 || $digitos > 15) {
        responder(false, 'Revisa el teléfono (ej: +56 9 1234 5678).', 422);
    }
}

// Mensaje: entre 10 y 2000 caracteres
if ($largo($mensaje) < 10 || $largo($mensaje) > 2000) {
    responder(false, 'Escribe tu mensaje (entre 10 y 2000 caracteres).', 422);
}

// Límite de envíos por IP (se guarda un pequeño registro temporal)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'desconocida';
$registro = sys_get_temp_dir() . '/mmsint_contacto_' . md5($ip) . '.json';
$ahora = time();
$envios = [];
if (is_file($registro)) {
    $envios = json_decode((string)file_get_contents($registro), true) ?: [];
    $envios = array_values(array_filter($envios, fn($t) => $t > $ahora - 3600));
}
if (count($envios) >= MAXIMO_POR_HORA) {
    responder(false, 'Enviaste varios mensajes seguidos. Intenta de nuevo en un rato.', 429);
}

// Armar el correo
$asunto = 'Nuevo mensaje desde la web: ' . $nombre;
$asuntoCodificado = '=?UTF-8?B?' . base64_encode($asunto) . '?=';

$cuerpo  = "Recibiste un mensaje desde el formulario de mmsint.cl\n";
$cuerpo .= "--------------------------------------------------\n\n";
$cuerpo .= "Nombre:   $nombre\n";
$cuerpo .= "Correo:   $email\n";
$cuerpo .= "Teléfono: " . ($telefono !== '' ? $telefono : '(no indicó)') . "\n\n";
$cuerpo .= "Mensaje:\n$mensaje\n\n";
$cuerpo .= "--------------------------------------------------\n";
$cuerpo .= "Para contestar, solo aprieta \"Responder\": la respuesta le llega a $email\n";
$cuerpo .= "Enviado el " . date('d-m-Y H:i') . "\n";

$nombreRemitente = '=?UTF-8?B?' . base64_encode(NOMBRE_REMITENTE) . '?=';
$nombreVisitante = '=?UTF-8?B?' . base64_encode($nombre) . '?=';

$encabezados  = "From: $nombreRemitente <" . CORREO_REMITENTE . ">\r\n";
$encabezados .= "Reply-To: $nombreVisitante <$email>\r\n";
$encabezados .= "MIME-Version: 1.0\r\n";
$encabezados .= "Content-Type: text/plain; charset=UTF-8\r\n";
$encabezados .= "Content-Transfer-Encoding: 8bit\r\n";
$encabezados .= "X-Mailer: mmsint.cl\r\n";

// "-f" indica el remitente real al servidor de correo (ayuda a no caer en spam)
$enviado = mail(CORREO_DESTINO, $asuntoCodificado, $cuerpo, $encabezados, '-f' . CORREO_REMITENTE);

if (!$enviado) {
    responder(false, 'No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos por WhatsApp.', 500);
}

// Guardar el envío para el límite por hora
$envios[] = $ahora;
@file_put_contents($registro, json_encode($envios));

responder(true, '¡Gracias! Recibimos tu mensaje y te responderemos pronto.');
