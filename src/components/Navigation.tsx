import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';

interface NavigationContextType {
  path: string;
  navigate: (to: string) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  // Read initial path, default to '/'
  const [path, setPath] = useState(() => {
    const current = window.location.pathname || '/';
    // Clean trailing slash if not root
    return current !== '/' && current.endsWith('/') ? current.slice(0, -1) : current;
  });

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string) => {
    const cleanTo = to !== '/' && to.endsWith('/') ? to.slice(0, -1) : to;
    window.history.pushState(null, '', cleanTo);
    setPath(cleanTo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <NavigationContext.Provider value={{ path, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}

interface LinkProps {
  to: string;
  className?: string;
  children: ReactNode;
  id?: string;
  key?: any;
}

export function Link({ to, className, children, id }: LinkProps) {
  const { navigate, path } = useNavigation();
  
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(to);
  };

  const isActive = path === to;

  return (
    <a
      id={id}
      href={to}
      onClick={handleClick}
      className={`${className} ${isActive ? 'text-teal-700 font-medium' : ''}`}
    >
      {children}
    </a>
  );
}
