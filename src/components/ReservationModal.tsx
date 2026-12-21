import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ReservationForm } from './ReservationForm';

export function ReservationModal() {
  const { lang, isReservationModalOpen, reservationPrefill, closeReservationModal } = useApp();
  const isAr = lang === 'ar';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeReservationModal();
    };
    if (isReservationModalOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isReservationModalOpen, closeReservationModal]);

  return (
    <AnimatePresence>
      {isReservationModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeReservationModal}
            className="absolute inset-0 bg-[#2b1708]/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#f5efe6] border border-[#5b3315]/15 rounded-[28px] p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#5b3315]/12">
              <div>
                <h2 id="reservation-modal-title" className="text-xl sm:text-2xl font-extrabold text-[#5b3315]">
                  {isAr ? 'احجز طاولتك الآن' : 'Reserve a Table'}
                </h2>
                <p className="text-xs sm:text-sm text-[#6f523c] mt-1">
                  {isAr
                    ? 'اختر موعدك ومنطقة الجلوس أو طاولة الألعاب، ثم أكد عبر واتساب أو الهاتف.'
                    : 'Pick your time, seating zone, or game table, then confirm via WhatsApp or phone.'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeReservationModal}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#5b3315] hover:bg-[#ede3d5] transition-colors cursor-pointer shrink-0"
                aria-label={isAr ? 'إغلاق' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ReservationForm prefill={reservationPrefill} compact />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
