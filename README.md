# Ronak Gupta — Portfolio

A responsive personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion. The design uses custom CSS for its glass-style surfaces and layout, with Framer Motion for transitions and scroll reveals.

> **Personalize it first:** Update `src/data/portfolio.js` with your actual graduation year, skills, projects, achievements, GitHub/LinkedIn URLs, email, and resume PDF URL. The starter intentionally does not invent these details.

![Build and deploy portfolio](https://github.com/OWNER/REPOSITORY/actions/workflows/deploy.yml/badge.svg)

Replace `OWNER/REPOSITORY` in the badge URL with your GitHub owner and repository name.

## Run locally

1. Install Node.js 20 or newer.
2. Clone your repository and open its folder in a terminal.
3. Install dependencies:

   ```sh
   npm install
   ```

4. Start the development server:

   ```sh
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).
6. Check the production build and lint:

   ```sh
   npm run lint
   npm run build
   ```

## Personalize your content

Edit [`src/data/portfolio.js`](./src/data/portfolio.js). Skills are strings, projects have a `name`, `description`, `tech` array, and optional `link`. Achievements have a `title` and optional `type`, `year`, and `description`.

Example shape (replace these sample values with your own):

```js
skills: ['Your skill'],
projects: [
  {
    name: 'Your project',
    description: 'A one-line summary of what it does.',
    tech: ['A technology'],
    link: 'https://github.com/your-name/your-project',
  },
],
achievements: [
  { title: 'Your achievement', type: 'CERTIFICATION', year: '2025' },
],
```

For your resume, add the PDF to `public/` and set `links.resume` to its path, such as `/resume.pdf`. Add your email as a `mailto:`-ready address (without the `mailto:` prefix).

## Push to GitHub and deploy

1. Create a new GitHub repository. If you want a root-domain user site, name it `YOUR-USERNAME.github.io`; otherwise a repository such as `portfolio` works.
2. In this folder, initialize Git if needed, commit the project, and add your repository as `origin`:

   ```sh
   git init
   git add .
   git commit -m "Build personal portfolio"
   git branch -M main
   git remote add origin https://github.com/OWNER/REPOSITORY.git
   git push -u origin main
   ```

3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. The workflow at `.github/workflows/deploy.yml` runs `npm ci`, lint, and build for every pull request. Pushes to `main` run those same checks, then deploy the successful build to GitHub Pages.
6. Open the repository’s **Actions** tab and wait for **Build and deploy portfolio** to finish. The deployment job will show the published site URL.
7. Change the badge URL above to `https://github.com/OWNER/REPOSITORY/actions/workflows/deploy.yml/badge.svg`.

Vite's `base` path is derived from `GITHUB_REPOSITORY` during Actions builds: a normal project repository receives `/<repository>/`, while a `username.github.io` repository receives `/`.

## Animated background

The full-screen code and digital-rain canvas is implemented in `src/components/HackerBackground.jsx` and mounted in `src/App.jsx`. Adjust its props there:

```jsx
<HackerBackground
  speed={0.8}
  opacity={0.2}
  color="#00ff88"
  cyanColor="#62e7ff"
/>
```

The animation is capped at 30 FPS, pauses when the tab is hidden, adapts to screen size, and becomes static when reduced motion is enabled.
