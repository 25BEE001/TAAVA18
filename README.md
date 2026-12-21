# TAAVA — Architecture · Interior · Landscape

Portfolio website for **TAAVA** ("architecture rooted in balance"), founded by Principal Architect **Ar. Akshata V**.

Built with semantic HTML5, modern CSS3, and vanilla JavaScript with zero build steps for direct deployment on **GitHub Pages**.

## Folder Structure

```text
taava-portfolio/
├── index.html
├── styles.css
├── script.js
├── sitemap.xml
├── README.md
└── assets/
    ├── ASSETS_CHECKLIST.txt
    └── (27 project JPGs listed in ASSETS_CHECKLIST.txt)
```

## Setup Before Publishing

1. **Add Portfolio Images:** Extract your renders and on-site photos from `WORK PORTFOLIO-TAAVA.pdf` into `./assets/` using the exact filenames listed in `assets/ASSETS_CHECKLIST.txt`.
2. **Connect Web3Forms:**
   - Go to [web3forms.com](https://web3forms.com/) and generate a free access key for `taava.one18@gmail.com`.
   - Open `index.html` and replace `YOUR_WEB3FORMS_ACCESS_KEY` with your real key.
3. **Update Sitemap URL:** Replace `https://yourusername.github.io/taava-portfolio/` in `sitemap.xml` with your actual GitHub Pages URL.
4. **Deploy on GitHub Pages:** Push this folder to a GitHub repository, then open **Settings → Pages → Deploy from a branch (`main` / `/root`)**.
