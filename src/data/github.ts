// Pulls profile data from the GitHub API when the site is built.
// Values update on every build; if GitHub can't be reached, the fallbacks are used.

import fallbackAvatar from "../assets/avatar.jpg";

export const githubUser = "artemk-dev";

type GitHubProfile = {
  // Remote URL from GitHub, or the bundled fallback image
  avatar: string | ImageMetadata;
  publicRepos: number;
};

// Resolves a GitHub avatar URL to its final avatars.githubusercontent.com URL
// and appends an ETag-based query parameter so Astro emits a new immutable
// /_astro/ filename whenever the avatar image changes.
async function resolveAvatarUrl(rawUrl: string): Promise<string | null> {
  try {
    const res = await fetch(rawUrl, {
      method: "HEAD",
      headers: { "User-Agent": "artemk.dev" },
    });
    if (!res.ok || !res.url.startsWith("https://avatars.githubusercontent.com/")) {
      return null;
    }
    const url = new URL(res.url);
    const etag = res.headers.get("etag")?.replace(/[^a-zA-Z0-9]/g, "");
    if (etag) {
      url.searchParams.set("cb", etag.slice(0, 12));
    }
    return url.href;
  } catch {
    return null;
  }
}

async function getProfile(): Promise<GitHubProfile> {
  const fallback = { avatar: fallbackAvatar, publicRepos: 17 };

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "artemk.dev",
    };
    const token = process.env.GITHUB_TOKEN?.trim();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(`https://api.github.com/users/${githubUser}`, {
      headers,
    });
    if (!res.ok) {
      const remaining = res.headers.get("x-ratelimit-remaining");
      throw new Error(
        `GitHub API responded ${res.status}${remaining !== null ? ` (rate limit remaining: ${remaining})` : ""}`,
      );
    }
    const data = await res.json();
    const avatarUrl = (await resolveAvatarUrl(data.avatar_url)) ?? data.avatar_url;
    return { avatar: avatarUrl, publicRepos: data.public_repos };
  } catch (error) {
    console.warn(`[github] Using fallback profile data: ${error}`);
    const avatarUrl = await resolveAvatarUrl(`https://github.com/${githubUser}.png`);
    return avatarUrl ? { ...fallback, avatar: avatarUrl } : fallback;
  }
}

export const github = await getProfile();
