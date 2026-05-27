# Sentinel AI – Landing Page

A sleek, dark‑themed, **full‑screen landing page** for the AI‑driven security company **Sentinel AI**. Built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **shadcn/ui**, it showcases:

- **3‑D background** using `@splinetool/react-spline` for an immersive hero section.
- **Responsive navigation** with a hamburger menu on mobile.
- **Service cards** highlighting AI‑powered surveillance, zero‑trust architecture, and smart access control.
- **Animated stats** counters.
- **About section** with company values (Precision, Velocity, Trust).
- **Project case studies** with visual tags.
- **Team showcase** with hover effects.
- **Contact form** (validated, glass‑style inputs) and contact information.
- **Footer** with social icons (LinkedIn, GitHub).
- **Scroll‑triggered reveal animations**, subtle grid background, glowing orbs, and glass‑morphism UI elements.

The design follows a dark charcoal palette with a vivid green accent, using the **Sora** font (weights 300‑700) loaded from Google Fonts. All sections are fully responsive and include smooth scroll behavior.


You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
