export function resolveBasePath(value: string | undefined): string {
  const path = value?.trim();
  if (!path || path === "/") return "/";
  return `/${path.replace(/^\/+|\/+$/g, "")}/`;
}
