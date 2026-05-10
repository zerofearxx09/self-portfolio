<?php
/* ================================
   config.php — Database Settings
================================ */

define('DB_HOST', 'localhost');
define('DB_USER', 'root');       
define('DB_PASS', '');           
define('DB_NAME', 'portfolio');
define('DB_CHARSET', 'utf8mb4');

/* --------------------------------
   Rate limiting (simple)
-------------------------------- */
define('MAX_MESSAGES_PER_HOUR', 5); // per IP
define('RATE_LIMIT_WINDOW', 3600);  // 1 hour in seconds

/* --------------------------------
   Allowed origins (CORS)
-------------------------------- */
define('ALLOWED_ORIGIN', '*'); 
