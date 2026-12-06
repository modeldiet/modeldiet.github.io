# Learn the ModelDiet frontend

Read one file at a time and keep the development server open to see what changes.

1. [`index.html`](index.html) defines the homepage’s title and metadata. Its `root` element is where React mounts the interface. The other routes have their own HTML entry files.
2. [`src/main.jsx`](src/main.jsx) starts React and imports the site’s CSS. [`src/App.jsx`](src/App.jsx) chooses a page from the current URL and wraps it with the shared navigation and footer.
3. [`src/pages/Home.jsx`](src/pages/Home.jsx) shows how components compose a page. In JSX, a component appears as a capitalized HTML-like tag and returns another piece of the interface.
4. [`src/data/projects.js`](src/data/projects.js) stores plain JavaScript objects. [`src/pages/Projects.jsx`](src/pages/Projects.jsx) loops over them and passes each object as a **prop** to [`src/components/ProjectCard.jsx`](src/components/ProjectCard.jsx). The same card renders both the overview and detailed views.
5. [`src/sections/Quickstart.jsx`](src/sections/Quickstart.jsx) uses React **state** to remember the selected code tab. Changing that state updates the rendered code. [`src/components/CopyButton.jsx`](src/components/CopyButton.jsx) uses state to report clipboard success or failure.
6. [`src/components/ThemeToggle.jsx`](src/components/ThemeToggle.jsx) sets a theme attribute on the document and saves the choice locally. [`public/theme.js`](public/theme.js) reads the choice before the page paints. [`src/styles/variables.css`](src/styles/variables.css) defines color tokens and follows the system preference when no choice is saved.
7. [`src/styles/global.css`](src/styles/global.css) applies those tokens and adapts the layout with CSS media queries. Resize the browser and find the breakpoint that turns the hero into one column.
8. [`vite.config.js`](vite.config.js) tells Vite to compile React and produce four independently loadable pages. [`package.json`](package.json) names the dependencies and the commands for development, tests and builds.
9. [`tests/site.test.jsx`](tests/site.test.jsx) renders pages and checks their essential content. [.github/workflows/deploy.yml](.github/workflows/deploy.yml) runs the checks and builds the static site before a manual Pages deployment.

Try updating a roadmap item in [`src/data/roadmap.js`](src/data/roadmap.js). See the change at `/roadmap/`, then run `npm test` and `npm run build`.
