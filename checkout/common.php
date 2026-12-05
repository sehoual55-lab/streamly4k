<?php
/* Streamly4K (streamly4k.com) – checkout API helpers. Generated 2026-10-31. */
date_default_timezone_set('Africa/Casablanca');
const OWNER_EMAIL = 'xyz905391@gmail.com';
const FROM_EMAIL  = 'noreply@streamly4k.com';
const SITE        = 'streamly4k.com';
const BRAND       = 'Streamly4K';
const PAY_LINK    = 'https://checkout.revolut.com/pay/932b56d4-2c9f-4090-84d2-268956c6c445';
const MAXC        = 5;
const LANGS       = ["en"];
const DLANG       = 'en';

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ['https://streamly4k.com', 'https://www.streamly4k.com'], true)) {
  header('Access-Control-Allow-Origin: ' . $origin);
  header('Vary: Origin');
  header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
  header('Access-Control-Allow-Headers: Content-Type');
}
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }

function out($ok, $extra = []) { echo json_encode(array_merge(['ok' => $ok], $extra)); exit; }
function fail($msg, $code = 400) { http_response_code($code); out(false, ['error' => $msg]); }
function h($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function money($v) { return '$' . number_format($v, 2, '.', ''); }
const CUR = 'USD';
function to_eur($v) { return round((float)$v, 2); } /* 2026-11-14: amount to pay = same number as the plan price, in euro (no conversion) */
function to_eur_fx($v) {
  if (CUR === 'EUR') return round($v, 2);
  $fb = ['GBP' => 1.19, 'USD' => 0.93, 'BRL' => 0.17];
  $f = tmpf('fx_' . CUR); $r = 0;
  if (is_file($f) && time() - filemtime($f) < 43200) $r = (float)@file_get_contents($f);
  if ($r <= 0) {
    $ctx = stream_context_create(['http' => ['timeout' => 4], 'https' => ['timeout' => 4]]);
    $j = @file_get_contents('https://api.frankfurter.app/latest?from=' . CUR . '&to=EUR', false, $ctx);
    $d = $j ? json_decode($j, true) : null;
    $r = (float)($d['rates']['EUR'] ?? 0);
    if ($r > 0) @file_put_contents($f, (string)$r); else $r = $fb[CUR] ?? 1;
  }
  return ceil(round($v * $r * 100, 4)) / 100;
}
function eur_txt($v, $lang) {
  return $lang === 'en' ? '€' . number_format($v, 2, '.', ',') : number_format($v, 2, ',', ' ') . ' €';
}
function plans() {
  return [
    'Monthly' => [19.99, '1 month', 'Monthly'],
    'Basic' => [39.99, '3 months', 'Basic'],
    'Standard' => [69.99, '6 months', 'Standard'],
    'Exclusive' => [99.99, '12 months', 'Premium'],
  ];
}
function conn_txt($lang, $n) {
  $w = json_decode('{"en": ["connection", "connections"]}', true)[$lang] ?? ['connection', 'connections'];
  return $n . ' ' . ($n > 1 ? $w[1] : $w[0]);
}
function lang_name($l) { return json_decode('{"en": "English"}', true)[$l] ?? $l; }
function in_json() {
  $raw = (string)file_get_contents('php://input');
  if (strlen($raw) > 4000) fail('size');
  $in = json_decode($raw, true);
  if (!is_array($in)) fail('json');
  require_once '/home/frenrtnf/checkout-data/spam-guard.php'; spam_guard($in);
  return $in;
}
function tmpf($k) { return sys_get_temp_dir() . '/s4_' . $k; }
function rate($key, $max, $window) {
  $f = tmpf($key . '_' . md5($_SERVER['REMOTE_ADDR'] ?? 'x'));
  $now = time(); $hits = [];
  if (is_file($f)) { $hits = array_filter(explode(',', (string)@file_get_contents($f)), function ($t) use ($now, $window) { return $t !== '' && $now - (int)$t < $window; }); }
  if (count($hits) >= $max) return false;
  $hits[] = $now; @file_put_contents($f, implode(',', $hits));
  return true;
}
function send_mail($subject, $text, $html, $replyTo) {
  $boundary = 'b' . md5(uniqid('', true));
  $headers  = 'From: =?UTF-8?B?' . base64_encode(BRAND) . '?= <' . FROM_EMAIL . ">\r\n"
            . ($replyTo ? 'Reply-To: ' . $replyTo . "\r\n" : '')
            . "MIME-Version: 1.0\r\n"
            . 'Content-Type: multipart/alternative; boundary="' . $boundary . '"' . "\r\n";
  $body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text))
        . "--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html))
        . "--$boundary--";
  return @mail(OWNER_EMAIL, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . FROM_EMAIL);
}
function read_order($in) {
  $lang = in_array($in['lang'] ?? '', LANGS, true) ? $in['lang'] : DLANG;
  $plans = plans();
  $key = (string)($in['pack'] ?? '');
  if (!isset($plans[$key])) $key = isset($plans['Gold']) ? 'Gold' : 'Basic';
  $conn = max(1, min(MAXC, (int)($in['conn'] ?? 1)));
  [$base, $dur, $name] = $plans[$key];
  /* 2026-12-05: +50% per extra device, rounded to .99 (same as the pricing cards) */
  $total = $conn <= 1 ? $base : round(round($base * (1 + ($conn - 1) * 0.5)) - 0.01, 2);
  return [$lang, $key, $name, $dur, $conn, $total];
}

/* 2026-11-26: WhatsApp messages show the euro amount only, and say the payment link is in euro */
if (!function_exists('eur_note')) {
  function eur_note($lang) {
    $n = ['en' => '(The payment link is in euro €)', 'fr' => '(Le lien de paiement est en euros €)',
          'de' => '(Der Zahlungslink ist in Euro €)', 'es' => '(El enlace de pago está en euros €)',
          'it' => '(Il link di pagamento è in euro €)', 'pt' => '(O link de pagamento é em euros €)',
          'nl' => '(De betaallink is in euro €)', 'tr' => '(Ödeme bağlantısı euro (€) cinsindendir)',
          'ar' => '(رابط الدفع باليورو €)', 'pl' => '(Link do płatności jest w euro €)'];
    return $n[$lang] ?? $n['en'];
  }
}
