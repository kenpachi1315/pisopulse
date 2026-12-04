export type ReleaseAsset = {
  name: string;
  browser_download_url: string;
};

export type GitHubRelease = {
  tag_name: string;
  name: string | null;
  published_at: string | null;
  html_url: string;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  assets: ReleaseAsset[];
};

export type ReleaseDownload = {
  version: string;
  releaseDate: string | null;
  releaseNotesUrl: string;
  downloadUrl: string;
  fileName: string;
  checksumUrl: string | null;
};

export type ReleaseManifest = {
  server: ReleaseDownload | null;
  client: ReleaseDownload | null;
  releasesUrl: string;
};

function findProductAsset(releases: GitHubRelease[], product: "server" | "client"): ReleaseDownload | null {
  for (const release of releases) {
    const installer = release.assets.find(
      (asset) => asset.name.toLowerCase().includes(product) && /\.(exe|msi)$/i.test(asset.name),
    );
    if (!installer) continue;

    const checksum = release.assets.find(
      (asset) =>
        asset.name.toLowerCase().includes(product) &&
        /(?:sha256|sha-256|\.sha256|checksums?)/i.test(asset.name),
    );

    return {
      version: release.name || release.tag_name,
      releaseDate: release.published_at,
      releaseNotesUrl: release.html_url,
      downloadUrl: installer.browser_download_url,
      fileName: installer.name,
      checksumUrl: checksum?.browser_download_url ?? null,
    };
  }
  return null;
}

export function parseRepository(value: string): { owner: string; repo: string } | null {
  const cleaned = value.trim().replace(/^https?:\/\/(?:www\.)?github\.com\//i, "").replace(/\.git$/i, "").replace(/\/$/, "");
  const [owner, repo, extra] = cleaned.split("/");
  if (!owner || !repo || extra) return null;
  return { owner, repo };
}

export async function getReleaseManifest(repository: string, fetcher: typeof fetch = fetch): Promise<ReleaseManifest> {
  const parsed = parseRepository(repository);
  if (!parsed) throw new Error("Add the official public release repository to the site configuration.");

  const releasesUrl = `https://github.com/${parsed.owner}/${parsed.repo}/releases`;
  const response = await fetcher(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}/releases?per_page=20`, {
    headers: { Accept: "application/vnd.github+json" },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Official releases could not be loaded right now.");

  const releases = (await response.json()) as GitHubRelease[];
  const published = releases.filter((release) => !release.draft && !release.prerelease);
  return {
    server: findProductAsset(published, "server"),
    client: findProductAsset(published, "client"),
    releasesUrl,
  };
}
