# Property Management — project handoff

Оновлено: 5 серпня 2026 року.

Цей файл містить повний контекст для продовження роботи на іншому ПК. Переносьте всю папку проєкту разом із прихованою папкою `.git`, а не лише цей файл.

## 1. Поточний стан

Створена адаптивна односторінкова презентація преміальної property management компанії Alder & Stone.

Сайт реалізований виключно на:

- semantic HTML;
- plain CSS;
- vanilla JavaScript;
- PHP 8+ для обробки контактної форми.

React, Next.js, vinext, Tailwind, npm, Node.js build step, GSAP та інші frontend-залежності не використовуються.

Git-стан на момент створення цього документа був чистим. Основна гілка — `main`.

## 2. Головні вимоги

- Не розміщувати номер телефону або телефонне поле.
- На сайті обов'язково має бути контактна форма.
- Повідомлення з форми повинно надходити на унікальну корпоративну email-адресу сайту.
- Після успішного надсилання показувати точний текст:

  > Thank you! We have successfully received your request. Our team will review your information and get back to you shortly.

- Назву сайту, компанію, email, адресу, навігацію, тексти, посилання, ціни, дані форми та повторювані елементи редагувати через файли в папці `config`.
- Усі растрові зображення сайту використовувати у форматі WebP.
- Підтримувати ширини від 1440 px до 360 px.
- Не перетворювати сайт на listing portal, SaaS landing page або dashboard.
- Уникати blue gradients, glassmorphism, повторюваних rounded cards, надмірних shadows та декоративних 3D-ефектів.

## 3. Візуальний напрям

Характер сайту:

- premium;
- calm;
- architectural;
- editorial;
- trustworthy;
- spacious;
- professional.

Основні принципи:

- теплий ivory/off-white фон;
- near-black текст і темні секції;
- restrained bronze/taupe accents;
- великі архітектурні WebP-фотографії;
- Cormorant Garamond для великих заголовків;
- Manrope для тексту, labels і navigation;
- асиметричні editorial compositions;
- тонкі borders замість великої кількості карток і shadows;
- стримані transitions і reveals;
- підтримка `prefers-reduced-motion`.

Основні CSS-кольори:

```css
--ivory: #f3f0e9;
--paper: #faf9f5;
--ink: #181917;
--muted-ink: #53544f;
--bronze: #9a7447;
--bronze-light: #c3a577;
```

## 4. Реалізовані секції

1. Header із desktop navigation та mobile menu.
2. Split hero із headline, одним CTA, великою архітектурною фотографією і floating statistics panel.
3. `What We Do` із перспективним service slider.
4. Dark trust section.
5. Statistics section із property image та metric ledger.
6. Editorial pricing section без стандартних pricing cards.
7. Великий testimonial carousel.
8. `Advertise & Collaborate` і контактна форма.
9. Cinematic final CTA.
10. Footer.

## 5. Структура проєкту

```text
Property Management/
├── .git/
├── .gitignore
├── AGENTS.md
├── PROJECT_HANDOFF.md
├── README.md
├── index.html
├── send-mail.php
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── fonts/
│   │   ├── cormorant-garamond-latin-400-normal.woff2
│   │   ├── cormorant-garamond-latin-500-normal.woff2
│   │   ├── manrope-latin-400-normal.woff2
│   │   ├── manrope-latin-500-normal.woff2
│   │   └── manrope-latin-600-normal.woff2
│   ├── images/
│   │   ├── cta-interior.webp
│   │   ├── hero-property.webp
│   │   ├── og.webp
│   │   ├── service-accounting.webp
│   │   ├── service-commercial.webp
│   │   ├── service-leasing.webp
│   │   ├── service-maintenance.webp
│   │   ├── service-residential.webp
│   │   ├── stats-property.webp
│   │   ├── testimonial-david.webp
│   │   ├── testimonial-elena.webp
│   │   └── testimonial-james.webp
│   └── js/
│       └── main.js
└── config/
    ├── .htaccess
    ├── mail.php
    └── site-config.js
```

## 6. Важливі файли

### `index.html`

Містить semantic structure усіх секцій, metadata, accessibility labels і форму. Підключає:

```html
<link rel="stylesheet" href="assets/css/styles.css">
<script src="config/site-config.js" defer></script>
<script src="assets/js/main.js" defer></script>
```

### `config/site-config.js`

