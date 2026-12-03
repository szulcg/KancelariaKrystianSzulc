/**
 * Turns Vite's `import.meta.env.BASE_URL` into a React Router basename.
 * Router basenames omit the trailing slash, except when the app is served
 * from the domain root.
 */
export function toRouterBasename(baseUrl: string): string {
  const trimmed = baseUrl.trim();
  if (trimmed === "" || trimmed === "/") {
    return "/";
  }
  return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed;
}
