import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Leaf, Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/tools', label: 'Interactive Tools' },
  { to: '/learn', label: 'Learn' },
  { to: '/take-action', label: 'Take Action' },
  { to: '/resources', label: 'Resources' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#D8E2DC] bg-[#FAF8F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#143628] text-[#FAF8F4] transition-transform group-hover:scale-105">
            <Leaf className="h-5 w-5" />
          </span>
          <div>
            <span className="font-editorial text-xl font-semibold tracking-tight text-[#143628]">
              GreenPulse
            </span>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.16em] text-[#52796F]">
              Planet • Science • Action
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#143628] text-[#FAF8F4]'
                    : 'text-[#143628]/80 hover:bg-[#F1EDE4] hover:text-[#143628]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/tools/carbon-calculator"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2D6A4F] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#143628]"
          >
            Calculate Footprint
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden rounded-lg p-2 text-[#143628] hover:bg-[#F1EDE4]"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#D8E2DC] bg-[#FAF8F4] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-[#143628] text-[#FAF8F4]'
                      : 'text-[#143628]/85 hover:bg-[#F1EDE4]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