Головний публічний контентний config. Тут редагуються:

- назва сайту й компанії;
- бренд;
- corporate email;
- адреса;
- navigation;
- hero;
- services;
- trust section;
- statistics;
- pricing;
- testimonials;
- form labels і option lists;
- `Advertise & Collaborate`;
- final CTA;
- footer.

Config оголошує `window.SITE_CONFIG`. Не перетворювати його на ES module, якщо не буде відповідно змінено порядок підключення скриптів.

### `config/mail.php`

Серверний email-config:

- `recipient_email`;
- `from_email`;
- `from_name`;
- `subject`;
- success/error messages.

Перед production launch потрібно замінити placeholder-адреси:

```text
hello@alderstonepm.com
website@alderstonepm.com
```

Публічний email у `config/site-config.js` і recipient email у `config/mail.php` мають залишатися узгодженими.

### `config/.htaccess`

Забороняє прямий доступ до `mail.php`, але залишає доступним `site-config.js`, який завантажується браузером.

Для Nginx потрібно окремо заборонити HTTP-доступ до `/config/mail.php` у server configuration.

### `send-mail.php`

Власний PHP handler без стороннього form service.

Реалізовано:

- приймання тільки `POST`;
- JSON response для AJAX;
- HTML fallback без JavaScript;
- honeypot `website`;
- request-size limit;
- required-field validation;
- email validation;
- header injection protection;
- length limits;
- unit-count validation;
- UTF-8 subject/body;
- `Reply-To` на email користувача;
- exact success message;
- local log transport для QA;
- production transport через PHP `mail()`.

Поля форми:

- Full Name;
- Email Address;
- Inquiry Type;
- Property Type;
- Property Address;
- Number of Units;
- Message;
- Consent.

Телефонного поля немає.

### `assets/js/main.js`

Vanilla JavaScript відповідає за:

- наповнення сторінки з config;
- desktop/mobile navigation;
- service slider;
- testimonial carousel;
- form AJAX submission;
- success/error state;
- footer content;
- hash synchronization для service links.

### `assets/css/styles.css`

Містить усю responsive styling, local `@font-face`, design tokens, motion і `prefers-reduced-motion`.

## 7. Service slider

Секція `What We Do` адаптована за композиційним принципом цього референсу:

https://agenticui.in/source-code/Image_Slider_Source_Code.html

Реалізація власна, без GSAP:

- active card завжди залишається в геометричному центрі stage;
- сусідні картки розміщені під кутом через CSS perspective;
- buttons previous/next;
- mouse drag;
- touch swipe;
- keyboard `ArrowLeft`, `ArrowRight`, `Home`, `End`;
- active counter;
- side-card click активує картку;
- active-card click веде до contact section;
- footer service hashes синхронізують active slide;
- у tab order залишається лише активна service card;
- stage і rail не зміщуються під час drag.

Останнє виправлення спеціально прибрало temporary `translateX` з усього rail. Не повертати його: через це галерея візуально з'їжджала під час взаємодії.

## 8. Advertise & Collaborate

Обов'язковий текст блоку:

> We are always open to new opportunities, high-impact collaborations, and tailored business partnerships. Whether you want to advertise your brand to our audience, launch a joint project, or book our professional services, we are ready to bring your ideas to life. Every business is unique, and we don't believe in one-size-fits-all solutions. Please reach out to us using the contact form below, tell us a bit about your goals, and our team will get back to you with an exclusive, custom-tailored proposal designed strictly for your budget and objectives. Let’s build something great together.

Title і body редагуються через `config/site-config.js`. Під блоком розташована загальна контактна форма.

## 9. Локальний запуск на іншому ПК

### Необхідне

- PHP 8.0 або новіший;
- сучасний браузер;
- Git — рекомендовано, але для запуску не обов'язково.

Node.js та npm не потрібні.

### Windows PowerShell

```powershell
cd "ШЛЯХ_ДО_ПРОЄКТУ"
$env:CONTACT_MAIL_TRANSPORT = 'log'
php -S 127.0.0.1:8080
```

### macOS або Linux

```bash
cd /path/to/project
CONTACT_MAIL_TRANSPORT=log php -S 127.0.0.1:8080
```

Відкрити:

```text
http://127.0.0.1:8080/index.html
```

`CONTACT_MAIL_TRANSPORT=log` не надсилає реальні листи. Тестові заявки записуються у файл:

