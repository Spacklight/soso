# River Dee Hair Experts — Salon Website Concept

A mobile-first, luxury editorial website demonstration prepared by **MIYONI Technologies** for **River Dee Hair Experts** (City Mall, Kamuzu Procession Road, Lilongwe, Malawi).

> **Demonstration Notice:** This project is a customized frontend concept built strictly with static HTML5, CSS3, and Vanilla JavaScript for client review and direct GitHub Pages hosting. Unconfirmed phone numbers, email addresses, opening hours, social links, and service prices are intentionally left as clear placeholders.

---

## Included Files

- `index.html` — Semantic HTML5 structure, SEO & Open Graph metadata, responsive navigation, services, hairstyle gallery + lightbox, location details, and appointment enquiry form.
- `style.css` — Mobile-first CSS3 stylesheet featuring a black, warm beige, ivory, crisp white, and champagne gold palette with smooth transitions and accessible focus states.
- `script.js` — Vanilla JavaScript for mobile menu toggling, active scroll states, gallery category filtering, accessible lightbox controls, enquiry form validation, and configurable WhatsApp integration.
- `assets/images/` — Local optimized salon and hairstyle photography so the site loads reliably without external image hosts.
- `CNAME` — Configured for custom domain `soso.de5.net`.

---

## Customizing for Live Launch

### 1. Updating Services & Pricing
Open `index.html` and locate the `#services-grid` section. Each service is wrapped in an `<article class="service-card">` element:
- Edit the heading, description, or image inside any card.
- Replace `"Contact us for pricing"` with confirmed rates once finalized, or remove any `<article class="service-card">` block the salon does not offer.
- Update the matching `<option>` items inside `<select id="requested-service">` in the Appointment Enquiry section.

### 2. Updating Contact Details
Open `index.html` and replace the marked placeholders inside the `#contact` section and `<footer>`:
- Phone Number (`+265 [Insert Confirmed Salon Phone]`)
- Email Address (`[Insert Confirmed Salon Email]`)
- Opening Hours (`[Insert Confirmed Days & Hours]`)
- Social Channels (`[Insert Confirmed Instagram / Facebook Links]`)

### 3. Activating WhatsApp Enquiries
Open `script.js` and update `SALON_CONFIG.whatsappNumber` near the top of the file with digits only (country code + number, e.g., `'265999000000'`). Once populated, the WhatsApp button automatically links to `https://wa.me/...`.

### 4. Connecting a Real Enquiry Backend
The current `#enquiry-form` runs client-side validation and displays an honest frontend preview confirmation. Before accepting live bookings, connect `<form id="enquiry-form">` to a static-friendly form endpoint (such as Formspree, Basin, or a custom API) or submit directly to the salon's WhatsApp Business line.

---

## Deploying to GitHub Pages

1. Push `index.html`, `style.css`, `script.js`, `CNAME`, `README.md`, and the `assets/` folder to the root of a GitHub repository.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch** and select `main` (root `/`).
4. Verify the **Custom domain** field reads `soso.de5.net` (automatically read from `CNAME`) and enable **Enforce HTTPS** once DNS records resolve.
