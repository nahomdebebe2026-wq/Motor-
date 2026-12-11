import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Scale, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useShowroom } from '../context/ShowroomContext';
import { LOCATION_LABELS } from '../i18n/translations';
import { EthiopianLocation } from '../types/vehicle';

const ETHIOPIAN_LOCATIONS: EthiopianLocation[] = [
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

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useShowroom();

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] sm:w-auto pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-lg border border-white/15 bg-[#161920]/95 backdrop-blur-md text-sm text-[#F5F4F0] shadow-xl"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`w-1.5 h-5 rounded-full shrink-0 ${
                  toast.tone === 'success'
                    ? 'bg-[#C9A96E]'
                    : toast.tone === 'warning'
                    ? 'bg-[#B91C1C]'
                    : 'bg-[#A1A1AA]'
                }`}
              />
              <span>{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#A1A1AA] hover:text-white p-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export const FloatingCompareBar: React.FC = () => {
  const { compareIds, vehicles, toggleCompare, clearCompare, t } = useShowroom();
  if (compareIds.length === 0) return null;

  const selected = compareIds
    .map((id) => vehicles.find((v) => v.id === id))
    .filter(Boolean);

  return (
    <div className="fixed bottom-4 left-4 z-40 hidden sm:flex items-center gap-3 px-4 py-2.5 rounded-xl border border-[#C9A96E]/40 bg-[#121418]/95 backdrop-blur-md shadow-2xl">
      <div className="flex items-center gap-2 text-xs font-medium text-[#C9A96E]">
        <Scale className="w-4 h-4" />
        <span>
          {t.compare.barTitle} ({selected.length}/3)
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        {selected.map(
          (v) =>
            v && (
              <button
                key={v.id}
                type="button"
                onClick={() => toggleCompare(v.id)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#1A1D24] border border-white/10 text-xs text-[#F5F4F0] hover:border-[#B91C1C]/60 cursor-pointer"
                title={t.compare.removeSlot}
              >
                <span className="max-w-[110px] truncate">
                  {v.brand} {v.model}
                </span>
                <X className="w-3 h-3 text-[#A1A1AA]" />
              </button>
            )
        )}
      </div>

      <Link
        to="/compare"
        className="px-3.5 py-1.5 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-xs font-semibold hover:bg-[#DFC38D] transition-colors whitespace-nowrap"
      >
        {t.compare.compareNow}
      </Link>

      <button
        type="button"
        onClick={clearCompare}
        className="text-xs text-[#A1A1AA] hover:text-white px-1.5 py-1 cursor-pointer"
      >
        {t.compare.clearAll}
      </button>
    </div>
  );
};

export const InquiryModal: React.FC = () => {
  const { lang, t, vehicles, inquiryModal, closeInquiryModal, pushToast } = useShowroom();

  const [mode, setMode] = useState<'viewing' | 'test-drive'>(inquiryModal.mode);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredVehicle, setPreferredVehicle] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredLocation, setPreferredLocation] = useState<EthiopianLocation>('Bole');
  const [contactMethod, setContactMethod] = useState<'Phone' | 'Email' | 'WhatsApp'>('Phone');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (inquiryModal.isOpen) {
      setMode(inquiryModal.mode === 'test-drive' ? 'test-drive' : 'viewing');
      setSubmitted(false);
      setErrors({});
      if (inquiryModal.vehicleId) {
        const found = vehicles.find((v) => v.id === inquiryModal.vehicleId);
        if (found) {
          setPreferredVehicle(`${found.year} ${found.brand} ${found.model}`);
          setPreferredLocation(found.location);
        }
      }
    }
  }, [inquiryModal, vehicles]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && inquiryModal.isOpen) {
        closeInquiryModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inquiryModal.isOpen, closeInquiryModal]);

  if (!inquiryModal.isOpen) return null;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = t.inquiry.errors.nameRequired;
    const digits = phone.replace(/[^0-9]/g, '');
    if (digits.length < 7 || digits.length > 15) nextErrors.phone = t.inquiry.errors.phoneInvalid;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = t.inquiry.errors.emailInvalid;
    if (!preferredDate) nextErrors.preferredDate = t.inquiry.errors.dateRequired;
    if (message.trim().length < 10) nextErrors.message = t.inquiry.errors.messageRequired;
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    try {
      const res = await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          vehicleName: preferredVehicle || 'Showroom Vehicle Inquiry',
          serviceType: mode,
          preferredDate,
          preferredLocation,
          preferredContactMethod: contactMethod,
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to dispatch email inquiry.');
      }

      setSubmitted(true);
      pushToast(t.toasts.emailSentSuccess, 'success');
    } catch (err: any) {
      console.error(err);
      pushToast(err.message || t.toasts.emailSendError, 'warning');
    } finally {
      setSubmitting(false);
    }
  };

  const waText = encodeURIComponent(
    `Hello Motora Ethiopia, I am interested in scheduling a ${mode === 'test-drive' ? 'test drive' : 'viewing'} for ${preferredVehicle || 'your showroom vehicles'}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div className="relative w-full max-w-xl rounded-xl border border-white/15 bg-[#121418] p-6 sm:p-8 shadow-2xl my-8">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <h2 id="inquiry-modal-title" className="font-display text-2xl font-semibold text-[#F5F4F0]">
              {mode === 'viewing' ? t.inquiry.modeViewing : t.inquiry.modeTestDrive}
            </h2>
            <p className="mt-1 text-xs text-[#C9A96E]">Motora Ethiopia Addis Ababa Showroom</p>
          </div>
          <button
            type="button"
            onClick={closeInquiryModal}
            aria-label="Close dialog"
            className="w-9 h-9 rounded-md border border-white/12 flex items-center justify-center text-[#A1A1AA] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#0B0C0E] border border-white/10">
          {(['viewing', 'test-drive'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setSubmitted(false);
              }}
              className={`flex-1 px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                mode === m
                  ? 'bg-[#C9A96E] text-[#0B0C0E] font-semibold'
                  : 'text-[#A1A1AA] hover:text-[#F5F4F0]'
              }`}
            >
              {m === 'viewing' ? t.inquiry.modeViewing : t.inquiry.modeTestDrive}
            </button>
          ))}
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#C9A96E] mx-auto" />
            <h3 className="font-display text-2xl font-semibold text-[#F5F4F0]">
              {t.inquiry.successTitle}
            </h3>
            <p className="text-sm text-[#B8B8C0] max-w-md mx-auto">
              {t.inquiry.successBody}
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="px-4 py-2 text-xs font-semibold bg-[#C9A96E] text-[#0B0C0E] rounded-md hover:bg-[#DFC38D] cursor-pointer"
              >
                {t.inquiry.sendAnother}
              </button>
              <button
                type="button"
                onClick={closeInquiryModal}
                className="px-4 py-2 text-xs font-medium border border-white/15 text-[#F5F4F0] rounded-md hover:bg-white/5 cursor-pointer"
              >
                {t.inventoryAdmin.cancelBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  {t.inquiry.fullName} *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.inquiry.fullNamePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                />
                {errors.fullName && <p className="mt-1 text-xs text-[#FCA5A5]">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  {t.inquiry.phone} *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.inquiry.phonePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none font-mono"
                />
                {errors.phone && <p className="mt-1 text-xs text-[#FCA5A5]">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  {t.inquiry.email} *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.inquiry.emailPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-[#FCA5A5]">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  {t.inquiry.preferredDate} *
                </label>
                <input
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                />
                {errors.preferredDate && (
                  <p className="mt-1 text-xs text-[#FCA5A5]">{errors.preferredDate}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  {t.inquiry.preferredVehicle}
                </label>
                <select
                  value={preferredVehicle}
                  onChange={(e) => setPreferredVehicle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                >
                  <option value="">{t.inquiry.selectVehicle}</option>
                  {vehicles.map((v) => {
                    const label = `${v.year} ${v.brand} ${v.model}`;
                    return (
                      <option key={v.id} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  {t.inquiry.preferredLocation}
                </label>
                <select
                  value={preferredLocation}
                  onChange={(e) => setPreferredLocation(e.target.value as EthiopianLocation)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                >
                  {ETHIOPIAN_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {LOCATION_LABELS[loc][lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                {t.inquiry.message} *
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.inquiry.messagePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
              />
              {errors.message && <p className="mt-1 text-xs text-[#FCA5A5]">{errors.message}</p>}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 px-5 py-2.5 text-sm font-semibold bg-[#C9A96E] text-[#0B0C0E] hover:bg-[#DFC38D] rounded-md transition-colors cursor-pointer disabled:opacity-50"
              >
                {submitting ? 'Sending Request...' : t.inquiry.submitBtn}
              </button>
              <a
                href={`https://wa.me/251993253633?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-white/15 text-[#F5F4F0] hover:border-[#C9A96E]/60 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C9A96E]" />
                <span>{t.inquiry.whatsappBtn}</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
