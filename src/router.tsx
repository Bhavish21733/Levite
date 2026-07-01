import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const getPath = () => {
    const hash = window.location.hash;
    if (!hash || hash === '#') return '/';
    return hash.startsWith('#') ? hash.slice(1) : hash;
  };

  const [pathname, setPathname] = useState(getPath);

  useEffect(() => {
    const onHashChange = () => setPathname(getPath());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((to: string) => {
    window.location.hash = to;
    window.scrollTo(0, 0);
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function useLocation() {
  const { pathname } = useRouter();
  return { pathname };
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
}

export function Link({ to, children, className, style, onClick, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:')) {
      return;
    }
    e.preventDefault();
    navigate(to);
    onClick?.(e);
  };

  if (to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('tel:')) {
    return (
      <a href={to} className={className} style={style} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a
      href={`#${to}`}
      className={className}
      style={style}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  );
}

interface RouteConfig {
  path: string;
  element: ReactNode;
  exact?: boolean;
}

interface RoutesProps {
  routes: RouteConfig[];
}

function matchRoute(pathname: string, pattern: string): boolean {
  if (pattern === pathname) return true;
  if (pattern === '/' && pathname === '') return true;
  return false;
}

export function Routes({ routes }: RoutesProps) {
  const { pathname } = useRouter();
  const normalizedPath = pathname || '/';

  for (const route of routes) {
    if (route.path === '*') continue;
    if (matchRoute(normalizedPath, route.path)) {
      return <>{route.element}</>;
    }
  }

  const catchAll = routes.find(r => r.path === '*');
  return catchAll ? <>{catchAll.element}</> : null;
}
