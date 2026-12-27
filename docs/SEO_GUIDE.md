# SEO, GEO & AEO Configuration Guide

## Included Files

- `frontend/index.html` — Meta title, description, canonical URL (`https://edu.skilldem.com/`), Open Graph, Twitter Card, and JSON-LD structured data (`EducationalOrganization`, `WebSite`, `BreadcrumbList`).
- `frontend/public/robots.txt` — Allows public indexing, disallows `/admin` and `/api/`, references sitemap.
- `frontend/public/sitemap.xml` — Lists canonical public routes.
- `frontend/public/llms.txt` — Concise, factual summary for AI answer engines and crawlers.

## Ongoing Maintenance

1. Once verified contact details (email, phone, address, social profiles) are finalized, add them via `VITE_*` environment variables and optionally mirror them in `index.html` JSON-LD (`contactPoint` / `sameAs`).
2. Never add fabricated ratings, reviews, student counts, or accreditation claims to visible text or JSON-LD.
3. Submit `https://edu.skilldem.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools after DNS and HTTPS are live.
