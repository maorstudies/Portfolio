# Maor Sabatani - Portfolio

Personal portfolio site. React + Vite + Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Opens on http://localhost:5173

## Build

```bash
npm run build     # output goes to dist/
npm run preview   # preview the production build
```

## Deploy to Vercel

1. Push this folder to a new GitHub repo.
2. On vercel.com -> Add New -> Project -> import the repo.
3. Vercel detects Vite automatically. Framework: Vite, Build command: `npm run build`, Output: `dist`.
4. Deploy.

## Where to edit things

| What | File |
|---|---|
| Name, email, phone, links, typing animation words | `src/data.js` |
| Skill groups and chips | `src/data.js` -> `skills` |
| Projects | `src/data.js` -> `projects` |
| Experience & education timeline | `src/data.js` -> `timeline` |
| Colors, fonts | `tailwind.config.js` |
| Reusable styles (buttons, chips, panels) | `src/index.css` |
| Section text and headings | `src/components/*.jsx` |
| Photo | `public/portrait.jpg` |
| Resume PDF | `public/Maor_Resume.pdf` |

## Adding a project

Add an object to the `projects` array in `src/data.js`:

```js
{
  title: 'Project Name',
  tagline: 'One line, shown in pink monospace',
  description: 'A few sentences about what it does and how you built it.',
  tags: ['Python', 'Docker'],
  repo: 'https://github.com/maorstudies/repo-name',
}
```

The grid is 2 columns on desktop; it fills out on its own as you add more.
