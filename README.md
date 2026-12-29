# Group Workshop – Mini Apps

Project built with **React + Vite + Tailwind**. Simulated login and "navigation" using conditional rendering (no React Navigation).

## Screens
- **Login** – hardcoded username/password: admin / 1234
- **Dashboard** – navigation to Sum, Calculator, API and Form, plus two charts (characters by status, screens opened this session)
- **Sum** – adds two numbers
- **Calculator** – phone-style calculator, mouse or keyboard (`src/pages/Calculator.jsx`, logic in `src/hooks/useCalculator.js`)
- **API** – debounced search + cards + detail modal (Rick and Morty API)
- **Form** – React Hook Form + Zod (radio, select, checkbox, textarea, submit)

## Structure of `src/`
```
api/         API requests
assets/      images
components/  reusable UI (layout, modal, bar chart, calculator)
config/      constants and calculator buttons
hooks/       useDebounce, useCalculator
model/       form schema and menu options
pages/       one file per screen
storybook/   component stories
styles/      Tailwind entry and shared classes
test/        unit tests
utils/       math helpers
```

## How to run it
```bash
npm install
npm run dev
npm test   # calculator unit tests
```

## Members
- Quiros Daniel
- Morales Karina
- Calero Cristofer
- Flores Alejandro
- Mancero Juan
