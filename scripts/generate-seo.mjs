import { mkdir, readFile, writeFile } from "node:fs/promises";
import { log } from "node:console";
import path from "node:path";
import { URL } from "node:url";
import { fileURLToPath } from "node:url";
import process from "node:process";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(projectRoot, "dist");
const repository = process.env.GITHUB_REPOSITORY ?? "";
const repositoryOwner = process.env.GITHUB_REPOSITORY_OWNER ?? "";

function inferSiteUrl() {
  const configured = process.env.SITE_URL || process.env.VITE_SITE_URL;
  if (configured) return configured;
  if (!repositoryOwner || !repository.includes("/")) return "";
  const repoName = repository.split("/")[1];
  return repoName.toLowerCase() === `${repositoryOwner}.github.io`.toLowerCase()
    ? `https://${repositoryOwner}.github.io/`
    : `https://${repositoryOwner}.github.io/${repoName}/`;
}

const rawSiteUrl = inferSiteUrl();
if (!rawSiteUrl) {
  log("SITE_URL is unset; canonical URL and sitemap are omitted until the public site address is configured.");
  process.exit(0);
}

const parsedSiteUrl = new URL(rawSiteUrl);
if (!/^https?:$/.test(parsedSiteUrl.protocol)) throw new Error("SITE_URL must use http or https.");
if (!parsedSiteUrl.pathname.endsWith("/")) parsedSiteUrl.pathname += "/";
const siteUrl = parsedSiteUrl.toString();
const indexPath = path.join(dist, "index.html");
let html = await readFile(indexPath, "utf8");
const canonical = `<link rel="canonical" href="${siteUrl}">`;
const ogUrl = `<meta property="og:url" content="${siteUrl}">`;
const ogImage = `<meta property="og:image" content="${new URL("images/social-card.svg", siteUrl).toString()}">`;
html = html.replace(/<link\s+rel="canonical"[^>]*>/i, "");
html = html.replace(/<meta\s+property="og:url"[^>]*>/i, "");
html = html.replace(/<meta\s+property="og:image"[^>]*>/i, "");
html = html.replace("</head>", `  ${canonical}\n    ${ogUrl}\n    ${ogImage}\n  </head>`);
await writeFile(indexPath, html);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}</loc></url></urlset>\n`;
await writeFile(path.join(dist, "sitemap.xml"), sitemap);
const robotsPath = path.join(dist, "robots.txt");
await mkdir(dist, { recursive: true });
const robots = await readFile(robotsPath, "utf8").catch(() => "User-agent: *\nAllow: /\n");
await writeFile(robotsPath, `${robots.trim()}\nSitemap: ${new URL("sitemap.xml", siteUrl).toString()}\n`);
log(`Generated canonical metadata and sitemap for ${siteUrl}`);
