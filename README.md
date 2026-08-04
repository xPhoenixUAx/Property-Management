# Alder & Stone Property Management

A dependency-free property management website built with semantic HTML, plain CSS, vanilla JavaScript and a PHP contact-form handler.

## Local preview

Start PHP's built-in server from the project directory:

```powershell
$env:CONTACT_MAIL_TRANSPORT = 'log'
php -S 127.0.0.1:8080
```

Open `http://127.0.0.1:8080/index.html`.

The `log` transport writes local test submissions to the system temporary directory instead of sending email. Remove that environment variable in production to use PHP `mail()`.

## Configuration

- Edit `assets/js/site-config.js` for the company name, public email, address, navigation, page copy, links, prices, form labels and repeated content.
- Edit `config/mail.php` for the recipient address, sender address, email subject and server-side form messages.

Keep the public corporate email in both files identical. Replace the placeholder addresses before launch.

## Production requirements

- PHP 8.0 or newer.
- A configured PHP mail transport. The hosting provider must allow `mail()`, or the handler can be adapted to the provider's authenticated SMTP service.
- The website root should point to this directory.

No Node.js build, React runtime, package manager or JavaScript framework is required.
