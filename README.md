## AI UI Mashup – React + TypeScript (strict) + Tailwind CSS

Frontend‑only AI UI that blends the best UX ideas from leading platforms. Built with Vite, React 19, strict TypeScript, Tailwind CSS, and Storybook.

### Research: 4 popular AI platforms (standout features)

- OpenAI Playground: Fine‑grained parameter controls and instant model switching for rapid iteration.
- Hugging Face Spaces: Clear input/output panels with dataset/model cards and easy export/sharing.
- Claude UI: Minimal, distraction‑free chat with strong prompt ergonomics and template reuse.
- GitHub Copilot Chat: Inline bubble layout, keyboard‑first navigation, and quick copy of answers.

### Mashup: features combined here (selected 6)

- Model Selector (dropdown + mobile bottom sheet)
- Prompt Editor with save/load templates (localStorage)
- Parameters Panel (temperature, max tokens)
- Chat/Output Area with copy and Download JSON
- Theme Toggle with persistence
- Responsive Layout (desktop sidebar, mobile composer)

### Design

Figma mockup uses Tailwind design tokens: spacing (2/3/4/6/8/12/16), typography (Inter, small/medium labels, base body), and colors (`gray` scale + `brand` indigo). The code mirrors the mockup using utilities and a few custom tokens:

- `tailwind.config.js`: `colors.brand` palette, extra spacing, `shadow-soft`.
- `src/index.css`: global gradient, `.focus-ring` helper, small animations.

Figma/XD: add link or screenshots here (desktop, tablet, mobile views).

Design → code mapping:

1. Header: sticky bar with theme toggle and JSON export
2. Sidebar: model selector, parameter sliders, prompt templates
3. Content: prompt textarea and chat bubbles with copy action
4. Mobile: bottom sheet for models + persistent composer
5. Accessibility: labeled controls, ARIA live region for chat, focus rings

### Getting started

1. Install: `npm i`
2. Dev server: `npm run dev` → open `http://localhost:5173/#/app` for the app or `#/` for the landing page
3. Storybook: `npm run storybook`

### Storybook

Stories for core components live in `src/stories/*`. Tailwind styles are loaded via `.storybook/preview.ts`. Build with `npm run build-storybook`.

### Mock API

`src/services/mockApi.ts` simulates latency and errors and echoes parameters + prompt to resemble model output.

State is handled via React Context and a `useLocalStorage` hook; API calls are mocked to demonstrate loading and error flows.

### Accessibility & UX polish

- Keyboard navigation with visible focus outlines (`.focus-ring`)
- ARIA labels on controls and live region for chat updates
- Subtle hover/focus/enter animations; reduced motion friendly

### Deploy

Build with `npm run build`, then deploy `dist/` to Vercel, Netlify, or GitHub Pages.
