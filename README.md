# Arnav Eluri — Portfolio

My personal portfolio: a single page with my intro, projects, experience, research and contact details.

Built with plain HTML and CSS, and run with [Vite](https://vite.dev).

## Project layout

```
├── index.html        # all the content
├── style.css         # all the styles
├── public/
│   ├── favicon.svg   # tab icon
│   └── favicon.ico   # older icon, kept as a fallback
├── package.json
└── README.md
```

## Getting started

You need [Node.js](https://nodejs.org) (version 18 or newer) and npm.

1. Clone the repo and move into it:

   ```bash
   git clone https://github.com/arnav-eluri/arnav-portfolio.git
   cd arnav-portfolio
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:5173 in your browser. The page reloads on its own when you save a change.

## Scripts

| Command           | What it does                                 |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Starts the local dev server                  |
| `npm run build`   | Builds the production site into `dist/`      |
| `npm run preview` | Serves the built `dist/` folder to check it  |

## Deploying to Vercel

1. Push the repo to GitHub.
2. In Vercel, click **Add New → Project** and import the repo.
3. Set the build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Vercel rebuilds the site on every push to `main`.

## Making changes

- **Text and sections:** edit `index.html`.
- **Colours, spacing and layout:** edit `style.css`.
- **Tab icon:** replace `public/favicon.svg`.
