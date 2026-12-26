# GiftCircle

Premium international group-gifting platform foundation built with React, Vite, and TypeScript.

## Getting started

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal. To verify a production build, run `npm run build`; to preview it locally, run `npm run preview`.
The standalone 3D scene is available at `/dev/gift-scene` while the development server is running.

## Project structure

```text
src/
  app/        Application and route setup
  components/
    brand/
    layout/
    three/    Standalone 3D gift scene
    ui/
  pages/      Route-level pages
  styles/     Global styles and design tokens
  main.tsx    Application entry point
```

The homepage currently contains only the responsive navigation; no content sections or 3D hero have been added. The 3D scene can be inspected independently at the development-only `/dev/gift-scene` route. Tailwind CSS v4, brand tokens, and typography are configured in `src/styles/globals.css`.
