import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { motion } from 'motion/react';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ResilientImage } from '../components/ResilientImage';
import { VehicleCard } from '../components/VehicleCard';
import { useShowroom } from '../context/ShowroomContext';
import { STUDIO_IMAGES } from '../data/vehicles';
import {
  CATEGORY_LABELS,
  FUEL_LABELS,
  LOCATION_LABELS,
  formatEtb,
} from '../i18n/translations';
import { FuelType, VehicleCategory } from '../types/vehicle';

const CATEGORIES_ORDER: VehicleCategory[] = [
  'SUVs',
  'Sedans',
  'Electric Vehicles',
  'Hybrid Vehicles',
  'Luxury Vehicles',
  'Pickup Trucks',
  'Family Vehicles',
  'Commercial Vehicles',
];

export const HomePage: React.FC = () => {
  const { lang, t, vehicles, openInquiryModal } = useShowroom();
  const navigate = useNavigate();
  const [heroSearch, setHeroSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const featuredVehicles = useMemo(
    () => vehicles.filter((v) => v.featured).slice(0, 6),
    [vehicles]
  );

  const spotlightVehicle = featuredVehicles[0] || vehicles[0];

  const recentVehicles = useMemo(
    () =>
      [...vehicles]
        .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
        .slice(0, 3),
    [vehicles]
  );

  const brandStats = useMemo(() => {
    const counts = new Map<string, number>();
    vehicles.forEach((v) => {
      counts.set(v.brand, (counts.get(v.brand) || 0) + 1);
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [vehicles]);

  const categoryStats = useMemo(() => {
    return CATEGORIES_ORDER.map((cat) => ({
      key: cat,
      name: CATEGORY_LABELS[cat][lang],
      count: vehicles.filter((v) => v.category === cat).length,
    }));
  }, [vehicles, lang]);

  const fuelStats = useMemo(() => {
    const fuels: FuelType[] = ['Hybrid', 'Electric', 'Petrol', 'Diesel'];
    return fuels.map((fuel) => ({
      name: FUEL_LABELS[fuel][lang],
      count: vehicles.filter((v) => v.fuelType === fuel).length,
    }));
  }, [vehicles, lang]);

  const searchSuggestions = useMemo(() => {
    const q = heroSearch.trim().toLowerCase();
    if (!q) return [];
    return vehicles
      .filter((v) =>
        `${v.brand} ${v.model} ${v.category} ${v.location}`.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [heroSearch, vehicles]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    navigate(`/explore${heroSearch.trim() ? `?search=${encodeURIComponent(heroSearch.trim())}` : ''}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={STUDIO_IMAGES.heroShowroom}
            alt="Motora Ethiopia Flagship Showroom"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E] via-[#0B0C0E]/82 to-[#0B0C0E]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-transparent to-[#0B0C0E]/45" />
        </div>

        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#C9A96E]">
              {t.hero.kicker}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-semibold leading-[1.08] tracking-tight text-[#F5F4F0] text-balance max-w-2xl">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#D4D4D8] max-w-xl leading-relaxed">
              {t.hero.subtext}
            </p>

            <form onSubmit={handleHeroSearchSubmit} className="relative max-w-2xl pt-2">
              <div className="flex flex-col sm:flex-row gap-2.5 p-2 rounded-xl border border-white/15 bg-[#121418]/90 backdrop-blur-md">
                <div className="relative flex-1 flex items-center">
                  <Search className="w-4 h-4 text-[#C9A96E] ml-3 shrink-0" />
                  <input
                    type="text"
                    value={heroSearch}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => window.setTimeout(() => setShowSuggestions(false), 180)}
                    onChange={(e) => {
                      setHeroSearch(e.target.value);
                      setShowSuggestions(true);
                    }}
                    placeholder={t.hero.searchPlaceholder}
                    aria-label={t.hero.searchBtn}
                    className="w-full bg-transparent px-3 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#71717A] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#C9A96E] text-[#0B0C0E] text-sm font-semibold hover:bg-[#DFC38D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.hero.searchBtn}
                </button>
              </div>

              {showSuggestions && searchSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 rounded-xl border border-white/15 bg-[#121418]/98 backdrop-blur-md shadow-2xl overflow-hidden z-30">
                  {searchSuggestions.map((item) => (
                    <Link
                      key={item.id}
                      to={`/vehicle/${item.id}`}
                      className="flex items-center justify-between gap-4 px-4 py-3 text-sm hover:bg-white/5 border-b border-white/5 last:border-b-0 transition-colors"
                    >
                      <div>
                        <span className="font-medium text-[#F5F4F0]">
                          {item.year} {item.brand} {item.model}
                        </span>
                        <span className="block text-xs text-[#A1A1AA]">
                          {CATEGORY_LABELS[item.category][lang]} · {LOCATION_LABELS[item.location][lang]}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#C9A96E] tabular-nums shrink-0">
                        {formatEtb(item.priceEtb, lang)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </form>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F5F4F0] text-[#0B0C0E] text-sm font-semibold hover:bg-[#C9A96E] transition-colors"
              >
                <span>{t.hero.exploreBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-xs text-[#A1A1AA]">{t.tagline}</span>
            </div>
          </motion.div>

          {spotlightVehicle && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="lg:col-span-5 lg:justify-self-end w-full max-w-md"
            >
              <div className="rounded-xl border border-white/15 bg-[#121418]/88 backdrop-blur-md p-5 space-y-4">
                <div className="flex items-center justify-between text-xs text-[#C9A96E]">
                  <span>{t.hero.featuredHighlightLabel}</span>
                  <span>{LOCATION_LABELS[spotlightVehicle.location][lang]}</span>
                </div>
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#0B0C0E]">
                  <ResilientImage
                    src={spotlightVehicle.image}
                    alt={`${spotlightVehicle.brand} ${spotlightVehicle.model}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#A1A1AA]">
                      {spotlightVehicle.year} · {spotlightVehicle.brand}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-[#F5F4F0]">
                      {spotlightVehicle.model}
                    </h2>
                    <p className="mt-1 font-mono text-sm text-[#C9A96E] tabular-nums">
                      {formatEtb(spotlightVehicle.priceEtb, lang)}
                    </p>
                  </div>
                  <Link
                    to={`/vehicle/${spotlightVehicle.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#C9A96E]/50 text-xs font-semibold text-[#F5F4F0] hover:bg-[#C9A96E] hover:text-[#0B0C0E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.viewVehicle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F4F0]">
              {t.home.featuredTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
              {t.home.featuredSubtitle}
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#C9A96E] hover:text-[#DFC38D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.home.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>

      {/* Popular Marques & Categories */}
      <section className="border-y border-white/10 bg-[#101216]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-16">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#F5F4F0]">
                  {t.home.brandsTitle}
                </h2>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">{t.home.brandsSubtitle}</p>
              </div>
              <Link
                to="/brands"
                className="text-sm font-medium text-[#C9A96E] hover:text-[#DFC38D] inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>{t.nav.brands}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {brandStats.map(([brand, count]) => (
                <Link
                  key={brand}
                  to={`/explore?brand=${encodeURIComponent(brand)}`}
                  className="group p-4 rounded-xl border border-white/10 bg-[#14171D] hover:border-[#C9A96E]/55 transition-colors flex flex-col justify-between gap-3"
                >
                  <span className="font-display text-lg font-semibold text-[#F5F4F0] group-hover:text-[#C9A96E] transition-colors">
                    {brand}
                  </span>
                  <span className="text-xs font-mono text-[#A1A1AA] tabular-nums">
                    {count} {lang === 'am' ? 'መኪኖች' : 'models'}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#F5F4F0]">
                  {t.home.categoriesTitle}
                </h2>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">{t.home.categoriesSubtitle}</p>
              </div>
              <Link
                to="/categories"
                className="text-sm font-medium text-[#C9A96E] hover:text-[#DFC38D] inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>{t.nav.categories}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {categoryStats.map((cat, idx) => (
                <Link
                  key={cat.key}
                  to={`/explore?category=${encodeURIComponent(cat.key)}`}
                  className="group p-5 rounded-xl border border-white/10 bg-[#14171D] hover:border-[#C9A96E]/55 transition-colors flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-mono text-[#71717A]">
                      0{idx + 1}.
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-[#F5F4F0] group-hover:text-[#C9A96E] transition-colors">
                      {cat.name}
                    </h3>
                  </div>
                  <span className="font-mono text-sm text-[#C9A96E] tabular-nums">
                    {cat.count}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recently Added */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F4F0]">
              {t.home.recentTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">
              {t.home.recentSubtitle}
            </p>
          </div>
          <Link
            to="/explore"
            className="text-sm font-medium text-[#C9A96E] hover:text-[#DFC38D] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>{t.home.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>

      {/* Showroom Concept & Why Motora */}
      <section className="border-y border-white/10 bg-[#101216]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F4F0] text-balance">
                  {t.home.showroomIntroTitle}
                </h2>
                <p className="text-base text-[#B8B8C0] leading-relaxed">
                  {t.home.showroomIntroBody}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10">
                {t.home.showroomSpecs.map((spec) => (
                  <div key={spec.label} className="space-y-1">
                    <p className="font-mono text-2xl font-semibold text-[#C9A96E] tabular-nums">
                      {spec.value}
                    </p>
                    <p className="text-xs text-[#A1A1AA]">{spec.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-white/10 min-h-[280px]">
              <ResilientImage
                src={STUDIO_IMAGES.luxurySedan}
                alt="Motora Ethiopia Studio Presentation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <div className="mb-8">
              <h2 className="font-display text-3xl font-semibold text-[#F5F4F0]">
                {t.home.whyTitle}
              </h2>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">{t.home.whySubtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.home.whyPillars.map((pillar) => (
                <div
                  key={pillar.num}
                  className="p-6 rounded-xl border border-white/10 bg-[#14171D] space-y-3"
                >
                  <span className="font-mono text-sm text-[#C9A96E]">{pillar.num}</span>
                  <h3 className="text-lg font-semibold text-[#F5F4F0]">{pillar.title}</h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inventory Insights (Recharts) & Customer Experience */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-16">
        <div>
          <div className="mb-8">
            <h2 className="font-display text-3xl font-semibold text-[#F5F4F0]">
              {t.home.insightsTitle}
            </h2>
            <p className="mt-1.5 text-sm text-[#A1A1AA]">{t.home.insightsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 p-6 rounded-xl border border-white/10 bg-[#121418]">
              <h3 className="text-sm font-medium text-[#D4D4D8] mb-5">
                {t.home.insightsChartCategories}
              </h3>
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryStats} margin={{ top: 8, right: 12, left: -16, bottom: 8 }}>
                    <XAxis
                      dataKey="name"
                      tick={{ fill: '#A1A1AA', fontSize: 11 }}
                      axisLine={{ stroke: '#272A33' }}
                      tickLine={false}
                      interval={0}
                      angle={-18}
                      textAnchor="end"
                      height={54}
                    />
                    <YAxis
                      tick={{ fill: '#A1A1AA', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#161920',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        color: '#F5F4F0',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]} fill="#C9A96E" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-xl border border-white/10 bg-[#121418]">
              <h3 className="text-sm font-medium text-[#D4D4D8] mb-5">
                {t.home.insightsChartFuel}
              </h3>
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={fuelStats}
                    layout="vertical"
                    margin={{ top: 8, right: 16, left: 10, bottom: 8 }}
                  >
                    <XAxis
                      type="number"
                      tick={{ fill: '#A1A1AA', fontSize: 11 }}
                      axisLine={{ stroke: '#272A33' }}
                      tickLine={false}
                      allowDecimals={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      tick={{ fill: '#F5F4F0', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={80}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#161920',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        color: '#F5F4F0',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                      {fuelStats.map((_, idx) => (
                        <Cell
                          key={idx}
                          fill={idx === 0 ? '#C9A96E' : idx === 1 ? '#DFC38D' : idx === 2 ? '#B91C1C' : '#52525B'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Experience Steps + Contact CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#F5F4F0]">
                {t.home.experienceTitle}
              </h2>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">{t.home.experienceSubtitle}</p>
            </div>
            <div className="space-y-4">
              {t.home.experienceSteps.map((step) => (
                <div
                  key={step.num}
                  className="p-5 rounded-xl border border-white/10 bg-[#121418] flex items-start gap-4"
                >
                  <span className="font-mono text-sm font-semibold text-[#C9A96E] pt-0.5">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#F5F4F0]">{step.title}</h3>
                    <p className="mt-1 text-sm text-[#A1A1AA]">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#C9A96E]/35 bg-gradient-to-br from-[#171920] to-[#101216] p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs tracking-widest uppercase text-[#C9A96E]">
                {t.brandName} · {t.brandAmharic}
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#F5F4F0] text-balance">
                {t.home.ctaTitle}
              </h2>
              <p className="text-sm text-[#B8B8C0] leading-relaxed">
                {t.home.ctaSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/explore"
                className="px-5 py-3 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-sm font-semibold hover:bg-[#DFC38D] transition-colors"
              >
                {t.home.ctaPrimary}
              </Link>
              <button
                type="button"
                onClick={() => openInquiryModal('viewing')}
                className="px-5 py-3 rounded-md border border-white/20 text-[#F5F4F0] text-sm font-medium hover:border-[#C9A96E] transition-colors cursor-pointer"
              >
                {t.home.ctaSecondary}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
