# Testing and QA Report

## Environment status

- Static public and admin pages: browser-tested as direct local files.
- PHP runtime: unavailable in the implementation environment.
- MySQL/database credentials: unavailable.
- Live Hostinger deployment: not available, and therefore not production-tested.

## Passed

- Public home page renders and remains readable with static fallback content.
- Admin login screen renders with the existing visual layout.
- Public and admin JavaScript files load without the static browser flagging a script-load failure.
- Live static contact form renders on Hostinger, while form submission and CMS APIs currently return HTTP 500 until `config/config.local.php`, the MySQL database, and schema import are configured.

## Live Hostinger verification

- Database created: `u128864325_portfolio`
- Database user created and assigned.
- Schema and seed SQL imported successfully through the one-time bootstrap.
- Live public `/api/collection.php?table=projects` returned four projects.
- Live CMS administrator login passed.
- Live CMS logout passed.
- Live contact enquiry submission passed and persisted in MySQL.
- Live public home page loaded four database-backed projects.
- Live admin page loaded without a browser JavaScript page error after cache busting.
- Repository contains no remaining "design preview" or "backend not connected" messaging in public-facing HTML/JavaScript.
- Repository branch is `feature/database-cms`.

## Blocked

- PHP syntax validation requires a PHP runtime.
- PDO database connection and schema import require MySQL and Hostinger credentials.
- Authentication, logout, CSRF, collection CRUD, uploads, and enquiry workflows require PHP/MySQL runtime testing.
- Mobile/desktop database-driven rendering requires a PHP server and live browser session.
- GitHub Pages backend testing is not applicable because GitHub Pages cannot execute PHP/MySQL.

## Required before production sign-off

1. Import `database/schema.sql` and `database/seed.sql`.
2. Configure `config/config.local.php`.
3. Create the administrator with `tools/create-admin.php`.
4. Test login, invalid credentials, logout, unauthorized API access, and CSRF rejection.
5. Test create/edit/delete for every collection and content section.
6. Test image/PDF upload, file MIME rejection, and file-size rejection.
7. Verify public-page database synchronization after refresh and across browsers.
8. Test on mobile, tablet, and desktop viewports.
9. Review access logs and production PHP error settings.
