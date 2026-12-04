# CampusConnect

**A responsive student community portal built with vanilla HTML, CSS, and JavaScript.** CampusConnect gives students one place to discover campus groups, browse events and resources, manage a profile, and stay connected. It also includes an admin workspace for managing community content.

## Why it stands out

- Polished, responsive interface for desktop, tablet, and mobile
- Student-facing discovery for interest groups, events, and campus resources
- Search, dark mode, toast feedback, modals, motion effects, and accessible keyboard interactions
- Admin dashboard for creating, editing, and deleting groups and events
- Browser persistence with `localStorage`—no backend or build step required
- Zero runtime dependencies

## Tech stack

| Area | Technology |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3, custom properties, Flexbox, Grid, responsive design |
| Interactivity | Vanilla JavaScript (ES6+) |
| Persistence | Browser `localStorage` |

## Run locally

No install is required. Open `index.html` directly in a modern browser, or serve the folder locally:

```bash
# Python
python -m http.server 8000

# Node.js (optional)
npx serve .
```

Then visit `http://localhost:8000`.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@campus.edu` | `admin` |
| Student | `student@campus.edu` | `student` |

> These are intentionally public demo credentials for this front-end portfolio project. Authentication and data persistence run entirely in the browser, so this should not be used as a production authentication system.

## Project structure

```text
CampusConnect/
├── index.html            # Student portal and UI markup
├── admin.html            # Standalone admin entry page
├── styles.css            # Responsive styles, themes, and animations
├── app.js                # State, rendering, interactions, and admin actions
├── DEPLOYMENT.md         # Hosting and customization notes
├── PROJECT_SUMMARY.md    # Feature-level project summary
└── QUICK_REFERENCE.md    # Quick usage reference
```

## Key implementation details

- **State management:** a small `AppState` module initializes demo data, reads and writes browser state, and keeps the UI in sync.
- **Dynamic UI:** groups, events, resources, dashboard metrics, notifications, and search results are rendered from JavaScript data.
- **Admin controls:** administrators can add, update, and remove community content without a page reload.
- **User experience:** theme preference, profile details, joined groups, and created content persist across browser sessions.

## Deploy

Because the app is static, it can be deployed on GitHub Pages, Netlify, Vercel, or any static web host. For GitHub Pages, push the repository, then choose **Settings → Pages → Deploy from a branch → `main` / root**.

## Resume-ready project description

> Built **CampusConnect**, a responsive student community portal using HTML, CSS, and vanilla JavaScript. Implemented dynamic group and event discovery, real-time search, dark mode, `localStorage` persistence, and an admin dashboard with content-management workflows.

## Notes

See [DEPLOYMENT.md](DEPLOYMENT.md) for setup and customization guidance. The project is intended as a front-end portfolio demonstration.

