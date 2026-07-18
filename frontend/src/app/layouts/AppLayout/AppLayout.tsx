import { useEffect, type FC } from 'react';
import clsx from 'clsx';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { BookOpen, List, Plus } from 'lucide-react';
import './AppLayout.scss';

const navigationItems = [
  { to: '/quizzes', label: 'Quizzes', icon: List },
  { to: '/create', label: 'Create', icon: Plus, primary: true },
];

export const AppLayout: FC = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="app-layout">
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="site-header__brand" to="/" aria-label="Quiz Builder home">
            <span className="site-header__brand-mark" aria-hidden="true">
              <BookOpen size={20} />
            </span>
            <span className="site-header__brand-text">Quiz Builder</span>
          </Link>

          <nav className="site-header__nav" aria-label="Primary navigation">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  className={({ isActive }) =>
                    clsx('site-header__link', {
                      'site-header__link--active': isActive,
                      'site-header__link--primary': item.primary,
                    })
                  }
                  to={item.to}
                  key={item.to}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="site-header__link-label">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="app-layout__main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <span className="site-footer__brand">Quiz Builder</span>
          <span className="site-footer__note">Simple tools for quizzes.</span>
        </div>
      </footer>
    </div>
  );
};
