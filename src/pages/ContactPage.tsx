import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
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

export const ContactPage: React.FC = () => {
  const { lang, t, vehicles, pushToast } = useShowroom();

  const [mode, setMode] = useState<'viewing' | 'test-drive'>('viewing');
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
          vehicleName: preferredVehicle || 'General Showroom Inquiry',
          serviceType: mode,
          preferredDate,
          preferredLocation,
          preferredContactMethod: contactMethod,
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to dispatch inquiry email.');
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
    `Hello Motora Ethiopia, I have an inquiry regarding ${preferredVehicle || 'your showroom inventory'} (${preferredLocation}).`
  );

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-10">
      <div className="max-w-3xl border-b border-white/10 pb-6">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F5F4F0]">
          {t.inquiry.pageTitle}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">{t.inquiry.pageSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 rounded-xl border border-white/10 bg-[#121418] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#0B0C0E] border border-white/10">
            {(['viewing', 'test-drive'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setSubmitted(false);
                }}
                className={`flex-1 px-4 py-2.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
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
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#C9A96E] mx-auto" />
              <h2 className="font-display text-2xl font-semibold text-[#F5F4F0]">
                {t.inquiry.successTitle}
              </h2>
              <p className="text-sm text-[#B8B8C0] max-w-md mx-auto">
                {t.inquiry.successBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="px-5 py-2.5 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-xs font-semibold hover:bg-[#DFC38D] cursor-pointer"
              >
                {t.inquiry.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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

                <div>
                  <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                    {t.inquiry.contactMethod}
                  </label>
                  <select
                    value={contactMethod}
                    onChange={(e) => setContactMethod(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                  >
                    <option value="Phone">Phone</option>
                    <option value="Email">Email</option>
                    <option value="WhatsApp">WhatsApp</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  {t.inquiry.message} *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.inquiry.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0B0C0E] border border-white/15 text-[#F5F4F0] focus:border-[#C9A96E] focus:outline-none"
                />
                {errors.message && <p className="mt-1 text-xs text-[#FCA5A5]">{errors.message}</p>}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 px-6 py-3 rounded-md bg-[#C9A96E] text-[#0B0C0E] text-sm font-semibold hover:bg-[#DFC38D] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Sending Request...' : t.inquiry.submitBtn}
                </button>
                <a
                  href={`https://wa.me/251993253633?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-white/15 text-[#F5F4F0] text-sm font-medium hover:border-[#C9A96E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C9A96E]" />
                  <span>{t.inquiry.whatsappBtn}</span>
                </a>
              </div>
            </form>
          )}
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-xl border border-white/10 bg-[#121418] space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F5F4F0]">
              {t.about.contactCardTitle}
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2.5 text-[#D4D4D8]">
                <Mail className="w-4 h-4 text-[#C9A96E]" />
                <a href="mailto:nahomdebebe2026@gmail.com" className="hover:text-[#C9A96E]">
                  nahomdebebe2026@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#D4D4D8]">
                <Phone className="w-4 h-4 text-[#C9A96E]" />
                <a href="tel:+251993253633" className="font-mono hover:text-[#C9A96E]">
                  +251 99 325 3633
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#D4D4D8]">
                <MapPin className="w-4 h-4 text-[#C9A96E]" />
                <span>{t.about.locationValue}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <a
                href="https://wa.me/251993253633"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-md border border-white/12 bg-[#0B0C0E] text-xs text-[#D4D4D8] hover:border-[#C9A96E] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C9A96E]" />
                <span>WhatsApp Direct Support</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
