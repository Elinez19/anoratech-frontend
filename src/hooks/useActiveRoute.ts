import { usePathname } from 'next/navigation';

export const useActiveRoute = () => {
  const pathname = usePathname();

  const isActiveRoute = (href: string): boolean => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  const getActiveRouteClass = (href: string, activeClass: string, inactiveClass: string): string => {
    return isActiveRoute(href) ? activeClass : inactiveClass;
  };

  const isExactRoute = (href: string): boolean => {
    return pathname === href;
  };

  return {
    pathname,
    isActiveRoute,
    getActiveRouteClass,
    isExactRoute,
  };
};