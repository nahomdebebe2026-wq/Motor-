import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { VehicleCard } from '../components/VehicleCard';
import { useShowroom } from '../context/ShowroomContext';
import {
  CATEGORY_LABELS,
  CONDITION_LABELS,
  FUEL_LABELS,
  LOCATION_LABELS,
  TRANSMISSION_LABELS,
} from '../i18n/translations';
import {
  EthiopianLocation,
  FuelType,
  TransmissionType,
  VehicleCategory,
  VehicleCondition,
  VehicleFilters,
} from '../types/vehicle';

interface ExplorePageProps {
  mode?: 'catalog' | 'brands' | 'categories';
}

const CATEGORIES: VehicleCategory[] = [
  'SUVs',
  'Sedans',
  'Pickup Trucks',
  'Luxury Vehicles',
  'Electric Vehicles',
  'Hybrid Vehicles',
  'Family Vehicles',
  'Commercial Vehicles',
];

const FUELS: FuelType[] = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
const TRANSMISSIONS: TransmissionType[] = ['Automatic', 'Manual'];
const CONDITIONS: VehicleCondition[] = ['Brand New', 'Showroom Certified', 'Low Mileage'];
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

export const ExplorePage: React.FC<ExplorePageProps> = ({ mode = 'catalog' }) => {
  const { lang, t, vehicles } = useShowroom();
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isFilteringSkeleton, setIsFilteringSkeleton] = useState(false);

  const [filters, setFilters] = useState<VehicleFilters>(() => ({
    search: searchParams.get('search') || '',
    brand: searchParams.get('brand') || '',
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    year: searchParams.get('year') || '',
    fuelType: searchParams.get('fuelType') || '',
    transmission: searchParams.get('transmission') || '',
    condition: searchParams.get('condition') || '',
    location: searchParams.get('location') || '',
    sortBy: (searchParams.get('sort') as VehicleFilters['sortBy']) || 'newest',
  }));

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      search: searchParams.get('search') || '',
      brand: searchParams.get('brand') || '',
      category: searchParams.get('category') || '',
    }));
  }, [searchParams]);

  const brandsList = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.brand))).sort(),
    [vehicles]
  );

  const yearsList = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.year))).sort((a, b) => b - a),
    [vehicles]
  );

  const triggerBriefSkeleton = () => {
    setIsFilteringSkeleton(true);
    window.setTimeout(() => setIsFilteringSkeleton(false), 160);
  };

  const updateFilter = <K extends keyof VehicleFilters>(key: K, value: VehicleFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearAllFilters = () => {
    triggerBriefSkeleton();
    setFilters({
      search: '',
      brand: '',
      category: '',
      minPrice: '',
      maxPrice: '',
      year: '',
      fuelType: '',
      transmission: '',
      condition: '',
      location: '',
      sortBy: 'newest',
    });
    setSearchParams({});
  };

  const filteredVehicles = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const minP = filters.minPrice ? Number(filters.minPrice) : null;
    const maxP = filters.maxPrice ? Number(filters.maxPrice) : null;
    const yr = filters.year ? Number(filters.year) : null;

    const list = vehicles.filter((v) => {
      if (q) {
        const hay = `${v.brand} ${v.model} ${v.category} ${v.location} ${v.engineSpec}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.brand && v.brand !== filters.brand) return false;
      if (filters.category && v.category !== filters.category) return false;
      if (minP !== null && !Number.isNaN(minP) && v.priceEtb < minP) return false;
      if (maxP !== null && !Number.isNaN(maxP) && v.priceEtb > maxP) return false;
      if (yr !== null && !Number.isNaN(yr) && v.year !== yr) return false;
      if (filters.fuelType && v.fuelType !== filters.fuelType) return false;
      if (filters.transmission && v.transmission !== filters.transmission) return false;
      if (filters.condition && v.condition !== filters.condition) return false;
      if (filters.location && v.location !== filters.location) return false;
      return true;
    });

    return list.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.priceEtb - b.priceEtb;
        case 'price-desc':
          return b.priceEtb - a.priceEtb;
        case 'popularity':
          return b.popularityScore - a.popularityScore;
        case 'newest':
        default:
          return b.year - a.year || b.popularityScore - a.popularityScore;
      }
    });
  }, [vehicles, filters]);

  const activeFilterItems = useMemo(() => {
    const items: { key: keyof VehicleFilters; label: string }[] = [];
    if (filters.search) items.push({ key: 'search', label: `"${filters.search}"` });
    if (filters.brand) items.push({ key: 'brand', label: filters.brand });
    if (filters.category) {
      const cat = filters.category as VehicleCategory;
      items.push({ key: 'category', label: CATEGORY_LABELS[cat]?.[lang] || filters.category });
    }
    if (filters.minPrice) items.push({ key: 'minPrice', label: `≥ ${Number(filters.minPrice).toLocaleString()} ETB` });
    if (filters.maxPrice) items.push({ key: 'maxPrice', label: `≤ ${Number(filters.maxPrice).toLocaleString()} ETB` });
    if (filters.year) items.push({ key: 'year', label: filters.year });
    if (filters.fuelType) {
      const f = filters.fuelType as FuelType;
      items.push({ key: 'fuelType', label: FUEL_LABELS[f]?.[lang] || filters.fuelType });
    }
    if (filters.transmission) {
      const tr = filters.transmission as TransmissionType;
      items.push({ key: 'transmission', label: TRANSMISSION_LABELS[tr]?.[lang] || filters.transmission });
    }
    if (filters.condition) {
      const c = filters.condition as VehicleCondition;
      items.push({ key: 'condition', label: CONDITION_LABELS[c]?.[lang] || filters.condition });
    }
    if (filters.location) {
      const l = filters.location as EthiopianLocation;
      items.push({ key: 'location', label: LOCATION_LABELS[l]?.[lang] || filters.location });
    }
    return items;
  }, [filters, lang]);

  const pageTitle =
    mode === 'brands'
      ? t.home.brandsTitle
      : mode === 'categories'
      ? t.home.categoriesTitle
      : t.catalog.title;

  const pageSubtitle =
    mode === 'brands'
      ? t.home.brandsSubtitle
      : mode === 'categories'
      ? t.home.categoriesSubtitle
      : t.catalog.subtitle;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F4F0]">
            {pageTitle}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">{pageSubtitle}</p>
        </div>

        <Link
          to="/inventory-admin"
          className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium rounded-md border border-[#C9A96E]/40 text-[#C9A96E] hover:bg-[#C9A96E]/10 transition-colors whitespace-nowrap shrink-0"
        >
          {t.nav.inventoryAdmin}
        </Link>
      </div>

      {mode === 'brands' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {brandsList.map((brand) => {
            const active = filters.brand === brand;
            const count = vehicles.filter((v) => v.brand === brand).length;
            return (
              <button
                key={brand}
                type="button"
                onClick={() => updateFilter('brand', active ? '' : brand)}
                className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#C9A96E] bg-[#C9A96E]/15 text-[#F5F4F0]'
                    : 'border-white/10 bg-[#121418] text-[#D4D4D8] hover:border-white/25'
                }`}
              >
                <span className="block font-display text-lg font-semibold">{brand}</span>
                <span className="text-xs font-mono text-[#A1A1AA] tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      {mode === 'categories' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat;
            const count = vehicles.filter((v) => v.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => updateFilter('category', active ? '' : cat)}
                className={`p-4 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? 'border-[#C9A96E] bg-[#C9A96E]/15 text-[#F5F4F0]'
                    : 'border-white/10 bg-[#121418] text-[#D4D4D8] hover:border-white/25'
                }`}
              >
                <span className="text-sm font-medium">{CATEGORY_LABELS[cat][lang]}</span>
                <span className="text-xs font-mono text-[#C9A96E] tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-3">
          <div className="lg:hidden mb-4">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg border border-white/15 bg-[#121418] text-sm font-medium text-[#F5F4F0] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#C9A96E]" />
                {t.catalog.filtersToggle}
              </span>
              <span className="font-mono text-xs text-[#C9A96E] tabular-nums">
                {activeFilterItems.length}
              </span>
            </button>
          </div>

          <div
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } lg:block rounded-xl border border-white/10 bg-[#121418] p-5 space-y-4`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-sm font-semibold text-[#F5F4F0] flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#C9A96E]" />
                {t.catalog.filtersToggle}
              </span>
              {activeFilterItems.length > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs text-[#C9A96E] hover:text-[#DFC38D] inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{t.catalog.clearFilters}</span>
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1.5">
                {t.catalog.searchLabel}
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => updateFilter('search', e.target.value)}
                  placeholder={t.catalog.searchPlaceholder}
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/12 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1.5">{t.catalog.brandLabel}</label>
              <select
                value={filters.brand}
                onChange={(e) => updateFilter('brand', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/12 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
              >
                <option value="">{t.catalog.allBrands}</option>
                {brandsList.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1.5">{t.catalog.categoryLabel}</label>
              <select
                value={filters.category}
                onChange={(e) => updateFilter('category', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/12 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
              >
                <option value="">{t.catalog.allCategories}</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {CATEGORY_LABELS[c][lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1.5">{t.catalog.minPrice}</label>
                <input
                  type="number"
                  min={0}
                  step={500000}
                  value={filters.minPrice}
                  onChange={(e) => updateFilter('minPrice', e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 text-xs font-mono rounded-md bg-[#0B0C0E] border border-white/12 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1.5">{t.catalog.maxPrice}</label>
                <input
                  type="number"
                  min={0}
                  step={500000}
                  value={filters.maxPrice}
                  onChange={(e) => updateFilter('maxPrice', e.target.value)}
                  placeholder="40000000"
                  className="w-full px-3 py-2 text-xs font-mono rounded-md bg-[#0B0C0E] border border-white/12 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1.5">{t.catalog.yearLabel}</label>
                <select
                  value={filters.year}
                  onChange={(e) => updateFilter('year', e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/12 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                >
                  <option value="">{t.catalog.allYears}</option>
                  {yearsList.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1.5">{t.catalog.fuelLabel}</label>
                <select
                  value={filters.fuelType}
                  onChange={(e) => updateFilter('fuelType', e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/12 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                >
                  <option value="">{t.catalog.allFuels}</option>
                  {FUELS.map((f) => (
                    <option key={f} value={f}>
                      {FUEL_LABELS[f][lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1.5">{t.catalog.transmissionLabel}</label>
              <select
                value={filters.transmission}
                onChange={(e) => updateFilter('transmission', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/12 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
              >
                <option value="">{t.catalog.allTransmissions}</option>
                {TRANSMISSIONS.map((tr) => (
                  <option key={tr} value={tr}>
                    {TRANSMISSION_LABELS[tr][lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1.5">{t.catalog.conditionLabel}</label>
              <select
                value={filters.condition}
                onChange={(e) => updateFilter('condition', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/12 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
              >
                <option value="">{t.catalog.allConditions}</option>
                {CONDITIONS.map((c) => (
                  <option key={c} value={c}>
                    {CONDITION_LABELS[c][lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1.5">{t.catalog.locationLabel}</label>
              <select
                value={filters.location}
                onChange={(e) => updateFilter('location', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/12 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
              >
                <option value="">{t.catalog.allLocations}</option>
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {LOCATION_LABELS[loc][lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Results Area */}
        <div className="lg:col-span-9 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-white/10 bg-[#121418]">
            <p className="text-sm text-[#D4D4D8] tabular-nums">
              <span className="font-mono font-semibold text-[#C9A96E]">
                {filteredVehicles.length}
              </span>{' '}
              {t.catalog.resultsCount}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label htmlFor="sort-select" className="text-xs text-[#A1A1AA] whitespace-nowrap">
                  {t.catalog.sortLabel}:
                </label>
                <select
                  id="sort-select"
                  value={filters.sortBy}
                  onChange={(e) =>
                    updateFilter('sortBy', e.target.value as VehicleFilters['sortBy'])
                  }
                  className="px-3 py-1.5 text-xs rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                >
                  <option value="newest">{t.catalog.sortNewest}</option>
                  <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                  <option value="price-desc">{t.catalog.sortPriceDesc}</option>
                  <option value="popularity">{t.catalog.sortPopularity}</option>
                </select>
              </div>

              <div
                className="flex items-center border border-white/15 rounded-md p-0.5 bg-[#0B0C0E]"
                role="group"
                aria-label="Layout toggle"
              >
                <button
                  type="button"
                  onClick={() => {
                    triggerBriefSkeleton();
                    setViewMode('grid');
                  }}
                  aria-label={t.catalog.gridView}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#C9A96E] text-[#0B0C0E] font-semibold'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.catalog.gridView}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerBriefSkeleton();
                    setViewMode('list');
                  }}
                  aria-label={t.catalog.listView}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[#C9A96E] text-[#0B0C0E] font-semibold'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.catalog.listView}</span>
                </button>
              </div>
            </div>
          </div>

          {activeFilterItems.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#A1A1AA]">{t.catalog.activeFilters}:</span>
              {activeFilterItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => updateFilter(item.key, '')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#C9A96E]/40 bg-[#C9A96E]/10 text-xs text-[#F5F4F0] hover:border-[#B91C1C] transition-colors cursor-pointer"
                >
                  <span>{item.label}</span>
                  <X className="w-3 h-3 text-[#C9A96E]" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs text-[#A1A1AA] hover:text-[#F5F4F0] underline ml-1 cursor-pointer"
              >
                {t.catalog.clearFilters}
              </button>
            </div>
          )}

          {isFilteringSkeleton ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-white/10 bg-[#121418] overflow-hidden animate-pulse"
                >
                  <div className="aspect-[4/3] bg-white/5" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-24 bg-white/10 rounded" />
                    <div className="h-6 w-48 bg-white/10 rounded" />
                    <div className="h-4 w-36 bg-white/5 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredVehicles.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-[#121418] py-16 px-6 text-center space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#F5F4F0]">
                {t.catalog.noResultsTitle}
              </h3>
              <p className="text-sm text-[#A1A1AA] max-w-md mx-auto">
                {t.catalog.noResultsBody}
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-5 py-2.5 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-xs font-semibold hover:bg-[#DFC38D] transition-colors cursor-pointer"
              >
                {t.catalog.clearFilters}
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} layout="grid" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} layout="list" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
