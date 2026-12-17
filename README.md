# lexotalin.github.io
[![GitHub Pages](https://github.com)](https://github.io)

Personal website hosted on GitHub Pages at **https://lexotalin.github.io/**.

## Tech Stack
* **Frontend:** HTML5, CSS3 (Tailwind CSS), Vanilla JavaScript
* **Hosting & CI/CD:** GitHub Pages with automated HTML/CSS/JS minification via GitHub Actions

## Project Structure
```text
├── index.html          # Main entry point
├── style.css           # Stylesheets
├── script.js           # Scripts
├── fonts/              # Self-hosted web fonts
└── .github/workflows/  # Automated build & minification pipeline
```

## Local Development
Open `index.html` directly in a browser or serve the root folder locally:

```bash
npx serve .
```

## Deployment
Pushing to the `main` branch automatically triggers the GitHub Actions workflow to minify HTML, CSS, and JavaScript assets and deploy the build to GitHub Pages.
