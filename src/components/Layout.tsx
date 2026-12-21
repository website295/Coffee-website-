import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Menu as MenuIcon,
  X,
  Calendar,
  UtensilsCrossed,
  Globe,
  MapPin,
  Clock,
  CreditCard,
  ShoppingBag,
  ExternalLink,
  MessageCircle,
  Coffee,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { BRAND, BRAND_IMAGES, NAV_ITEMS, RoutePath, buildWhatsAppUrl } from '../data/brandData';
import { useApp } from '../context/AppContext';
import { SmartImage } from './SmartImage';

export function Layout({ children }: { children: React.ReactNode }) {
  const {
    lang,
    toggleLang,
    route,
    navigate,
    openReservationModal,
    shortlistCount,
    setIsShortlistOpen,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;

  const handleNav = (path: RoutePath) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5efe6] text-[#3d210d]">
      {/* Sticky Warm Cream Header matching reference rhythm */}
      <header className="sticky top-0 z-40 h-[72px] bg-[#f5efe6]/92 backdrop-blur-md border-b border-[#5b3315]/10">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Nav Links Zone */}
          <nav
            className="hidden lg:flex items-center gap-6 text-[13px] font-bold text-[#5b3315]"
            aria-label={isAr ? 'التنقل الرئيسي' : 'Main Navigation'}
          >
            {NAV_ITEMS.filter((item) => item.path !== '/about').map((item) => {
              const active = route === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a86d37] rounded ${
                    active ? 'text-[#a86d37]' : 'text-[#5b3315] hover:text-[#a86d37]'
                  }`}
                >
                  {item.label[lang]}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#a86d37] rounded-full"
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Centered Brand Mark */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="inline-flex items-center gap-2 font-brand text-base sm:text-lg font-extrabold tracking-tight text-[#5b3315] hover:text-[#a86d37] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none"
            dir="ltr"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#a86d37] text-[#f5efe6] shrink-0">
              <Coffee className="w-4 h-4" strokeWidth={2.2} />
            </span>
            <span>{BRAND.shortName}</span>
          </button>

          {/* Right/End Actions Zone */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-[#5b3315] hover:text-[#a86d37] border border-[#5b3315]/20 hover:border-[#a86d37] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>

            <a
              href={BRAND.phoneHref}
              className="hidden md:inline-flex items-center justify-center w-9 h-9 text-[#5b3315] hover:text-[#a86d37] border border-[#5b3315]/20 hover:border-[#a86d37] rounded-full transition-colors shrink-0"
              aria-label={isAr ? `اتصل على ${BRAND.phoneDisplay}` : `Call ${BRAND.phoneDisplay}`}
              title={BRAND.phoneDisplay}
            >
              <Phone className="w-4 h-4" />
            </a>

            {shortlistCount > 0 && (
              <button
                type="button"
                onClick={() => setIsShortlistOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#5b3315] bg-[#ede3d5] border border-[#a86d37]/40 rounded-full hover:bg-[#a86d37] hover:text-[#f5efe6] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
                aria-label={isAr ? 'قائمة الطلب للاستلام' : 'Takeaway shortlist'}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{shortlistCount}</span>
              </button>
            )}

            {/* Signature Pill-Arrow CTA Button */}
            <button
              type="button"
              onClick={() => openReservationModal()}
              className="hidden sm:inline-flex items-center gap-2 ps-4 pe-1.5 py-1.5 text-xs sm:text-[13px] font-bold text-[#fffaf3] bg-[#a86d37] hover:bg-[#8c5627] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              <span>{isAr ? 'احجز طاولة' : 'BOOK TABLE'}</span>
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#fffaf3] text-[#5b3315]">
                <ArrowIcon className="w-3.5 h-3.5" strokeWidth={2.6} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#5b3315] hover:bg-[#ede3d5] rounded-full border border-[#5b3315]/20 cursor-pointer"
              aria-label={isAr ? 'القائمة' : 'Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden fixed inset-x-0 top-[72px] z-30 bg-[#f5efe6]/98 backdrop-blur-xl border-b border-[#5b3315]/15 px-4 py-5 shadow-lg"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = route === item.path;
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => handleNav(item.path)}
                    className={`w-full text-start px-4 py-3 rounded-xl text-base font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#a86d37] text-[#fffaf3]'
                        : 'text-[#5b3315] hover:bg-[#ede3d5]'
                    }`}
                  >
                    {item.label[lang]}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-[#5b3315]/12 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-[#5b3315] border border-[#5b3315]/25 rounded-full cursor-pointer"
              >
                <Globe className="w-4 h-4" />
                <span>{isAr ? 'English (LTR)' : 'العربية (RTL)'}</span>
              </button>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-[#a86d37] border border-[#a86d37]/40 rounded-full tabular-nums"
                dir="ltr"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>

      {/* Signature Roasted Espresso Footer (with rounded top CTA banner matching reference) */}
      <footer className="mt-20 px-3 sm:px-6 lg:px-8 pb-20 lg:pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Rounded Image Banner sitting above Footer */}
          <div className="relative rounded-t-[28px] overflow-hidden min-h-[240px] sm:min-h-[280px] flex items-center justify-center text-center p-8">
            <SmartImage
              src={BRAND_IMAGES.hero}
              alt={isAr ? 'أجواء Up & Down Cafe على كورنيش العصافرة' : 'Up & Down Cafe Corniche evening lounge'}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#3d210d]/62" />
            <div className="relative z-10 max-w-xl space-y-4">
              <p className="text-xs font-bold tracking-wide text-[#f5efe6]/90">
                {BRAND.shortAddress[lang]}
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-extrabold text-[#fffaf3] leading-tight">
                {isAr
                  ? 'تعال واكتشف مكانك المفضل على الكورنيش'
                  : 'COME FIND YOUR FAVORITE CORNICHE HANGOUT'}
              </h2>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openReservationModal()}
                  className="inline-flex items-center gap-2 ps-5 pe-1.5 py-2 text-xs sm:text-sm font-bold text-[#3d210d] bg-[#f5efe6] hover:bg-white rounded-full transition-colors cursor-pointer"
                >
                  <span>{isAr ? 'احجز طاولتك الآن' : 'BOOK YOUR TABLE'}</span>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#a86d37] text-[#fffaf3]">
                    <ArrowIcon className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Deep Espresso Footer Base */}
          <div className="bg-[#5b3315] text-[#f5efe6] rounded-b-[28px] px-6 sm:px-10 lg:px-12 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {/* Brand */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2.5 font-brand text-2xl font-extrabold text-[#fffaf3]" dir="ltr">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f5efe6] text-[#5b3315]">
                    <Coffee className="w-4 h-4" strokeWidth={2.4} />
                  </span>
                  <span>{BRAND.shortName}</span>
                </div>
                <p className="text-sm text-[#e8dac7] leading-relaxed">
                  {BRAND.tagline[lang]}
                </p>
                <p className="text-xs font-bold text-[#f7d8ae] leading-relaxed">
                  {BRAND.noDeliveryNotice[lang]}
                </p>
              </div>

              {/* Site Links */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#fffaf3]">
                  {isAr ? 'تصفح الموقع' : 'Explore'}
                </h3>
                <ul className="space-y-2 text-sm text-[#e8dac7]">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.path}>
                      <button
                        type="button"
                        onClick={() => handleNav(item.path)}
                        className="hover:text-white transition-colors cursor-pointer"
                      >
                        {item.label[lang]}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact & Hours */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#fffaf3]">
                  {isAr ? 'التواصل والموقع' : 'Contact & Hours'}
                </h3>
                <div className="space-y-3 text-sm text-[#e8dac7]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#e0ab73] mt-1 shrink-0" />
                    <span>{BRAND.address[lang]}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#e0ab73] mt-1 shrink-0" />
                    <span>{BRAND.hours[lang]}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#e0ab73] shrink-0" />
                    <a
                      href={BRAND.phoneHref}
                      className="hover:text-white transition-colors tabular-nums font-semibold"
                      dir="ltr"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <a
                      href={buildWhatsAppUrl(
                        isAr
                          ? 'مرحبًا Up & Down Cafe، أود الاستفسار عن الحجز أو المنيو.'
                          : 'Hello Up & Down Cafe, I would like to inquire about reservations or the menu.'
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f7d8ae] hover:text-white transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                    </a>
                    <span className="text-[#e8dac7]/40" aria-hidden="true">·</span>
                    <a
                      href={BRAND.mapsQueryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e8dac7] hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{isAr ? 'خرائط جوجل' : 'Google Maps'}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Service & Payment */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#fffaf3]">
                  {isAr ? 'الخدمات والدفع' : 'Service & Payment'}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#e8dac7]">
                  <li className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#e0ab73] shrink-0" />
                    <span>{BRAND.paymentLabel[lang]}</span>
                  </li>
                  <li>
                    {isAr ? 'Dine-in و Takeaway فقط' : 'Dine-in & Takeaway Only'}
                  </li>
                  <li className="font-bold text-[#f7d8ae]">
                    {isAr ? 'بدون توصيل / دليفري حاليًا' : 'No Delivery Currently'}
                  </li>
                  <li className="tabular-nums text-[#fffaf3] font-semibold">
                    {isAr
                      ? `تقييم جوجل: ${BRAND.rating} / 5 (${BRAND.reviewCount} تقييم)`
                      : `Google Rating: ${BRAND.rating} / 5 (${BRAND.reviewCount} reviews)`}
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#f5efe6]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#e8dac7]/80">
              <p>
                © <span className="tabular-nums">{new Date().getFullYear()}</span>{' '}
                <span className="font-brand font-semibold text-[#fffaf3]" dir="ltr">{BRAND.name}</span>.{' '}
                {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
              </p>
              <p>
                {isAr
                  ? 'مول كونتينر هاب · العصافرة · طريق الكورنيش · الإسكندرية'
                  : 'Container Hub · El Asafra · Corniche Road · Alexandria'}
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Action Bar (<= 58px) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-[58px] bg-[#f5efe6]/95 backdrop-blur-md border-t border-[#5b3315]/15 px-2 grid grid-cols-3 gap-1 items-center shadow-sm">
        <a
          href={BRAND.phoneHref}
          className="h-11 flex items-center justify-center gap-1.5 rounded-full text-xs font-bold text-[#5b3315] hover:bg-[#ede3d5] transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[#a86d37]" />
          <span>{isAr ? 'اتصل بنا' : 'Call'}</span>
        </a>
        <button
          type="button"
          onClick={() => openReservationModal()}
          className="h-11 flex items-center justify-center gap-1.5 rounded-full text-xs font-bold text-[#fffaf3] bg-[#a86d37] hover:bg-[#8c5627] transition-colors whitespace-nowrap cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>{isAr ? 'احجز طاولة' : 'Book Table'}</span>
        </button>
        <button
          type="button"
          onClick={() => handleNav('/menu')}
          className={`h-11 flex items-center justify-center gap-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
            route === '/menu'
              ? 'text-[#a86d37] bg-[#ede3d5]'
              : 'text-[#5b3315] hover:bg-[#ede3d5]'
          }`}
        >
          <UtensilsCrossed className="w-4 h-4" />
          <span>{isAr ? 'المنيو' : 'Menu'}</span>
        </button>
      </div>
    </div>
  );
}
