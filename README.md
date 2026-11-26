# Pavithan — personal portfolio

React + Vite, JavaScript/JSX, GSAP/ScrollTrigger, @gsap/react, Lucide and React Icons. Implemented locally in the workspace with a centered editorial portrait composition inspired by the supplied Sewood reference.

## Run

```sh
npm install
npm run dev
```

Production: `npm run build`. Inspect production with `npm run preview`.

## Portfolio content

The content was reconciled against the supplied two-page Software Engineering Intern CV. The four data files under `src/data/` are the source of truth for future edits.

- `portfolio.js`: third-year IT undergraduate at the University of Moratuwa, internship focus, email, phone, GitHub, LinkedIn, both education entries, CGPA and A/L Z-Score.
- `projects.js`: FixFlow, SwiftDrop and Serani AI, with source repository URLs, roles, scope, technology stacks and individual contributions. FixFlow ML classification and priority prediction remain explicitly planned. SwiftDrop and FixFlow are ongoing; no unsupported calendar dates or live demo links were added.
- `skills.js`: all CV technologies and practices, including a separate Security and Testing category. MySQL and other unsupported initial skills were removed.
- `certifications.js`: the IIT Artificial Intelligence three-month programme. Date, credential URL and certificate image stay empty because the CV does not supply them; the component hides them.
- The unchanged CV is copied to `public/resume/resume.pdf` and all download links use `/resume/resume.pdf`.
- The original photograph remains at `public/images/profile.png` and is served as `/images/profile.png`. Grayscale treatment and fades are CSS-only.

### Assets still needed

Add actual screenshots to `public/projects/` and set each project's `image`. The current containers explicitly indicate that screenshots have not been provided; no fictional product screen is displayed. Add the certification preview in `public/certificates/` and its verified credential URL/date when available. Live demo links and more precise project dates can be added if supplied.

No separate activities or achievement claims were added because none are listed in the CV. Reference names and their contact information are excluded from the webpage data. The requested unchanged downloadable CV itself still contains its existing References section.

## Contact behavior

The form never sends messages. Without an email configured it prepares a copyable draft locally. With an email configured it also opens a `mailto:` draft in the visitor's email app. No backend or external form service is connected.

## Design and accessibility

Reusable tokens: `src/styles/variables.css`. Responsive layouts: `responsive.css`. GSAP animations clean up and respect reduced motion. Preloader runs once per session where storage is available. Navigation includes active states, a keyboard-accessible mobile menu, skip link and visible focus styles.

Manrope loads from Google Fonts with a system fallback. The portrait is a local PNG; decorative imagery uses SVG. Static build output is `dist/`.

### Hero composition

`AnimatedPortrait.jsx` defines the ribbon as six connected cubic Bézier segments in a shared 600 × 520 design space. Front/back layers share endpoints and are drawn in path order over two seconds, after the portrait reveal and a 200 ms pause. The ribbon stays still afterward. `useAnimations.js` measures segment lengths, scopes GSAP cleanup, and handles reduced motion. Only the contact text continues rotating, once every 12 seconds.

`src/styles/hero.css` controls the unified responsive composition, gradient arch, CSS fades, contact ring, hero typography, and compact technology strip. The photograph is never edited. The composition has been checked mathematically for the five requested viewport sizes; visual browser verification was unavailable in the execution environment.
