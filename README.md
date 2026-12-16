# garywaite

[garywaite.net](https://garywaite.net/) is the personal site of Gary Waite.

## Local preview

From the repository root, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000/).

- [`index.html`](index.html): the page.
- [`404.html`](404.html): the missing-page response.
- [`style.css`](style.css): the encrypted terminal theme.
- [`decode.js`](decode.js): the heading decode effect. The text is in the HTML, so the page reads fine without it, and it is skipped under `prefers-reduced-motion`.
- [`vercel.json`](vercel.json): security headers and one-hour caching for static assets.
- [`llms.txt`](llms.txt): the identity sentence and contact details.

[Mobile](docs/screenshots/v1.1/390.png) and [desktop](docs/screenshots/v1.1/1440.png) screenshots for v1.1.

No build step, no package install, no third-party requests.

The site is hosted on Vercel and deploys from `main`.
