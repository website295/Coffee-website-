import { Trash2, MessageCircle, Calendar, Clock, Users } from 'lucide-react';
import { BRAND, TIME_SLOTS, buildWhatsAppUrl } from '../data/brandData';
import { useApp, ReservationRecord } from '../context/AppContext';
import { ReservationForm } from '../components/ReservationForm';

export function ReservationsPage() {
  const { lang, reservations, deleteReservation } = useApp();
  const isAr = lang === 'ar';

  const formatTime = (val: string) => {
    const slot = TIME_SLOTS.find((s) => s.value === val);
    return slot ? (isAr ? slot.labelAr : slot.labelEn) : val;
  };

  const zoneText = (zone: ReservationRecord['zone']) => {
    const map = {
      indoor: { ar: 'داخلي', en: 'Indoor' },
      outdoor: { ar: 'خارجي', en: 'Outdoor' },
      rooftop: { ar: 'الروف', en: 'Rooftop' },
    };
    return map[zone][lang];
  };

  const gameText = (game: ReservationRecord['game']) => {
    const map = {
      none: { ar: 'بدون ألعاب', en: 'No game table' },
      billiards: { ar: 'بلياردو', en: 'Billiards' },
      snooker: { ar: 'سنوكر', en: 'Snooker' },
      ping_pong: { ar: 'بينج بونج', en: 'Ping Pong' },
    };
    return map[game][lang];
  };

  const buildRecordMessage = (rec: ReservationRecord) =>
    [
      isAr
        ? 'تذكير بحجز طاولة — Up & Down Cafe UnderGround'
        : 'Reservation Reminder — Up & Down Cafe UnderGround',
      `${isAr ? 'الاسم' : 'Name'}: ${rec.name}`,
      `${isAr ? 'الهاتف' : 'Phone'}: ${rec.phone}`,
      `${isAr ? 'التاريخ' : 'Date'}: ${rec.date}`,
      `${isAr ? 'الوقت' : 'Time'}: ${formatTime(rec.time)}`,
      `${isAr ? 'الأفراد' : 'Guests'}: ${rec.guests}`,
      `${isAr ? 'المنطقة' : 'Zone'}: ${zoneText(rec.zone)}`,
      `${isAr ? 'الألعاب' : 'Game'}: ${gameText(rec.game)}`,
      rec.notes ? `${isAr ? 'ملاحظات' : 'Notes'}: ${rec.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-14">
      <div className="max-w-3xl space-y-3">
        <span className="inline-block bg-[#a86d37] text-[#fffaf3] text-xs font-extrabold px-3.5 py-0.5 rounded-full -rotate-1">
          {isAr ? 'الحجز المسبق' : 'RESERVATIONS'}
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-[#5b3315]">
          {isAr ? 'احجز طاولتك أو طاولة الألعاب' : 'BOOK YOUR TABLE OR GAME SESSION'}
        </h1>
        <p className="text-sm sm:text-base text-[#6f523c] leading-relaxed">
          {isAr
            ? `متاح يوميًا من 9:00 صباحًا حتى 3:00 صباحًا داخل ${BRAND.shortAddress.ar}. تُحفظ طلباتك محليًا في المتصفح وتُؤكد عبر واتساب أو الهاتف.`
            : `Available daily from 9:00 AM to 3:00 AM at ${BRAND.shortAddress.en}. Requests are saved locally and confirmed via WhatsApp or phone.`}
        </p>
      </div>

      <ReservationForm />

      <section className="pt-8 border-t border-[#5b3315]/12 space-y-5">
        <div className="space-y-1">
          <h2 className="font-editorial text-2xl sm:text-3xl font-extrabold text-[#5b3315]">
            {isAr ? 'سجل حجوزاتك المحفوظة' : 'SAVED RESERVATION HISTORY'}
          </h2>
          <p className="text-xs text-[#6f523c]">
            {isAr
              ? 'محفوظة على جهازك فقط لسهولة إعادة إرسال التفاصيل أو مراجعة مواعيدك.'
              : 'Stored locally on your device for quick reference or resending via WhatsApp.'}
          </p>
        </div>

        {reservations.length === 0 ? (
          <div className="bg-[#fffaf3] border border-[#5b3315]/12 rounded-[22px] p-8 text-center text-sm text-[#6f523c]">
            {isAr
              ? 'لا توجد حجوزات محفوظة بعد. املأ النموذج بالأعلى لحفظ طلبك الأول.'
              : 'No saved bookings yet. Submit the form above to save your first request.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reservations.map((rec) => (
              <div
                key={rec.id}
                className="bg-[#fffaf3] border border-[#5b3315]/12 rounded-[22px] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-[#5b3315]">{rec.name}</h3>
                      <p className="text-xs text-[#6f523c] tabular-nums" dir="ltr">
                        {rec.phone}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteReservation(rec.id)}
                      className="p-1.5 rounded-full text-[#8c705a] hover:text-rose-600 hover:bg-[#ede3d5] cursor-pointer"
                      aria-label={isAr ? 'حذف الحجز' : 'Delete booking'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#5b3315] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#a86d37]" />
                      {rec.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#a86d37]" />
                      {formatTime(rec.time)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#a86d37]" />
                      {rec.guests}
                    </span>
                  </div>

                  <p className="text-xs text-[#6f523c]">
                    {zoneText(rec.zone)} · {gameText(rec.game)}
                    {rec.kidsArea ? ` · ${isAr ? 'منطقة أطفال' : 'Kids Area'}` : ''}
                    {rec.highChair ? ` · ${isAr ? 'كرسي أطفال' : 'High Chair'}` : ''}
                  </p>
                  {rec.notes && (
                    <p className="text-xs text-[#6f523c] italic border-t border-[#5b3315]/10 pt-2">
                      {rec.notes}
                    </p>
                  )}
                </div>

                <a
                  href={buildWhatsAppUrl(buildRecordMessage(rec))}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full bg-[#ede3d5] hover:bg-[#a86d37] text-xs font-bold text-[#5b3315] hover:text-[#fffaf3] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إعادة الإرسال واتساب' : 'Resend on WhatsApp'}</span>
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
