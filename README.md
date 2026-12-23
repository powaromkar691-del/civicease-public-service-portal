# CivicEase — Public Service Portal

<p align="center"><strong>A considered, citizen-first interface for everyday public services.</strong></p>
<p align="center"><a href="https://github.com/powaromkar691-del/civicease-public-service-portal">Source repository</a> · <a href="https://app.netlify.com/projects/civicease-public-service-portal">Netlify project</a> · <strong>Deployment: awaiting first publish</strong></p>

![CivicEase project cover](docs/assets/civicease-cover.svg)

CivicEase explores a calmer, clearer way to access public services. The introduction is a full-screen, procedural WebGL halftone composition; the citizen workspace carries the same restrained visual language into sign-in, service discovery and application tracking.

## Product experience
- Procedural WebGL landing page with pointer-reactive halftone field and reduced-motion support.
- Focused citizen sign-in screen (local demo only).
- Citizen dashboard with request metrics, sample tracking and quick actions.
- Searchable public service directory.
- Grievance preview flow with transient browser state.
- Responsive layouts, mobile navigation and light/dark workspace theme.

## Technology

| Layer | Implementation |
|---|---|
| UI | React 18 + TypeScript |
| Build | Vite 6 |
| Graphics | WebGL / GLSL fragment shader |
| Styling | Custom CSS design system |
| Icons | Lucide React |
| Node server | Express 4 static production server |
| Hosting configuration | Netlify (dist) |

## Run locally

```bash
npm install
npm run dev
```

Production build and Express preview:

```bash
npm run build
npm start
```

Vite runs the development experience. Express serves `dist/` on port `4173` (or the `PORT` environment variable). Netlify is configured to build with `npm run build` and publish `dist`.

## Quality checks

GitHub Actions runs dependency installation, TypeScript checking and the production build for pushes to `main` and pull requests.

```bash
npm run check
npm run build
```

## Architecture

```mermaid
flowchart LR
  Citizen[Citizen browser] --> UI[React + TypeScript UI]
  UI --> Shader[WebGL shader]
  UI --> State[Local demo state]
  UI --> Vite[Vite production build]
  Vite --> CDN[Netlify CDN]
  Vite --> Express[Express static server]
```

## Data-flow diagrams

### DFD — Level 0 / Context
```mermaid
flowchart LR
  Citizen[Citizen] -->|service search, demo sign-in, requests| Portal((CivicEase portal))
  Portal -->|screens, sample status, guidance| Citizen
  Portal -. future integration .-> Departments[(Department systems)]
```

### DFD — Level 1 / Citizen workspace
```mermaid
flowchart TB
  C[Citizen] --> P1((1. Discover service))
  C --> P2((2. Open workspace))
  P1 --> D1[(Static service catalogue)]
  P2 --> P3((3. Track application))
  P2 --> P4((4. Raise grievance preview))
  D2[(Illustrative sample records)] --> P3
  P3 --> C
  P4 --> D3[(In-memory browser state)]
  D3 --> C
```

## UML and behavioural diagrams

### Use-case view
```mermaid
flowchart LR
  Citizen((Citizen)) --> A[Browse services]
  Citizen --> B[Sign in to demo]
  Citizen --> C[Review application status]
  Citizen --> D[Create grievance preview]
  Citizen --> E[Open document and payment views]
```

### Sequence — application tracking
```mermaid
sequenceDiagram
  actor Citizen
  participant UI as React UI
  participant State as Sample state
  Citizen->>UI: Enter reference number
  UI->>State: Match reference locally
  State-->>UI: Sample status or not found
  UI-->>Citizen: Display feedback
```

### Activity — grievance preview
```mermaid
flowchart TD
  A([Start]) --> B[Open grievances]
  B --> C[Enter issue description]
  C --> D{Description valid?}
  D -- No --> E[Show validation]
  E --> C
  D -- Yes --> F[Add item to local UI state]
  F --> G[Show confirmation]
  G --> H([End])
```

### State — application lifecycle (conceptual)
```mermaid
stateDiagram-v2
  [*] --> Submitted
  Submitted --> UnderReview
  UnderReview --> Approved
  UnderReview --> NeedsInformation
  NeedsInformation --> UnderReview
  Approved --> [*]
```

## Project structure

```text
src/                 React application and styles
server/              Express static production server
index.html           Vite entry document
vite.config.ts       Vite configuration
netlify.toml         Netlify build, headers and SPA routing
docs/                Architecture notes, diagrams and project visual
.github/workflows/   CI quality checks
```

## Demo boundaries

This release is a **frontend-only prototype**. Sign-in is simulated, sample references are illustrative, and grievance additions exist only in browser memory. Documents, payments, notifications and department workflows are not connected to production systems. Do not enter real personal information.

A production release would require authenticated identity, role-based access, a secure API, persistent database, document storage, audit trails, payment gateway integration, departmental workflow adapters, privacy controls and operational monitoring.

## Deployment status

- **Live static website:** [GitHub Pages](https://powaromkar691-del.github.io/civicease-public-service-portal/). The repository Pages workflow has published the current branch.
- **Netlify:** project created at [Netlify project settings](https://app.netlify.com/projects/civicease-public-service-portal), but no Netlify production deploy has been published yet. The Netlify deployment tool currently requires the upload command to be run from a cloned source directory.

## License

MIT — see [LICENSE](LICENSE).

## Maintainer

Omkar Powar · [GitHub](https://github.com/powaromkar691-del)
