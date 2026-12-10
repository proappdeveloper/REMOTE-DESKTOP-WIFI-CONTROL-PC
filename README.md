# Remote Desktop:WiFi Control PC — Vercel Landing Page

Static landing page, Privacy Policy (`/privacy`), and direct `WiFiPCRemote.Host.exe` downloader for **Remote Desktop:WiFi Control PC** by **Developer Rubel**.

## Structure

- `public/index.html` — Main landing page (all features, screenshots, security overview, Windows Host setup downloader)
- `public/privacy.html` — Google Play–compliant Privacy Policy (`/privacy`)
- `public/styles.css` & `public/app.js` — Deep Slate + Electric Cyan + Emerald Green theme with Dark/Light system auto-detection
- `public/downloads/WiFiPCRemote.Host.exe` — Single-file Windows 10/11 x64 host executable
- `public/assets/` — App icon, feature graphic, and app screenshots
- `vercel.json` — Clean URLs (`/privacy`), download headers, and security headers

## Deploy to Vercel

### Option 1: Vercel CLI
```bash
cd Website
npx vercel --prod
```

### Option 2: Vercel Dashboard (Git Import)
1. Import this repository in Vercel.
2. Set **Root Directory** to `Website`.
3. Set **Framework Preset** to `Other`.
4. Set **Output Directory** to `public` (no build command needed).
5. Click **Deploy**.
