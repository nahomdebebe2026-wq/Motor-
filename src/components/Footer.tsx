import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import { MotoraLogo } from './MotoraLogo';

export const Footer: React.FC = () => {
  const { t } = useShowroom();

  return (
    <footer className="border-t border-white/10 bg-[#08090B] text-[#A1A1AA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <MotoraLogo className="w-9 h-9" />
              <div>
                <p className="font-display text-xl font-semibold tracking-wider text-[#F5F4F0]">
                  {t.brandName}
                </p>
                <p className="text-xs text-[#C9A96E]">{t.brandAmharic}</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F5F4F0] mb-4">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#C9A96E] transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-[#C9A96E] transition-colors">
                  {t.nav.explore}
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-[#C9A96E] transition-colors">
                  {t.nav.brands}
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#C9A96E] transition-colors">
                  {t.nav.categories}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C9A96E] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F5F4F0] mb-4">
              {t.footer.showroomTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/compare" className="hover:text-[#C9A96E] transition-colors">
                  {t.nav.compare}
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="hover:text-[#C9A96E] transition-colors">
                  {t.nav.favorites}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C9A96E] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to="/inventory-admin" className="hover:text-[#C9A96E] transition-colors">
                  {t.nav.inventoryAdmin}
                </Link>
              </li>
              <li>
                <Link to="/developer" className="text-[#C9A96E] hover:text-[#DFC38D] transition-colors font-medium">
                  {t.nav.meetDeveloper}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F5F4F0] mb-4">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A96E] mt-0.5 shrink-0" />
                <a
                  href="mailto:nahomdebebe2026@gmail.com"
                  className="hover:text-[#F5F4F0] transition-colors break-all"
                >
                  nahomdebebe2026@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A96E] mt-0.5 shrink-0" />
                <a href="tel:+251993253633" className="font-mono text-[#F5F4F0] hover:text-[#C9A96E]">
                  +251 99 325 3633
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A96E] mt-0.5 shrink-0" />
                <span>{t.about.locationValue}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <Link
            to="/developer"
            className="text-[#A1A1AA] hover:text-[#C9A96E] transition-colors text-center sm:text-right"
          >
            {t.developer.footerCredit}
          </Link>
        </div>
      </div>
    </footer>
  );
};
