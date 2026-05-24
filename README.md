# Gedela Dashwanth — Portfolio

Premium dark-space portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Customize

Edit **`src/constants/data.js`** for:

- GitHub, LinkedIn, and email links
- Project repository URLs
- Certification proof links (Google Drive, etc.)
- EmailJS credentials
- Resume path (`public/resume.pdf`)

## EmailJS Setup

1. Create an account at [emailjs.com](https://www.emailjs.com)
2. Add service, template, and public key
3. Update `EMAILJS` in `src/constants/data.js`

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion
- Lenis smooth scroll
- EmailJS
- React Icons

## Folder Structure

```
src/
├── animations/     # Framer Motion variants
├── components/     # UI, layout, visuals
├── constants/      # Content & links
├── hooks/          # Custom hooks
├── pages/          # Page compositions
├── sections/       # Page sections
└── utils/          # Helpers
```
