# Jean Rachel Romaguerra — Portfolio

A modern, accessible, animated portfolio built with React + Vite.

## Features
- Clean, baby-pink themed UI with soft neutrals
- Framer Motion animations and micro-interactions
- Responsive and accessible (WCAG 2.1 AA conscious)
- Semantic HTML and ARIA where relevant

## Scripts
- npm install
- npm run dev (local dev)
- npm run build (production build)
- npm run preview (preview build)

## Notes
- Replace sample project images in `src/assets` with your own artwork.
- Email in `Contact.jsx` should be updated to your real email.

## Form integration
- The contact form is wired by default to Formsubmit for your personal email: `jean.romaguerra@urios.edu.ph` via `https://formsubmit.co`. Formsubmit will send you a verification email the first time — **you must click that verification link** to start receiving messages.
- If you prefer another service, you can set your endpoint in an environment variable `VITE_FORM_ENDPOINT` (for example: `VITE_FORM_ENDPOINT=https://formspree.io/f/your_form_id`) and restart the dev server.
- Alternatively, replace the placeholder `FORM_ENDPOINT` in `src/components/Contact.jsx` with your chosen endpoint.

## Dev plugin
- If Vite complains about a missing plugin, run `npm install --save-dev @vitejs/plugin-react` to ensure `vite.config.js` works correctly.