import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Scale, Trash2, X } from 'lucide-react';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ResilientImage } from '../components/ResilientImage';
import { useShowroom } from '../context/ShowroomContext';
import {
  CATEGORY_LABELS,
  CONDITION_LABELS,
  FUEL_LABELS,
  LOCATION_LABELS,
  TRANSMISSION_LABELS,
  formatEtb,
} from '../i18n/translations';
import { Vehicle } from '../types/vehicle';

export const ComparePage: React.FC = () => {
  const { lang, t, vehicles, compareIds, toggleCompare, clearCompare } = useShowroom();

  const selectedVehicles = compareIds
    .map((id) => vehicles.find((v) => v.id === id))
    .filter((v): v is Vehicle => Boolean(v));

  const handleSelectChange = (slotIdx: number, nextId: string) => {
    const currentId = selectedVehicles[slotIdx]?.id;
    if (currentId && currentId !== nextId) {
      toggleCompare(currentId);
    }
    if (nextId && !compareIds.includes(nextId)) {
      toggleCompare(nextId);
    }
  };

  const chartData = selectedVehicles.map((v) => ({
    name: `${v.brand} ${v.model}`,
    priceMillions: Number((v.priceEtb / 1000000).toFixed(2)),
  }));

  const rows: { label: string; render: (v: Vehicle) => string }[] = [
    { label: t.detail.specLabels.brand, render: (v) => v.brand },
    { label: t.detail.specLabels.model, render: (v) => v.model },
    { label: t.detail.specLabels.year, render: (v) => String(v.year) },
    { label: t.card.priceLabel, render: (v) => formatEtb(v.priceEtb, lang) },
    { label: t.detail.specLabels.mileage, render: (v) => `${v.mileageKm.toLocaleString()} ${t.card.km}` },
    { label: t.detail.specLabels.fuelType, render: (v) => FUEL_LABELS[v.fuelType][lang] },
    { label: t.detail.specLabels.transmission, render: (v) => TRANSMISSION_LABELS[v.transmission][lang] },
    { label: t.detail.specLabels.engine, render: (v) => v.engineSpec },
    { label: t.detail.specLabels.category, render: (v) => CATEGORY_LABELS[v.category][lang] },
    { label: t.detail.specLabels.condition, render: (v) => CONDITION_LABELS[v.condition][lang] },
    { label: t.detail.specLabels.location, render: (v) => LOCATION_LABELS[v.location][lang] },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F4F0]">
            {t.compare.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">{t.compare.subtitle}</p>
        </div>
        {selectedVehicles.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/15 text-xs font-medium text-[#D4D4D8] hover:border-[#B91C1C] hover:text-[#FCA5A5] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.compare.clearAll}</span>
          </button>
        )}
      </div>

      {/* Slot Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[0, 1, 2].map((slotIdx) => {
          const vehicle = selectedVehicles[slotIdx];
          return (
            <div
              key={slotIdx}
              className="p-4 rounded-xl border border-white/10 bg-[#121418] space-y-3"
            >
              <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                <span>
                  {t.compare.selectSlot} #{slotIdx + 1}
                </span>
                {vehicle && (
                  <button
                    type="button"
                    onClick={() => toggleCompare(vehicle.id)}
                    className="text-[#FCA5A5] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                    <span>{t.compare.removeSlot}</span>
                  </button>
                )}
              </div>

              <select
                value={vehicle?.id || ''}
                onChange={(e) => handleSelectChange(slotIdx, e.target.value)}
                aria-label={`${t.compare.selectSlot} ${slotIdx + 1}`}
                className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
              >
                <option value="">{t.compare.chooseVehicle}</option>
                {vehicles.map((v) => (
                  <option
                    key={v.id}
                    value={v.id}
                    disabled={compareIds.includes(v.id) && v.id !== vehicle?.id}
                  >
                    {v.year} {v.brand} {v.model}
                  </option>
                ))}
              </select>

              {vehicle && (
                <Link to={`/vehicle/${vehicle.id}`} className="block space-y-2 group">
                  <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#0B0C0E]">
                    <ResilientImage
                      src={vehicle.image}
                      alt={`${vehicle.brand} ${vehicle.model}`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <p className="font-display text-lg font-semibold text-[#F5F4F0] group-hover:text-[#C9A96E] truncate">
                    {vehicle.year} {vehicle.brand} {vehicle.model}
                  </p>
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {selectedVehicles.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#121418] py-16 px-6 text-center space-y-4">
          <Scale className="w-10 h-10 text-[#C9A96E] mx-auto" />
          <h2 className="font-display text-2xl font-semibold text-[#F5F4F0]">
            {t.compare.emptyTitle}
          </h2>
          <p className="text-sm text-[#A1A1AA] max-w-md mx-auto">{t.compare.emptyBody}</p>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-xs font-semibold hover:bg-[#DFC38D]"
          >
            <span>{t.compare.browseCars}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="rounded-xl border border-white/10 bg-[#121418] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10 bg-[#161920]">
                  <th className="py-4 px-5 text-xs font-semibold text-[#C9A96E] w-48">
                    {t.compare.metricLabel}
                  </th>
                  {selectedVehicles.map((v) => (
                    <th key={v.id} className="py-4 px-5 text-sm font-semibold text-[#F5F4F0]">
                      {v.brand} {v.model}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-white/8 last:border-b-0">
                    <td className="py-3.5 px-5 text-xs text-[#A1A1AA]">{row.label}</td>
                    {selectedVehicles.map((v) => (
                      <td
                        key={v.id}
                        className="py-3.5 px-5 text-sm text-[#F5F4F0] tabular-nums"
                      >
                        {row.render(v)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedVehicles.length >= 2 && (
            <div className="p-6 rounded-xl border border-white/10 bg-[#121418]">
              <h2 className="text-sm font-medium text-[#D4D4D8] mb-5">
                {t.compare.chartTitle} (Million ETB)
              </h2>
              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
                    <XAxis
                      dataKey="name"
                      tick={{ fill: '#F5F4F0', fontSize: 12 }}
                      axisLine={{ stroke: '#272A33' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#A1A1AA', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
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
                    <Bar dataKey="priceMillions" name="Million ETB" fill="#C9A96E" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
