# AI Task Manager

A full-stack task management application built with Next.js 16, TypeScript, and Tailwind CSS. Developed as part of the FlyRank Frontend AI Engineering internship program.

**Live Demo:** https://flyrank-capstone-chi.vercel.app

---

## Features

- Routed pages for all task views — All Tasks, Active, and Completed
- Health check page with live external API status
- Server Components by default, Client Components where interactivity is needed
- Responsive layout optimized for 375px (mobile) and 1280px (desktop)
- Clean, minimal UI with consistent design tokens

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Framework and routing |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| Vercel | Deployment and preview URLs |

---

## Project Structure

```
app/
  page.tsx              # Home / dashboard
  layout.tsx            # Root layout with navigation
  globals.css           # Global styles and design tokens
  tasks/
    page.tsx            # All tasks
    active/page.tsx     # Active tasks
    completed/page.tsx  # Completed tasks
  health/
    page.tsx            # Health check with fetched data
components/
  Nav.tsx               # Responsive navigation bar
```

---

## Getting Started

Clone the repo and run locally:

```bash
git clone https://github.com/hadiyaaamer22/flyrank-capstone.git
cd flyrank-capstone
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment

This project is connected to Vercel via GitHub. Every push to the `main` branch triggers an automatic production deployment.

---

## Author

**Hadiya Aamer**  
Frontend AI Engineering Intern — FlyRank  
[GitHub](https://github.com/hadiyaaamer22)
