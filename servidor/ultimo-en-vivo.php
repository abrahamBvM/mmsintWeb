<?php
// =========================================================
// ÚLTIMA TRANSMISIÓN EN VIVO DE YOUTUBE (versión para el hosting)
// Hace lo mismo que scripts/ultimo-en-vivo.mjs, pero en el servidor de V2:
// consulta la API de YouTube y reescribe public_html/ultimo-en-vivo.json,
// que la página lee para mostrar la tarjeta "Última transmisión".
//
// Lo ejecuta solo un "Trabajo de Cron" de cPanel cada 15 minutos.
// Este archivo va FUERA de public_html (nadie puede abrirlo desde internet).
// La clave de YouTube va en config.php, en la misma carpeta (nunca en GitHub).
// Si algo falla, NO toca el archivo anterior: la página sigue mostrando el último bueno.
// =========================================================

// Solo se puede ejecutar desde el cron, nunca desde el navegador
if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit;
}

const CANAL = 'UCnYhJpusSnW8AAgcB2qIwPg'; // el mismo de src/data/youtube.js
const API = 'https://www.googleapis.com/youtube/v3';

$config = require __DIR__ . '/config.php';
$clave = trim($config['youtube_api_key'] ?? '');
// Por defecto: /home/USUARIO/public_html/ultimo-en-vivo.json
$salida = $config['archivo_salida'] ?? dirname(__DIR__) . '/public_html/ultimo-en-vivo.json';

// Hace una consulta a la API y devuelve el JSON como arreglo (o lanza un error claro)
function pedir(string $recurso, array $parametros, string $clave): array
{
    $url = API . '/' . $recurso . '?' . http_build_query($parametros + ['key' => $clave]);
    $curl = curl_init($url);
    curl_setopt_array($curl, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_CONNECTTIMEOUT => 10,
    ]);
    $texto = curl_exec($curl);
    $codigo = curl_getinfo($curl, CURLINFO_HTTP_CODE);
    $errorRed = curl_error($curl);
    curl_close($curl);

    if ($texto === false) {
        throw new RuntimeException('Sin conexión con YouTube: ' . $errorRed);
    }
    $datos = json_decode($texto, true);
    if ($codigo !== 200 || !is_array($datos)) {
        throw new RuntimeException($datos['error']['message'] ?? "HTTP $codigo");
    }
    return $datos;
}

try {
    if ($clave === '') {
        throw new RuntimeException('Falta youtube_api_key en config.php');
    }

    // 1º intento: la lista automática de transmisiones del canal (UULV...). Cuesta 1 unidad.
    try {
        $lista = pedir('playlistItems', [
            'part' => 'contentDetails',
            'playlistId' => 'UULV' . substr(CANAL, 2),
            'maxResults' => 5,
        ], $clave);
        $ids = array_map(fn ($item) => $item['contentDetails']['videoId'], $lista['items'] ?? []);
    } catch (RuntimeException $error) {
        // 2º intento (respaldo): búsqueda de transmisiones terminadas. Cuesta más cuota.
        $busqueda = pedir('search', [
            'part' => 'id',
            'channelId' => CANAL,
            'eventType' => 'completed',
            'type' => 'video',
            'order' => 'date',
            'maxResults' => 5,
        ], $clave);
        $ids = array_map(fn ($item) => $item['id']['videoId'], $busqueda['items'] ?? []);
    }
    if (!$ids) {
        throw new RuntimeException('El canal no tiene transmisiones');
    }

    // Detalles de esos videos (título, miniaturas, fecha real de la transmisión)
    $detalles = pedir('videos', ['part' => 'snippet,liveStreamingDetails', 'id' => implode(',', $ids)], $clave);
    $porId = [];
    foreach ($detalles['items'] ?? [] as $v) {
        $porId[$v['id']] = $v;
    }

    // El más reciente que no sea una transmisión programada a futuro
    $video = null;
    foreach ($ids as $id) {
        if (isset($porId[$id]) && $porId[$id]['snippet']['liveBroadcastContent'] !== 'upcoming') {
            $video = $porId[$id];
            break;
        }
    }
    if (!$video) {
        throw new RuntimeException('Solo hay transmisiones programadas');
    }

    $m = $video['snippet']['thumbnails'];
    $miniatura = ($m['maxres'] ?? $m['standard'] ?? $m['high'] ?? $m['medium'] ?? $m['default'])['url'];

    $resultado = [
        'channelId' => CANAL,
        'id' => $video['id'],
        'titulo' => $video['snippet']['title'],
        'fecha' => $video['liveStreamingDetails']['actualStartTime'] ?? $video['snippet']['publishedAt'],
        'enVivo' => $video['snippet']['liveBroadcastContent'] === 'live',
        'miniatura' => $miniatura,
        'url' => 'https://www.youtube.com/watch?v=' . $video['id'],
        'actualizado' => gmdate('Y-m-d\TH:i:s\Z'),
    ];

    // Se escribe primero en un archivo temporal y luego se reemplaza de una vez,
    // así la página nunca lee un archivo a medio escribir
    $json = json_encode($resultado, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
    $temporal = $salida . '.tmp';
    if (file_put_contents($temporal, $json) === false || !rename($temporal, $salida)) {
        throw new RuntimeException("No se pudo escribir $salida");
    }
    echo '[youtube] Último en vivo: ' . $resultado['titulo'] . PHP_EOL;
} catch (Throwable $error) {
    // El archivo anterior queda intacto
    fwrite(STDERR, '[youtube] No se pudo actualizar: ' . $error->getMessage() . PHP_EOL);
    exit(1);
}
