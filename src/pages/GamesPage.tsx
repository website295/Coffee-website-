import { Gamepad2, Music, Check, Calendar, Phone } from 'lucide-react';
import {
  BRAND,
  BRAND_IMAGES,
  GAME_ZONES,
  LIVE_VIBES,
  SEATING_ZONES,
} from '../data/brandData';
import { useApp } from '../context/AppContext';
import { SmartImage } from '../components/SmartImage';

export function GamesPage() {
  const { lang, openReservationModal } = useApp();
  const isAr = lang === 'ar';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-16 lg:space-y-20">
      <div className="max-w-3xl space-y-3">
        <span className="inline-block bg-[#2b6e52] text-white text-xs font-extrabold px-3.5 py-0.5 rounded-full -rotate-1">
          {isAr ? 'الألعاب · اللايف · الجلسات' : 'GAMES & LIVE'}
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-[#5b3315]">
          {isAr
            ? 'ألعاب وترفيه وأجواء حية على كورنيش العصافرة'
            : 'SOCIAL GAMING & LIVE EVENINGS'}
        </h1>
        <p className="text-sm sm:text-base text-[#6f523c] leading-relaxed">
          {isAr
            ? 'سواء كنت تخطط لتحدي بلياردو مع أصحابك، جولة سنوكر هادئة، ماتش بينج بونج سريع، أو سهرة لايف على الروف — كل ذلك في مكان واحد.'
            : 'Challenge friends at billiards, focus through a frame of snooker, rally at ping pong, or catch live evening acoustics.'}
        </p>
      </div>

      {/* Games Cards */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Gamepad2 className="w-5 h-5 text-[#2b6e52]" />
          <h2 className="font-editorial text-3xl font-extrabold text-[#5b3315]">
            {isAr ? 'طاولات الألعاب' : 'GAME TABLES'}
          </h2>
        </div>

        <div className="space-y-6">
          {GAME_ZONES.map((game, idx) => (
            <div
              key={game.id}
              className="grid grid-cols-1 lg:grid-cols-12 bg-[#fffaf3] border border-[#5b3315]/12 rounded-[26px] overflow-hidden shadow-[0_10px_28px_-18px_rgba(91,51,21,0.22)]"
            >
              <div
                className={`lg:col-span-5 relative aspect-[4/3] lg:aspect-auto min-h-[240px] bg-[#ede3d5] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <SmartImage
                  src={game.image}
                  alt={game.name[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="text-[#2b6e52] font-extrabold">
                      {game.categoryLabel[lang]}
                    </span>
                    <span className="text-[#8c705a]" aria-hidden="true">·</span>
                    <span className="text-[#6f523c] font-semibold tabular-nums">{game.players[lang]}</span>
                  </div>
                  <h3 className="font-editorial text-3xl font-extrabold text-[#5b3315]">{game.name[lang]}</h3>
                  <p className="text-sm sm:text-base text-[#5c4330] leading-relaxed">
                    {game.description[lang]}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {game.specs.map((spec, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#5c4330]">
                        <Check className="w-4 h-4 text-[#2b6e52] shrink-0" />
                        <span>{spec[lang]}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs font-medium text-[#8c705a] pt-2">
                    {isAr ? 'نصيحة: ' : 'Tip: '}
                    {game.tip[lang]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#5b3315]/10">
                  <button
                    type="button"
                    onClick={() => openReservationModal({ game: game.id })}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{isAr ? 'اطلب طاولة ألعاب' : 'Request Game Table'}</span>
                  </button>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold text-[#5b3315] border border-[#5b3315]/20 hover:bg-[#ede3d5] whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#a86d37]" />
                    <span className="tabular-nums" dir="ltr">{BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Music Section in Signature Caramel */}
      <section className="bg-[#a86d37] text-[#fffaf3] rounded-[32px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 relative rounded-[24px] overflow-hidden border-4 border-[#fffaf3]/90 bg-[#5b3315] min-h-[280px]">
          <SmartImage
            src={BRAND_IMAGES.liveMusic}
            alt={isAr ? 'ركن الموسيقى الحية داخل Up & Down' : 'Acoustic live music corner'}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#f7d8ae]">
              <Music className="w-5 h-5" />
              <span className="text-xs font-extrabold">
                {isAr ? 'الأجواء الحية والأوقات' : 'LIVE ATMOSPHERE'}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-extrabold text-[#fffaf3]">
              {isAr ? 'من هدوء الصباح إلى حيوية السهرة' : 'FROM MORNING CALM TO LIVE NIGHTS'}
            </h2>
          </div>

          <div className="space-y-3">
            {LIVE_VIBES.map((item) => (
              <div
                key={item.id}
                className="bg-[#fffaf3] text-[#3d210d] rounded-[18px] p-4 sm:p-5 space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-extrabold text-[#5b3315]">{item.title[lang]}</h3>
                  <span className="text-xs font-bold text-[#a86d37] tabular-nums">{item.timing[lang]}</span>
                </div>
                <p className="text-xs font-bold text-[#2b6e52]">{item.mood[lang]}</p>
                <p className="text-sm text-[#6f523c] leading-relaxed pt-0.5">
                  {item.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seating Zones Comparison */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-extrabold text-[#a86d37]">
            {isAr ? 'مقارنة خيارات الجلوس' : 'SEATING ZONES'}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-extrabold text-[#5b3315]">
            {isAr ? 'داخلي أم خارجي أم على الروف؟' : 'INDOOR, OUTDOOR, OR ROOFTOP?'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEATING_ZONES.map((zone) => (
            <div
              key={zone.id}
              className="bg-[#fffaf3] border border-[#5b3315]/12 rounded-[24px] overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="aspect-[4/3] bg-[#ede3d5] overflow-hidden">
                  <SmartImage
                    src={zone.image}
                    alt={zone.name[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#5b3315]">{zone.name[lang]}</h3>
                    <p className="text-xs font-bold text-[#a86d37] mt-0.5">{zone.bestFor[lang]}</p>
                  </div>
                  <p className="text-sm text-[#6f523c] leading-relaxed">{zone.description[lang]}</p>
                  <ul className="space-y-1.5 pt-2 border-t border-[#5b3315]/10">
                    {zone.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-[#5c4330]">
                        <Check className="w-3.5 h-3.5 text-[#a86d37] shrink-0" />
                        <span>{feat[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => openReservationModal({ zone: zone.id })}
                  className="w-full py-2.5 rounded-full bg-[#ede3d5] hover:bg-[#a86d37] text-[#5b3315] hover:text-[#fffaf3] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  {isAr ? 'احجز هذه الجلسة' : 'Book This Zone'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
