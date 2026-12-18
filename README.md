# oltrix.tech

Official website for **Oltrix** — a software studio building AI solutions, SaaS products, websites, client software and academic projects.

- **Live product showcased:** [Shootline](https://shootline.app) — a calm video production workspace for content creators.
- **Phone:** +91 82899 03410
- **Email:** contactus@oltrix.tech

Built as a fast, dependency-free static site (HTML + CSS + a little vanilla JS). No build step, no framework — ideal for GitHub Pages.

---

## Project structure

```
.
├── index.html                  # The one-page website
├── 404.html                    # Custom "page not found" page
├── CNAME                       # Custom domain for GitHub Pages (oltrix.tech)
├── .nojekyll                   # Tells GitHub Pages not to run Jekyll
├── robots.txt                  # Search engine rules
├── sitemap.xml                 # Sitemap for search engines
├── assets/
│   ├── css/styles.css          # All styles (design tokens at the top)
│   ├── js/main.js              # Mobile menu, scroll reveal, FAQ, contact form
│   ├── favicon.svg             # Browser tab icon
│   ├── apple-touch-icon.png    # iOS home-screen icon
│   └── og-image.png            # Social share preview (1200×630)
└── README.md
```

## Preview locally

Just double-click `index.html`, or run a tiny local server from this folder:

```powershell
# Python (if installed)
python -m http.server 5500

# or Node.js
npx serve .
```

Then open <http://localhost:5500>. (The `404.html` page needs the local server to display correctly.)

## What to edit

| What | Where |
| --- | --- |
| Phone, email, WhatsApp, location | Search `8289903410` / `contactus@oltrix.tech` in `index.html` |
| Services, copy, FAQ | `index.html` (sections are clearly commented) |
| Colours, fonts, spacing | `assets/css/styles.css` → `:root` variables at the top |
| Social share image | Replace `assets/og-image.png` (1200×630 px) |
| Products under construction | The `lab-grid` block in `index.html` |

### Contact form

The form is static-host friendly: on submit it opens the visitor's email app with the message pre-filled and addressed to `contactus@oltrix.tech`. No backend is needed.

If you later want submissions delivered without opening the visitor's mail app, create a free form endpoint (e.g. [Formspree](https://formspree.io)) and replace the submit handler at the bottom of `assets/js/main.js`.

---

## Hosting on GitHub Pages (step by step)

### 1. Create the GitHub repository

1. Sign in to [github.com](https://github.com) and click **New repository**.
2. Repository name: `oltrix-website` (any name works).
3. Visibility: **Public** (required for free GitHub Pages).
4. Do **not** add a README, .gitignore or license (this folder already has files).
5. Click **Create repository**.

### 2. Push this folder to GitHub

From this folder in PowerShell:

```powershell
git remote add origin https://github.com/<YOUR-USERNAME>/oltrix-website.git
git push -u origin main
```

### 3. Turn on GitHub Pages

1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)**
3. Click **Save**.
4. Under **Custom domain**, type `oltrix.tech` and click **Save**.
   (The `CNAME` file in this repo already contains `oltrix.tech`.)
5. Wait a few minutes for the first deploy, then tick **Enforce HTTPS** once the certificate is issued.

### 4. Point the Hostinger domain to GitHub Pages

In [hPanel](https://hpanel.hostinger.com) → **Domains → oltrix.tech → DNS Zone** (make sure the domain uses Hostinger's nameservers, which is the default):

**Delete** any existing `A` records for `@` and any `CNAME` for `www` (these are Hostinger's parked-domain records — that's the "Parked Domain" page you currently see).

Then **add** these records:

| Type | Name / Host | Value / Points to | TTL |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153` | 3600 |
| A | `@` | `185.199.109.153` | 3600 |
| A | `@` | `185.199.110.153` | 3600 |
| A | `@` | `185.199.111.153` | 3600 |
| CNAME | `www` | `<YOUR-USERNAME>.github.io` | 3600 |

Optional IPv6 records (recommended):

| Type | Name / Host | Value / Points to |
| --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

DNS usually propagates in 15–60 minutes (may take up to 24 hours).

### 5. Receive email at contactus@oltrix.tech

DNS pointing to GitHub Pages only makes the **website** work. To actually receive email at `contactus@oltrix.tech`, you also need a mailbox:

- Hostinger hPanel → **Emails → Email Accounts** (Hostinger Email is a paid add-on; Google Workspace / Zoho Mail also work), **or**
- Forward only: set up email forwarding in hPanel to your personal inbox.

The email DNS records (MX / SPF / DKIM) are separate from the website A/CNAME records and do not conflict with them.

---

## Updating the site later

```powershell
git add .
git commit -m "Describe your change"
git push
```

GitHub Pages redeploys automatically in about 1–2 minutes.
