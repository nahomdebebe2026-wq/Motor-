import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Box,
  Calendar,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  Phone,
  Scale,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ResilientImage } from '../components/ResilientImage';
import { Vehicle3DViewer } from '../components/Vehicle3DViewer';
import { VehicleCard } from '../components/VehicleCard';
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

export const VehicleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    lang,
    t,
    vehicles,
    favorites,
    toggleFavorite,
    compareIds,
    toggleCompare,
    openInquiryModal,
  } = useShowroom();

  const vehicle = useMemo(() => vehicles.find((v) => v.id === id), [vehicles, id]);
  const [activeTab, setActiveTab] = useState<'3d' | 'photos'>('3d');
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!galleryModalOpen || !vehicle) return;
      if (e.key === 'Escape') setGalleryModalOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveImageIdx((prev) => (prev + 1) % vehicle.gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIdx((prev) => (prev - 1 + vehicle.gallery.length) % vehicle.gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [galleryModalOpen, vehicle]);

  if (!vehicle) {
    return (
      <div className="max-w-[900px] mx-auto px-4 py-24 text-center space-y-4">
        <CarFront className="w-12 h-12 text-[#C9A96E] mx-auto" />
        <h1 className="font-display text-3xl font-semibold text-[#F5F4F0]">
          {t.detail.notFoundTitle}
        </h1>
        <p className="text-sm text-[#A1A1AA]">{t.detail.notFoundBody}</p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.detail.backToCatalog}</span>
        </Link>
      </div>
    );
  }

  const isFavorite = favorites.includes(vehicle.id);
  const isCompared = compareIds.includes(vehicle.id);
  const activeMedia = vehicle.gallery[activeImageIdx] || {
    url: vehicle.image,
    labelEn: vehicle.model,
    labelAm: vehicle.model,
    focalClass: 'object-center',
  };

  const relatedVehicles = vehicles
    .filter(
      (v) =>
        v.id !== vehicle.id &&
        (v.category === vehicle.category || v.brand === vehicle.brand)
    )
    .slice(0, 3);

  const specs = [
    { label: t.detail.specLabels.brand, value: vehicle.brand },
    { label: t.detail.specLabels.model, value: vehicle.model },
    { label: t.detail.specLabels.year, value: String(vehicle.year) },
    { label: t.detail.specLabels.category, value: CATEGORY_LABELS[vehicle.category][lang] },
    { label: t.detail.specLabels.transmission, value: TRANSMISSION_LABELS[vehicle.transmission][lang] },
    { label: t.detail.specLabels.fuelType, value: FUEL_LABELS[vehicle.fuelType][lang] },
    {
      label: t.detail.specLabels.mileage,
      value: `${vehicle.mileageKm.toLocaleString()} ${t.card.km}`,
    },
    { label: t.detail.specLabels.engine, value: vehicle.engineSpec },
    {
      label: t.detail.specLabels.color,
      value: lang === 'am' ? vehicle.exteriorColorAm : vehicle.exteriorColor,
    },
    { label: t.detail.specLabels.location, value: LOCATION_LABELS[vehicle.location][lang] },
    { label: t.detail.specLabels.condition, value: CONDITION_LABELS[vehicle.condition][lang] },
    { label: t.detail.specLabels.status, value: STATUS_LABELS[vehicle.status][lang] },
  ];

  const waMessage = encodeURIComponent(
    `Hello Motora Ethiopia, I would like to inquire about the ${vehicle.year} ${vehicle.brand} ${vehicle.model} (${formatEtb(vehicle.priceEtb, 'en')}).`
  );

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#C9A96E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.detail.backToCatalog}</span>
        </Link>

        <div className="flex items-center gap-2 p-1 rounded-lg bg-[#121418] border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('3d')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === '3d'
                ? 'bg-[#C9A96E] text-[#0B0C0E]'
                : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            <span>{t.detail.view3dTab}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('photos')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === 'photos'
                ? 'bg-[#C9A96E] text-[#0B0C0E]'
                : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{t.detail.viewPhotosTab}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 3D Viewer or Photo Gallery */}
        <div className="lg:col-span-7 space-y-4">
          {activeTab === '3d' ? (
            <Vehicle3DViewer
              vehicleName={`${vehicle.year} ${vehicle.brand} ${vehicle.model}`}
              category={vehicle.category}
              colorName={lang === 'am' ? vehicle.exteriorColorAm : vehicle.exteriorColor}
            />
          ) : (
            <div className="space-y-4">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-[#121418]">
                <ResilientImage
                  src={activeMedia.url}
                  alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model}`}
                  className={`w-full h-full object-cover ${activeMedia.focalClass || ''}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#F5F4F0]/90">
                    {lang === 'am' ? activeMedia.labelAm : activeMedia.labelEn}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGalleryModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-black/70 border border-white/20 text-xs text-[#F5F4F0] hover:border-[#C9A96E] transition-colors cursor-pointer"
                  >
                    <Expand className="w-3.5 h-3.5" />
                    <span>{t.detail.openGallery}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {vehicle.gallery.map((item, idx) => (
                  <button
                    key={`${item.url}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-[#C9A96E] ring-1 ring-[#C9A96E]'
                        : 'border-white/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={item.url}
                      alt={lang === 'am' ? item.labelAm : item.labelEn}
                      className={`w-full h-full object-cover ${item.focalClass || ''}`}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sticky Purchase / Inquiry Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-xl border border-white/12 bg-[#121418] p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-white/10 pb-5">
            <p className="text-xs font-medium tracking-wider uppercase text-[#C9A96E]">
              {vehicle.brand} · {CATEGORY_LABELS[vehicle.category][lang]}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F4F0]">
              {vehicle.year} {vehicle.model}
            </h1>
            <p className="text-xs text-[#A1A1AA]">
              {LOCATION_LABELS[vehicle.location][lang]} · {CONDITION_LABELS[vehicle.condition][lang]} ·{' '}
              {STATUS_LABELS[vehicle.status][lang]}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#A1A1AA]">{t.card.priceLabel}</p>
            <p className="font-mono text-3xl font-semibold text-[#F5F4F0] tabular-nums mt-1">
              {formatEtb(vehicle.priceEtb, lang)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs border-y border-white/10 py-4">
            <div>
              <span className="text-[#A1A1AA] block">{t.detail.specLabels.fuelType}</span>
              <span className="text-[#F5F4F0] font-medium mt-0.5 block">
                {FUEL_LABELS[vehicle.fuelType][lang]}
              </span>
            </div>
            <div>
              <span className="text-[#A1A1AA] block">{t.detail.specLabels.transmission}</span>
              <span className="text-[#F5F4F0] font-medium mt-0.5 block">
                {TRANSMISSION_LABELS[vehicle.transmission][lang]}
              </span>
            </div>
            <div>
              <span className="text-[#A1A1AA] block">{t.detail.specLabels.mileage}</span>
              <span className="text-[#F5F4F0] font-mono font-medium mt-0.5 block tabular-nums">
                {vehicle.mileageKm.toLocaleString()} {t.card.km}
              </span>
            </div>
            <div>
              <span className="text-[#A1A1AA] block">{t.detail.specLabels.engine}</span>
              <span className="text-[#F5F4F0] font-medium mt-0.5 block truncate">
                {vehicle.engineSpec}
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => openInquiryModal('viewing', vehicle.id)}
              className="w-full py-3 px-5 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-sm font-semibold hover:bg-[#DFC38D] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.detail.requestViewing}</span>
            </button>

            <button
              type="button"
              onClick={() => openInquiryModal('test-drive', vehicle.id)}
              className="w-full py-3 px-5 rounded-md bg-[#F5F4F0] text-[#0B0C0E] text-sm font-semibold hover:bg-[#C9A96E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <CarFront className="w-4 h-4" />
              <span>{t.detail.requestTestDrive}</span>
            </button>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href="tel:+251993253633"
                className="py-2.5 px-3 rounded-md border border-white/15 text-xs font-medium text-[#F5F4F0] hover:border-[#C9A96E] flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C9A96E]" />
                <span>+251 99 325 3633</span>
              </a>

              <a
                href={`https://wa.me/251993253633?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-md border border-white/15 text-xs font-medium text-[#F5F4F0] hover:border-[#C9A96E] flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C9A96E]" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => toggleFavorite(vehicle.id)}
                className={`py-2.5 px-3 rounded-md border text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  isFavorite
                    ? 'border-[#B91C1C] bg-[#B91C1C]/15 text-[#FCA5A5]'
                    : 'border-white/12 bg-[#161920] text-[#D4D4D8] hover:border-white/30'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
                <span>{isFavorite ? t.card.removeFavorite : t.card.addFavorite}</span>
              </motion.button>

              <button
                type="button"
                onClick={() => toggleCompare(vehicle.id)}
                className={`py-2.5 px-3 rounded-md border text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  isCompared
                    ? 'border-[#C9A96E] bg-[#C9A96E]/15 text-[#C9A96E]'
                    : 'border-white/12 bg-[#161920] text-[#D4D4D8] hover:border-white/30'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>{isCompared ? t.card.inCompare : t.card.addCompare}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overview, Features & Specifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-xl border border-white/10 bg-[#121418] space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#F5F4F0]">
              {t.detail.description}
            </h2>
            <p className="text-sm sm:text-base text-[#B8B8C0] leading-relaxed">
              {lang === 'am' ? vehicle.descriptionAm : vehicle.descriptionEn}
            </p>
          </div>

          <div className="p-6 rounded-xl border border-white/10 bg-[#121418] space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F5F4F0]">
              {t.detail.features}
            </h2>
            <ul className="space-y-2.5">
              {(lang === 'am' ? vehicle.featuresAm : vehicle.featuresEn).map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                  <Check className="w-4 h-4 text-[#C9A96E] mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 rounded-xl border border-white/10 bg-[#121418]">
          <h2 className="font-display text-2xl font-semibold text-[#F5F4F0] mb-5">
            {t.detail.specifications}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center justify-between gap-4 py-2.5 border-b border-white/8 text-sm"
              >
                <span className="text-[#A1A1AA]">{spec.label}</span>
                <span className="font-medium text-[#F5F4F0] text-right tabular-nums">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Vehicles */}
      {relatedVehicles.length > 0 && (
        <section className="pt-4 border-t border-white/10">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-semibold text-[#F5F4F0]">
              {t.detail.relatedTitle}
            </h2>
            <p className="mt-1.5 text-sm text-[#A1A1AA]">{t.detail.relatedSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedVehicles.map((rel) => (
              <VehicleCard key={rel.id} vehicle={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Image Gallery Modal */}
      {galleryModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Vehicle Image Gallery"
        >
          <div className="w-full max-w-5xl flex items-center justify-between mb-4">
            <p className="text-sm text-[#F5F4F0]">
              {vehicle.year} {vehicle.brand} {vehicle.model} —{' '}
              <span className="text-[#C9A96E]">
                {lang === 'am' ? activeMedia.labelAm : activeMedia.labelEn}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setGalleryModalOpen(false)}
              aria-label="Close gallery"
              className="w-10 h-10 rounded-md border border-white/20 flex items-center justify-center text-white hover:border-[#C9A96E] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-full max-w-5xl aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-[#0B0C0E]">
            <ResilientImage
              src={activeMedia.url}
              alt={`${vehicle.brand} ${vehicle.model}`}
              className={`w-full h-full object-cover ${activeMedia.focalClass || ''}`}
            />
            <button
              type="button"
              onClick={() =>
                setActiveImageIdx(
                  (prev) => (prev - 1 + vehicle.gallery.length) % vehicle.gallery.length
                )
              }
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:border-[#C9A96E] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveImageIdx((prev) => (prev + 1) % vehicle.gallery.length)
              }
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:border-[#C9A96E] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
