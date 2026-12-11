import React, { useState } from 'react';
import { Edit3, Plus, RotateCcw, Star, Trash2, X } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useShowroom } from '../context/ShowroomContext';
import { STUDIO_IMAGES, STUDIO_IMAGE_OPTIONS } from '../data/vehicles';
import {
  CATEGORY_LABELS,
  LOCATION_LABELS,
  STATUS_LABELS,
  formatEtb,
} from '../i18n/translations';
import {
  EthiopianLocation,
  FuelType,
  ListingStatus,
  TransmissionType,
  Vehicle,
  VehicleCategory,
  VehicleCondition,
} from '../types/vehicle';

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
const FUELS: FuelType[] = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
const TRANSMISSIONS: TransmissionType[] = ['Automatic', 'Manual'];
const CONDITIONS: VehicleCondition[] = ['Brand New', 'Showroom Certified', 'Low Mileage'];
const STATUSES: ListingStatus[] = ['Available', 'Reserved', 'Sold'];

export const InventoryAdminPage: React.FC = () => {
  const { lang, t, vehicles, addVehicle, updateVehicle, deleteVehicle, resetCatalog } =
    useShowroom();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const [brand, setBrand] = useState('Toyota');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(2025);
  const [priceEtb, setPriceEtb] = useState(12500000);
  const [category, setCategory] = useState<VehicleCategory>('SUVs');
  const [transmission, setTransmission] = useState<TransmissionType>('Automatic');
  const [fuelType, setFuelType] = useState<FuelType>('Hybrid');
  const [mileageKm, setMileageKm] = useState(500);
  const [engineSpec, setEngineSpec] = useState('2.5L Hybrid AWD · 219 hp');
  const [exteriorColor, setExteriorColor] = useState('Pearl White');
  const [location, setLocation] = useState<EthiopianLocation>('Bole');
  const [condition, setCondition] = useState<VehicleCondition>('Brand New');
  const [status, setStatus] = useState<ListingStatus>('Available');
  const [featured, setFeatured] = useState(false);
  const [image, setImage] = useState<string>(STUDIO_IMAGES.suvExpedition);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [descriptionEn, setDescriptionEn] = useState(
    'Professional showroom vehicle listing managed via inventory administration.'
  );

  const openAddForm = () => {
    setEditingId(null);
    setBrand('Toyota');
    setModel('');
    setYear(2025);
    setPriceEtb(12500000);
    setCategory('SUVs');
    setTransmission('Automatic');
    setFuelType('Hybrid');
    setMileageKm(500);
    setEngineSpec('2.5L Hybrid AWD');
    setExteriorColor('Pearl White');
    setLocation('Bole');
    setCondition('Brand New');
    setStatus('Available');
    setFeatured(false);
    setImage(STUDIO_IMAGES.suvExpedition);
    setCustomImageUrl('');
    setDescriptionEn('Professional showroom vehicle listing managed via inventory administration.');
    setFormOpen(true);
  };

  const openEditForm = (v: Vehicle) => {
    setEditingId(v.id);
    setBrand(v.brand);
    setModel(v.model);
    setYear(v.year);
    setPriceEtb(v.priceEtb);
    setCategory(v.category);
    setTransmission(v.transmission);
    setFuelType(v.fuelType);
    setMileageKm(v.mileageKm);
    setEngineSpec(v.engineSpec);
    setExteriorColor(v.exteriorColor);
    setLocation(v.location);
    setCondition(v.condition);
    setStatus(v.status);
    setFeatured(v.featured);
    setImage(v.image);
    setCustomImageUrl(
      STUDIO_IMAGE_OPTIONS.some((opt) => opt.url === v.image) ? '' : v.image
    );
    setDescriptionEn(v.descriptionEn);
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand.trim() || !model.trim()) return;
    const resolvedImage = customImageUrl.trim() || image;
    const existing = editingId ? vehicles.find((v) => v.id === editingId) : undefined;

    const payload: Vehicle = {
      id: editingId || `mot-admin-${Date.now().toString(36)}`,
      brand: brand.trim(),
      model: model.trim(),
      year: Number(year) || 2025,
      priceEtb: Math.max(0, Number(priceEtb) || 0),
      category,
      transmission,
      fuelType,
      mileageKm: Math.max(0, Number(mileageKm) || 0),
      engineSpec: engineSpec.trim() || 'Standard Powertrain',
      exteriorColor: exteriorColor.trim() || 'Metallic',
      exteriorColorAm: exteriorColor.trim() || 'ሜታሊክ',
      location,
      condition,
      status,
      featured,
      popularityScore: existing?.popularityScore ?? 85,
      addedAt: existing?.addedAt ?? new Date().toISOString().slice(0, 10),
      descriptionEn: descriptionEn.trim(),
      descriptionAm: existing?.descriptionAm || descriptionEn.trim(),
      featuresEn: existing?.featuresEn || ['Showroom Verified Listing', 'Authorized Administration'],
      featuresAm: existing?.featuresAm || ['የተረጋገጠ የማሳያ ዝርዝር', 'የሰነድ አስተዳደር'],
      image: resolvedImage,
      gallery: [
        {
          url: resolvedImage,
          labelEn: 'Primary Showroom View',
          labelAm: 'ዋና የማሳያ እይታ',
        },
        {
          url: STUDIO_IMAGES.heroShowroom,
          labelEn: 'Gallery Bay',
          labelAm: 'የማሳያ አዳራሽ',
        },
      ],
    };

    if (editingId) {
      updateVehicle(payload);
    } else {
      addVehicle(payload);
    }
    setFormOpen(false);
  };

  const quickToggleStatus = (v: Vehicle, nextStatus: ListingStatus) => {
    updateVehicle({ ...v, status: nextStatus });
  };

  const quickToggleFeatured = (v: Vehicle) => {
    updateVehicle({ ...v, featured: !v.featured });
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F4F0]">
            {t.inventoryAdmin.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">{t.inventoryAdmin.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-xs font-semibold hover:bg-[#DFC38D] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.inventoryAdmin.addVehicleBtn}</span>
          </button>
          <button
            type="button"
            onClick={resetCatalog}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-white/15 text-xs font-medium text-[#D4D4D8] hover:border-[#C9A96E] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.inventoryAdmin.resetCatalogBtn}</span>
          </button>
        </div>
      </div>

      {formOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-2xl rounded-xl border border-white/15 bg-[#121418] p-6 sm:p-8 space-y-5 my-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-display text-2xl font-semibold text-[#F5F4F0]">
                {editingId ? t.inventoryAdmin.formTitleEdit : t.inventoryAdmin.formTitleAdd}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-[#A1A1AA] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">{t.detail.specLabels.brand}</label>
                <input
                  type="text"
                  required
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">{t.detail.specLabels.model}</label>
                <input
                  type="text"
                  required
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="e.g. Land Cruiser Prado"
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">{t.detail.specLabels.year}</label>
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm font-mono rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">
                  {t.inventoryAdmin.tableHeaders.price}
                </label>
                <input
                  type="number"
                  step={100000}
                  value={priceEtb}
                  onChange={(e) => setPriceEtb(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm font-mono rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">{t.detail.specLabels.category}</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as VehicleCategory)}
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {CATEGORY_LABELS[c][lang]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">{t.detail.specLabels.location}</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value as EthiopianLocation)}
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {LOCATION_LABELS[loc][lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">{t.detail.specLabels.fuelType}</label>
                <select
                  value={fuelType}
                  onChange={(e) => setFuelType(e.target.value as FuelType)}
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                >
                  {FUELS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">{t.detail.specLabels.transmission}</label>
                <select
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value as TransmissionType)}
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                >
                  {TRANSMISSIONS.map((tr) => (
                    <option key={tr} value={tr}>
                      {tr}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">{t.detail.specLabels.condition}</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as VehicleCondition)}
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                >
                  {CONDITIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">{t.inventoryAdmin.statusLabel}</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ListingStatus)}
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABELS[s][lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">
                  {t.inventoryAdmin.imagePresetLabel}
                </label>
                <select
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                >
                  {STUDIO_IMAGE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.url}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">
                  {t.inventoryAdmin.customImageUrlLabel}
                </label>
                <input
                  type="url"
                  value={customImageUrl}
                  onChange={(e) => setCustomImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1">{t.detail.description}</label>
              <textarea
                rows={2}
                value={descriptionEn}
                onChange={(e) => setDescriptionEn(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
              />
            </div>

            <label className="inline-flex items-center gap-2.5 text-sm text-[#D4D4D8] cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="accent-[#C9A96E] w-4 h-4"
              />
              <span>{t.inventoryAdmin.featuredToggle}</span>
            </label>

            <div className="flex justify-end gap-3 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 text-xs font-medium rounded-md border border-white/15 text-[#D4D4D8] cursor-pointer"
              >
                {t.inventoryAdmin.cancelBtn}
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold rounded-md bg-[#C9A96E] text-[#0B0C0E] hover:bg-[#DFC38D] cursor-pointer"
              >
                {t.inventoryAdmin.saveBtn}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="rounded-xl border border-white/10 bg-[#121418] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[820px]">
          <thead>
            <tr className="border-b border-white/10 bg-[#161920] text-xs text-[#A1A1AA]">
              <th className="py-3.5 px-4">{t.inventoryAdmin.tableHeaders.vehicle}</th>
              <th className="py-3.5 px-4">{t.inventoryAdmin.tableHeaders.category}</th>
              <th className="py-3.5 px-4">{t.inventoryAdmin.tableHeaders.price}</th>
              <th className="py-3.5 px-4">{t.inventoryAdmin.tableHeaders.location}</th>
              <th className="py-3.5 px-4">{t.inventoryAdmin.tableHeaders.status}</th>
              <th className="py-3.5 px-4">{t.inventoryAdmin.tableHeaders.featured}</th>
              <th className="py-3.5 px-4 text-right">{t.inventoryAdmin.tableHeaders.actions}</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => (
              <tr key={v.id} className="border-b border-white/8 last:border-b-0 hover:bg-white/[0.02]">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-10 rounded overflow-hidden bg-[#0B0C0E] shrink-0">
                      <ResilientImage src={v.image} alt={v.model} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#F5F4F0]">
                        {v.year} {v.brand} {v.model}
                      </p>
                      <p className="text-xs text-[#71717A]">{v.fuelType} · {v.transmission}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-xs text-[#D4D4D8]">
                  {CATEGORY_LABELS[v.category][lang]}
                </td>
                <td className="py-3 px-4 font-mono text-xs text-[#F5F4F0] tabular-nums">
                  {formatEtb(v.priceEtb, lang)}
                </td>
                <td className="py-3 px-4 text-xs text-[#D4D4D8]">
                  {LOCATION_LABELS[v.location][lang]}
                </td>
                <td className="py-3 px-4">
                  <select
                    value={v.status}
                    onChange={(e) => quickToggleStatus(v, e.target.value as ListingStatus)}
                    aria-label={`Status for ${v.brand} ${v.model}`}
                    className="px-2.5 py-1 text-xs rounded bg-[#0B0C0E] border border-white/15 text-[#F5F4F0]"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {STATUS_LABELS[s][lang]}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => quickToggleFeatured(v)}
                    aria-label={`Toggle featured for ${v.brand} ${v.model}`}
                    className={`p-1.5 rounded border transition-colors cursor-pointer ${
                      v.featured
                        ? 'border-[#C9A96E] bg-[#C9A96E]/20 text-[#C9A96E]'
                        : 'border-white/10 text-[#71717A] hover:text-white'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${v.featured ? 'fill-current' : ''}`} />
                  </button>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditForm(v)}
                      aria-label={`${t.inventoryAdmin.editBtn} ${v.brand} ${v.model}`}
                      className="p-2 rounded border border-white/12 text-[#D4D4D8] hover:border-[#C9A96E] hover:text-[#C9A96E] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteVehicle(v.id)}
                      aria-label={`${t.inventoryAdmin.deleteBtn} ${v.brand} ${v.model}`}
                      className="p-2 rounded border border-white/12 text-[#D4D4D8] hover:border-[#B91C1C] hover:text-[#FCA5A5] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
