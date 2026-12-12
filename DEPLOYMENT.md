# RELAY TOURNAMENT 2026 — GitHub Pages & Custom Domain Deployment Guide

This application is a 100% static Vite + React + TypeScript bundle designed for GitHub Pages with a custom domain. No runtime environment variables, secrets, or backend services are required.

## 1. Local Build Verification

```bash
npm ci
npm run build
```

The static site outputs to `dist/`.

## 2. GitHub Pages Source Configuration

1. Push this repository to GitHub with `main` as the default branch.
2. Open **Repository Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs automatically on pushes to `main` (and supports manual `workflow_dispatch`).

## 3. Custom Domain & CNAME Management

1. Edit `public/CNAME` and replace `www.YOUR-DOMAIN.com` with your actual custom domain (for example, `relay2026.yourdomain.com` or `yourdomain.com`).
2. Keep `base: "/"` in `vite.config.ts` so root-relative assets and routes work cleanly on the custom domain.
3. Also update the URLs in `public/sitemap.xml` and `public/robots.txt` to match your custom domain.

## 4. DNS Records & Domain Verification

### Option A: Subdomain (`www.yourdomain.com`)
Add a **CNAME** record at your DNS provider:
- **Host / Name**: `www`
- **Target / Value**: `<your-github-username>.github.io`

### Option B: Apex / Root Domain (`yourdomain.com`)
Add **A** records pointing to GitHub Pages IPv4 addresses:
- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

(Optional IPv6 **AAAA** records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.)

## 5. HTTPS Activation

1. In **Repository Settings → Pages → Custom domain**, enter your custom domain and wait for the DNS check to pass.
2. Enable **Enforce HTTPS** once the SSL certificate has provisioned.

## 6. Nested Route Support

Nested routes such as `/teams/harijith`, `/rules`, and `/schedule` work on direct load and browser refresh via `public/404.html` and the route restoration script in `index.html`.
