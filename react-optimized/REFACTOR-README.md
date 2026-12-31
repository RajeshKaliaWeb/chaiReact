# Refactored React project

## Run locally
Use Node.js 24 LTS (the locked React Router version requires at least 22.22.0).

```sh
npm ci
npm run dev
npm run lint
npm run build
```

Local WordPress proxy targets remain `http://localhost/reactwp/`. Production React base remains `/projects/g2/reactwp/` and WordPress remains `/projects/g2/reactwp/wp/`. Upload the contents of the newly generated `dist/` folder, including `.htaccess`, without replacing the WordPress `wp/` folder. See DEPLOYMENT-README.txt for existing backend requirements.

## Changes
- Dedicated app/router.jsx, page folders, shared components, layout, services and global styles.
- Explicit lazy imports for non-home routes, route error boundary and 404 page.
- About loader uses shared WordPress API and cancellation signal rather than hardcoded localhost.
- Public product cache capped at 100 entries; existing 30-second TTL and account/cart behavior retained.
- GitHub loader handles HTTP errors and cancellation.
- Existing assets, page UI, dependency versions and deployment configuration retained.
- Removed unused App scaffold and stale compiled dist.

## Verification
All relative source import paths were checked. Dependency installation could not complete offline (Vite package not cached); build, lint and browser/API integration tests remain pending. Verify login/register, cart, checkout, blog, About, direct route refresh and production WordPress endpoints before deploying. WordPress-rendered HTML remains trusted as in the original project; review server-side sanitization and account endpoint security separately.
