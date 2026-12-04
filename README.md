# PisoPulse Website

Official product information site for PisoPulse, a centralized coin-operated timer and management system for PisoNet businesses, internet cafés, and computer rental shops. The site is a static React 19, TypeScript, Vite, and Tailwind CSS application. It does not contain the PisoPulse server or client software, a database, or a contact-form backend.

## Run locally

Use Node.js 24 and npm:

Do not open the source `index.html` by double-clicking it (`file:///...`). It is a Vite entry that loads React and TypeScript modules, which need to be served over HTTP. Start the local server below and open the localhost URL it prints.

```powershell
npm ci
npm run dev
```

Both commands require Node.js to be available in PowerShell. If `node` is not recognized, install Node.js 24 (which includes npm), close PowerShell, and open a new window so its PATH updates. If `npm` alone is unavailable but `node` works and the project dependencies are installed, start Vite directly:

```powershell
.\node_modules\.bin\vite.cmd --host 127.0.0.1 --port 5173
```

Then open `http://127.0.0.1:5173/` in your browser. Stop the local server with `Ctrl+C`.

Run the code checks and production build:

```powershell
npm run lint
npm run typecheck
npm run test:run
npm run build
npm run preview
```

## Product evidence and limits

The two supplied product files are frontend interfaces. The admin file shows screens for live workstation/session status, coin-acceptor health, coin rates, coin insertion and transaction history, overall/per-PC/per-member sales reports, member points, server OTA, client builds, shutdown settings, and workstation Spectate/remote-control controls. The client file shows server/coinslot status, the current shared-slot reservation and wait notice, session/timer screens, and onboarding UI.

The server implementation was not supplied. Website copy therefore distinguishes what is visible in those interfaces from behavior that must be confirmed in the server and a released client. Automatic stale-reservation recovery, hardware support, licensing scope, pricing, installer availability, and support contacts remain unconfirmed. The browser coinslot demo is a local simulation only.

Guides in `docs/` are Markdown and intentionally marked as coming soon until procedures are verified. Product links, public contact details, release repository, and pricing are centralized in `src/data/siteConfig.ts` and the optional environment variables.

## Configure product details

Copy `.env.example` to `.env.local` for local development. Set only information approved for public display:

- `VITE_RELEASE_REPOSITORY=OWNER/REPOSITORY` enables the public GitHub Releases lookup.
- `VITE_SUPPORT_EMAIL`, `VITE_FACEBOOK_URL`, `VITE_MESSENGER_URL`, and `VITE_GITHUB_ISSUES_URL` add confirmed support channels.
- `VITE_SITE_URL` sets canonical and social metadata; `BASE_PATH` sets Vite's GitHub Pages path prefix.

The release page only links Windows `.exe` or `.msi` assets whose filenames contain `server` or `client`. It does not invent download URLs. A matching SHA-256 asset is linked when an official release includes one.

On GitHub, configure the repository Actions variables `RELEASE_REPOSITORY`, `SUPPORT_EMAIL`, `FACEBOOK_URL`, `MESSENGER_URL`, `GITHUB_ISSUES_URL`, `SITE_URL`, or `BASE_PATH` as needed. These are public site settings, not secrets. Leave them unset until the owner confirms the details.

## Deploy to GitHub Pages

The `.github/workflows/deploy.yml` workflow runs on pushes to `main` and manual dispatch. It installs the npm lockfile, lints, type-checks, runs tests, builds the site, then deploys `dist` to GitHub Pages. Deployment is a separate job and only runs after every build check succeeds.

1. Create an empty GitHub repository. On GitHub Free, choose a public repository for Pages. Published Pages websites are publicly accessible.
2. In a terminal in this folder, initialize and push the site:

   ```powershell
   git init -b main
   git add .
   git commit -m "Build PisoPulse product website"
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   If the folder is already connected to the target GitHub repository, skip `git init` and `git remote add origin`.

3. On GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Open **Actions**, wait for **Verify and Deploy PisoPulse Website** to complete, and use the Pages URL shown by the deployment job.

For the default project-site URL, the workflow derives the base path and public site URL from the repository name and owner. It automatically uses `/` and the owner root URL for a repository named `OWNER.github.io`. For a custom domain, set the repository Actions variables `BASE_PATH=/` and `SITE_URL=https://your-domain/` before the next build.

The current project-site deployment is at `https://kenpachi1315.github.io/pisopulse/`. After transfer to the `PisoPulse` organization and rename to `pisopulse.github.io`, the root Pages URL will be `https://pisopulse.github.io/`. Future pushes to `main` repeat the checks and deploy only after a successful build.

## Owner-supplied information before public launch

- Confirmed server-side behavior for reservation ownership, shutdown recovery, coin rates, locks, and remote control.
- Supported Windows versions, hardware models, network requirements, and installation prerequisites.
- Public GitHub release repository and actual Server/Client installers with release notes and checksums.
- Final edition limits, pricing, activation method, and license terms.
- Real product screenshots from a released build.
- Approved support email and official social/community URLs.
- Final site URL/custom domain and reviewed privacy notice and terms.
