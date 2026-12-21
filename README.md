# Faizan Ansari: Portfolio

Live: https://faizanansari.vercel.app

Portfolio of Faizan Ansari, Full Stack Developer (React Native, React.js, Node.js). Built with React,
styled-components, deployed on Vercel.

## Run locally

```bash
npm install
npm start
```

## Test and build

```bash
npm test -- --watchAll=false
npm run build
```

## Update the content

All text, skills, experience and projects live in
[`src/data/constants.js`](src/data/constants.js). Replace
`public/Faizan_Ansari_Software_Developer.pdf` to update the resume.

The contact form sends mail through [EmailJS](https://www.emailjs.com/); the
IDs are at the top of `src/components/sections/Contact.jsx`.

## Deploy

Every push to `main` is deployed by Vercel. The CI build treats warnings as
errors, so run `CI=true npm run build` before pushing.
