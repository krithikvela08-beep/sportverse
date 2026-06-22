# SportVerse 🌎

A stunning, futuristic **global sports hub** web application — premium UI with glassmorphism,
animated gradients, floating particles, 3D tilt cards, smooth page transitions and a full
account system. All sports content is **static global demo data**, so every user sees the same
thing on every refresh.

## ✨ Features

- **Premium animated landing page** — aurora background, floating particles, parallax-style
  glow, gradient typography and micro-interactions.
- **Account system** — sign up, log in, "remember me", forgot/reset password, user profiles
  with avatars. Accounts persist in the browser (no backend required).
- **Protected dashboard** — personalised welcome, quick stats, and every section.
- **Sections** — live-style match cards, sport categories (Football, Cricket, Basketball,
  Tennis, Formula Racing, Esports), Sport of the Day, featured athletes, global news,
  world rankings, team profiles, stadium gallery, upcoming events, fun facts & achievements.
- **Fully responsive** — mobile, tablet and desktop.
- **SEO-friendly** meta tags + SPA routing fallbacks for Vercel / Netlify.

## 🧱 Tech stack

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Framer Motion](https://www.framer.com/motion/) for animations
- [React Router](https://reactrouter.com/) for routing
- [lucide-react](https://lucide.dev/) icons

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # start dev server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
npm run lint     # lint
```

## 🔐 Authentication note

The login/signup system is **client-side** and stores accounts in the browser's
`localStorage` (passwords are hashed, never stored in plain text). This keeps the app fully
self-contained with zero backend setup. To make it production-grade multi-device auth, swap
`src/context/AuthContext.jsx` for a provider such as **Supabase**, **Firebase** or **Auth0**.

## 🌐 Deploy + custom domain

To make the app open when someone types a name in the browser, you need **hosting + a domain**:

1. Deploy `dist/` (or connect the repo) to **Vercel** or **Netlify** — both are detected
   automatically (`vercel.json` / `netlify.toml` included for SPA routing).
2. Buy a domain (e.g. `sportverse.com`) from any registrar.
3. Point the domain at your host in its dashboard.

## 📁 Data

All content lives in [`src/data/sportsData.js`](src/data/sportsData.js). Edit that single
file to change matches, athletes, news, teams, rankings, events, etc.
