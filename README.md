# Nipuna C. Gomes — Portfolio

A responsive, single-page portfolio built with React 18 and Tailwind CSS. It presents professional experience, skills, selected projects, education and certifications, and contact links.

## Features

- Responsive navigation with a mobile menu
- About, skills, career journey, projects, education, certifications, and contact sections
- Expandable career entries; the two latest roles are open by default
- Project cards with live demo and source links where available
- SEO and social sharing metadata, structured data, sitemap, and robots file
- Static production hosting on Netlify or Nginx, with Docker support

## Requirements

- Node.js and npm for local development and builds
- Docker (optional) to build and run the container image

## Local development

```bash
npm install
npm start
```

The development server starts at `http://localhost:3000`.

Create an optimized production build with:

```bash
npm run build
```

The generated static site is written to `build/`.

## Available npm scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the React development server |
| `npm run build` | Create the production build in `build/` |
| `npm test` | Run the Create React App test runner |
| `npm run eject` | Eject Create React App configuration (irreversible) |

## Project structure

```text
public/                 Static assets and page metadata
  documents/            Downloadable CV
  images/               Portfolio images
src/
  App.jsx               Portfolio content and page sections
  Spotlight.jsx         Pointer spotlight effect
  index.css             Global styles and Tailwind utilities
  index.js              React entry point
Dockerfile              Multi-stage build and Nginx runtime
nginx.conf              Nginx static hosting configuration
netlify.toml            Netlify build, redirect, and header settings
```

## Updating portfolio content

Most page content is defined in `src/App.jsx` inside the `Portfolio` component. Update the `skills`, `experience`, and `projects` arrays there. The navigation, biography, education, certifications, and contact links are written directly in the component markup.

Update page title, descriptions, social previews, canonical URL, and structured data in `public/index.html`. Replace the files under `public/images/` and `public/documents/` when updating the portrait or CV. The sitemap and robots directives are in `public/sitemap.xml` and `public/robots.txt`.

The contact section uses email and profile links; it does not submit a web form.

## Deployment

### Netlify

Connect the repository to Netlify. The included `netlify.toml` sets the build command to `npm run build`, publishes `build/`, and configures a single-page fallback plus security and cache headers.

### Docker with Nginx

Build and start the production container:

```bash
docker build -t nipuna-portfolio .
docker run --rm -p 8080:80 nipuna-portfolio
```

Then open `http://localhost:8080`. The Docker image builds the app in a Node.js stage and serves the static output through Nginx. Its health check requests the local site root.

## Technology

- React 18 and Create React App (`react-scripts`)
- Tailwind CSS 3
- Lucide React icons
- Netlify or Nginx for static hosting
