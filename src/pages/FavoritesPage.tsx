import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Trash2 } from 'lucide-react';
import { VehicleCard } from '../components/VehicleCard';
import { useShowroom } from '../context/ShowroomContext';
import { Vehicle } from '../types/vehicle';

export const FavoritesPage: React.FC = () => {
  const { t, vehicles, favorites, clearFavorites } = useShowroom();

  const savedVehicles = favorites
    .map((id) => vehicles.find((v) => v.id === id))
    .filter((v): v is Vehicle => Boolean(v));

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F4F0]">
            {t.favorites.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">{t.favorites.subtitle}</p>
        </div>

        {savedVehicles.length > 0 && (
          <button
            type="button"
            onClick={clearFavorites}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/15 text-xs font-medium text-[#D4D4D8] hover:border-[#B91C1C] hover:text-[#FCA5A5] transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.favorites.clearAll}</span>
          </button>
        )}
      </div>

      {savedVehicles.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#121418] py-16 px-6 text-center space-y-4">
          <Heart className="w-10 h-10 text-[#C9A96E] mx-auto" />
          <h2 className="font-display text-2xl font-semibold text-[#F5F4F0]">
            {t.favorites.emptyTitle}
          </h2>
          <p className="text-sm text-[#A1A1AA] max-w-md mx-auto">{t.favorites.emptyBody}</p>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-xs font-semibold hover:bg-[#DFC38D]"
          >
            <span>{t.favorites.exploreNow}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      )}
    </div>
  );
};
