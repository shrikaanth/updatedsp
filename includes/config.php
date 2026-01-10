<?php
/**
 * Database Configuration
 * Dr. Santosh Patidar Website
 * 
 * Update these values with your actual database credentials
 */

// Database Configuration
define('DB_HOST', 'localhost');                        // Database host
define('DB_NAME', 'u475321761_santoshpatidar');        // Database name
define('DB_USER', 'u475321761_santoshpatidar');        // Database username
define('DB_PASS', 'DRsantoshpatidar@2026');            // Database password
define('DB_CHARSET', 'utf8mb4');

// Email Configuration
define('ADMIN_EMAIL', 'shrikaanthshyam@gmail.com'); // Email to receive form submissions
define('SITE_NAME', 'Dr. Santosh Patidar');
define('SITE_EMAIL', 'noreply@santoshpatidar.com'); // From email address

// SMTP Configuration (Update with your hosting provider's SMTP settings)
define('SMTP_HOST', 'smtp.hostinger.com');           // SMTP server host
define('SMTP_PORT', 587);                            // SMTP port (587 for TLS, 465 for SSL)
define('SMTP_USER', 'contact@santoshpatidar.com');   // SMTP username (your email)
define('SMTP_PASS', '');                             // SMTP password - UPDATE THIS
define('SMTP_SECURE', 'tls');                        // Security: 'tls' or 'ssl'
define('SMTP_FROM_EMAIL', 'contact@santoshpatidar.com'); // From email
define('SMTP_FROM_NAME', 'Dr. Santosh Patidar');     // From name

// Error Reporting (set to 0 in production)
error_reporting(E_ALL);
ini_set('display_errors', 0); // Set to 0 in production

// Timezone
date_default_timezone_set('Asia/Kolkata');

/**
 * Database Connection Class
 */
class Database
{
    private static $instance = null;
    private $pdo;

    private function __construct()
    {
        try {
            $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ];
            $this->pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            error_log("Database Connection Error: " . $e->getMessage());
            throw new Exception("Database connection failed. Please try again later.");
        }
    }

    public static function getInstance()
    {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function getConnection()
    {
        return $this->pdo;
    }

    // Prevent cloning
    private function __clone()
    {
    }

    // Prevent unserialization
    public function __wakeup()
    {
        throw new Exception("Cannot unserialize singleton");
    }
}

/**
 * Get database connection
 * @return PDO
 */
function getDBConnection()
{
    return Database::getInstance()->getConnection();
}
?>