# Deploying

The site is hosted on **Vercel**, connected to this GitHub repo. Every push to `main` builds and deploys automatically. Settings live in `vercel.json` (Astro, `npm run build`, output `dist`), so the Vercel dashboard needs no changes.

Current URL: https://kesh22.vercel.app (until the custom domain below is connected).

## Connect keshavsairam.me

1. **Buy the domain.** It was unregistered as of 30 Nov 2026. The [GitHub Student Developer Pack](https://education.github.com/pack) has included a free `.me` for a year via Namecheap; otherwise use Vercel (Domains → Buy), Cloudflare Registrar, Namecheap or Porkbun.
2. **Add it to the project:** Vercel → your project → **Settings → Domains** → add `keshavsairam.me`, and add `www.keshavsairam.me` as a redirect to it.
3. **Point DNS** as Vercel instructs (an `A` record for the apex and a `CNAME` for `www`), or use Vercel's nameservers if you bought it there. SSL is automatic.
4. **Rename the Vercel project** (optional): Settings → General → Project Name, e.g. `keshavsairam`. This changes the fallback `*.vercel.app` URL.

You don't need any code change. The site reads its production domain from Vercel at build time, so canonical URLs, link previews and the sitemap switch over on the next deploy.

## After launch

- Update the link everywhere recruiters look: LinkedIn (Contact info + Featured), GitHub profile "Website", resume header, email signature.
- Turn on **Vercel Web Analytics** (Project → Analytics) if you want visitor stats.
- Submit `https://keshavsairam.me/sitemap-index.xml` in Google Search Console so the site shows up when someone searches your name.

## Updating the resume

Replace `public/KeshavSairam_Resume.pdf` and push. Downloads are always saved as `KeshavSairam_Resume.pdf`.
