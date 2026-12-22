# Kayfi Ajmi: portfolio

Personal portfolio site with projects, education, skills and contact details.
It is plain HTML, CSS and JavaScript with no build step.

**Live site:** https://kayfiajmi00.github.io/Datheon_Full_Stack_Web_Development_Internship/

## Features

- Interactive CPU scheduler with first come first served, shortest job first and round robin. It follows the C code in [OS-Resource-Manager-Simulator](https://github.com/kayfiajmi00/OS-Resource-Manager-Simulator).
- Project list with links to source code
- Light and dark themes. The first visit follows the system setting.
- Responsive layout, keyboard navigation and reduced motion support
- Search and social sharing metadata

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page content |
| `style.css` | Theme colors, layout and responsive rules |
| `app.js` | Theme, menu, scheduler display and copy button |
| `scheduler.js` | Scheduling algorithms |
| `404.html` | Not found page |
| `assets/` | CV, favicon and images |
| `tests/` | Scheduler tests |

## Run locally

```bash
git clone https://github.com/kayfiajmi00/Datheon_Full_Stack_Web_Development_Internship.git
cd Datheon_Full_Stack_Web_Development_Internship
```

Open `index.html` in a browser, or use the Live Server extension in Visual Studio Code.

## Checks

The tests need Node.js 22 or later.

```bash
node --test tests/*.test.js
npx html-validate@10 index.html 404.html
```

GitHub Actions runs both on every pull request.

## Deployment

GitHub Pages serves the root of the `main` branch. A merge to `main` updates the live site.

## Contact

- Email: kayfiajmi@gmail.com
- LinkedIn: https://linkedin.com/in/kayfi-ajmi-a5209a247
