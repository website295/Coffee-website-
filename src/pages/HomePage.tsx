import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Phone,
  Wifi,
  CreditCard,
  Music,
  Gamepad2,
  Armchair,
  Users,
  ShoppingBag,
  Calendar,
  ExternalLink,
  Check,
  Plus,
  ArrowDown,
} from 'lucide-react';
import {
  BRAND,
  BRAND_IMAGES,
  HIGHLIGHTS,
  HighlightItem,
  SEATING_ZONES,
  GAME_ZONES,
  REVIEW_THEMES,
  MENU_ITEMS,
} from '../data/brandData';
import { useApp } from '../context/AppContext';
import { SmartImage } from '../components/SmartImage';

type PreviewTab =
  | 'breakfast'
  | 'brunch'
  | 'lunch'
  | 'dinner'
  | 'appetizers'
  | 'desserts'
  | 'drinks'
  | 'kids';

const PREVIEW_TABS: { id: PreviewTab; ar: string; en: string }[] = [
  { id: 'breakfast', ar: 'فطور', en: 'Breakfast' },
  { id: 'brunch', ar: 'برانش', en: 'Brunch' },
  { id: 'lunch', ar: 'غداء', en: 'Lunch' },
  { id: 'dinner', ar: 'عشاء', en: 'Dinner' },
  { id: 'appetizers', ar: 'مقبلات', en: 'Appetizers' },
  { id: 'desserts', ar: 'حلويات', en: 'Desserts' },
  { id: 'drinks', ar: 'مشروبات', en: 'Drinks' },
  { id: 'kids', ar: 'الأطفال', en: 'Kids' },
];

function CoffeeBeanMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <ellipse cx="16" cy="16" rx="11" ry="14" />
      <path
        d="M16 4 C 12 11, 20 21, 16 28"
        fill="none"
        stroke="#f5efe6"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

function renderHighlightIcon(icon: HighlightItem['icon']) {
  const cls = 'w-5 h-5 text-[#a86d37]';
  switch (icon) {
    case 'games':
      return <Gamepad2 className="w-5 h-5 text-[#2b6e52]" />;
    case 'music':
      return <Music className="w-5 h-5 text-[#2b6e52]" />;
    case 'seating':
      return <Armchair className={cls} />;
    case 'wifi':
      return <Wifi className={cls} />;
    case 'family':
      return <Users className={cls} />;
    case 'cards':
      return <CreditCard className={cls} />;
    case 'calendar':
      return <Calendar className={cls} />;
    case 'takeaway':
      return <ShoppingBag className={cls} />;
  }
}

