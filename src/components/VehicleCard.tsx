import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, Scale } from 'lucide-react';
import { motion } from 'motion/react';
import { useShowroom } from '../context/ShowroomContext';
import {
  CATEGORY_LABELS,
  CONDITION_LABELS,
  FUEL_LABELS,
  LOCATION_LABELS,
  STATUS_LABELS,
  TRANSMISSION_LABELS,
  formatEtb,
} from '../i18n/translations';
import { Vehicle } from '../types/vehicle';
import { ResilientImage } from './ResilientImage';

interface VehicleCardProps {
  vehicle: Vehicle;
  layout?: 'grid' | 'list';
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, layout = 'grid' }) => {
  const { lang, t, favorites, toggleFavorite, compareIds, toggleCompare } = useShowroom();
  const isFavorite = favorites.includes(vehicle.id);
  const isCompared = compareIds.includes(vehicle.id);

  const categoryLabel = CATEGORY_LABELS[vehicle.category][lang];
  const fuelLabel = FUEL_LABELS[vehicle.fuelType][lang];
  const transLabel = TRANSMISSION_LABELS[vehicle.transmission][lang];
  const locationLabel = LOCATION_LABELS[vehicle.location][lang];
  const conditionLabel = CONDITION_LABELS[vehicle.condition][lang];
  const statusLabel = STATUS_LABELS[vehicle.status][lang];

  if (layout === 'list') {
    return (
      <article className="group border border-white/10 bg-[#121418] rounded-xl overflow-hidden hover:border-[#C9A96E]/45 transition-colors flex flex-col md:flex-row">
        <Link
          to={`/vehicle/${vehicle.id}`}
          className="relative md:w-[320px] lg:w-[360px] shrink-0 aspect-[4/3] md:aspect-auto overflow-hidden bg-[#0B0C0E]"
        >
          <ResilientImage
            src={vehicle.image}
            alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model}`}
            fallbackTitle={`${vehicle.brand} ${vehicle.model}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          <span className="absolute bottom-3 left-3 text-xs font-medium text-[#F5F4F0]/90">
            {vehicle.year} · {conditionLabel}
          </span>
        </Link>

        <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <p className="text-xs tracking-wide text-[#C9A96E] font-medium">
                {vehicle.brand} · {categoryLabel}
              </p>
              <Link
                to={`/vehicle/${vehicle.id}`}
                className="mt-1 block font-display text-2xl font-semibold text-[#F5F4F0] hover:text-[#C9A96E] transition-colors"
              >
                {vehicle.model}
              </Link>
              <p className="mt-1.5 text-xs text-[#A1A1AA] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{locationLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{vehicle.mileageKm.toLocaleString()} {t.card.km}</span>
                <span aria-hidden="true">·</span>
                <span>{fuelLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{transLabel}</span>
              </p>
            </div>

            <div className="sm:text-right shrink-0">
              <p className="text-[11px] text-[#A1A1AA]">{t.card.priceLabel}</p>
              <p className="font-mono text-xl font-semibold text-[#F5F4F0] tabular-nums">
                {formatEtb(vehicle.priceEtb, lang)}
              </p>
              <p className="text-xs text-[#C9A96E] mt-0.5">{statusLabel}</p>
            </div>
          </div>

          <p className="text-sm text-[#B8B8C0] line-clamp-2">
            {lang === 'am' ? vehicle.descriptionAm : vehicle.descriptionEn}
          </p>

          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleFavorite(vehicle.id)}
                aria-label={isFavorite ? t.card.removeFavorite : t.card.addFavorite}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  isFavorite
                    ? 'border-[#B91C1C]/60 bg-[#B91C1C]/15 text-[#FCA5A5]'
                    : 'border-white/12 bg-[#161920] text-[#D4D4D8] hover:border-white/30'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
                <span>{isFavorite ? t.card.removeFavorite : t.card.addFavorite}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleCompare(vehicle.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  isCompared
                    ? 'border-[#C9A96E]/60 bg-[#C9A96E]/15 text-[#C9A96E]'
                    : 'border-white/12 bg-[#161920] text-[#D4D4D8] hover:border-white/30'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>{isCompared ? t.card.inCompare : t.card.addCompare}</span>
              </button>
            </div>

            <Link
              to={`/vehicle/${vehicle.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#F5F4F0] text-[#0B0C0E] hover:bg-[#C9A96E] rounded-md transition-colors whitespace-nowrap"
            >
              <span>{t.card.viewDetails}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18 }}
      className="group border border-white/10 bg-[#121418] rounded-xl overflow-hidden hover:border-[#C9A96E]/45 transition-colors flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0C0E]">
        <Link to={`/vehicle/${vehicle.id}`} className="block w-full h-full">
          <ResilientImage
            src={vehicle.image}
            alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model}`}
            fallbackTitle={`${vehicle.brand} ${vehicle.model}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />
        </Link>

        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.86 }}
            onClick={() => toggleFavorite(vehicle.id)}
            aria-label={isFavorite ? t.card.removeFavorite : t.card.addFavorite}
            className={`w-9 h-9 rounded-md backdrop-blur-md border flex items-center justify-center transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-[#B91C1C]/85 border-[#B91C1C] text-white'
                : 'bg-black/55 border-white/15 text-[#F5F4F0] hover:border-[#C9A96E]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </motion.button>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-[#F5F4F0]/90 pointer-events-none">
          <span>
            {vehicle.year} · {locationLabel}
          </span>
          <span className={vehicle.status === 'Available' ? 'text-[#C9A96E]' : 'text-[#FCA5A5]'}>
            {statusLabel}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs tracking-wide text-[#C9A96E] font-medium truncate">
            {vehicle.brand} · {categoryLabel}
          </p>
          <Link
            to={`/vehicle/${vehicle.id}`}
            className="mt-1 block font-display text-[22px] leading-snug font-semibold text-[#F5F4F0] hover:text-[#C9A96E] transition-colors truncate"
          >
            {vehicle.model}
          </Link>
          <p className="mt-2 text-xs text-[#A1A1AA] flex items-center gap-2 truncate">
            <span className="tabular-nums">{vehicle.mileageKm.toLocaleString()} {t.card.km}</span>
            <span aria-hidden="true">·</span>
            <span>{fuelLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{transLabel}</span>
          </p>
        </div>

        <div className="pt-3.5 border-t border-white/10 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] text-[#A1A1AA]">{t.card.priceLabel}</p>
            <p className="font-mono text-base font-semibold text-[#F5F4F0] tabular-nums">
              {formatEtb(vehicle.priceEtb, lang)}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleCompare(vehicle.id)}
              title={t.card.addCompare}
              className={`px-2.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                isCompared
                  ? 'border-[#C9A96E] bg-[#C9A96E]/15 text-[#C9A96E]'
                  : 'border-white/12 bg-[#161920] text-[#D4D4D8] hover:border-white/30'
              }`}
            >
              {isCompared ? t.card.inCompare : t.card.addCompare}
            </button>
            <Link
              to={`/vehicle/${vehicle.id}`}
              aria-label={`${t.card.viewDetails} ${vehicle.brand} ${vehicle.model}`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#F5F4F0] text-[#0B0C0E] hover:bg-[#C9A96E] transition-colors"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
