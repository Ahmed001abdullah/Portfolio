# Ahmed Abdullah — Interactive Portfolio

A responsive three-page portfolio (Home, Projects, and About) with a glassmorphism navigation bar, animated CSS 3D orb, reactive canvas particle field, three color themes, scroll-reveal effects, experience cards with subtle pointer tilt, filterable projects, and a PHP/MySQL CMS at `admin.html`.

## Run locally
The public pages can be opened directly for static fallback content. The CMS requires PHP and MySQL. Run a PHP server with MySQL:

```powershell
php -S localhost:8000
```

Visit `http://localhost:8000/` and `http://localhost:8000/admin.html`.

## Hostinger setup

1. Upload the repository to `public_html` (or a subdirectory).
2. In Hostinger, create a MySQL database and database user.
3. Copy `config/config.example.php` to `config/config.local.php` and enter only Hostinger database values. Never commit `config.local.php`.
4. Import `database/schema.sql` first, then `database/seed.sql`, using phpMyAdmin.
5. Create the initial administrator over SSH or Hostinger terminal:

```bash
php tools/create-admin.php "admin@example.com" "replace-with-a-strong-password" "Ahmed Abdullah"
```

Use a password of at least 12 characters. `config/config.local.php` is ignored by Git and the server denies direct access.
PHP 8.1+ is recommended. The server must have the PDO MySQL, session, fileinfo, and openssl extensions. Upload folders must be writable by the PHP process.

GitHub Pages cannot run PHP, MySQL, authentication, uploads, or server-side APIs. This CMS is intended for Hostinger/shared PHP hosting.

## Deployment and rollback

- Deploy feature branches first and test on a staging subdomain or subdirectory.
- Upload `api/`, `config/`, `database/`, `tools/`, public assets, and HTML/CSS/JS files.
- Back up the database and `uploads/` directory before deployment.
- Roll back by restoring the previous files and database dump. Schema changes are additive and the seed statements are repeatable.
- Set production HTTPS and do not enable PHP display errors.

## Personalization checklist

- Career summaries use the professional details supplied in conversation; review wording against LinkedIn before publishing. Expanded copy describes responsibilities and project focus without adding metrics, clients, certifications, or new project features.
- The original four project screenshots and existing external project links have been preserved.
- The original `CV/Ahmed Cv 2.pdf` is retained but deliberately **not linked** because it is an outdated résumé. Replace it with your current CV before adding a download link.
- Project links point to the original GitHub Pages projects; verify each published demo is still online.
- LinkedIn: https://www.linkedin.com/in/ahmedabdullah-pm/
- GitHub: https://github.com/Ahmed001abdullah
- The orbital graphic is built using CSS 3D transforms, so it is smooth without requiring a heavy 3D library.
- Color themes are set in CSS variables in `css/style.css`.

## Accessibility

Supports reduced-motion settings, keyboard-focus outlines, accessible project links and mobile navigation.

## Pages

- Home: index.html (about, experience, all projects, skills, education, and contact; dedicated pages remain available)
- Projects: projects.html (all four original projects and links)
- About: about.html (profile, experience, skills, education, and contact)
- WhatsApp: https://wa.me/923102882233
- All pages share the tinted glass navigation, three color themes, and reduced-motion support.

## Admin CMS

Open `admin.html` and sign in with the database administrator account. The CMS supports:

- Secure PHP sessions and password hashing.
- Home, About, Projects, Experience, Skills, Education, Certifications, and Contact content.
- Create, edit, and delete for repeatable collections.
- Authenticated image and PDF uploads with MIME/type and size validation.
- Public Name, Email, Subject, and Message enquiry form stored in the database.
- Contact enquiries with status management.
- CSRF-protected mutations and protected API routes.

The public pages retain static fallback content and load database content where the API is available.