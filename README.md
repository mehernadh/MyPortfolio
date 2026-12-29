# Karumuri Mehernadh · Midnight

This portfolio uses React 19, Vite 7 and a locally bundled DM Sans font. The production build renders the text to static HTML and mounts React for interaction. No API keys, mail server or database are required.

## Run locally

Use Node.js 22.12 or later and npm. From the folder containing package.json, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The alias `npm start` also starts the development server.

## Test and build

```sh
npm test
npm run build
npm run preview
```

The build produces two versions.

- Publish the **contents of dist/** to a static host. Keep index.html, assets/ and THIRD-PARTY-NOTICES.txt together. Asset URLs are relative, so a subdirectory works as well.
- Open **Portfolio.html** directly in a modern browser for an offline copy. It contains the scripts, illustrations, stylesheet and font. External links require network access. Email uses the visitor’s configured mail app.

The build also creates .ssr/ for prerendering. Keep that folder and node_modules/ out of the published site.

## Update content

- **src/profile.js** contains eight skill groups, credential titles, issuer names, verification URLs and the navigation command list. Set a credential link to null to hide its link. The ServiceNow Risk and Compliance credential has no supplied URL.
- **src/Sections.jsx** contains the employment timeline, research, community work and contact links.
- **src/Hero.jsx** contains the introduction and portfolio highlights. Update these alongside the timeline and credential list if your role or counts change.
- **src/App.jsx** manages navigation, terminal input and the mobile menu. The terminal only navigates to predefined sections. It never executes commands or sends input to a server.
- **src/globe.js** draws the animated globe. The connections from Hyderabad are illustrative. The site respects the reduced-motion preference and provides a pause control.
- **src/style.css**, **src/assets/** and **index.html** contain the styling, local artwork and page metadata.

After editing, run the tests and build again. Before sharing, check the six credentials, the contact email and both professional profile links. Your email is visible on the published page.

## Browser checks

Check mobile and desktop navigation, open each Skills row, switch the animation off and on, and use the terminal commands `whoami`, `experience`, `skills`, `certs`, `achievements`, `community` and `contact`. Escape closes the terminal and the mobile menu.

See THIRD-PARTY-NOTICES.txt for the bundled React, React DOM, Scheduler and DM Sans licenses.
"# MyPortfolio" 
