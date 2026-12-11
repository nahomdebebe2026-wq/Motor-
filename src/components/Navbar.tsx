import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Code2, Globe, Heart, Menu, Scale, X } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import { MotoraLogo } from './MotoraLogo';

export const Navbar: React.FC = () => {
  const { lang, setLang, t, favorites, compareIds } = useShowroom();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/explore', label: t.nav.explore },
    { to: '/brands', label: t.nav.brands },
    { to: '/categories', label: t.nav.categories },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const isNavActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0C0E]/92 backdrop-blur-md">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A96E] rounded-md"
        >
          <MotoraLogo className="w-8 h-8 shrink-0" />
          <span className="font-display text-lg sm:text-xl font-semibold tracking-wider text-[#F5F4F0] whitespace-nowrap">
            {t.brandName}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const active = isNavActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#C9A96E]'
                    : 'text-[#B8B8C0] hover:text-[#F5F4F0]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C9A96E]" />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="hidden sm:flex items-center border border-white/15 rounded-md p-0.5 bg-[#121418]"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#C9A96E] text-[#0B0C0E]'
                  : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('am')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'am'
                  ? 'bg-[#C9A96E] text-[#0B0C0E]'
                  : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
              }`}
            >
              አማ
            </button>
          </div>

          <Link
            to="/favorites"
            aria-label={t.nav.favorites}
            title={t.nav.favorites}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/12 bg-[#121418] text-[#D4D4D8] hover:text-[#C9A96E] hover:border-[#C9A96E]/50 transition-colors shrink-0"
          >
            <Heart className="w-4 h-4" />
            {favorites.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B91C1C] text-white text-[10px] font-mono font-semibold flex items-center justify-center tabular-nums">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link
            to="/compare"
            aria-label={t.nav.compare}
            title={t.nav.compare}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/12 bg-[#121418] text-[#D4D4D8] hover:text-[#C9A96E] hover:border-[#C9A96E]/50 transition-colors shrink-0"
          >
            <Scale className="w-4 h-4" />
            {compareIds.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C9A96E] text-[#0B0C0E] text-[10px] font-mono font-semibold flex items-center justify-center tabular-nums">
                {compareIds.length}
              </span>
            )}
          </Link>

          <Link
            to="/developer"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide bg-[#C9A96E] text-[#0B0C0E] hover:bg-[#DFC38D] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{t.nav.meetDeveloper}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 bg-[#121418] text-[#F5F4F0] hover:border-[#C9A96E]/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0F1115] px-4 py-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="text-xs text-[#A1A1AA] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#C9A96E]" />
              {lang === 'en' ? 'Language' : 'ቋንቋ'}
            </span>
            <div className="flex items-center gap-1 border border-white/15 rounded-md p-0.5 bg-[#121418]">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 text-xs font-medium rounded cursor-pointer ${
                  lang === 'en' ? 'bg-[#C9A96E] text-[#0B0C0E]' : 'text-[#A1A1AA]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('am')}
                className={`px-3 py-1.5 text-xs font-medium rounded cursor-pointer ${
                  lang === 'am' ? 'bg-[#C9A96E] text-[#0B0C0E]' : 'text-[#A1A1AA]'
                }`}
              >
                አማርኛ
              </button>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#C9A96E]/15 text-[#C9A96E] border border-[#C9A96E]/30'
                      : 'text-[#D4D4D8] bg-[#161920] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/inventory-admin"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#C9A96E]/15 text-[#C9A96E] border border-[#C9A96E]/30'
                    : 'text-[#D4D4D8] bg-[#161920] hover:text-white'
                  }`
              }
            >
              {t.nav.inventoryAdmin}
            </NavLink>
            <NavLink
              to="/developer"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-md text-sm font-semibold bg-[#C9A96E] text-[#0B0C0E] flex items-center gap-2"
            >
              <Code2 className="w-4 h-4 shrink-0" />
              <span className="truncate">{t.nav.meetDeveloper}</span>
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
};
