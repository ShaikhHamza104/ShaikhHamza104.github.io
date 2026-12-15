# Mohd Hamza Shaikh — GenAI Developer Portfolio

Live GitHub Pages site: [https://shaikhhamza104.github.io/](https://shaikhhamza104.github.io/)

## Structure
- `index.html` — Semantic HTML5, Open Graph, Twitter Card, and JSON-LD `Person` metadata
- `styles.css` — Dark-first responsive CSS with light/dark theme support and `@media print` resume styling
- `app.js` — Data-driven project cards (`PROJECTS`), `View Details` `<dialog>` modal, theme toggle, and mobile navigation
- `assets/cricpulse-rivalry.png` — Live CricPulse Rivalry showcase screenshot
- `favicon.svg`, `robots.txt`, `sitemap.xml` — SEO and GitHub Pages assets

## Adding Future Projects or a Static Resume PDF
- Add new entries to `PROJECTS` in `app.js` (e.g., RAG, LangGraph, or MCP apps).
- **Download Resume** currently opens the print-to-PDF resume layout (`window.print()`). To serve a static PDF instead, place your PDF at `assets/resume.pdf` and replace `#resume-btn` with `<a class="btn" href="assets/resume.pdf" download>Download Resume</a>`.
