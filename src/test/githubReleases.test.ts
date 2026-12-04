import { describe, expect, it, vi } from "vitest";
import { getReleaseManifest, parseRepository, type GitHubRelease } from "../lib/githubReleases";

function release(overrides: Partial<GitHubRelease> = {}): GitHubRelease {
  return {
    tag_name: "v1.2.0",
    name: "PisoPulse 1.2.0",
    published_at: "2026-10-01T00:00:00Z",
    html_url: "https://github.com/example/pisopulse/releases/tag/v1.2.0",
    body: "Release notes",
    draft: false,
    prerelease: false,
    assets: [],
    ...overrides,
  };
}

describe("public GitHub releases", () => {
  it("accepts repository slugs and HTTPS repository URLs", () => {
    expect(parseRepository("owner/project")).toEqual({ owner: "owner", repo: "project" });
    expect(parseRepository("https://github.com/owner/project.git")).toEqual({ owner: "owner", repo: "project" });
    expect(parseRepository("not-a-repository")).toBeNull();
  });

  it("only exposes published Windows installers with matching product names", async () => {
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        release({
          assets: [
            { name: "PisoPulse-Server-1.2.0.exe", browser_download_url: "https://release.example/server.exe" },
            { name: "PisoPulse-Server-1.2.0.sha256", browser_download_url: "https://release.example/server.sha256" },
            { name: "PisoPulse-Client-1.2.0.msi", browser_download_url: "https://release.example/client.msi" },
            { name: "source.zip", browser_download_url: "https://release.example/source.zip" },
          ],
        }),
        release({ tag_name: "v2-beta", draft: false, prerelease: true, assets: [{ name: "Client-preview.exe", browser_download_url: "https://release.example/preview.exe" }] }),
      ],
    });

    const result = await getReleaseManifest("owner/project", fetcher as unknown as typeof fetch);
    expect(result.server?.fileName).toBe("PisoPulse-Server-1.2.0.exe");
    expect(result.server?.checksumUrl).toBe("https://release.example/server.sha256");
    expect(result.client?.fileName).toBe("PisoPulse-Client-1.2.0.msi");
    expect(result.releasesUrl).toBe("https://github.com/owner/project/releases");
  });

  it("does not return source archives as installers and handles unavailable repos", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => [release({ assets: [{ name: "source.zip", browser_download_url: "https://release.example/source.zip" }] })] });
    const result = await getReleaseManifest("owner/project", fetcher as unknown as typeof fetch);
    expect(result.server).toBeNull();
    expect(result.client).toBeNull();
    await expect(getReleaseManifest("", fetcher as unknown as typeof fetch)).rejects.toThrow(/official public release repository/i);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("surfaces GitHub API failures without inventing a download URL", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: false, status: 404 });
    await expect(getReleaseManifest("owner/project", fetcher as unknown as typeof fetch)).rejects.toThrow(/could not be loaded/i);
  });
});
