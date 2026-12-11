import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useShowroom } from '../context/ShowroomContext';
import { STUDIO_IMAGES } from '../data/vehicles';
import { LOCATION_LABELS } from '../i18n/translations';
import { EthiopianLocation } from '../types/vehicle';

const LOCATIONS: EthiopianLocation[] = [
  'Addis Ababa',
  'Bole',
  'CMC',
  'Kazanchis',
  'Megenagna',
  'Sar Bet',
  'Dire Dawa',
  'Hawassa',
  'Bahir Dar',
  'Adama',
  'Gondar',
  'Jimma',
];

export const AboutPage: React.FC = () => {
  const { lang, t } = useShowroom();

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-14">
      <div className="max-w-3xl space-y-3 border-b border-white/10 pb-8">
        <p className="text-xs tracking-[0.18em] uppercase text-[#C9A96E]">
          {t.brandName} · {t.brandAmharic}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F4F0] text-balance">
          {t.about.title}
        </h1>
        <p className="text-base text-[#A1A1AA] leading-relaxed">{t.about.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 space-y-6">
          <div className="p-6 sm:p-8 rounded-xl border border-white/10 bg-[#121418] space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F4F0]">
              {t.about.conceptTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#B8B8C0] leading-relaxed">
              {t.about.conceptBody1}
            </p>
            <p className="text-sm sm:text-base text-[#B8B8C0] leading-relaxed">
              {t.about.conceptBody2}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl overflow-hidden border border-white/10 min-h-[300px]">
          <ResilientImage
            src={STUDIO_IMAGES.heroShowroom}
            alt="Motora Ethiopia Showroom"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl border border-white/10 bg-[#121418] space-y-5">
          <h2 className="font-display text-2xl font-semibold text-[#F5F4F0]">
            {t.about.contactCardTitle}
          </h2>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#C9A96E] mt-1 shrink-0" />
              <div>
                <span className="text-xs text-[#A1A1AA] block">{t.about.emailLabel}</span>
                <a
                  href="mailto:nahomdebebe2026@gmail.com"
                  className="text-[#F5F4F0] hover:text-[#C9A96E] transition-colors"
                >
                  nahomdebebe2026@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#C9A96E] mt-1 shrink-0" />
              <div>
                <span className="text-xs text-[#A1A1AA] block">{t.about.phoneLabel}</span>
                <a href="tel:+251993253633" className="font-mono text-[#F5F4F0] hover:text-[#C9A96E]">
                  +251 99 325 3633
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#C9A96E] mt-1 shrink-0" />
              <div>
                <span className="text-xs text-[#A1A1AA] block">{t.about.locationLabel}</span>
                <span className="text-[#F5F4F0]">{t.about.locationValue}</span>
              </div>
            </div>
          </div>

          <div className="pt-3 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-xs font-semibold hover:bg-[#DFC38D]"
            >
              {t.nav.contact}
            </Link>
            <Link
              to="/developer"
              className="px-5 py-2.5 rounded-md border border-white/15 text-[#F5F4F0] text-xs font-medium hover:border-[#C9A96E]"
            >
              {t.nav.meetDeveloper}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-white/10 bg-[#121418] space-y-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F5F4F0]">
              {t.about.locationsCoveredTitle}
            </h2>
            <p className="mt-1.5 text-sm text-[#A1A1AA]">{t.about.locationsCoveredBody}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc}
                to={`/explore`}
                className="px-3.5 py-2.5 rounded-lg border border-white/10 bg-[#0B0C0E] text-xs font-medium text-[#D4D4D8] hover:border-[#C9A96E]/50 hover:text-[#F5F4F0] transition-colors"
              >
                {LOCATION_LABELS[loc][lang]}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
