Warning: fs was declared with const; use let for reassignable variables.
# Hary Mardhika — Portfolio

A responsive professional portfolio for Quality Assurance and payment systems, served by a small Node.js static server. It uses native HTML, CSS, and JavaScript and does not need third-party packages.

## Run locally

```powershell
npm start
```

Open [http://localhost:3001](http://localhost:3001). To use another port, set the `PORT` environment variable before starting the server.

For automatic server restart while editing:

```powershell
npm run dev
```

## Project structure

```text
portfolio-landing/
├── package.json
├── README.md
├── .gitignore
└── src/
    ├── server/
    │   └── index.js
    └── public/
        ├── index.html
        ├── assets/
        │   ├── brand-mark.svg
        │   ├── favicon.svg
        │   ├── spptdln-mascot.png
        │   └── spptdln-mascot-garuda.png
        ├── scripts/
        │   └── main.js
        └── styles/
            └── main.css
```

## Content and privacy

The portfolio summarizes the professional experience described in the supplied CV and includes a linked QA Command Center automation project. It intentionally omits the home address and phone number. Review project wording and the contact email in `src/public/index.html` before publishing. Project cards are illustrative summaries; no company screenshots, customer data, or production details are included.

## Source layout

- `src/server/index.js` — local static file server.
- `src/public/index.html` — portfolio content and page structure.
- `src/public/styles/main.css` — visual system, responsive layout, and theme styles.
- `src/public/scripts/main.js` — mobile navigation, reveal effects, theme toggle, and email copy action.
- `src/public/assets/favicon.svg` — site favicon.
- `src/public/assets/brand-mark.svg` — shared header and footer logo.
- `src/public/assets/spptdln-mascot.png` — transparent SPPTDLN mascot artwork.
- `src/public/assets/spptdln-mascot-garuda.png` — alternate Garuda-inspired SPPTDLN mascot.
