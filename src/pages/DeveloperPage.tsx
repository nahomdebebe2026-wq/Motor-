import React from 'react';
import { ExternalLink, Github, Mail, Phone } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import { MotoraLogo } from '../components/MotoraLogo';

export const DeveloperPage: React.FC = () => {
  const { t } = useShowroom();

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-10">
      <div className="rounded-2xl border border-[#C9A96E]/35 bg-gradient-to-br from-[#161920] via-[#111318] to-[#0B0C0E] p-8 sm:p-12 shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex items-center gap-4">
            <MotoraLogo className="w-12 h-12 shrink-0" />
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9A96E]">
                {t.developer.brand}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F4F0] mt-1">
                {t.developer.name}
              </h1>
            </div>
          </div>

          <a
            href="https://nahomdebebe.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-xs font-semibold hover:bg-[#DFC38D] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>{t.developer.portfolioBtn}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
          <p>{t.developer.intro}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-[#0B0C0E] border border-white/10">
              <Mail className="w-4 h-4 text-[#C9A96E] shrink-0" />
              <a href="mailto:nahomdebebe2026@gmail.com" className="hover:text-[#C9A96E] truncate">
                nahomdebebe2026@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-[#0B0C0E] border border-white/10">
              <Phone className="w-4 h-4 text-[#C9A96E] shrink-0" />
              <a href="tel:+251993253633" className="font-mono hover:text-[#C9A96E]">
                +251 99 325 3633
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>{t.developer.footerCredit}</p>
          <a
            href="https://github.com/nahomdebebe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#F5F4F0] hover:text-[#C9A96E] transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Profile</span>
          </a>
        </div>
      </div>
    </div>
  );
};
