# Security Assessment

## Implemented controls

- Argon2ID password hashing in the admin account tool.
- PHP server sessions with HttpOnly, Secure-on-HTTPS, and Strict SameSite cookies.
- Session regeneration during login.
- CSRF tokens on mutating API calls.
- Authentication checks for CMS and mutation endpoints.
- PDO prepared statements for database operations.
- JSON API responses and generic database-availability errors.
- Production PHP display-error suppression guidance.
- Upload allowlisting by MIME signature, 8 MB maximum size, and isolated upload directories.
- Public HTML output escaped in dynamic JavaScript renderers.
- Security headers in PHP and `.htaccess`.
- IP addresses for enquiries are stored only as SHA-256 hashes.
- Database credentials are excluded from Git through `config/config.local.php`.

## Remaining deployment controls

- Restrict `/tools/create-admin.php` so it is not web-accessible; the shipped tool is CLI-only.
- Use HTTPS on Hostinger and confirm secure cookies.
- Restrict database user privileges to the application database.
- Configure database backups and restore testing.
- Configure SMTP separately if email delivery is later added.
- Add rate limiting at Hostinger or PHP level for login and contact submissions.
- Review CSP compatibility if third-party scripts or fonts are enabled.

## Explicitly not tested live

SQL injection resistance through live payload testing, live CSRF enforcement, live session security, live file upload execution, and unauthorized API access remain blocked without a PHP/MySQL environment.
