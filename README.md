# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Usage

The sample movie application fetches data from The Movie Database (TMDB) API. After supplying your `VITE_API_KEY` in a `.env` file, the app offers several features:

- **Home**: Displays popular movies.
- **Top Rated**: Click the `Top Rated` button in the navbar to view top rated films.
- **Upcoming**: Use the `Upcoming` button to browse soon–to–be–released titles.
- **Search**: Enter a movie name in the search box on the right of the navbar and hit Search. Results are shown on a dedicated `/search` route, with the query echoed in a header.

These features are implemented in `src/Components/MovieGrid.jsx` and wired through routes declared in `src/App.jsx`.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
