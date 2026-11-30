# D.A.D. Portfolio Clone (d-a-d.gr)

An exact, pixel-perfect, interactive offline/localhost clone of **[D.A.D. (Digital Artisan Dude)](https://d-a-d.gr/en/)**.

---

## 🚀 Quick Start

The local server is already running in the background on port `8080`.

Open your browser to:
- **English version (Home)**: [http://localhost:8080/en/](http://localhost:8080/en/)
- **Greek version (Home)**: [http://localhost:8080/](http://localhost:8080/)

### Starting / Restarting the Server

You can run the server anytime with Python or npm:

```bash
# Using Python
python3 server.py 8080

# Or using npm
npm start
```

---

## 📦 What Was Cloned

1. **Pages (All English & Greek routes)**:
   - English:
     - `/en/` (Home: interactive hero, falling leaves/petals, character, work showcase)
     - `/en/portfolio/` (All works & case studies)
     - `/en/portfolio/big-blue-tinos/`
     - `/en/portfolio/nous-yachting/`
     - `/en/portfolio/totos-oil-online-shop/`
     - `/en/portfolio/orthodontic-practice-voula/`
     - `/en/portfolio/arximastoras/`
     - `/en/portfolio/mgm-dining/`
     - `/en/profile/` (Profile, bio, philosophy, bamboo interactive animation)
     - `/en/skills/` (Skills catalog: Technical SEO, UI/UX Design, Website Redesign, Custom WordPress)
     - `/en/skills/technical-seo/`
     - `/en/skills/ui-ux-design/`
     - `/en/skills/website-redesign/`
     - `/en/skills/custom-wordpress/`
     - `/en/contact/` (Interactive ink trail contact form with responsive SVG/canvas)
     - `/en/privacy/` & `/en/terms-conditions/`
   - Greek (Accessible via the language toggle `EL / EN` in the navbar):
     - `/`, `/erga/`, `/profil/`, `/deksiotites/`, `/epikoinonia/`, `/oroi-chrisis/`, `/prostasia-dedomenon/`, etc.

2. **Assets & Media**:
   - WebGL shaders and Web Worker scripts (`wash-worker`, `stroke-worker`).
   - Dynamic sprites (swallows 1–3, butterflies 1–2 with separate wings and body, falling petals 1–5, windblown leaves 0–4 and amber leaf).
   - High-resolution responsive images (`srcset` / `sizes` from mobile to 4K displays).
   - Custom fonts (`Sporting Grotesque`, `Manrope Greek/Latin`, `Noto Sans JP`).
   - Custom stylesheets, CSS animations, and Vite JS modules with GSAP ScrollTrigger and Lenis smooth scrolling.

3. **Interactivity & Local APIs**:
   - Navigation links rewritten to local clean paths so that navigation stays on `localhost`.
   - Contact form endpoint `/wp-json/dad-site/v1/contact` mocked in `server.py` to seamlessly accept submissions and display the ink-drawn confirmation screen.
   - Cookie consent logger `/wp-json/dad-site/v1/consent` mocked in `server.py`.
   - Strict MIME type mappings for ES modules (`application/javascript`), web fonts, and webp images.
