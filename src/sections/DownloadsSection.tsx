import { useEffect, useState } from "react";
import { AlertCircle, Download, ExternalLink, FileDown, ShieldCheck } from "lucide-react";
import { productConfig } from "../data/siteConfig";
import { getReleaseManifest, type ReleaseDownload, type ReleaseManifest } from "../lib/githubReleases";

type LoadState = { status: "idle" | "loading" | "ready" | "error"; manifest: ReleaseManifest | null };

function ReleaseCard({ product, release, status }: { product: "Server" | "Client"; release: ReleaseDownload | null; status: LoadState["status"] }) {
  return (
    <article className="download-card">
      <div className="download-card-icon"><FileDown size={21} aria-hidden="true" /></div>
      <p className="eyebrow">WINDOWS APPLICATION</p>
      <h3>PisoPulse {product}</h3>
      {release ? (
        <>
          <dl className="release-meta">
            <div><dt>Latest version</dt><dd>{release.version}</dd></div>
            <div><dt>Release date</dt><dd>{release.releaseDate ? new Date(release.releaseDate).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "Not provided"}</dd></div>
            <div><dt>Installer</dt><dd>{release.fileName}</dd></div>
          </dl>
          <div className="download-actions">
            <a className="button button-primary" href={release.downloadUrl} rel="noreferrer" target="_blank"><Download size={16} /> Download installer</a>
            <a className="release-link" href={release.releaseNotesUrl} rel="noreferrer" target="_blank">Release notes <ExternalLink size={13} /></a>
          </div>
          <p className="checksum-line">SHA-256: {release.checksumUrl ? <a href={release.checksumUrl} rel="noreferrer" target="_blank">View checksum file</a> : "Not provided with this release"}</p>
        </>
      ) : (
        <div className="download-empty">
          <span className="status-badge">{status === "idle" ? "Repository not configured" : status === "loading" ? "Loading release details" : status === "error" ? "Release details unavailable" : "No installer published"}</span>
          <p>{status === "idle" ? "The owner has not configured an official public release repository." : status === "loading" ? "Checking for a public Windows installer in the official release assets." : status === "error" ? "Try the official release page again later." : `No public ${product.toLowerCase()} installer is available in the configured official releases.`}</p>
          <button className="button button-disabled" disabled type="button"><Download size={16} /> Download unavailable</button>
        </div>
      )}
    </article>
  );
}

export function DownloadsSection() {
  const [state, setState] = useState<LoadState>({ status: productConfig.githubRepository ? "loading" : "idle", manifest: null });

  useEffect(() => {
    if (!productConfig.githubRepository) return;
    let active = true;
    getReleaseManifest(productConfig.githubRepository)
      .then((manifest) => active && setState({ status: "ready", manifest }))
      .catch(() => active && setState({ status: "error", manifest: null }));
    return () => { active = false; };
  }, []);

  const isLoading = state.status === "loading";
  return (
    <section aria-labelledby="downloads-title" className="downloads-section section-pad" id="downloads">
      <div className="container">
        <div className="section-heading section-heading-split">
          <div><p className="eyebrow">Official builds only</p><h2 id="downloads-title">Downloads & <span>release notes.</span></h2></div>
          <p>Only installers published as release assets in the configured public repository appear here. Development builds and private assets stay off this page.</p>
        </div>
        {isLoading ? <p aria-live="polite" className="release-state">Checking the official public releases…</p> : null}
        {state.status === "idle" ? <p className="release-state"><AlertCircle size={17} /> Downloads will appear here when the owner configures the public release repository.</p> : null}
        {state.status === "error" ? <p aria-live="polite" className="release-state"><AlertCircle size={17} /> Official releases could not be reached. Please try again later.</p> : null}
        {state.status === "ready" && state.manifest && !state.manifest.server && !state.manifest.client ? (
          <p aria-live="polite" className="release-state"><AlertCircle size={17} /> No matching Server or Client installer was found in the official releases.</p>
        ) : null}
        <div className="download-grid">
          <ReleaseCard product="Server" release={state.manifest?.server ?? null} status={state.status} />
          <ReleaseCard product="Client" release={state.manifest?.client ?? null} status={state.status} />
        </div>
        {state.manifest ? <p className="all-releases-link"><a href={state.manifest.releasesUrl} rel="noreferrer" target="_blank">Browse all GitHub Releases <ExternalLink size={13} /></a></p> : null}
        <div className="security-note"><ShieldCheck size={18} aria-hidden="true" /><p><strong>Download safely.</strong> Use installers from the official release page and review the release notes. Verify a SHA-256 checksum when the release provides one.</p></div>
      </div>
    </section>
  );
}
