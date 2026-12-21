import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brandData';
import { useApp } from '../context/AppContext';

export function ShortlistDrawer() {
  const {
    lang,
    shortlist,
    shortlistCount,
    updateShortlistQty,
    removeFromShortlist,
    clearShortlist,
    isShortlistOpen,
    setIsShortlistOpen,
  } = useApp();
  const isAr = lang === 'ar';

  const [mode, setMode] = useState<'dine_in' | 'takeaway'>('takeaway');
  const [note, setNote] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsShortlistOpen(false);
    };
    if (isShortlistOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isShortlistOpen, setIsShortlistOpen]);

  const buildOrderMessage = () => {
    const lines = shortlist.map(
      (entry) => `• ${entry.quantity}× ${entry.item.name[lang]}`
    );
    if (isAr) {
      return [
        `قائمة طلب مبدئي (${mode === 'takeaway' ? 'استلام Takeaway' : 'جلوس بالمكان Dine-in'}) — Up & Down Cafe UnderGround`,
        'ملاحظة: بدون توصيل (دليفري).',
        '',
        ...lines,
        note.trim() ? `\nملاحظات: ${note.trim()}` : '',
        '\nأرجو تأكيد التوفر والأسعار النهائية.',
      ]
        .filter(Boolean)
        .join('\n');
    }
    return [
      `Pre-Order Shortlist (${mode === 'takeaway' ? 'Takeaway Pickup' : 'Dine-in'}) — Up & Down Cafe UnderGround`,
      'Note: No delivery service.',
      '',
      ...lines,
      note.trim() ? `\nNotes: ${note.trim()}` : '',
      '\nPlease confirm availability and final pricing.',
    ]
      .filter(Boolean)
      .join('\n');
  };

  return (
    <AnimatePresence>
      {isShortlistOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shortlist-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsShortlistOpen(false)}
            className="absolute inset-0 bg-[#2b1708]/55 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: isAr ? -380 : 380, opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: isAr ? -380 : 380, opacity: 0.6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md h-full bg-[#f5efe6] border-s border-[#5b3315]/15 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-5 border-b border-[#5b3315]/12 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#a86d37]" />
                <h2 id="shortlist-drawer-title" className="text-base font-extrabold text-[#5b3315]">
                  {isAr ? 'قائمة طلبك' : 'Your Shortlist'}{' '}
                  <span className="text-[#8c705a] font-semibold tabular-nums">({shortlistCount})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsShortlistOpen(false)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#5b3315] hover:bg-[#ede3d5] cursor-pointer"
                aria-label={isAr ? 'إغلاق' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* No Delivery Notice */}
            <div className="px-5 py-3 bg-[#a86d37] text-xs font-bold text-[#fffaf3] leading-relaxed">
              {BRAND.noDeliveryNotice[lang]}
            </div>

            {/* Mode Switch */}
            <div className="px-5 pt-4">
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#ede3d5] rounded-full border border-[#5b3315]/10">
                <button
                  type="button"
                  onClick={() => setMode('takeaway')}
                  className={`py-2 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                    mode === 'takeaway'
                      ? 'bg-[#5b3315] text-[#fffaf3]'
                      : 'text-[#5b3315] hover:text-[#3d210d]'
                  }`}
                >
                  {isAr ? 'استلام (Takeaway)' : 'Takeaway Pickup'}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('dine_in')}
                  className={`py-2 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                    mode === 'dine_in'
                      ? 'bg-[#5b3315] text-[#fffaf3]'
                      : 'text-[#5b3315] hover:text-[#3d210d]'
                  }`}
                >
                  {isAr ? 'داخل المكان (Dine-in)' : 'Dine-in Order'}
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {shortlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 text-[#6f523c]">
                  <ShoppingBag className="w-10 h-10 text-[#b99778] mb-3" strokeWidth={1.5} />
                  <p className="text-sm font-bold text-[#5b3315]">
                    {isAr ? 'قائمتك فارغة حاليًا' : 'Your shortlist is empty'}
                  </p>
                  <p className="text-xs text-[#6f523c] mt-1 max-w-xs">
                    {isAr
                      ? 'أضف الأصناف من المنيو لعرضها على الكاونتر أو إرسالها عبر واتساب للتجهيز والاستلام.'
                      : 'Add dishes or drinks from the menu to show at the counter or send via WhatsApp.'}
                  </p>
                </div>
              ) : (
                shortlist.map((entry) => (
                  <div
                    key={entry.item.id}
                    className="p-3.5 rounded-2xl bg-[#fffaf3] border border-[#5b3315]/12 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#5b3315]">
                        {entry.item.name[lang]}
                      </p>
                      <p className="text-xs text-[#6f523c] line-clamp-1 mt-0.5">
                        {entry.item.description[lang]}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateShortlistQty(entry.item.id, -1)}
                        className="w-7 h-7 inline-flex items-center justify-center rounded-full bg-[#ede3d5] hover:bg-[#e1d1bc] text-[#5b3315] cursor-pointer"
                        aria-label={isAr ? 'تقليل الكمية' : 'Decrease quantity'}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-[#3d210d] tabular-nums">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateShortlistQty(entry.item.id, 1)}
                        className="w-7 h-7 inline-flex items-center justify-center rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-white cursor-pointer"
                        aria-label={isAr ? 'زيادة الكمية' : 'Increase quantity'}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromShortlist(entry.item.id)}
                        className="w-7 h-7 inline-flex items-center justify-center rounded-full text-[#8c705a] hover:text-rose-600 cursor-pointer ms-1"
                        aria-label={isAr ? 'حذف' : 'Remove'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}

              {shortlist.length > 0 && (
                <div className="pt-2 space-y-1.5">
                  <label htmlFor="shortlist-note" className="text-xs font-bold text-[#5b3315]">
                    {isAr ? 'ملاحظة للطلب (سكر القهوة، وقت الاستلام...)' : 'Order note (sugar level, pickup time...)'}
                  </label>
                  <textarea
                    id="shortlist-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={isAr ? 'أضف أي ملاحظات خاصة...' : 'Add any special requests...'}
                    className="w-full bg-[#fffaf3] border border-[#5b3315]/15 rounded-xl px-3 py-2 text-xs text-[#3d210d] placeholder:text-[#8c705a] focus:outline-none focus:border-[#a86d37]"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            {shortlist.length > 0 && (
              <div className="p-5 border-t border-[#5b3315]/12 space-y-2.5 bg-[#fffaf3]">
                <p className="text-[11px] text-[#6f523c] leading-relaxed">
                  {BRAND.priceDisclaimer[lang]}
                </p>
                <a
                  href={buildWhatsAppUrl(buildOrderMessage())}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isAr ? 'إرسال الطلب عبر واتساب' : 'Send Shortlist via WhatsApp'}</span>
                </a>
                <div className="flex items-center gap-2">
                  <a
                    href={BRAND.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#ede3d5] hover:bg-[#e1d1bc] text-[#5b3315] text-xs font-bold"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#a86d37]" />
                    <span>{isAr ? 'اتصال لتأكيد السعر' : 'Call to confirm'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={clearShortlist}
                    className="px-4 py-2 rounded-full text-xs font-bold text-[#6f523c] hover:text-rose-700 border border-[#5b3315]/15 cursor-pointer"
                  >
                    {isAr ? 'تفريغ' : 'Clear'}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
