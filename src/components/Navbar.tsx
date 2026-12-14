import { NavLink } from 'react-router';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/players', label: 'Favorite Players' },
  { to: '/ballparks', label: 'Ballparks Visited' },
];

export default function Navbar() {
  return (
    <header className="bg-[#0C2340] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-center">
        <nav className="flex flex-wrap justify-center gap-2 sm:gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-4 py-1.5 rounded-md text-sm font-medium transition ${
                  isActive
                    ? 'bg-white text-[#0C2340]'
                    : 'text-slate-200 hover:bg-white/15 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
