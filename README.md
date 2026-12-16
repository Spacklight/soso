# River Dee Hair Experts — Redesigned Salon Website Concept

A contemporary, mobile-first website concept prepared by **MIYONI Technologies** for **River Dee Hair Experts** (City Mall, Kamuzu Procession Road, Area 6, Lilongwe, Malawi).

> **Demonstration Notice:** This static website is a customized concept presentation built with HTML5, CSS3, and Vanilla JavaScript. It incorporates River Dee Hair Experts' authentic salon photograph as its centerpiece and uses the publicly listed telephone number (`+265 884 30 96 82`), while avoiding unverified claims, invented prices, or fabricated social/email accounts.

---

## Included Files

- `index.html` — Semantic HTML5 layout featuring the authentic salon hero, About section, editable service cards (`Contact us for pricing.`), gallery + lightbox, location/call/WhatsApp controls, and demonstration appointment enquiry form.
- `style.css` — Pure CSS3 styling in deep charcoal, black, warm cream, white, and subtle gold accents, built mobile-first.
- `script.js` — Vanilla JavaScript for responsive mobile navigation, gallery filtering, accessible lightbox controls, WhatsApp availability confirmation, and enquiry form validation.
- `assets/images/river-dee-authentic.jpg` — Authentic photograph of River Dee Hair Experts cropped directly from the supplied business image so both barber and client remain visible.
- `assets/images/hero-salon.jpg` — Clearly labelled concept studio placeholder for future salon photography.
- `CNAME` — Custom domain record (`soso.de5.net`).

---

## GitHub Pages Compatibility

All stylesheet, script, and image paths use relative `./` references so the site works smoothly both at:
- `https://spacklight.github.io/soso/`
- Custom domain (`soso.de5.net` via `CNAME`)

To publish updates to GitHub Pages, commit `index.html`, `style.css`, `script.js`, `README.md`, `CNAME`, and `assets/` to the repository root (`main` branch).

---

## Customizing Before Launch

1. **Services & Pricing:** Edit or remove `<article class="service-card">` blocks in `index.html` and matching `<option>` items in `#requested-service`.
2. **Gallery:** Replace the concept placeholder slot with additional verified photographs from River Dee Hair Experts inside `assets/images/`.
3. **Contact Details:** Add a confirmed email address or social media links inside `#contact` and `<footer>` once provided by the salon.
4. **Enquiry Backend:** Connect `#enquiry-form` to a form service or booking backend before accepting live online bookings.
