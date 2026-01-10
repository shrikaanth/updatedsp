<?php
/**
 * Simple SMTP Mailer Class
 * For sending emails via SMTP without external dependencies
 */

class SMTPMailer
{
    private $smtp_host;
    private $smtp_port;
    private $smtp_user;
    private $smtp_pass;
    private $smtp_secure;
    private $socket;
    private $logs = [];

    public function __construct($host, $port, $user, $pass, $secure = 'tls')
    {
        $this->smtp_host = $host;
        $this->smtp_port = $port;
        $this->smtp_user = $user;
        $this->smtp_pass = $pass;
        $this->smtp_secure = $secure;
    }

    private function log($message)
    {
        $this->logs[] = date('Y-m-d H:i:s') . ' - ' . $message;
    }

    public function getLogs()
    {
        return $this->logs;
    }

    private function connect()
    {
        $host = ($this->smtp_secure === 'ssl') ? 'ssl://' . $this->smtp_host : $this->smtp_host;

        $this->socket = @fsockopen($host, $this->smtp_port, $errno, $errstr, 30);

        if (!$this->socket) {
            $this->log("Connection failed: $errstr ($errno)");
            return false;
        }

        $response = $this->getResponse();
        $this->log("Connected: $response");

        return strpos($response, '220') === 0;
    }

    private function getResponse()
    {
        $response = '';
        while ($line = fgets($this->socket, 515)) {
            $response .= $line;
            if (substr($line, 3, 1) == ' ')
                break;
        }
        return trim($response);
    }

    private function sendCommand($command, $expectedCode = null)
    {
        fwrite($this->socket, $command . "\r\n");
        $this->log("Sent: $command");

        $response = $this->getResponse();
        $this->log("Response: $response");

        if ($expectedCode !== null) {
            return strpos($response, (string) $expectedCode) === 0;
        }

        return $response;
    }

    private function authenticate()
    {
        // EHLO
        if (!$this->sendCommand("EHLO " . gethostname(), 250)) {
            return false;
        }

        // STARTTLS if using TLS
        if ($this->smtp_secure === 'tls') {
            if (!$this->sendCommand("STARTTLS", 220)) {
                return false;
            }

            // Enable crypto
            if (!stream_socket_enable_crypto($this->socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                $this->log("Failed to enable TLS");
                return false;
            }

            // EHLO again after STARTTLS
            if (!$this->sendCommand("EHLO " . gethostname(), 250)) {
                return false;
            }
        }

        // AUTH LOGIN
        if (!$this->sendCommand("AUTH LOGIN", 334)) {
            return false;
        }

        if (!$this->sendCommand(base64_encode($this->smtp_user), 334)) {
            return false;
        }

        if (!$this->sendCommand(base64_encode($this->smtp_pass), 235)) {
            return false;
        }

        $this->log("Authentication successful");
        return true;
    }

    public function send($from, $fromName, $to, $subject, $htmlBody, $replyTo = null)
    {
        if (!$this->connect()) {
            return false;
        }

        if (!$this->authenticate()) {
            return false;
        }

        // MAIL FROM
        if (!$this->sendCommand("MAIL FROM: <$from>", 250)) {
            return false;
        }

        // RCPT TO
        if (!$this->sendCommand("RCPT TO: <$to>", 250)) {
            return false;
        }

        // DATA
        if (!$this->sendCommand("DATA", 354)) {
            return false;
        }

        // Build headers
        $boundary = md5(time());
        $headers = "From: $fromName <$from>\r\n";
        $headers .= "To: $to\r\n";
        if ($replyTo) {
            $headers .= "Reply-To: $replyTo\r\n";
        }
        $headers .= "Subject: $subject\r\n";
        $headers .= "MIME-Version: 1.0\r\n";
        $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
        $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
        $headers .= "\r\n";

        // Send message
        $message = $headers . $htmlBody . "\r\n.";

        if (!$this->sendCommand($message, 250)) {
            return false;
        }

        // QUIT
        $this->sendCommand("QUIT");
        fclose($this->socket);

        $this->log("Email sent successfully");
        return true;
    }
}

/**
 * Send email using SMTP
 */
function sendSMTPEmail($to, $subject, $htmlBody, $replyToEmail = null, $replyToName = null)
{
    // SMTP Configuration - Update these with your actual SMTP settings
    $smtp_host = defined('SMTP_HOST') ? SMTP_HOST : 'smtp.hostinger.com';
    $smtp_port = defined('SMTP_PORT') ? SMTP_PORT : 587;
    $smtp_user = defined('SMTP_USER') ? SMTP_USER : '';
    $smtp_pass = defined('SMTP_PASS') ? SMTP_PASS : '';
    $smtp_secure = defined('SMTP_SECURE') ? SMTP_SECURE : 'tls';
    $from_email = defined('SMTP_FROM_EMAIL') ? SMTP_FROM_EMAIL : $smtp_user;
    $from_name = defined('SMTP_FROM_NAME') ? SMTP_FROM_NAME : SITE_NAME;

    // Create mailer instance
    $mailer = new SMTPMailer($smtp_host, $smtp_port, $smtp_user, $smtp_pass, $smtp_secure);

    // Build reply-to
    $replyTo = $replyToEmail ? "$replyToName <$replyToEmail>" : null;

    // Send email
    $result = $mailer->send($from_email, $from_name, $to, $subject, $htmlBody, $replyTo);

    // Log any errors
    if (!$result) {
        error_log("SMTP Error: " . implode("\n", $mailer->getLogs()));
    }

    return $result;
}
?>