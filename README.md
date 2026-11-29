# Hagah website

The website for **Hagah**, a Bible meditation app: home page, Privacy Policy and Support.
Next.js 16 (App Router) + Tailwind CSS 4. Every page is static.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Deploy on Vercel

1. Import this repository in Vercel. The defaults (framework: Next.js) are correct.
2. Optional environment variables (Settings → Environment Variables), then redeploy:

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The live URL, e.g. `https://hagah.example.com`. Used in the sitemap, canonical links and social previews. Defaults to `https://hagah-app-website.vercel.app`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shows a contact email on the Support and Privacy pages. |
| `GOOGLE_SITE_VERIFICATION` | The code from Google Search Console's "HTML tag" method. |

## Pages

- `/` home
- `/privacy` Privacy Policy (use this URL in the Play Console)
- `/support` help and contact
- `/sitemap.xml`, `/robots.txt` generated for search engines
