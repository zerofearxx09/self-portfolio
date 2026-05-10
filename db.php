<?php
/* ================================
   db.php — Contact Form Handler
   Aradhya's Portfolio
================================ */

require_once 'config.php';

// ── HEADERS ──────────────────────────────────────
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: ' . ALLOWED_ORIGIN);
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  send_response(false, 'Method not allowed.', 405);
}

// ── RATE LIMITING (session-based) ────────────────
session_start();
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$now = time();

if (!isset($_SESSION['rate_limit'])) {
  $_SESSION['rate_limit'] = ['count' => 0, 'window_start' => $now];
}
$rl = &$_SESSION['rate_limit'];
if ($now - $rl['window_start'] > RATE_LIMIT_WINDOW) {
  $rl = ['count' => 0, 'window_start' => $now];
}
if ($rl['count'] >= MAX_MESSAGES_PER_HOUR) {
  send_response(false, 'Too many messages. Please try again later.', 429);
}
$rl['count']++;

// ── INPUT SANITIZATION ───────────────────────────
$name    = sanitize_input($_POST['name'] ?? '');
$email   = sanitize_input($_POST['email'] ?? '');
$message = sanitize_input($_POST['message'] ?? '');

// ── SERVER-SIDE VALIDATION ───────────────────────
$errors = [];

if (empty($name) || mb_strlen($name) < 2 || mb_strlen($name) > 100) {
  $errors[] = 'Name must be between 2 and 100 characters.';
}
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 255) {
  $errors[] = 'Please provide a valid email address.';
}
if (empty($message) || mb_strlen($message) < 10 || mb_strlen($message) > 5000) {
  $errors[] = 'Message must be between 10 and 5000 characters.';
}

if (!empty($errors)) {
  send_response(false, implode(' ', $errors), 422);
}

// ── DATABASE CONNECTION ───────────────────────────
try {
  $dsn = sprintf('mysql:host=%s;dbname=%s;charset=%s', DB_HOST, DB_NAME, DB_CHARSET);
  $options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
  ];
  $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
} catch (PDOException $e) {
  error_log('Portfolio DB connection failed: ' . $e->getMessage());
  send_response(false, 'Database connection error. Please contact me directly via email.', 500);
}

// ── CREATE TABLE IF NOT EXISTS ────────────────────
try {
  $pdo->exec("
    CREATE TABLE IF NOT EXISTS contact_messages (
      id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      name       VARCHAR(100)   NOT NULL,
      email      VARCHAR(255)   NOT NULL,
      message    TEXT           NOT NULL,
      ip_address VARCHAR(45)    NOT NULL DEFAULT '',
      created_at TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_email (email),
      INDEX idx_created (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  ");
} catch (PDOException $e) {
  error_log('Portfolio table creation failed: ' . $e->getMessage());
  send_response(false, 'Server error. Please try again later.', 500);
}

// ── INSERT MESSAGE ─────────────────────────────────
try {
  $stmt = $pdo->prepare("
    INSERT INTO contact_messages (name, email, message, ip_address)
    VALUES (:name, :email, :message, :ip)
  ");
  $stmt->execute([
    ':name'    => $name,
    ':email'   => $email,
    ':message' => $message,
    ':ip'      => $ip,
  ]);

  send_response(true, "Thanks, {$name}! Your message has been received. I'll get back to you within 24 hours.", 200);

} catch (PDOException $e) {
  error_log('Portfolio insert failed: ' . $e->getMessage());
  send_response(false, 'Failed to save your message. Please try again or email me directly.', 500);
}

// ── HELPERS ───────────────────────────────────────
function sanitize_input(string $input): string {
  $input = trim($input);
  $input = stripslashes($input);
  $input = htmlspecialchars($input, ENT_QUOTES | ENT_HTML5, 'UTF-8');
  return $input;
}

function send_response(bool $success, string $message, int $status = 200): never {
  http_response_code($status);
  echo json_encode([
    'success' => $success,
    'message' => $message,
  ], JSON_UNESCAPED_UNICODE);
  exit;
}
