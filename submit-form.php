<?php
/**
 * Contact Form Handler
 * Dr. Santosh Patidar Website
 * 
 * Handles form submission, stores in database, and sends email notification
 */

// Include configuration
require_once __DIR__ . '/includes/config.php';
require_once __DIR__ . '/includes/smtp-mailer.php';

// Set headers for AJAX response
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Response array
$response = [
    'success' => false,
    'message' => ''
];

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Invalid request method.';
    echo json_encode($response);
    exit;
}

// Get and sanitize form data
$name = isset($_POST['name']) ? trim(htmlspecialchars($_POST['name'], ENT_QUOTES, 'UTF-8')) : '';
$email = isset($_POST['email']) ? trim(filter_var($_POST['email'], FILTER_SANITIZE_EMAIL)) : '';
$phone = isset($_POST['phone']) ? trim(htmlspecialchars($_POST['phone'], ENT_QUOTES, 'UTF-8')) : '';
$subject = isset($_POST['subject']) ? trim(htmlspecialchars($_POST['subject'], ENT_QUOTES, 'UTF-8')) : '';
$message = isset($_POST['message']) ? trim(htmlspecialchars($_POST['message'], ENT_QUOTES, 'UTF-8')) : '';
$ip_address = $_SERVER['REMOTE_ADDR'] ?? '';

// Validation
$errors = [];

if (empty($name)) {
    $errors[] = 'Name is required.';
}

if (empty($phone)) {
    $errors[] = 'Phone number is required.';
}

// Optional Email Validation (only if provided)
if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address.';
}

// Check for spam (simple honeypot - add a hidden field named 'website' in form)
if (!empty($_POST['website'])) {
    $response['message'] = 'Thank you for your message.'; // Fake success for bots
    $response['success'] = true;
    echo json_encode($response);
    exit;
}

// Return errors if validation failed
if (!empty($errors)) {
    $response['message'] = implode(' ', $errors);
    echo json_encode($response);
    exit;
}

try {
    // Get database connection
    $pdo = getDBConnection();

    // Insert into database
    $sql = "INSERT INTO contacts (name, email, phone, subject, message, ip_address) 
            VALUES (:name, :email, :phone, :subject, :message, :ip_address)";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $name,
        ':email' => !empty($email) ? $email : '', // Empty string for optional not-null
        ':phone' => $phone,
        ':subject' => !empty($subject) ? $subject : 'Web Form Inquiry',
        ':message' => !empty($message) ? $message : '', // Empty string for optional not-null
        ':ip_address' => $ip_address
    ]);

    $insertId = $pdo->lastInsertId();

    // Send email notification
    $emailSent = sendEmailNotification($name, $email, $phone, $subject, $message, $insertId);

    if ($emailSent) {
        $response['success'] = true;
        $response['message'] = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
    } else {
        // Data saved but email failed
        $response['success'] = true;
        $response['message'] = 'Thank you! Your message has been received. We will contact you soon.';
        error_log("Email sending failed for contact ID: " . $insertId);
    }

} catch (PDOException $e) {
    error_log("Database Error: " . $e->getMessage());
    $response['message'] = 'An error occurred while saving your message. Please try again.';
} catch (Exception $e) {
    error_log("Error: " . $e->getMessage());
    $response['message'] = 'An error occurred. Please try again later.';
}

echo json_encode($response);
exit;

/**
 * Send email notification to admin
 */
function sendEmailNotification($name, $email, $phone, $subject, $message, $contactId)
{
    $to = ADMIN_EMAIL;

    // Subject line
    $emailSubject = "New Contact Form Submission - " . SITE_NAME;
    if (!empty($subject) && $subject !== 'Select a topic...') {
        $emailSubject .= " [{$subject}]";
    }

    // Build HTML email body
    $body = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #D4AF37, #B4941F); padding: 20px; text-align: center; }
            .header h1 { color: #fff; margin: 0; font-size: 24px; }
            .content { background: #f9f9f9; padding: 30px; border: 1px solid #eee; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #666; font-size: 12px; text-transform: uppercase; }
            .value { font-size: 16px; margin-top: 5px; padding: 10px; background: #fff; border-left: 3px solid #D4AF37; }
            .footer { text-align: center; padding: 20px; color: #888; font-size: 12px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>📩 New Contact Form Submission</h1>
            </div>
            <div class='content'>
                <div class='field'>
                    <div class='label'>Contact ID</div>
                    <div class='value'>#{$contactId}</div>
                </div>
                <div class='field'>
                    <div class='label'>Name</div>
                    <div class='value'>{$name}</div>
                </div>
                <div class='field'>
                    <div class='label'>Email</div>
                    <div class='value'><a href='mailto:{$email}'>{$email}</a></div>
                </div>
                <div class='field'>
                    <div class='label'>Phone</div>
                    <div class='value'>" . (!empty($phone) ? $phone : 'Not provided') . "</div>
                </div>
                <div class='field'>
                    <div class='label'>Subject</div>
                    <div class='value'>" . (!empty($subject) && $subject !== 'Select a topic...' ? ucfirst($subject) : 'General Inquiry') . "</div>
                </div>
                <div class='field'>
                    <div class='label'>Message</div>
                    <div class='value'>" . nl2br($message) . "</div>
                </div>
            </div>
            <div class='footer'>
                <p>This email was sent from the contact form on " . SITE_NAME . "</p>
                <p>IP Address: {$_SERVER['REMOTE_ADDR']} | Date: " . date('F j, Y \a\t g:i A') . "</p>
            </div>
        </div>
    </body>
    </html>
    ";

    // Email headers
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        'From: ' . SITE_NAME . ' <' . SITE_EMAIL . '>',
        'Reply-To: ' . $name . ' <' . $email . '>',
        'X-Mailer: PHP/' . phpversion()
    ];

    // Try SMTP first, fallback to mail()
    if (defined('SMTP_HOST') && defined('SMTP_USER') && !empty(SMTP_PASS)) {
        return sendSMTPEmail($to, $emailSubject, $body, $email, $name);
    }

    // Fallback to PHP mail()
    return mail($to, $emailSubject, $body, implode("\r\n", $headers));
}
?>