export function HomePage() {
  const {
    lang,
    navigate,
    openReservationModal,
    addToShortlist,
    shortlist,
    setIsShortlistOpen,
  } = useApp();
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;

  const [previewTab, setPreviewTab] = useState<PreviewTab>('drinks');
  const [openFaq, setOpenFaq] = useState<number>(0);

  const previewItems = useMemo(() => {
    if (['breakfast', 'brunch', 'lunch', 'dinner'].includes(previewTab)) {
      return MENU_ITEMS.filter((item) => item.mealPeriod === previewTab);
    }
    return MENU_ITEMS.filter((item) => item.category === previewTab).slice(0, 3);
  }, [previewTab]);

  const faqs = useMemo(
    () => [
      {
        q: {
          ar: 'هل تتوفر خدمة توصيل (دليفري) حاليًا؟',
          en: 'Is delivery service available?',
        },
        a: {
          ar: 'لا تتوفر خدمة توصيل / دليفري حاليًا. جميع الطلبات متاحة للجلوس داخل الكافيه (Dine-in) أو الاستلام من المكان (Takeaway) فقط.',
          en: 'Delivery is currently not available. All orders are Dine-in or Takeaway pickup only.',
        },
      },
      {
        q: {
          ar: 'ما هي مواعيد العمل ومكان الكافيه بالتحديد؟',
          en: 'What are your opening hours and exact location?',
        },
        a: {
          ar: 'نفتح أبوابنا يوميًا طوال الأسبوع من 9:00 صباحًا حتى 3:00 صباحًا، داخل مول كونتينر هاب، العصافرة، طريق الكورنيش، الإسكندرية.',
          en: 'Open daily from 9:00 AM to 3:00 AM inside Container Hub Mall, El Asafra, Corniche Road, Alexandria.',
        },
      },
      {
        q: {
          ar: 'هل يمكن حجز طاولة بلياردو أو سنوكر أو بينج بونج مسبقًا؟',
          en: 'Can I reserve a billiards, snooker, or ping pong table?',
        },
        a: {
          ar: 'نعم، يمكنك اختيار نوع طاولة الألعاب من نموذج الحجز وتأكيد الموعد مباشرة عبر واتساب أو الهاتف 01276049662.',
          en: 'Yes! Select your preferred game table in our booking form and confirm via WhatsApp or by calling 01276049662.',
        },
      },
      {
        q: {
          ar: 'هل المكان مناسب للعائلات والأطفال؟',
          en: 'Is the venue family and kid friendly?',
        },
        a: {
          ar: 'بالتأكيد، نوفر منطقة مخصصة للأطفال وكراسي أطفال (High Chairs) وقائمة طعام مناسبة للصغار، مع دورات مياه متوفرة بالمكان.',
          en: 'Yes, we offer a dedicated kids area, high chairs, a kids menu, and on-site restrooms.',
        },
      },
      {
        q: {
          ar: 'هل يُقبل الدفع بالفيزا / بطاقات الائتمان والخصم؟',
          en: 'Do you accept credit and debit cards?',
        },
        a: {
          ar: 'نعم، نقبل الدفع ببطاقات الائتمان والخصم (Credit/Debit Cards) بالإضافة إلى الدفع النقدي داخل المكان.',
          en: 'Yes, both credit/debit cards and cash are accepted in-venue.',
        },
      },
    ],
    []
  );

  const marqueeWords = isAr
    ? ['فطور وبرنش', 'بلياردو', 'سنوكر', 'بينج بونج', 'أجواء لايف', 'روف الكورنيش', 'واي فاي مجاني', 'DINE-IN & TAKEAWAY']
    : ['SPECIALTY COFFEE', 'BILLIARDS', 'SNOOKER', 'PING PONG', 'LIVE MUSIC', 'ROOFTOP DECK', 'FREE WI-FI', 'DINE-IN & TAKEAWAY'];

  const scrollToMenuPreview = () => {
    document.getElementById('home-menu-preview')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-16 lg:space-y-24 overflow-x-clip">
      {/* 1. HERO — Cream editorial canvas, stacked tilted headline + dynamic framed photo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Headline & CTA Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              {/* Tilted playful sticker matching reference "GOOD MOOD" */}
              <div className="inline-block -rotate-3 bg-[#fffaf3] border-2 border-[#5b3315] px-3 py-0.5 rounded-md shadow-sm">
                <span className="text-xs font-extrabold tracking-wide text-[#5b3315]">
                  {isAr ? 'مزاج الكورنيش' : 'GOOD MOOD'}
                </span>
              </div>

              <h1 className="font-editorial text-[2.75rem] sm:text-6xl lg:text-[4.25rem] font-extrabold text-[#5b3315] leading-[1.06] tracking-tight">
                {isAr ? (
                  <>
                    <span className="block">قهوة، ألعاب</span>
                    <span className="inline-block -rotate-2 bg-[#a86d37] text-[#fffaf3] px-4 py-1 mt-1 rounded-sm shadow-sm">
                      وأجواء لايف!
                    </span>
                  </>
                ) : (
                  <>
                    <span className="block">FRESHLY BREWED</span>
                    <span className="inline-block -rotate-2 bg-[#a86d37] text-[#fffaf3] px-4 py-1 mt-1 rounded-sm shadow-sm">
                      &amp; GAMES
                    </span>
                  </>
                )}
              </h1>
            </div>

            <div className="space-y-2 max-w-md">
              <p className="text-xs font-extrabold tracking-wide text-[#a86d37]">
                {BRAND.name} · {BRAND.category[lang]}
              </p>
              <p className="text-sm sm:text-base text-[#5c4330] leading-relaxed font-medium">
                {BRAND.tagline[lang]}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#6f523c] pt-1">
                <span className="inline-flex items-center gap-1 text-[#5b3315] tabular-nums">
                  <Star className="w-3.5 h-3.5 text-[#a86d37] fill-[#a86d37]" />
                  {BRAND.rating} / 5 ({BRAND.reviewCount})
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{BRAND.hoursCompact[lang]}</span>
              </div>
            </div>

            {/* Signature Pill-Arrow CTA + Secondary */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => openReservationModal()}
                className="inline-flex items-center gap-3 ps-5 pe-2 py-2 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] font-bold text-sm transition-colors cursor-pointer shadow-sm whitespace-nowrap"
              >
                <span>{isAr ? 'احجز طاولة' : 'BOOK A TABLE'}</span>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#fffaf3] text-[#5b3315]">
                  <ArrowIcon className="w-4 h-4" strokeWidth={2.5} />
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/menu')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#fffaf3] hover:bg-[#ede3d5] border border-[#5b3315]/20 text-[#5b3315] font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{isAr ? 'استكشف المنيو' : 'EXPLORE MENU'}</span>
              </button>

              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-bold text-[#5b3315] hover:text-[#a86d37] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#a86d37]" />
                <span className="tabular-nums" dir="ltr">{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Framed Hero Visual (with playful coffee bean SVG accents & tilted card feel) */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-4">
            <CoffeeBeanMark className="w-9 h-9 text-[#5b3315]/85 absolute -top-1 start-6 rotate-45 hidden sm:block pointer-events-none" />
            <CoffeeBeanMark className="w-7 h-7 text-[#a86d37] absolute bottom-4 end-2 -rotate-12 hidden sm:block pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, rotate: 1.5, y: 12 }}
              animate={{ opacity: 1, rotate: 1.5, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ rotate: 0, scale: 1.01 }}
              className="relative w-full max-w-xl aspect-[4/3] rounded-[28px] overflow-hidden border-4 border-[#fffaf3] shadow-[0_24px_50px_-15px_rgba(91,51,21,0.3)] bg-[#ede3d5]"
            >
              <SmartImage
                src={BRAND_IMAGES.hero}
                alt={isAr ? 'Up & Down Cafe UnderGround في مول كونتينر هاب ليلاً' : 'Up & Down Cafe UnderGround container lounge at dusk'}
                priority
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3d210d]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 inset-x-5 flex items-end justify-between gap-3 text-[#fffaf3]">
                <div>
                  <p className="text-[11px] font-bold text-[#f7d8ae]">
                    {BRAND.shortAddress[lang]}
                  </p>
                  <p className="text-sm sm:text-base font-extrabold">
                    {isAr ? 'داخلي · خارجي · روف · ألعاب' : 'Indoor · Outdoor · Rooftop · Games'}
                  </p>
                </div>
                <span className="text-[11px] font-bold bg-[#fffaf3]/95 text-[#5b3315] px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
                  {isAr ? 'بدون توصيل' : 'No Delivery'}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE CARAMEL BLOCK — "MORE THAN COFFEE, IT'S YOUR HANGOUT" */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="relative bg-[#a86d37] text-[#fffaf3] rounded-[32px] px-6 sm:px-10 lg:px-14 py-14 sm:py-20 text-center overflow-hidden shadow-[0_20px_50px_-20px_rgba(91,51,21,0.35)]">
          {/* Decorative coffee beans symmetrically floating */}
          <CoffeeBeanMark className="w-10 h-10 text-[#47240d]/55 absolute top-16 start-8 sm:start-16 -rotate-45 hidden md:block pointer-events-none" />
          <CoffeeBeanMark className="w-14 h-14 text-[#47240d]/45 absolute bottom-20 start-12 sm:start-24 rotate-12 hidden md:block pointer-events-none" />
          <CoffeeBeanMark className="w-9 h-9 text-[#47240d]/55 absolute top-24 end-10 sm:end-20 rotate-45 hidden md:block pointer-events-none" />
          <CoffeeBeanMark className="w-12 h-12 text-[#47240d]/50 absolute bottom-24 end-8 sm:end-20 -rotate-12 hidden md:block pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="inline-block bg-[#fffaf3] text-[#5b3315] text-xs font-extrabold px-4 py-1 rounded-full">
              {isAr ? 'عن المكان' : 'ABOUT US'}
            </span>

            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-[#fffaf3]">
              {isAr
                ? 'أكثر من مجرد كافيه، دي خروجة متكاملة'
                : "MORE THAN COFFEE, IT'S YOUR DAILY HANGOUT"}
            </h2>

            {/* Focal Centered Rounded Photo */}
            <div className="mx-auto max-w-md sm:max-w-lg rounded-[26px] overflow-hidden border-4 border-[#fffaf3]/90 shadow-[0_28px_48px_-16px_rgba(43,23,8,0.55)] bg-[#5b3315]">
              <SmartImage
                src={BRAND_IMAGES.menuSpread}
                alt={isAr ? 'مشروبات قهوة باردة وساخنة ووجبات وحلويات Up & Down' : 'Iced Spanish latte, espresso, sliders, and Belgian waffle'}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            <p className="text-sm sm:text-base text-[#f9efe0] leading-relaxed max-w-xl mx-auto font-medium">
              {BRAND.about[lang]}
            </p>

            {/* Circular rotating SVG "DISCOVER MORE" seal button */}
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={scrollToMenuPreview}
                className="relative w-24 h-24 rounded-full flex items-center justify-center group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fffaf3]"
                aria-label={isAr ? 'اكتشف المزيد' : 'Discover More'}
              >
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full animate-slow-spin"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="discover-circle-path"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="#fffaf3"
                    fontSize="9.5"
                    fontWeight="700"
                    letterSpacing="2.4"
                  >
                    <textPath href="#discover-circle-path">
                      DISCOVER MORE • UP &amp; DOWN •
                    </textPath>
                  </text>
                </svg>
                <span className="w-10 h-10 rounded-full bg-[#fffaf3]/15 group-hover:bg-[#fffaf3] text-[#fffaf3] group-hover:text-[#5b3315] flex items-center justify-center transition-colors">
                  <ArrowDown className="w-5 h-5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR MENU PREVIEW — Clean cream grid matching "DRINKS FOR EVERYDAY" */}
      <section id="home-menu-preview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-block bg-[#a86d37] text-[#fffaf3] text-[11px] font-extrabold px-3 py-0.5 rounded-full -rotate-1">
              {isAr ? 'المنيو' : 'OUR MENU'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#5b3315] leading-tight">
              {isAr ? 'مشروبات وأكل لكل وقت' : 'DRINKS & BITES FOR EVERYDAY'}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#8c5627]">
              {BRAND.noDeliveryNotice[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="inline-flex items-center gap-2.5 ps-5 pe-1.5 py-2 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>{isAr ? 'عرض كل المنيو' : 'VIEW ALL MENU'}</span>
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#fffaf3] text-[#5b3315]">
              <ArrowIcon className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
          </button>
        </div>

        {/* Interactive Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
          {PREVIEW_TABS.map((tab) => {
            const active = previewTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPreviewTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#5b3315] text-[#fffaf3] border-[#5b3315]'
                    : 'bg-[#fffaf3] text-[#5b3315] border-[#5b3315]/15 hover:border-[#a86d37]'
                }`}
              >
                {isAr ? tab.ar : tab.en}
              </button>
            );
          })}
        </div>

        {/* 3-Column Editorial Menu Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {previewItems.map((item) => {
            const inList = shortlist.find((e) => e.item.id === item.id);
            return (
              <article
                key={item.id}
                className="bg-[#fffaf3] border border-[#5b3315]/12 hover:border-[#a86d37]/50 rounded-[24px] p-6 flex flex-col justify-between gap-5 transition-colors shadow-[0_6px_20px_-14px_rgba(91,51,21,0.2)]"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-editorial text-xl sm:text-2xl font-extrabold text-[#5b3315] leading-tight">
                      {item.name[lang]}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        addToShortlist(item);
                        if (!inList) setIsShortlistOpen(false);
                      }}
                      className={`inline-flex items-center gap-1 text-xs font-extrabold whitespace-nowrap shrink-0 underline underline-offset-4 cursor-pointer transition-colors ${
                        inList ? 'text-[#2b6e52]' : 'text-[#a86d37] hover:text-[#5b3315]'
                      }`}
                    >
                      {inList ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>
                        {inList
                          ? `(${inList.quantity})`
                          : isAr
                            ? 'أضف للقائمة'
                            : 'ADD'}
                      </span>
                    </button>
                  </div>
                  <p className="text-sm text-[#6f523c] leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#5b3315]/10 flex items-center justify-between text-xs text-[#8c705a]">
                  <span>{isAr ? 'Dine-in & Takeaway' : 'Dine-in & Takeaway'}</span>
                  <span className="font-semibold text-[#5b3315]">
                    {isAr ? 'السعر بالمكان' : 'Confirmed in-venue'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. FULL-WIDTH ROASTED ESPRESSO MARQUEE RIBBON */}
      <div className="w-full bg-[#5b3315] text-[#f5efe6] py-4 overflow-hidden select-none" dir="ltr">
        <div className="animate-cafe-marquee flex items-center gap-10">
          {[...marqueeWords, ...marqueeWords].map((word, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="font-editorial text-xl sm:text-2xl font-extrabold tracking-wider uppercase whitespace-nowrap">
                {word}
              </span>
              <CoffeeBeanMark className="w-5 h-5 text-[#a86d37] shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* 5. "WHERE GOOD MOMENTS BEGIN" — 3 Seating Photos Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#5b3315]">
            {isAr ? 'هنا تبدأ أحلى الخروجات على الكورنيش' : 'WHERE GOOD MOMENTS BEGIN'}
          </h2>
          <p className="text-sm text-[#6f523c]">
            {isAr
              ? 'اختر بين الجلسات الداخلية الهادئة، الخارجية في قلب كونتينر هاب، أو الروف المفتوح.'
              : 'Pick between indoor lounge comfort, open courtyard vibes, or the breezy rooftop deck.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEATING_ZONES.map((zone) => (
            <div
              key={zone.id}
              className="group bg-[#fffaf3] border border-[#5b3315]/12 rounded-[24px] overflow-hidden flex flex-col justify-between shadow-[0_8px_24px_-16px_rgba(91,51,21,0.22)]"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#ede3d5]">
                  <SmartImage
                    src={zone.image}
                    alt={zone.name[lang]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="text-xs font-bold text-[#a86d37]">{zone.bestFor[lang]}</p>
                  <h3 className="text-lg font-extrabold text-[#5b3315]">{zone.name[lang]}</h3>
                  <p className="text-xs sm:text-sm text-[#6f523c] leading-relaxed">
                    {zone.description[lang]}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => openReservationModal({ zone: zone.id })}
                  className="w-full py-2.5 rounded-full bg-[#ede3d5] hover:bg-[#a86d37] text-[#5b3315] hover:text-[#fffaf3] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  {isAr ? 'احجز هذه الجلسة' : 'Reserve This Zone'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SPLIT STORY + HANGOUT/GAMES COMBO CARD (Inspired by "EVERY CUP TELLS A STORY" + "BREAKFAST COMBO") */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-editorial text-3xl sm:text-5xl font-extrabold text-[#5b3315] leading-[1.1]">
              {isAr ? (
                <>
                  <span className="block">كل جيم وكل كوب</span>
                  <span className="inline-block -rotate-2 bg-[#a86d37] text-[#fffaf3] px-4 py-1 mt-1 rounded-sm">
                    ليه حكاية
                  </span>
                </>
              ) : (
                <>
                  <span className="block">EVERY GAME</span>
                  <span className="inline-block -rotate-2 bg-[#a86d37] text-[#fffaf3] px-4 py-1 mt-1 rounded-sm">
                    TELLS A STORY
                  </span>
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#5c4330] leading-relaxed max-w-lg">
              {isAr
                ? 'طاولات بلياردو، سنوكر، وبينج بونج مجهزة بالكامل مع سهرات لايف ميوزك وقهوة طازجة حتى الثالثة صباحًا.'
                : 'Dedicated billiards, snooker, and ping pong tables paired with warm live acoustics and specialty drinks until 3 AM.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('/games')}
                className="inline-flex items-center gap-2.5 ps-5 pe-1.5 py-2 rounded-full bg-[#5b3315] hover:bg-[#3d210d] text-[#fffaf3] text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span>{isAr ? 'اكتشف الألعاب واللايف' : 'EXPLORE GAMES & LIVE'}</span>
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#f5efe6] text-[#5b3315]">
                  <ArrowIcon className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            <div className="sm:col-span-6 rounded-[24px] overflow-hidden border border-[#5b3315]/12 bg-[#ede3d5] min-h-[220px]">
              <SmartImage
                src={BRAND_IMAGES.billiards}
                alt={isAr ? 'صالة البلياردو والسنوكر داخل الكافيه' : 'Billiards and snooker room'}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Hangout Combo Card matching reference Breakfast Combo card */}
            <div className="sm:col-span-6 bg-[#fffaf3] border border-[#5b3315]/12 rounded-[24px] p-6 flex flex-col justify-between gap-4 shadow-sm">
              <div className="space-y-3">
                <span className="text-[11px] font-extrabold text-[#2b6e52]">
                  {isAr ? 'خروجة جاهزة' : 'HANGOUT IDEA'}
                </span>
                <h3 className="font-editorial text-2xl font-extrabold text-[#5b3315]">
                  {isAr ? 'سهرة ألعاب + قهوة' : 'GAMES & COFFEE COMBO'}
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#6f523c] pt-1 border-t border-[#5b3315]/10">
                  {GAME_ZONES.map((g) => (
                    <li key={g.id} className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#5b3315]">{g.name[lang]}</span>
                      <span className="tabular-nums text-[11px]">{g.players[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openReservationModal({ game: 'billiards' })}
                className="w-full inline-flex items-center justify-between ps-4 pe-1.5 py-1.5 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] text-xs font-bold cursor-pointer transition-colors"
              >
                <span>{isAr ? 'اطلب طاولة ألعاب' : 'REQUEST GAME TABLE'}</span>
                <span className="w-6 h-6 rounded-full bg-[#fffaf3] text-[#5b3315] inline-flex items-center justify-center">
                  <ArrowIcon className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SIGNATURE CARAMEL REVIEWS BLOCK — Fanned cream cards matching reference "HEAR FROM COFFEE LOVERS" */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="bg-[#a86d37] text-[#fffaf3] rounded-[32px] px-6 sm:px-10 lg:px-12 py-14 sm:py-16 space-y-10 shadow-[0_20px_50px_-20px_rgba(91,51,21,0.3)]">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="inline-block bg-[#fffaf3] text-[#5b3315] text-xs font-extrabold px-3.5 py-0.5 rounded-full tabular-nums">
              ★ {BRAND.rating} / 5 · {BRAND.reviewCount} {isAr ? 'تقييم' : 'Reviews'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-extrabold text-[#fffaf3]">
              {isAr ? 'اسمع رأي زوارنا على جوجل' : 'HEAR FROM OUR VISITORS'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {REVIEW_THEMES.map((theme, idx) => {
              const tilts = ['lg:-rotate-2', 'lg:rotate-1', 'lg:-rotate-1', 'lg:rotate-2'];
              return (
                <div
                  key={theme.id}
                  className={`bg-[#fffaf3] text-[#3d210d] rounded-[22px] p-5 flex flex-col justify-between gap-4 shadow-md transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${tilts[idx % tilts.length]}`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 text-[#a86d37] fill-[#a86d37]" />
                      ))}
                      <Star className="w-3.5 h-3.5 text-[#a86d37]/40 fill-[#a86d37]/30" />
                    </div>
                    <p className="text-xs font-extrabold text-[#a86d37]">{theme.category[lang]}</p>
                    <p className="text-sm text-[#3d210d] leading-relaxed font-medium">
                      “{theme.quote[lang]}”
                    </p>
                  </div>
                  <p className="text-[11px] font-bold text-[#6f523c] pt-3 border-t border-[#5b3315]/10">
                    {theme.summary[lang]}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-1">
            <a
              href={BRAND.mapsQueryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#5b3315] hover:bg-[#3d210d] text-[#fffaf3] text-xs sm:text-sm font-bold transition-colors"
            >
              <span>{isAr ? 'اقرأ التقييمات على خرائط جوجل' : 'Read on Google Maps'}</span>
              <ExternalLink className="w-4 h-4 text-[#f7d8ae]" />
            </a>
          </div>
        </div>
      </section>

      {/* 8. 8 HIGHLIGHTS GRID — Clean editorial cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <p className="text-xs font-extrabold text-[#a86d37]">
            {isAr ? 'ليه Up & Down؟' : 'WHY UP & DOWN'}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-extrabold text-[#5b3315]">
            {isAr ? 'كل تفاصيل الخروجة في مكان واحد' : 'EVERY DETAIL FOR A GREAT HANGOUT'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="bg-[#fffaf3] border border-[#5b3315]/10 rounded-[20px] p-5 flex flex-col justify-between gap-4 hover:border-[#a86d37]/45 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#a86d37] tabular-nums">
                    {item.num}.
                  </span>
                  {renderHighlightIcon(item.icon)}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-extrabold text-[#5b3315]">{item.title[lang]}</h3>
                  <p className="text-xs sm:text-sm text-[#6f523c] leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>
              </div>
              <p className="text-[11px] font-bold text-[#8c705a] pt-2.5 border-t border-[#5b3315]/8">
                {item.meta[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. INTERACTIVE FAQ ACCORDION (Matching reference screenshot) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-block bg-[#a86d37] text-[#fffaf3] text-[11px] font-extrabold px-3 py-0.5 rounded-full">
              {isAr ? 'معلومات سريعة' : 'FAQ'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-extrabold text-[#5b3315] leading-tight">
              {isAr ? 'الأسئلة الشائعة قبل زيارتك' : 'FREQUENTLY ASKED QUESTIONS'}
            </h2>
            <p className="text-sm text-[#6f523c] leading-relaxed">
              {isAr
                ? 'عندك سؤال إضافي عن حجز المجموعات أو مواعيد اللايف أو المنيو؟'
                : 'Have another question about group tables, live music nights, or menu items?'}
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 ps-4 pe-1.5 py-1.5 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] text-xs font-bold cursor-pointer"
            >
              <span>{isAr ? 'تواصل معنا' : 'CONTACT US'}</span>
              <span className="w-6 h-6 rounded-full bg-[#fffaf3] text-[#5b3315] inline-flex items-center justify-center">
                <ArrowIcon className="w-3.5 h-3.5" strokeWidth={2.5} />
              </span>
            </button>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#fffaf3] border border-[#5b3315]/12 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-bold text-[#5b3315]">
                      {faq.q[lang]}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                        isOpen
                          ? 'bg-[#a86d37] text-[#fffaf3] rotate-180'
                          : 'bg-[#ede3d5] text-[#5b3315]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-[#6f523c] leading-relaxed border-t border-[#5b3315]/8 pt-3">
                          {faq.a[lang]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
