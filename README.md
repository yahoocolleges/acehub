# ACEHUB — starter website

Static HTML/CSS/Vanilla JavaScript starter for **acehub.ir**.

## Local preview
Open `index.html` in a browser. For best results, use a local static server or VS Code Live Server.

## Deploy to Cloudflare Pages
1. Create a GitHub repository and upload the contents of this folder (not the enclosing folder).
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository.
4. Framework preset: **None**.
5. Build command: leave empty.
6. Build output directory: `/` (or `.` if the dashboard requests a relative directory).
7. Deploy.
8. In the Pages project, add `acehub.ir` as a custom domain and follow the DNS instructions Cloudflare displays.
9. Optionally add `www.acehub.ir` and configure a redirect to the preferred canonical domain.

Do not change existing DNS records blindly. Check the current records and Cloudflare's exact instructions first.

## Current contents
- Responsive English-first homepage with Persian language toggle
- Searchable resource cards
- Academic documents and university correspondence landing pages
- Initial academic CV and admission inquiry guidance
- Basic SEO metadata, sitemap, robots.txt and 404 page

## Important notes
- The Persian toggle currently translates the homepage interface only; individual guide pages are English-first and need reviewed Persian translations.
- The homepage uses Google Fonts as a convenience. For a fully self-hosted/no-third-party-request version, download and self-host properly licensed font files or remove the font import.
- No AI API, paid service, database, analytics or user-data collection is included.
- The listed email address `hello@acehub.ir` is a proposed contact address, not a configured mailbox.
- Review all content for the target institution and country before using it in a real application.
