# Mohammad Arshiyan portfolio

Use Node 24 and npm. Run commands from this directory.

- `npm ci` installs the locked dependencies.
- `npm run dev` starts Vite.
- `npm run format` formats the source.
- `npm run lint` checks TypeScript with ESLint.
- `npm run build` checks types and builds dist.
- `npm run preview` serves dist locally.

## Editing

Edit src/data/profile.ts for identity, contact, skills, career, studies, projects and request stages. Keep the four featured project entries in demo order or adjust src/sections/Work.tsx. Update index.html sharing metadata and JSON-LD alongside identity changes. The résumé at public/resume.pdf is a phone-redacted copy. Review replacement PDFs including embedded links before release.

Edit moreWork for the filterable project index. Only entries matching the public snapshot receive links. The site uses a local GitHub snapshot as its offline cache. Refresh src/data/repos.json in PowerShell using the following command, review for public content and rebuild.

```powershell
$repos = Invoke-RestMethod 'https://api.github.com/users/arshiyan2209/repos?sort=pushed&per_page=100'
if ($repos.Count) {
  $repos | Where-Object { -not $_.private } | Select-Object name,language,pushed_at,description | ConvertTo-Json -AsArray | Set-Content -Encoding utf8 src/data/repos.json
}
```

Use PowerShell 7 for -AsArray. No GitHub credentials or live service keys are required. Repository dates show last push. The simulations use fictional data and never submit the URL, verify a real pass or place a trade.

## Deployment

Select this directory as the Vercel or Netlify project root, use Vite, Node 24, build with npm run build and serve dist at the domain root. Set SITE_URL to the full HTTPS origin before building. The sitemap and robots file use SITE_URL, then VERCEL_PROJECT_PRODUCTION_URL or Netlify URL, then localhost for local preview. Check dist/sitemap.xml before publishing. No backend or rewrites required.

## Regression checks

Use desktop and narrow mobile widths. Tab through navigation, layer controls, skills, project tabs, simulations and contact actions. Scroll through the eight request stages, pause and replay. Check reduced motion, résumé download, copy confirmation, email target and GitHub links. Verify on physical devices and run Lighthouse on the final host.

