export function siteUrl() {
  const fromEnv = process.env.AUTH_URL?.trim();
  // Canonical production origin. Local/preview builds override via AUTH_URL.
  return fromEnv || "https://productpixl.com";
}
