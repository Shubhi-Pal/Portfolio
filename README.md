# Shubhi Pal — Developer Portfolio

A modern, responsive personal developer portfolio built with **React**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Quick Customization

All personal details, social links, skill levels, projects, education, and certifications live in one file:

- `src/data/portfolio.ts`

Before publishing, update these placeholders:

1. **Email**: Replace `[Add my email]` and set `isEmailPlaceholder: false`.
2. **LinkedIn**: Replace `linkedinUrl: null` with your LinkedIn profile URL.
3. **GitHub Handle Check**: Verify `githubUrl` (`https://github.com/shubhi_pal`) matches your GitHub account username (note `Coffee-Shop-Website` uses `Shubhi-Pal`).
4. **Project Repositories & Status**: Add GitHub repository URLs for:
   - JWT Authentication System
   - AI Video Assistant
   - Hospital Management System (also add only your implemented features)
   - Coffee Shop Website (verify whether JavaScript was used and add it to `technologies` if so)
5. **Project Screenshots**: Replace the illustrative preview images in `public/projects/` with real screenshots of your apps when ready.
6. **Certifications**: Add completion dates and credential URLs if you want them displayed.

## Local Development

```bash
npm install
npm run dev
```

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Upload to GitHub

```bash
git init
git add .
git commit -m "Initial commit: developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

## Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New → Project** and import your portfolio repository.
3. Vercel automatically detects **Vite**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
5. Every future `git push` to `main` will automatically rebuild and redeploy your portfolio.
