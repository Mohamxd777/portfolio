# Mohammad Ahmad Ezzat — Portfolio

A responsive, dependency-free portfolio covering robotics, computer vision, machine learning, and software projects. Built with HTML, CSS, and JavaScript for GitHub Pages.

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