```text
<system temporary directory>/alder-stone-contact.log
```

Для завершення локального сервера натиснути `Ctrl+C`.

Не відкривати `index.html` напряму через `file://`, якщо потрібно тестувати PHP-форму.

## 10. Production hosting

Потрібен hosting із PHP 8+ та налаштованою поштовою доставкою.

Перед запуском:

1. Замінити company name, address і placeholder email.
2. Встановити реальні `recipient_email` і `from_email` у `config/mail.php`.
3. Переконатися, що `from_email` належить домену сайту.
4. Налаштувати SPF, DKIM і DMARC для домену.
5. Перевірити, що PHP `mail()` дозволений hosting provider.
6. Якщо provider вимагає SMTP/API, адаптувати тільки transport частину `send-mail.php`, не змінюючи frontend contract.
7. Не задавати `CONTACT_MAIL_TRANSPORT=log` у production.
8. Перевірити пряме блокування `/config/mail.php`.
9. Оновити absolute Open Graph URL після появи production domain.

Стара Sites-публікація, створена до переходу на PHP, неактуальна і не повинна використовуватися як production deliverable. `.openai/hosting.json` видалено.

## 11. Зображення

Усі 12 растрових assets — WebP.

Тематика згенерованих зображень:

- premium contemporary apartment architecture у теплому вечірньому світлі;
- restrained residential interiors;
- commercial property;
- leasing/common-area details;
- maintenance details;
- accounting workspace;
- professional owner portraits;
- editorial social preview.

Не замінювати їх на generic handshake photos, smiling corporate teams, house icons або decorative abstract shapes.

Під час додавання нових raster assets використовувати `.webp` і завжди вказувати descriptive `alt`, `width` та `height`.

## 12. Responsive та accessibility

Перевірені ширини:

- 1440 px;
- 1024 px;
- 768 px;
- 390 px;
- 360 px.

На момент handoff:

- horizontal overflow відсутній;
- console errors відсутні;
- усі зображення завантажуються;
- один `h1`;
- semantic `header`, `main`, `section`, `footer`;
- form controls мають labels;
- телефонних inputs немає;
- visible focus states присутні;
- mobile menu працює;
- testimonial controls працюють;
- service slider підтримує mouse, touch і keyboard;
- exact success message перевірено через реальний PHP endpoint у local log mode;
- invalid form request повертає HTTP 422;
- `prefers-reduced-motion` вимикає тривалі transitions і animations.

## 13. Поточні припущення та незавершені речі

Поточні company details є placeholder-даними:

```text
Alder & Stone Property Management LLC
1840 Market Street, Suite 410
Austin, TX 78701
hello@alderstonepm.com
```

Що ще не реалізовано як окремі сторінки:

- Residential Management;
- Commercial Management;
- Tenant Screening;
- Maintenance Services;
- Owner Portal;
- Free Rental Analysis;
- Pricing detail page;
- Request a Quote page;
- Privacy Policy;
- Terms of Service.

Зараз це односторінковий сайт; основні service/company links ведуть до відповідних sections або contact form.

## 14. Рекомендований порядок продовження

1. Скопіювати всю папку проєкту разом із `.git`.
2. Запустити `git status` — очікується clean working tree.
3. Запустити локальний PHP server у log mode.
4. Перевірити homepage на 1440 px і 360 px.
5. Замінити placeholder company details через config.
6. Узгодити реальну corporate email і production mail transport.
7. Лише після цього створювати додаткові service pages.
8. Після кожної великої секції перевіряти 1440/1024/768/390/360 px.
9. Не змінювати stack без прямої вказівки: HTML/CSS/JS + PHP.

## 15. Корисні команди

```bash
git status
git log --oneline -6
php -l send-mail.php
php -l config/mail.php
node --check assets/js/main.js
node --check config/site-config.js
```

Команди `node --check` є необов'язковими та потребують Node.js лише для перевірки синтаксису. Сам сайт Node.js не використовує.

## 16. Git history

Останні змістовні commits до створення цього handoff:

```text
ea4a371 Keep service gallery anchored during drag
982148b Add perspective service slider
9469f2f Move site configuration into config directory
c036eb0 Replace framework app with HTML CSS JS and PHP
141e427 Build premium property management website
```

Перед передаванням на інший ПК рекомендовано зробити окремий commit для `PROJECT_HANDOFF.md`.

