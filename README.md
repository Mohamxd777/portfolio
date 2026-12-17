# Mohammad Ahmad Ezzat — Portfolio

A freelance portfolio offering websites, small business apps, and AI prototypes, with a complete project portfolio. Built with HTML, CSS, and JavaScript for GitHub Pages.

The design follows the existing Nebrix Commerce OS brand: navy `#0a0f23`, blue `#1e3cff`, cyan `#00e5ff`, violet `#7a3cff`, and silver `#f2f4f8`. DM Sans and Manrope load from Google Fonts with local sans-serif fallbacks. The site keeps Mohammad Ezzat as the personal freelance identity.

The page includes services, projects, an introduction, a three-step working process, and LinkedIn contact links. Project descriptions identify personal/university work and preserve contribution credits and planning-stage status.

## Preview locally

Open `index.html` directly, or serve the folder:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000.

## Projects

Includes TRAX, SAR Slick Lab, MNIST Digit Recognizer, Commerce OS, Cube Guide (public preview), FoodCare, Brain Tumor Detection (planning stage), and this portfolio. Descriptions and contribution notes are based on the public repository READMEs. The GitHub profile README repository is represented by the profile link rather than a separate project card.

Project artwork is illustrative CSS, not product screenshots. All project content is in `index.html`, so projects remain readable without JavaScript. `script.js` adds category filters and the current footer year. No API tokens, runtime requests for project data, or build process are required.

## Update content

Add or edit a `.project-card` in `index.html`. Set `data-category` to `ai` or `software`, and update the initial `#project-count` text. Keep project status and contribution statements accurate. Styles and responsive breakpoints are in `styles.css`.

## Deploy

In GitHub repository Settings → Pages, select **Deploy from a branch**, then **main** and **/ (root)**. The site is expected at https://mohamxd777.github.io/portfolio/ after publishing.

## Appearance

Use the Dark theme toggle in the header to switch between light and dark appearances. The site follows the system preference until a theme is chosen, then remembers that choice in browser storage when available. `theme.js` applies the preference before CSS loads to avoid a flash of the wrong theme.
