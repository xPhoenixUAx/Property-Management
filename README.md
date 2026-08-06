# Alder & Stone Property Management

A build-step-free property management website built with semantic HTML, plain CSS, vanilla JavaScript and a PHP contact-form handler. Interface icons use a pinned Lucide browser script loaded from `unpkg.com`; no package manager or framework runtime is required.

## Local preview

Start PHP's built-in server from the project directory:

```powershell
$env:CONTACT_MAIL_TRANSPORT = 'log'
php -S 127.0.0.1:8080
```

Open `http://127.0.0.1:8080/index.html`.

The `log` transport writes local test submissions to the system temporary directory instead of sending email. Remove that environment variable in production to use PHP `mail()`.

## Configuration

- `config/site-config.js` is the only project configuration file. Edit it only for page titles, company and brand names, logo path, corporate recipient email, sender email/name, email subject, address, navigation, form settings, footer, cookie settings and the required `Advertise & Collaborate` block.
- Unique Hero, About, Trust, Pricing, FAQ, Testimonial, Contact, Service and Legal page content stays inside the corresponding HTML file in its page-local `application/json` block; it is intentionally not part of the global config.
- `send-mail.php` is only the form handler. It reads its authoritative mail settings directly from `config/site-config.js`, validates form submissions and delivers them to `corporateEmail`.

Replace the placeholder addresses before launch. The configured `senderEmail` should belong to the production website domain.

The current `Owner Portal` footer link routes to the contact form. Replace it with the real portal URL in `config/site-config.js` when the portal provider is known.

## Production requirements

- PHP 8.0 or newer.
- A configured PHP mail transport. The hosting provider must allow `mail()`, or the handler can be adapted to the provider's authenticated SMTP service.
- The website root should point to this directory.

Upload only the runtime files and directories:

- all root-level `.html` files;
- `send-mail.php`;
- `assets/`;
- `config/site-config.js`.

Do not upload `.git/`, `.gitignore`, `AGENTS.md` or `README.md` into the public web root.

No Node.js build, React runtime, package manager or JavaScript framework is required.
