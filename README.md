# Ahmed Abdullah — Interactive Portfolio

A responsive, static three-page portfolio (Home, Projects, and About) with a glassmorphism navigation bar, animated CSS 3D orb, reactive canvas particle field, three color themes, scroll-reveal effects, experience cards with subtle pointer tilt, and filterable projects. The repository also includes an admin design preview at `admin.html`.

## Run locally

Open `index.html` in a browser. To use the admin preview, open `admin.html`. For best results, use VS Code Live Server or run `python -m http.server 8000` inside this folder and visit `http://localhost:8000`.

## Deploy

Push the contents to your GitHub repository and enable GitHub Pages in **Settings → Pages**, deploying from the main branch root. No build tools or package dependencies are required (Google Fonts loads online and falls back to system fonts offline). GitHub Pages serves static files only; it does not provide an authentication or publishing backend for the admin preview.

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

## Admin design preview

Open `admin.html` to view the content workspace. Its visual design follows the portfolio's dark violet and cyan theme. The preview currently includes:

- Editable fields for Home, About, Experience, Projects, Skills & tools, Education, and Contact.
- Add, remove, and reorder controls for Experience roles and Projects.
- Image pickers and local previews for the About profile image and all four existing project images.
- A demo sign-in screen that accepts any input, plus a Save preview action.

These controls are prototypes, not a connected CMS. Sign-in does not verify credentials, and edits (including selected images and reordered items) stay in the current browser tab only. Nothing is written to the portfolio files or published to the live website. Do not enter real credentials. Before using this as a live editor, connect it to a secure backend that provides authentication, persistent content and image storage, and publishing. Hosting the static site on GitHub Pages alone cannot provide those backend services.