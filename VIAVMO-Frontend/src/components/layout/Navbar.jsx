import { NavLink } from 'react-router-dom';
import { NAVIGATION } from '../../utils/constants';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="VIAVMO" className="h-10" />
        </NavLink>

        <nav className="hidden items-center gap-6 md:flex">
          {NAVIGATION.map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${isActive ? 'text-blue-700' : 'text-slate-700 hover:text-blue-700'}`
              }
            >
              {item.title}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
