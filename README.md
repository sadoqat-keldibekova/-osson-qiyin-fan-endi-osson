# OSON FAN

A learning app in Uzbek for school biology and chemistry. Each lesson combines a short text, an interactive 3D model and a quiz.

This is a personal project, not client work. The lesson content has not been reviewed by a teacher.

## Features

- **66 lessons** for grades 5–11: 32 in biology and 34 in chemistry, chosen by subject, grade and topic.
- **3D models:** every lesson has a model that can be rotated, zoomed and separated into its parts. Selecting a part shows a short explanation, and labels and animation can be switched off.
- **Quizzes** with an explanation for each answer and a final score.
- **Read aloud:** lessons can be played with the browser's own speech feature.
- **Wikipedia reference:** each lesson looks for a short extract on Uzbek Wikipedia and falls back to English. Results are kept in the browser for seven days, and the lesson still works if the request fails.
- **Lesson links and QR codes:** every lesson has its own address, and its QR code can be downloaded.
- **Clear errors:** if the 3D scene cannot load, the page shows a message in its place.
- **Responsive layout** for phone and desktop.

## Built with

React 18, Vite 6, React Router, Three.js with React Three Fiber and Drei, Tailwind CSS, Framer Motion, Web Speech API, Wikipedia API

## Run it locally

You need [Node.js](https://nodejs.org/) 20 or newer. No API key is needed.

```bash
git clone https://github.com/sadoqat-keldibekova/-osson-qiyin-fan-endi-osson.git oson-fan
cd oson-fan
npm ci
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Project structure

```text
src/
  pages/              Home page and lesson page
  components/
    Model3D/          3D viewer, model registry and models
    Quiz/             Quiz and results
    Audio/            Read-aloud player
    Lesson/           Lesson introduction and text
    QRCode/           QR code panel
    Filters/          Subject, grade and topic selection
  data/               Lessons in JSON files
  services/           Lesson lookup, speech and Wikipedia requests
```

## Limitations

- The voice depends on the visitor's device. If there is no Uzbek voice, the app uses another one, so the pronunciation may be wrong.
- On a phone, a QR code opens the lesson only if the app runs at an address the phone can reach. It will not work with `localhost`.
- Quiz results are not saved.
- There are no user accounts and no automated tests.
