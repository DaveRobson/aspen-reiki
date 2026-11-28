/** Prefix a root-relative path with the site's base path (needed on <owner>.github.io/<repo>/). */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path; // external, mailto:, #anchor …
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + path;
}
