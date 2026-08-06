<?php

declare(strict_types=1);

header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');

$expectsJson = str_contains(strtolower($_SERVER['HTTP_ACCEPT'] ?? ''), 'application/json');

/**
 * Return a JSON response for JavaScript submissions and a small HTML response
 * for the native form fallback.
 */
function respond(bool $success, string $message, int $status, bool $expectsJson): never
{
    http_response_code($status);

    if ($expectsJson) {
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(
            ['success' => $success, 'message' => $message],
            JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE
        );
        exit;
    }

    header('Content-Type: text/html; charset=UTF-8');
    $safeMessage = htmlspecialchars($message, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $title = $success ? 'Thank you' : 'Unable to send request';
    $safeTitle = htmlspecialchars($title, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    echo '<!doctype html><html lang="en"><meta charset="utf-8">';
    echo '<meta name="viewport" content="width=device-width,initial-scale=1">';
    echo '<title>' . $safeTitle . '</title>';
    echo '<body style="margin:0;background:#f3f0e9;color:#181917;font-family:Arial,sans-serif">';
    echo '<main style="max-width:680px;margin:12vh auto;padding:40px">';
    echo '<h1 style="font-family:Georgia,serif;font-size:52px;font-weight:400">' . $safeTitle . '</h1>';
    echo '<p style="font-size:17px;line-height:1.7">' . $safeMessage . '</p>';
    echo '<a href="contact.html" style="color:#181917">Return to the contact page</a>';
    echo '</main></body></html>';
    exit;
}

/**
 * Read one quoted scalar from the browser config without executing JavaScript.
 * Mail delivery has no second config: these values remain authoritative in
 * config/site-config.js.
 */
function siteConfigString(string $source, string $key): ?string
{
    $pattern = '/(?<![A-Za-z0-9_$])"?' . preg_quote($key, '/') . '"?\s*:\s*("(?:\\\\.|[^"\\\\])*")/u';
    if (preg_match($pattern, $source, $matches) !== 1) {
        return null;
    }

    $decoded = json_decode($matches[1], true);
    return is_string($decoded) ? $decoded : null;
}

$siteConfigPath = __DIR__ . '/config/site-config.js';
$siteConfigSource = file_get_contents($siteConfigPath);
if ($siteConfigSource === false) {
    respond(false, 'The website configuration is unavailable.', 500, $expectsJson);
}

$config = [
    'site_name' => siteConfigString($siteConfigSource, 'siteName'),
    'recipient_email' => siteConfigString($siteConfigSource, 'corporateEmail'),
    'from_email' => siteConfigString($siteConfigSource, 'senderEmail'),
    'from_name' => siteConfigString($siteConfigSource, 'senderName'),
    'subject' => siteConfigString($siteConfigSource, 'emailSubject'),
    'success_message' => siteConfigString($siteConfigSource, 'successMessage'),
    'error_message' => siteConfigString($siteConfigSource, 'errorMessage'),
];

$missingConfig = array_filter(
    $config,
    static fn(mixed $value): bool => !is_string($value) || trim($value) === ''
);

if (
    $missingConfig !== []
    || filter_var($config['recipient_email'], FILTER_VALIDATE_EMAIL) === false
    || filter_var($config['from_email'], FILTER_VALIDATE_EMAIL) === false
) {
    respond(false, 'The website email configuration is invalid.', 500, $expectsJson);
}

function field(string $name): string
{
    $value = $_POST[$name] ?? '';
    return is_string($value) ? trim($value) : '';
}

function limitText(string $value, int $maxLength): string
{
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $maxLength);
    }

    return substr($value, 0, $maxLength);
}

function cleanLine(string $value, int $maxLength): string
{
    $value = preg_replace('/[\r\n]+/u', ' ', $value) ?? '';
    return limitText(trim($value), $maxLength);
}

function cleanMessage(string $value, int $maxLength): string
{
    $value = str_replace("\0", '', $value);
    return limitText(trim($value), $maxLength);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(false, 'Method not allowed.', 405, $expectsJson);
}

$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 65536) {
    respond(false, 'The request is too large.', 413, $expectsJson);
}

// Quietly accept bot submissions without sending mail.
if (field('website') !== '') {
    respond(true, $config['success_message'], 200, $expectsJson);
}

$name = cleanLine(field('name'), 100);
$email = cleanLine(field('email'), 160);
$inquiryType = cleanLine(field('inquiry_type'), 120);
$propertyType = cleanLine(field('property_type'), 120);
$propertyAddress = cleanLine(field('property_address'), 220);
$units = cleanLine(field('number_of_units'), 12);
$message = cleanMessage(field('message'), 5000);
$consent = field('consent');

$invalid = $name === ''
    || $inquiryType === ''
    || $message === ''
    || $consent !== 'Yes'
    || filter_var($email, FILTER_VALIDATE_EMAIL) === false;

if ($invalid) {
    respond(false, 'Please complete all required fields with valid information.', 422, $expectsJson);
}

if ($units !== '' && (!ctype_digit($units) || (int) $units < 1 || (int) $units > 100000)) {
    respond(false, 'Please enter a valid number of units.', 422, $expectsJson);
}

$lines = [
    'New website request — ' . $config['site_name'],
    '===================',
    '',
    'Name: ' . $name,
    'Email: ' . $email,
    'Inquiry type: ' . $inquiryType,
    'Property type: ' . ($propertyType !== '' ? $propertyType : 'Not provided'),
    'Property address: ' . ($propertyAddress !== '' ? $propertyAddress : 'Not provided'),
    'Number of units: ' . ($units !== '' ? $units : 'Not provided'),
    'Consent: Yes',
    '',
    'Message:',
    $message,
];

$mailBody = implode(PHP_EOL, $lines);
$encodedSubject = '=?UTF-8?B?' . base64_encode($config['subject']) . '?=';
$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: ' . $config['from_name'] . ' <' . $config['from_email'] . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'X-Mailer: PHP/' . PHP_VERSION,
];

// Local QA can use CONTACT_MAIL_TRANSPORT=log. Production uses PHP mail().
$transport = strtolower((string) (getenv('CONTACT_MAIL_TRANSPORT') ?: 'mail'));
if ($transport === 'log') {
    $logEntry = sprintf(
        "[%s] To: %s%sFrom: %s <%s>%sSubject: %s%s%s%s%s",
        gmdate('c'),
        $config['recipient_email'],
        PHP_EOL,
        $config['from_name'],
        $config['from_email'],
        PHP_EOL,
        $config['subject'],
        PHP_EOL,
        $mailBody,
        PHP_EOL,
        str_repeat('-', 72) . PHP_EOL
    );
    $sent = file_put_contents(
        sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'alder-stone-contact.log',
        $logEntry,
        FILE_APPEND | LOCK_EX
    ) !== false;
} else {
    $sent = mail(
        $config['recipient_email'],
        $encodedSubject,
        $mailBody,
        implode("\r\n", $headers)
    );
}

if (!$sent) {
    error_log($config['site_name'] . ' contact form: mail transport failed.');
    respond(false, $config['error_message'], 500, $expectsJson);
}

respond(true, $config['success_message'], 200, $expectsJson);
