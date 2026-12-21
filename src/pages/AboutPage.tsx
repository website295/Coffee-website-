import {
  MapPin,
  Clock,
  Star,
  Wifi,
  CreditCard,
  Users,
  Gamepad2,
  Music,
  ShoppingBag,
  Calendar,
} from 'lucide-react';
import { BRAND, BRAND_IMAGES } from '../data/brandData';
import { useApp } from '../context/AppContext';
import { SmartImage } from '../components/SmartImage';

export function AboutPage() {
  const { lang, navigate, openReservationModal } = useApp();
  const isAr = lang === 'ar';

  const audience = [
    {
      title: { ar: 'الشباب وتجمعات الأصحاب', en: 'Friends & Youth Hangouts' },
      desc: {
        ar: 'طاولات بلياردو، سنوكر، بينج بونج، وجلسات خارجية وروف مفتوحة حتى الساعة 3 صباحًا.',
        en: 'Billiards, snooker, ping pong, and breezy outdoor & rooftop tables open until 3 AM.',
      },
    },
    {
      title: { ar: 'الطلاب والعاملون عن بُعد', en: 'Students & Remote Workers' },
      desc: {
        ar: 'واي فاي مجاني وأجواء صباحية هادئة مع فطور وقهوة طازجة من الساعة 9 صباحًا.',
        en: 'Free Wi-Fi and calm morning energy with fresh coffee and breakfast starting at 9 AM.',
      },
    },
    {
      title: { ar: 'العائلات والأطفال', en: 'Families & Kids' },
      desc: {
        ar: 'منطقة مخصصة للأطفال، كراسي أطفال، وقائمة طعام مناسبة للصغار في بيئة غير رسمية.',
        en: 'Dedicated kids corner, high chairs, and a tailored kids menu in a relaxed setting.',
      },
    },
  ];

  const amenities = [
    { icon: Wifi, label: { ar: 'واي فاي مجاني', en: 'Free Wi-Fi' } },
    { icon: CreditCard, label: { ar: 'قبول بطاقات الائتمان والخصم', en: 'Credit & Debit Cards Accepted' } },
    { icon: Users, label: { ar: 'منطقة أطفال وكراسي أطفال', en: 'Kids Area & High Chairs' } },
    { icon: Gamepad2, label: { ar: 'بلياردو · سنوكر · بينج بونج', en: 'Billiards · Snooker · Ping Pong' } },
    { icon: Music, label: { ar: 'فقرات موسيقية وعروض لايف', en: 'Live Music & Performances' } },
    { icon: Calendar, label: { ar: 'حجز طاولات مسبق', en: 'Advance Table Reservations' } },
    { icon: ShoppingBag, label: { ar: 'Dine-in و Takeaway فقط (بدون توصيل)', en: 'Dine-in & Takeaway Only (No Delivery)' } },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-block bg-[#a86d37] text-[#fffaf3] text-xs font-extrabold px-3.5 py-0.5 rounded-full -rotate-1">
            {isAr ? 'قصتنا وهوية المكان' : 'OUR STORY'}
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-[#5b3315] leading-tight">
            {isAr ? 'عن ' : 'ABOUT '}
            <span className="font-brand text-[#a86d37]" dir="ltr">{BRAND.name}</span>
          </h1>
          <p className="text-base text-[#5c4330] leading-relaxed">{BRAND.about[lang]}</p>
          <div className="space-y-2.5 text-sm text-[#5c4330] pt-3 border-t border-[#5b3315]/12">
            <p className="flex items-center gap-2 font-semibold">
              <Star className="w-4 h-4 text-[#a86d37] fill-[#a86d37] shrink-0" />
              <span className="tabular-nums">
                {isAr
                  ? `تقييم ${BRAND.rating} / 5 بناءً على ${BRAND.reviewCount} مراجعة على خرائط جوجل`
                  : `${BRAND.rating} / 5 rating across ${BRAND.reviewCount} Google Maps reviews`}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#a86d37] shrink-0" />
              <span>{BRAND.address[lang]}</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#a86d37] shrink-0" />
              <span>{BRAND.hours[lang]}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => openReservationModal()}
              className="px-6 py-2.5 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] font-bold text-sm cursor-pointer"
            >
              {isAr ? 'احجز طاولة' : 'Book a Table'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/games')}
              className="px-5 py-2.5 rounded-full bg-[#fffaf3] hover:bg-[#ede3d5] border border-[#5b3315]/20 text-[#5b3315] font-bold text-sm cursor-pointer"
            >
              {isAr ? 'اكتشف الألعاب واللايف' : 'Explore Games & Live'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-[4/3] rounded-[28px] overflow-hidden border-4 border-[#fffaf3] shadow-lg bg-[#ede3d5]">
          <SmartImage
            src={BRAND_IMAGES.hero}
            alt={isAr ? 'مول كونتينر هاب العصافرة - Up & Down Cafe UnderGround' : 'Container Hub El Asafra Corniche Lounge'}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <section className="space-y-6">
        <h2 className="font-editorial text-3xl font-extrabold text-[#5b3315]">
          {isAr ? 'مصمم ليجمع كل الأذواق' : 'DESIGNED FOR EVERY VISIT'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {audience.map((card, i) => (
            <div
              key={i}
              className="bg-[#fffaf3] border border-[#5b3315]/12 rounded-[22px] p-6 space-y-2.5"
            >
              <span className="text-xs font-extrabold text-[#a86d37] tabular-nums">
                0{i + 1}.
              </span>
              <h3 className="text-lg font-extrabold text-[#5b3315]">{card.title[lang]}</h3>
              <p className="text-sm text-[#6f523c] leading-relaxed">{card.desc[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#a86d37] text-[#fffaf3] rounded-[30px] p-6 sm:p-10 space-y-6">
        <div className="space-y-1">
          <h2 className="font-editorial text-2xl sm:text-3xl font-extrabold text-white">
            {isAr ? 'المرافق وسياسة الخدمة' : 'AMENITIES & SERVICE POLICY'}
          </h2>
          <p className="text-sm text-[#f7d8ae] font-bold">{BRAND.noDeliveryNotice[lang]}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {amenities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-3 text-sm font-medium text-[#fffaf3]">
                <Icon className="w-4 h-4 text-[#f7d8ae] shrink-0" />
                <span>{item.label[lang]}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
