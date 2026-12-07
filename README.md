# Code as DAgger

Project page for **Code as DAgger: Teaching Robot Policies to Recover through Agentic Coding**.

Website: https://shunkaizhou.github.io/code-as-dagger/

## Local preview

Open `index.html` directly, or run `python -m http.server 8000 --bind 127.0.0.1` in this folder and visit http://127.0.0.1:8000.

## Editing

- `index.html`: title, authors, abstract, captions, and experiment summaries.
- `assets/style.css`: layout, typography, and colors sampled from the teaser.
- `assets/site.js`: figure enlargement and navigation.
- `assets/images/`: five figures exported directly from the supplied original PDFs as SVG, plus three vector tables from the manuscript. Text and line art remain vector-based; embedded photographs retain their source pixels. `teaser-social.png` is only the fallback image for social link previews.

The page is standalone HTML/CSS/JavaScript. It requires no build step, third-party scripts, or external font service. arXiv and Code intentionally remain disabled with “Coming soon” labels. When released, replace those buttons with links to the actual paper and code.

## GitHub Pages

Use the `ShunkaiZhou/code-as-dagger` repository. In Settings → Pages, select **Deploy from a branch**, branch **main**, folder **/ (root)**. `.nojekyll` enables direct static-file publishing.

The local `.tools` and `.preview` directories are ignored by Git and are not part of the website.
