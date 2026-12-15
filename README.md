# Developer Portfolio — Yair Stein (`yair-stein`)

A fast, static bilingual (English LTR / Hebrew RTL) developer portfolio showcasing public GitHub projects, complete with a dedicated phone-frame showcase for the `phone-pro` Android app, automatic APK download links, and QR code generation.

## How It Works
- **Avoiding GitHub API Rate Limits:** A scheduled and push-triggered GitHub Action (`.github/workflows/update.yml`) runs `scripts/fetch-github.mjs` to fetch public repositories, language breakdowns, and latest releases, storing the aggregated data in `data/repos.json`.
- **Centralized Configuration:** Personal settings and project overrides are managed in `config.js`.

## Quick Customization (`config.js`)
1. **Email & LinkedIn:** Update `linkedin`, `emailUser`, and `emailDomain` under `CONFIG.profile.links`.
2. **Android App (`phone-pro`) Screenshots:**
   - Place screenshot files (PNG/JPG/WebP) in `assets/screenshots/`.
   - Add their paths under `repoOverrides['phone-pro'].screenshots` in `config.js`.
3. **Automatic APK Download + QR Code:**
   - Open the `phone-pro` repository on GitHub → **Releases** → **Create a new release**.
   - Attach the `.apk` file and publish the release.
   - On the next sync (or after running `node scripts/fetch-github.mjs` locally / **Run workflow** in GitHub Actions), the APK download button, version tag, file size, and QR code appear automatically on the site.

## Local Development
Because the site uses ES Modules and `fetch('./data/repos.json')`, serve it through a local HTTP server rather than opening `file://` directly:

```bash
# Optional: refresh repository data from GitHub (data/repos.json is already present)
node scripts/fetch-github.mjs

# Start a local server
npx serve .
# Or with Python:
python -m http.server 8080
