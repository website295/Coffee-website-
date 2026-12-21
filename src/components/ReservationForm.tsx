import React, { useState, useEffect, useMemo } from 'react';
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  Calendar,
  Users,
  Clock,
  Gamepad2,
  Baby,
  AlertCircle,
} from 'lucide-react';
import {
  BRAND,
  TIME_SLOTS,
  SeatingZoneId,
  GameId,
  buildWhatsAppUrl,
} from '../data/brandData';
import { useApp, ReservationPrefill, ReservationRecord } from '../context/AppContext';

interface ReservationFormProps {
  prefill?: ReservationPrefill;
  compact?: boolean;
  onSuccess?: (record: ReservationRecord) => void;
}

function getTodayStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReservationForm({ prefill, compact = false, onSuccess }: ReservationFormProps) {
  const { lang, saveReservation } = useApp();
  const isAr = lang === 'ar';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getTodayStr);
  const [time, setTime] = useState('21:00');
  const [guests, setGuests] = useState(4);
  const [zone, setZone] = useState<SeatingZoneId>(prefill?.zone ?? 'rooftop');
  const [game, setGame] = useState<GameId | 'none'>(prefill?.game ?? 'none');
  const [kidsArea, setKidsArea] = useState(false);
  const [highChair, setHighChair] = useState(false);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [savedRecord, setSavedRecord] = useState<ReservationRecord | null>(null);

  useEffect(() => {
    if (prefill?.zone) setZone(prefill.zone);
    if (prefill?.game) setGame(prefill.game);
  }, [prefill?.zone, prefill?.game]);

  const zoneLabel = useMemo(() => {
    const map: Record<SeatingZoneId, { ar: string; en: string }> = {
      indoor: { ar: 'داخلي (Indoor Lounge)', en: 'Indoor Lounge' },
      outdoor: { ar: 'خارجي (Outdoor)', en: 'Outdoor Terrace' },
      rooftop: { ar: 'الروف (Rooftop)', en: 'Rooftop Deck' },
    };
    return map[zone][lang];
  }, [zone, lang]);

  const gameLabel = useMemo(() => {
    const map: Record<GameId | 'none', { ar: string; en: string }> = {
      none: { ar: 'بدون طاولة ألعاب', en: 'No game table' },
      billiards: { ar: 'بلياردو (Billiards)', en: 'Billiards' },
      snooker: { ar: 'سنوكر (Snooker)', en: 'Snooker' },
      ping_pong: { ar: 'بينج بونج (Ping Pong)', en: 'Ping Pong' },
    };
    return map[game][lang];
  }, [game, lang]);

  const timeLabel = useMemo(() => {
    const slot = TIME_SLOTS.find((s) => s.value === time);
    return slot ? (isAr ? slot.labelAr : slot.labelEn) : time;
  }, [time, isAr]);

  const summaryMessage = useMemo(() => {
    if (isAr) {
      return [
        'طلب حجز طاولة — Up & Down Cafe UnderGround',
        `الاسم: ${name || '—'}`,
        `الهاتف: ${phone || '—'}`,
        `التاريخ: ${date}`,
        `الوقت: ${timeLabel}`,
        `عدد الأفراد: ${guests}`,
        `منطقة الجلوس: ${zoneLabel}`,
        `طاولة ألعاب: ${gameLabel}`,
        kidsArea ? 'منطقة أطفال: نعم' : null,
        highChair ? 'كرسي أطفال: مطلوب' : null,
        notes.trim() ? `ملاحظات: ${notes.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n');
    }
    return [
      'Table Reservation Request — Up & Down Cafe UnderGround',
      `Name: ${name || '—'}`,
      `Phone: ${phone || '—'}`,
      `Date: ${date}`,
      `Time: ${timeLabel}`,
      `Guests: ${guests}`,
      `Seating: ${zoneLabel}`,
      `Game Table: ${gameLabel}`,
      kidsArea ? 'Kids Area: Yes' : null,
      highChair ? 'High Chair: Requested' : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  }, [isAr, name, phone, date, timeLabel, guests, zoneLabel, gameLabel, kidsArea, highChair, notes]);

  const validateAndSave = (): ReservationRecord | null => {
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');
    if (trimmedName.length < 2) {
      setError(isAr ? 'يرجى كتابة الاسم الكامل (حرفان على الأقل).' : 'Please enter your name.');
      return null;
    }
    if (digits.length < 10 || digits.length > 15) {
      setError(
        isAr
          ? 'يرجى إدخال رقم هاتف صحيح (مثال: 01276049662).'
          : 'Please enter a valid phone number (e.g. 01276049662).'
      );
      return null;
    }
    if (!date) {
      setError(isAr ? 'يرجى اختيار تاريخ الحجز.' : 'Please choose a reservation date.');
      return null;
    }
    setError(null);
    const rec = saveReservation({
      name: trimmedName,
      phone: phone.trim(),
      date,
      time,
      guests,
      zone,
      game,
      kidsArea,
      highChair,
      notes: notes.trim(),
    });
    setSavedRecord(rec);
    onSuccess?.(rec);
    return rec;
  };

  const handleWhatsAppConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    validateAndSave();
  };

  const handleSaveOnly = () => {
    validateAndSave();
  };

  const inputBase =
    'w-full bg-[#fffaf3] border border-[#5b3315]/18 rounded-xl px-3.5 py-2.5 text-sm text-[#3d210d] placeholder:text-[#8c705a] focus:outline-none focus:border-[#a86d37] focus:ring-2 focus:ring-[#a86d37]/20 transition-colors';

  return (
    <div className={compact ? 'space-y-6' : 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'}>
      {/* Form */}
      <form
        onSubmit={handleWhatsAppConfirm}
        className={`${compact ? '' : 'lg:col-span-7'} space-y-5`}
        noValidate
      >
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800"
          >
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {savedRecord && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#e9f3ed] border border-[#2b6e52]/30 text-sm text-[#1e4d39]">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#2b6e52] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">
                  {isAr ? 'تم حفظ طلب الحجز في سجل حجوزاتك.' : 'Reservation request saved to your history.'}
                </p>
                <p className="text-xs text-[#2b6e52] mt-0.5">
                  {isAr
                    ? `اضغط للتأكيد الفوري عبر واتساب أو اتصل على ${BRAND.phoneDisplay}.`
                    : `Tap below to confirm instantly on WhatsApp or call ${BRAND.phoneDisplay}.`}
                </p>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl(summaryMessage)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#2b6e52] hover:bg-[#235a42] text-white font-bold text-xs whitespace-nowrap shrink-0 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{isAr ? 'إرسال عبر واتساب' : 'Open WhatsApp'}</span>
            </a>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="res-name" className="block text-xs font-bold text-[#5b3315]">
              {isAr ? 'الاسم *' : 'Full Name *'}
            </label>
            <input
              id="res-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isAr ? 'مثال: أحمد علي' : 'e.g. Ahmed Ali'}
              className={inputBase}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="res-phone" className="block text-xs font-bold text-[#5b3315]">
              {isAr ? 'رقم الهاتف *' : 'Phone Number *'}
            </label>
            <input
              id="res-phone"
              type="tel"
              required
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01276049662"
              className={`${inputBase} tabular-nums text-start`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="res-date" className="block text-xs font-bold text-[#5b3315]">
              {isAr ? 'التاريخ' : 'Date'}
            </label>
            <input
              id="res-date"
              type="date"
              value={date}
              min={getTodayStr()}
              onChange={(e) => setDate(e.target.value)}
              className={`${inputBase} tabular-nums`}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="res-time" className="block text-xs font-bold text-[#5b3315]">
              {isAr ? 'الوقت (9 ص – 3 ص)' : 'Time (9 AM – 3 AM)'}
            </label>
            <select
              id="res-time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={`${inputBase} tabular-nums`}
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot.value} value={slot.value} className="bg-[#fffaf3] text-[#3d210d]">
                  {isAr ? slot.labelAr : slot.labelEn}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="res-guests" className="block text-xs font-bold text-[#5b3315]">
              {isAr ? 'عدد الأفراد' : 'Guests'}
            </label>
            <input
              id="res-guests"
              type="number"
              min={1}
              max={24}
              value={guests}
              onChange={(e) => setGuests(Math.max(1, Math.min(24, Number(e.target.value) || 1)))}
              className={`${inputBase} tabular-nums`}
            />
          </div>
        </div>

        {/* Seating Zone */}
        <div className="space-y-2">
          <span className="block text-xs font-bold text-[#5b3315]">
            {isAr ? 'منطقة الجلوس' : 'Seating Zone'}
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'indoor', ar: 'داخلي', en: 'Indoor' },
                { id: 'outdoor', ar: 'خارجي', en: 'Outdoor' },
                { id: 'rooftop', ar: 'الروف', en: 'Rooftop' },
              ] as const
            ).map((opt) => {
              const active = zone === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setZone(opt.id)}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#a86d37] border-[#a86d37] text-[#fffaf3]'
                      : 'bg-[#fffaf3] border-[#5b3315]/15 text-[#5b3315] hover:border-[#a86d37]'
                  }`}
                >
                  {isAr ? opt.ar : opt.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Game Table */}
        <div className="space-y-2">
          <span className="block text-xs font-bold text-[#5b3315]">
            {isAr ? 'طاولة ألعاب (اختياري)' : 'Optional Game Table'}
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                { id: 'none', ar: 'بدون', en: 'None' },
                { id: 'billiards', ar: 'بلياردو', en: 'Billiards' },
                { id: 'snooker', ar: 'سنوكر', en: 'Snooker' },
                { id: 'ping_pong', ar: 'بينج بونج', en: 'Ping Pong' },
              ] as const
            ).map((opt) => {
              const active = game === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGame(opt.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#2b6e52] border-[#2b6e52] text-white'
                      : 'bg-[#fffaf3] border-[#5b3315]/15 text-[#5b3315] hover:border-[#2b6e52]'
                  }`}
                >
                  {isAr ? opt.ar : opt.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Family Toggles */}
        <div className="flex flex-wrap gap-3">
          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#fffaf3] border border-[#5b3315]/15 text-xs sm:text-sm font-medium text-[#5b3315] cursor-pointer hover:border-[#a86d37]">
            <input
              type="checkbox"
              checked={kidsArea}
              onChange={(e) => setKidsArea(e.target.checked)}
              className="accent-[#a86d37] w-4 h-4 rounded"
            />
            <span>{isAr ? 'قرب منطقة الأطفال' : 'Kids Area'}</span>
          </label>
          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#fffaf3] border border-[#5b3315]/15 text-xs sm:text-sm font-medium text-[#5b3315] cursor-pointer hover:border-[#a86d37]">
            <input
              type="checkbox"
              checked={highChair}
              onChange={(e) => setHighChair(e.target.checked)}
              className="accent-[#a86d37] w-4 h-4 rounded"
            />
            <span>{isAr ? 'كرسي أطفال (High Chair)' : 'High Chair Needed'}</span>
          </label>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="res-notes" className="block text-xs font-bold text-[#5b3315]">
            {isAr ? 'ملاحظات إضافية (اختياري)' : 'Notes (Optional)'}
          </label>
          <textarea
            id="res-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              isAr
                ? 'مناسبة خاصة، طلبات مفضلة، أو توقيت وصول مرن...'
                : 'Special occasion, seating preference, or arrival note...'
            }
            className={inputBase}
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{isAr ? 'تأكيد وحفظ عبر واتساب' : 'Save & Confirm on WhatsApp'}</span>
          </button>
          <a
            href={BRAND.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#5b3315] hover:bg-[#472914] text-[#fffaf3] font-bold text-sm transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4" />
            <span>{isAr ? 'اتصل للتأكيد' : 'Call to Confirm'}</span>
          </a>
          <button
            type="button"
            onClick={handleSaveOnly}
            className="inline-flex items-center justify-center px-4 py-3 rounded-full text-xs font-bold text-[#5b3315] hover:bg-[#ede3d5] border border-[#5b3315]/20 transition-colors cursor-pointer whitespace-nowrap"
          >
            {isAr ? 'حفظ فقط' : 'Save Request'}
          </button>
        </div>
      </form>

      {/* Live Summary Card in Caramel */}
      <aside
        className={`${compact ? '' : 'lg:col-span-5 lg:sticky lg:top-24'} bg-[#a86d37] text-[#fffaf3] rounded-[24px] p-6 space-y-5 shadow-md`}
      >
        <div>
          <p className="text-xs font-bold text-[#f7d8ae]">
            {isAr ? 'ملخص الحجز المباشر' : 'Live Booking Summary'}
          </p>
          <h3 className="text-xl font-extrabold text-white mt-1">
            <span className="font-brand" dir="ltr">{BRAND.name}</span>
          </h3>
          <p className="text-xs text-[#f5efe6]/85 mt-1">{BRAND.shortAddress[lang]}</p>
        </div>

        <dl className="space-y-3 text-sm border-y border-[#fffaf3]/20 py-4">
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-[#f5efe6]/85">
              <Calendar className="w-4 h-4 text-[#f7d8ae]" />
              <span>{isAr ? 'التاريخ' : 'Date'}</span>
            </dt>
            <dd className="text-white font-bold tabular-nums">{date}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-[#f5efe6]/85">
              <Clock className="w-4 h-4 text-[#f7d8ae]" />
              <span>{isAr ? 'الوقت' : 'Time'}</span>
            </dt>
            <dd className="text-white font-bold tabular-nums">{timeLabel}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-[#f5efe6]/85">
              <Users className="w-4 h-4 text-[#f7d8ae]" />
              <span>{isAr ? 'الأفراد' : 'Guests'}</span>
            </dt>
            <dd className="text-white font-bold tabular-nums">
              {guests} {isAr ? 'أفراد' : guests === 1 ? 'guest' : 'guests'}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[#f5efe6]/85">{isAr ? 'الجلسة' : 'Seating'}</dt>
            <dd className="text-white font-bold">{zoneLabel}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-[#f5efe6]/85">
              <Gamepad2 className="w-4 h-4 text-[#f7d8ae]" />
              <span>{isAr ? 'الألعاب' : 'Game Table'}</span>
            </dt>
            <dd className="text-white font-bold">{gameLabel}</dd>
          </div>
          {(kidsArea || highChair) && (
            <div className="flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-[#f5efe6]/85">
                <Baby className="w-4 h-4 text-[#f7d8ae]" />
                <span>{isAr ? 'العائلة' : 'Family Setup'}</span>
              </dt>
              <dd className="text-[#fffaf3] text-xs font-bold text-end">
                {[
                  kidsArea ? (isAr ? 'منطقة أطفال' : 'Kids Area') : null,
                  highChair ? (isAr ? 'كرسي أطفال' : 'High Chair') : null,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </dd>
            </div>
          )}
        </dl>

        <div className="space-y-2 text-xs text-[#f5efe6]/90 leading-relaxed">
          <p>{BRAND.hours[lang]}</p>
          <p className="font-bold text-[#fffaf3]">{BRAND.noDeliveryNotice[lang]}</p>
        </div>
      </aside>
    </div>
  );
}
