export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/industries'
  | '/leadership'
  | '/contact'
  | '/privacy-policy'
  | '/terms';

const KNOWN_ROUTES = new Set<RoutePath>([
  '/',
  '/about',
  '/services',
  '/industries',
  '/leadership',
  '/contact',
  '/privacy-policy',
  '/terms',
]);

export function normalizePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (KNOWN_ROUTES.has(cleaned as RoutePath)) {
    return cleaned as RoutePath;
  }
  return '/';
}
