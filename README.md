# CivicEase — Public Service Portal

CivicEase is a citizen-first public service portal interface. This repository contains a responsive, frontend-only prototype for exploring public services, following applications, managing a sample document vault and viewing civic operations.

## Experience highlights

- Premium liquid-glass landing page with animated visual elements.
- Citizen sign-in and registration screens (demo interactions only).
- Citizen dashboard with application metrics, recent activity and quick actions.
- Searchable public service directory with category filters.
- Application tracking with sample reference timelines.
- Grievance submission form and sample grievance queue.
- Document vault interface with local file selection preview.
- Payments and receipts interface with a non-transactional payment preview.
- Notifications, profile preferences and guided CivicBot helper.
- Separate officer workspace, administration console and analytics views.
- Responsive layout, accessible navigation, reduced-motion support and light/dark themes.

## Frontend stack

- HTML5
- CSS3 (custom design system, glass surfaces, responsive layouts and motion)
- Vanilla JavaScript

No framework, build system or backend service is required to render the prototype. The main entry point is the lowercase `index.html` file. The previous `Index.html` path redirects to it.

## Run locally

Open `index.html` in a modern browser, or serve the repository root with any static file server. For example:

```bash
npx serve .
```

## Demo boundaries

This repository is a frontend UI prototype. Sign-in and registration are simulated in the browser. Dashboard numbers and application references are sample data. Grievance submission, document selection, payment screens, profile updates and officer/admin actions do not call a server, persist records or perform real transactions. No backend, database, authentication provider, payment gateway or file-storage integration is included.

## Author

Omkar Powar
