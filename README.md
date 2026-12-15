# garywaite

[garywaite.net](https://garywaite.net/) is the personal site of Gary Waite.

## Local preview

From the repository root, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000/).

- [`index.html`](index.html): the page.
- [`style.css`](style.css): the encrypted terminal theme.
- [`decode.js`](decode.js): the heading decode effect. The text is in the HTML, so the page reads fine without it, and it is skipped under `prefers-reduced-motion`.
- [`vercel.json`](vercel.json): security headers.
- [`llms.txt`](llms.txt): a Markdown summary of the page for AI tools ([llmstxt.org](https://llmstxt.org/)).

No build step, no package install, no third-party requests.

The site is hosted on Vercel and deploys from `main`.
