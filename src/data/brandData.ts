export type Lang = 'ar' | 'en';

export type RoutePath = '/' | '/menu' | '/games' | '/reservations' | '/about' | '/contact';

export type LocalizedText = {
  ar: string;
  en: string;
};

export const BRAND_IMAGES = {
  hero: '/src/assets/images/hero_lounge_night_1797852351974.jpg',
  billiards: '/src/assets/images/games_billiards_hall_1797852348746.jpg',
  pingPong: '/src/assets/images/games_pingpong_zone_1797852351982.jpg',
  rooftop: '/src/assets/images/rooftop_corniche_seating_1797852351306.jpg',
  menuSpread: '/src/assets/images/menu_specialty_drinks_1797852353335.jpg',
  liveMusic: '/src/assets/images/live_music_stage_1797852352990.jpg',
} as const;

export const BRAND = {
  name: 'Up & Down Cafe UnderGround',
  shortName: 'Up & Down',
  phoneDisplay: '01276049662',
  phoneHref: 'tel:+201276049662',
  whatsappNumber: '201276049662',
  whatsappBase: 'https://wa.me/201276049662',
  rating: '4.3',
  reviewCount: 651,
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Up+%26+Down+Cafe+UnderGround+Container+Hub+El+Asafra+Corniche+Alexandria',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Container%20Hub%20El%20Asafra%20Corniche%20Alexandria%20Egypt&t=&z=15&ie=UTF8&iwloc=&output=embed',
  category: {
    ar: 'كافيه، مطعم، ولاونج ترفيهي',
    en: 'Cafe, Lounge & Gaming Space',
  },
  tagline: {
    ar: 'مكانك المفضل للخروج مع أصحابك على الكورنيش.. مشروبات، أكل لذيذ، بلياردو، وأجواء لايف!',
    en: 'Your favorite Corniche hangout in Alexandria for drinks, great food, billiards, and live vibes.',
  },
  about: {
    ar: 'كافيه عصري ومريح يقع داخل مول كونتينر هاب في العصافرة على طريق الكورنيش بالإسكندرية. مصمم ليناسب تجمعات الشباب، الأصدقاء، الطلاب، وحتى العائلات، بأجواء غير رسمية وخدمات متنوعة تجمع بين الكافيه والمطعم والترفيه.',
    en: 'A modern, relaxed cafe tucked inside Container Hub Mall on the Corniche in El Asafra, Alexandria. Built for friends, students, youth hangouts, and families alike, combining cafe comfort, full dining, and social gaming under one roof.',
  },
  address: {
    ar: 'داخل مول كونتينر هاب، العصافرة، طريق الكورنيش، الإسكندرية، مصر',
    en: 'Inside Container Hub Mall, El Asafra, Corniche Road, Alexandria, Egypt',
  },
  shortAddress: {
    ar: 'مول كونتينر هاب، كورنيش العصافرة، الإسكندرية',
    en: 'Container Hub, El Asafra Corniche, Alexandria',
  },
  hours: {
    ar: 'يوميًا من 9:00 صباحًا حتى 3:00 صباحًا (طوال أيام الأسبوع)',
    en: 'Daily from 9:00 AM to 3:00 AM (7 days a week)',
  },
  hoursCompact: {
    ar: '9:00 ص – 3:00 ص يوميًا',
    en: '9:00 AM – 3:00 AM Daily',
  },
  noDeliveryNotice: {
    ar: 'لا تتوفر خدمة توصيل / دليفري حاليًا — الطلبات للجلوس بالمكان (Dine-in) أو الاستلام (Takeaway) فقط.',
    en: 'Delivery is currently not available — Dine-in & Takeaway pickup only.',
  },
  priceDisclaimer: {
    ar: 'تُؤكد الأسعار النهائية وتوفر الأصناف داخل الكافيه أو عبر الهاتف 01276049662.',
    en: 'Final menu availability and prices are confirmed in-venue or by phone at 01276049662.',
  },
  paymentLabel: {
    ar: 'يقبل بطاقات الائتمان والخصم (Credit/Debit Cards)',
    en: 'Credit & Debit Cards Accepted',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export interface HighlightItem {
  id: string;
  num: string;
  title: LocalizedText;
  description: LocalizedText;
  meta: LocalizedText;
  icon: 'games' | 'music' | 'seating' | 'wifi' | 'family' | 'cards' | 'calendar' | 'takeaway';
  accent: 'amber' | 'emerald' | 'slate';
}

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'games',
    num: '01',
    title: { ar: 'ألعاب وترفيه', en: 'Games & Billiards' },
    description: {
      ar: 'طاولات بلياردو، سنوكر، وبينج بونج مجهزة لتحديات الشباب وتجمعات الأصحاب.',
      en: 'Dedicated billiards, snooker, and ping pong tables built for friendly matches and group hangouts.',
    },
    meta: { ar: 'بلياردو · سنوكر · بينج بونج', en: 'Billiards · Snooker · Ping Pong' },
    icon: 'games',
    accent: 'emerald',
  },
  {
    id: 'music',
    num: '02',
    title: { ar: 'أجواء حية', en: 'Live Music & Vibes' },
    description: {
      ar: 'فقرات موسيقية وعروض حية تضيف طاقة مميزة لسهرات الكورنيش.',
      en: 'Live acoustic sets and evening performances bringing coastal energy to late nights.',
    },
    meta: { ar: 'عروض لايف · سهرات مسائية', en: 'Live sets · Evening vibes' },
    icon: 'music',
    accent: 'emerald',
  },
  {
    id: 'seating',
    num: '03',
    title: { ar: 'خيارات الجلوس', en: 'Seating Choices' },
    description: {
      ar: 'اختر بين جلسات داخلية مريحة، جلسات خارجية على هواء البحر، أو جلسات الروف.',
      en: 'Choose between cozy indoor lounge booths, breezy outdoor tables, or the open rooftop terrace.',
    },
    meta: { ar: 'داخلي · خارجي · روف', en: 'Indoor · Outdoor · Rooftop' },
    icon: 'seating',
    accent: 'amber',
  },
  {
    id: 'wifi',
    num: '04',
    title: { ar: 'واي فاي مجاني', en: 'Free Wi-Fi' },
    description: {
      ar: 'إنترنت مجاني متاح للضيوف والطلاب للعمل أو المذاكرة بهدوء خلال ساعات الصباح.',
      en: 'Complimentary Wi-Fi for students, freelancers, and groups throughout the day.',
    },
    meta: { ar: 'مناسب للطلاب والعمل', en: 'Student & work friendly' },
    icon: 'wifi',
    accent: 'slate',
  },
  {
    id: 'family',
    num: '05',
    title: { ar: 'مناسب للعائلات', en: 'Family Friendly' },
    description: {
      ar: 'منطقة مخصصة للأطفال وكراسي أطفال لضمان وقت مريح لكل أفراد الأسرة.',
      en: 'Dedicated kids area, high chairs, and kid-friendly menu options for stress-free family visits.',
    },
    meta: { ar: 'منطقة أطفال · كراسي أطفال', en: 'Kids area · High chairs' },
    icon: 'family',
    accent: 'amber',
  },
  {
    id: 'cards',
    num: '06',
    title: { ar: 'طرق الدفع', en: 'Payment Options' },
    description: {
      ar: 'سهولة كاملة في الحساب مع قبول بطاقات الائتمان والخصم (Credit/Debit Cards).',
      en: 'Smooth checkout accepting both cash and major credit and debit cards.',
    },
    meta: { ar: 'Credit / Debit Cards', en: 'Credit / Debit Cards' },
    icon: 'cards',
    accent: 'slate',
  },
  {
    id: 'reservations',
    num: '07',
    title: { ar: 'الحجز المسبق', en: 'Table Reservations' },
    description: {
      ar: 'إمكانية حجز طاولتك أو طاولة الألعاب مسبقًا لتجمعات الأصدقاء والمناسبات.',
      en: 'Reserve seating or game tables ahead of time for weekends, groups, and celebrations.',
    },
    meta: { ar: 'حجز عبر واتساب أو الهاتف', en: 'WhatsApp & phone booking' },
    icon: 'calendar',
    accent: 'amber',
  },
  {
    id: 'service',
    num: '08',
    title: { ar: 'الطلبات والاستلام', en: 'Dine-in & Takeaway' },
    description: {
      ar: 'خدمة الجلوس داخل المكان (Dine-in) والاستلام (Takeaway) فقط — بدون دليفري حاليًا.',
      en: 'Dine-in and takeaway counter pickup only — delivery service is not currently offered.',
    },
    meta: { ar: 'بدون توصيل حاليًا', en: 'No delivery currently' },
    icon: 'takeaway',
    accent: 'slate',
  },
];

export type SeatingZoneId = 'indoor' | 'outdoor' | 'rooftop';

export interface SeatingZone {
  id: SeatingZoneId;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  bestFor: LocalizedText;
  features: LocalizedText[];
  image: string;
}

export const SEATING_ZONES: SeatingZone[] = [
  {
    id: 'indoor',
    name: { ar: 'الجلسات الداخلية (Indoor Lounge)', en: 'Indoor Lounge' },
    subtitle: { ar: 'هدوء · تكييف · أجواء UnderGround', en: 'Air-conditioned · UnderGround mood' },
    description: {
      ar: 'جلسات داخلية عصرية بإضاءة دافئة وموسيقى متوازنة، قريبة من ركن الألعاب والواي فاي، مثالية للمذاكرة أو الجلسات المسائية.',
      en: 'Stylish climate-controlled interior with warm amber lighting, Wi-Fi access, and direct proximity to the gaming hall.',
    },
    bestFor: { ar: 'الطلاب · الشغل · العائلات', en: 'Students · Work · Families' },
    features: [
      { ar: 'واي فاي مجاني سريع', en: 'Complimentary Wi-Fi' },
      { ar: 'كراسي أطفال متاحة', en: 'High chairs available' },
      { ar: 'قريب من دورات المياه', en: 'Near restrooms' },
    ],
    image: BRAND_IMAGES.liveMusic,
  },
  {
    id: 'outdoor',
    name: { ar: 'الجلسات الخارجية (Outdoor)', en: 'Outdoor Terrace' },
    subtitle: { ar: 'هواء الكورنيش · قلب مول كونتينر هاب', en: 'Corniche breeze · Container Hub vibe' },
    description: {
      ar: 'جلسات مفتوحة في الهواء الطلق داخل كونتينر هاب تمنحك أجواء الإسكندرية الساحلية مع راحة وخصوصية للمجموعات.',
      en: 'Open-air courtyard seating inside Container Hub capturing the lively Alexandria seafront spirit.',
    },
    bestFor: { ar: 'الشباب · تجمعات الأصحاب', en: 'Friends · Group hangouts' },
    features: [
      { ar: 'تهوية طبيعية وإضاءة ليلية', en: 'Open air & amber evening lights' },
      { ar: 'مساحات لطاولات المجموعات', en: 'Spacious group tables' },
      { ar: 'مناسب لفترات المساء والفجر', en: 'Ideal from sunset till 3 AM' },
    ],
    image: BRAND_IMAGES.hero,
  },
  {
    id: 'rooftop',
    name: { ar: 'جلسات الروف (Rooftop)', en: 'Rooftop Deck' },
    subtitle: { ar: 'إطلالة مفتوحة · أجواء السهر', en: 'Elevated breeze · Late-night atmosphere' },
    description: {
      ar: 'تجربة مرتفعة تطل على نسيم كورنيش العصافرة، مثالية للغروب والقهوة المسائية وأحاديث الأصدقاء الطويلة حتى الثالثة صباحًا.',
      en: 'Elevated coastal lounge above the hub — designed for twilight coffee, long conversations, and relaxed nights until 3 AM.',
    },
    bestFor: { ar: 'الغروب · السهرات · المناسبات', en: 'Sunsets · Evenings · Gatherings' },
    features: [
      { ar: 'نسيم البحر وإطلالة مفتوحة', en: 'Sea breeze & open sky view' },
      { ar: 'جلسات لاونج مريحة', en: 'Plush lounge sofas' },
      { ar: 'حجز مسبق موصى به في الويك إند', en: 'Pre-booking advised on weekends' },
    ],
    image: BRAND_IMAGES.rooftop,
  },
];

export type GameId = 'billiards' | 'snooker' | 'ping_pong';

export interface GameZone {
  id: GameId;
  name: LocalizedText;
  categoryLabel: LocalizedText;
  description: LocalizedText;
  players: LocalizedText;
  specs: LocalizedText[];
  tip: LocalizedText;
  image: string;
}

export const GAME_ZONES: GameZone[] = [
  {
    id: 'billiards',
    name: { ar: 'طاولات البلياردو', en: 'Billiards Tables' },
    categoryLabel: { ar: '8-Ball · ترفيه ومنافسة', en: '8-Ball · Social & Competitive' },
    description: {
      ar: 'طاولات بلياردو مجهزة بفرش أملس وإضاءة علوية مركزة لضمان تجربة لعب واضحة وممتعة بين الأصدقاء في أجواء اللاونج.',
      en: 'Well-maintained emerald-felt tables lit by warm linear pendants, built for relaxed frames or heated friend tournaments.',
    },
    players: { ar: '2 – 4 لاعبين', en: '2 – 4 players' },
    specs: [
      { ar: 'عصي وطباشير جاهزة للاستخدام', en: 'Cues & chalk provided' },
      { ar: 'جلسات جانبية للمشروبات والأكل', en: 'Side seating for drinks & bites' },
      { ar: 'مناسب للمبتدئين والمحترفين', en: 'Beginner & casual friendly' },
    ],
    tip: {
      ar: 'في عطلة نهاية الأسبوع يُنصح بحجز الطاولة مسبقًا لضمان التوفر الفوري.',
      en: 'Weekend evenings fill up fast — request a table ahead via WhatsApp.',
    },
    image: BRAND_IMAGES.billiards,
  },
  {
    id: 'snooker',
    name: { ar: 'طاولة السنوكر', en: 'Snooker Lounge' },
    categoryLabel: { ar: 'دقة وتركيز · جلسة هادئة', en: 'Precision play · Full frame' },
    description: {
      ar: 'ركن مخصص لعشاق السنوكر والتركيز الهادئ، بمساحة حركة مريحة حول الطاولة وخدمة مشروبات مستمرة أثناء الجيم.',
      en: 'A dedicated space for snooker fans who appreciate calm spacing, sharp angles, and uninterrupted tableside coffee service.',
    },
    players: { ar: '2 لاعبين (أو دوري ثنائي)', en: '2 players (doubles possible)' },
    specs: [
      { ar: 'مساحة واسعة للتصويب حول الطاولة', en: 'Generous clearance around rails' },
      { ar: 'إضاءة دافئة غير مزعجة للعين', en: 'Balanced glare-free lighting' },
      { ar: 'مناسب للجلسات الطويلة حتى 3 صباحًا', en: 'Open late until 3:00 AM' },
    ],
    tip: {
      ar: 'اطلب قهوة أو مشروب بارد بجانبك واتفق على موعد الجيم من خلال صفحة الحجز.',
      en: 'Pair your session with iced coffee and reserve your slot through the booking form.',
    },
    image: BRAND_IMAGES.billiards,
  },
  {
    id: 'ping_pong',
    name: { ar: 'تنس الطاولة (بينج بونج)', en: 'Ping Pong Table' },
    categoryLabel: { ar: 'حماس وسرعة · طاقة الشباب', en: 'Fast-paced · Group energy' },
    description: {
      ar: 'مباريات سريعة وحماسية مثالية للمجموعات والطلاب لكسر الروتين والاستمتاع بتحديات خفيفة مع أصحابك.',
      en: 'High-energy rallies perfect for groups of friends, students, and quick friendly knockouts between orders.',
    },
    players: { ar: '2 – 4 لاعبين (فردي أو زوجي)', en: '2 – 4 players (singles / doubles)' },
    specs: [
      { ar: 'مضارب وكرات متوفرة داخل المكان', en: 'Paddles & balls available on-site' },
      { ar: 'أجواء تفاعلية وحماسية', en: 'Lively social corner' },
      { ar: 'مثالي لمسابقات المجموعات', en: 'Great for group mini-tournaments' },
    ],
    tip: {
      ar: 'جرّب نظام "الكاسب يكمل" مع شلتك واطلبوا أطباق شيرينج بين الأشواط.',
      en: 'Run a winner-stays rotation and share a platter of appetizers between rounds.',
    },
    image: BRAND_IMAGES.pingPong,
  },
];

export interface LiveScheduleItem {
  id: string;
  title: LocalizedText;
  timing: LocalizedText;
  mood: LocalizedText;
  description: LocalizedText;
}

export const LIVE_VIBES: LiveScheduleItem[] = [
  {
    id: 'acoustic',
    title: { ar: 'ليالي أكوستيك ولايف ميوزك', en: 'Acoustic & Live Music Nights' },
    timing: { ar: 'الفقرات المسائية (التفاصيل تُعلن هاتفيًا)', en: 'Evening sessions (confirmed by phone)' },
    mood: { ar: 'موسيقى حية · أجواء دافئة', en: 'Live vocals · Warm ambiance' },
    description: {
      ar: 'فقرات غنائية وموسيقية حية تضفي روح الإسكندرية الدافئة على الجلسة دون أن تطغى على راحتكم وحديثكم.',
      en: 'Curated live performances bringing warm acoustic energy suited for relaxed evening hangouts.',
    },
  },
  {
    id: 'chills',
    title: { ar: 'صباحيات العمل والمذاكرة', en: 'Daytime Study & Coffee Sessions' },
    timing: { ar: '9:00 صباحًا – 5:00 مساءً يوميًا', en: '9:00 AM – 5:00 PM Daily' },
    mood: { ar: 'هادئ · واي فاي مجاني', en: 'Calm pace · Free Wi-Fi' },
    description: {
      ar: 'موسيقى خلفية هادئة، إنترنت مجاني، وفطور وبرانش متكامل للطلاب والعاملين عن بُعد.',
      en: 'Soft background playlists, reliable Wi-Fi, and breakfast/brunch service ideal for focus hours.',
    },
  },
  {
    id: 'late-night',
    title: { ar: 'سهرات الكورنيش المتأخرة', en: 'Late-Night Corniche Hangouts' },
    timing: { ar: '9:00 مساءً – 3:00 صباحًا', en: '9:00 PM – 3:00 AM' },
    mood: { ar: 'ألعاب · روف · مشروبات', en: 'Games · Rooftop · Coffee' },
    description: {
      ar: 'أفضل وقت لتجمعات الشباب على الروف أو حول طاولات البلياردو والبينج بونج في أجواء لايف مفعمة بالحيوية.',
      en: 'Peak energy hours across the rooftop, billiards room, and ping pong corner until 3 AM.',
    },
  },
];

export interface ReviewTheme {
  id: string;
  category: LocalizedText;
  summary: LocalizedText;
  quote: LocalizedText;
}

export const REVIEW_THEMES: ReviewTheme[] = [
  {
    id: 'vibe',
    category: { ar: 'الأجواء والموقع', en: 'Atmosphere & Location' },
    summary: { ar: 'كونتينر هاب · كورنيش العصافرة', en: 'Container Hub · Corniche view' },
    quote: {
      ar: 'مكان مريح جدًا بتصميم مختلف داخل كونتينر هاب على الكورنيش، والاختيار بين الداخلي والخارجي والروف ميزة جميلة.',
      en: 'Distinctive container-hub setting right on the Corniche with flexible indoor, outdoor, and rooftop seating.',
    },
  },
  {
    id: 'games',
    category: { ar: 'الألعاب واللايف', en: 'Games & Live Vibes' },
    summary: { ar: 'بلياردو · سنوكر · بينج بونج', en: 'Billiards · Snooker · Ping Pong' },
    quote: {
      ar: 'تنوع الألعاب مع وجود فقرات لايف يخليه اختيار ممتاز للسهرة مع الأصحاب بدل القعدة التقليدية.',
      en: 'Mixing billiards, snooker, and ping pong with live performances makes group nights feel lively and varied.',
    },
  },
  {
    id: 'groups',
    category: { ar: 'تجمعات الشباب والطلاب', en: 'Friends & Students' },
    summary: { ar: 'واي فاي مجاني · مفتوح حتى 3 ص', en: 'Free Wi-Fi · Open till 3 AM' },
    quote: {
      ar: 'مناسب سواء لمذاكرة الصبح مع الواي فاي المجاني أو خروجة آخر الليل لأن المكان فاتح لحد الساعة 3 صباحًا.',
      en: 'Works well for daytime studying with free Wi-Fi and late-night catch-ups thanks to the 3 AM closing time.',
    },
  },
  {
    id: 'family',
    category: { ar: 'العائلات والأطفال', en: 'Family Friendliness' },
    summary: { ar: 'منطقة أطفال · كراسي أطفال', en: 'Kids area · High chairs' },
    quote: {
      ar: 'توفير منطقة للأطفال وكراسي أطفال وقائمة مناسبة للصغار بيساعد العائلات تقضي وقت مريح.',
      en: 'Having a dedicated kids corner, high chairs, and kids menu choices makes it welcoming for families too.',
    },
  },
];

export type MenuCategory = 'all' | 'mains' | 'appetizers' | 'desserts' | 'drinks' | 'kids';
export type MealPeriod = 'all' | 'breakfast' | 'brunch' | 'lunch' | 'dinner';
export type MenuTag = 'family' | 'hot' | 'cold' | 'shareable';

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  category: Exclude<MenuCategory, 'all'>;
  mealPeriod?: Exclude<MealPeriod, 'all'>;
  tags: MenuTag[];
  featured?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  // Breakfast
  {
    id: 'bf-oriental',
    name: { ar: 'فطور شرقي متكامل', en: 'Classic Oriental Breakfast' },
    description: {
      ar: 'فول بالزيت والليمون، طعمية سخنة، جبنة بالكمون، بيض، عيش طازج، وشاي بالنعناع.',
      en: 'Seasoned fava beans, crispy falafel, spiced cheese, eggs, fresh bread, and mint tea.',
    },
    category: 'mains',
    mealPeriod: 'breakfast',
    tags: ['hot', 'shareable', 'family'],
    featured: true,
  },
  {
    id: 'bf-omelette',
    name: { ar: 'أومليت جبنة وخضروات', en: 'Cheese & Herb Omelette' },
    description: {
      ar: 'ثلاث بيضات مخفوقة مع جبنة ذائبة وفلفل ألوان، يقدم مع توست محمص وبطاطس.',
      en: 'Fluffy three-egg omelette with melted cheese and bell peppers, toasted bread, and sides.',
    },
    category: 'mains',
    mealPeriod: 'breakfast',
    tags: ['hot', 'family'],
  },
  {
    id: 'bf-croissant',
    name: { ar: 'كرواسون تركي وشيدر', en: 'Smoked Turkey Croissant' },
    description: {
      ar: 'كرواسون بالزبدة طازج محشو تركي مدخن وجبنة شيدر وخس مع صوص خفيف.',
      en: 'Warm flaky butter croissant layered with smoked turkey, cheddar, and crisp greens.',
    },
    category: 'mains',
    mealPeriod: 'breakfast',
    tags: ['hot'],
  },
  // Brunch
  {
    id: 'br-club',
    name: { ar: 'كلوب ساندويتش Up & Down', en: 'Up & Down Club Sandwich' },
    description: {
      ar: 'طبقات دجاج مشوي، تركي مدخن، جبنة، خس وطماطم مع بطاطس مقرمشة.',
      en: 'Triple-decker grilled chicken, smoked turkey, cheese, lettuce, and crispy fries.',
    },
    category: 'mains',
    mealPeriod: 'brunch',
    tags: ['hot', 'shareable'],
    featured: true,
  },
  {
    id: 'br-pancakes',
    name: { ar: 'برانش بان كيك بالعسل والفواكه', en: 'Honey & Fruit Brunch Pancakes' },
    description: {
      ar: 'بان كيك ذهبي خفيف يقدم مع عسل طبيعي وفواكه موسمية طازجة.',
      en: 'Golden stacked pancakes served with warm honey drizzle and fresh seasonal fruit.',
    },
    category: 'mains',
    mealPeriod: 'brunch',
    tags: ['hot', 'family'],
  },
  {
    id: 'br-panini',
    name: { ar: 'بانيني حلومي مشوي', en: 'Grilled Halloumi Panini' },
    description: {
      ar: 'خبز بانيني محمص مع جبنة حلومي مشوية، طماطم مجففة، وصوص بيستو.',
      en: 'Pressed panini with seared halloumi, tomatoes, and fresh basil pesto.',
    },
    category: 'mains',
    mealPeriod: 'brunch',
    tags: ['hot'],
  },
  // Lunch
  {
    id: 'lu-burger',
    name: { ar: 'برجر UnderGround الكلاسيكي', en: 'UnderGround Smash Burger' },
    description: {
      ar: 'لحم بقري مشوي مع جبنة شيدر ذائبة، بصل مكرمل، وصوص خاص داخل خبز بريوش.',
      en: 'Seared beef patty, melted cheddar, caramelized onions, and house sauce in brioche.',
    },
    category: 'mains',
    mealPeriod: 'lunch',
    tags: ['hot'],
    featured: true,
  },
  {
    id: 'lu-pasta',
    name: { ar: 'باستا ألفريدو بالدجاج', en: 'Creamy Chicken Alfredo Pasta' },
    description: {
      ar: 'مكرونة بصوص الكريمة والبارميزان الغني مع شرائح الدجاج المشوي.',
      en: 'Fettuccine tossed in rich parmesan cream sauce topped with grilled chicken.',
    },
    category: 'mains',
    mealPeriod: 'lunch',
    tags: ['hot', 'family'],
  },
  {
    id: 'lu-fajita',
    name: { ar: 'فاهيتا دجاج سيزلينج', en: 'Sizzling Chicken Fajita' },
    description: {
      ar: 'شرائح دجاج متبلة مع فلفل وبصل مشوي، تقدم مع أرز أو تورتيلا وصوصات.',
      en: 'Marinated chicken strips with charred peppers and onions, served with sides.',
    },
    category: 'mains',
    mealPeriod: 'lunch',
    tags: ['hot', 'shareable'],
  },
  // Dinner
  {
    id: 'dn-grill-mix',
    name: { ar: 'ميكس جريل للسهرة', en: 'Evening Mixed Grill' },
    description: {
      ar: 'تشكيلة مشويات طازجة مثالية لوجبة عشاء مشبعة على هواء الكورنيش.',
      en: 'Freshly grilled platter built for a hearty evening meal by the Corniche.',
    },
    category: 'mains',
    mealPeriod: 'dinner',
    tags: ['hot', 'shareable', 'family'],
    featured: true,
  },
  {
    id: 'dn-pizza',
    name: { ar: 'بيتزا تشيكن رانش', en: 'Chicken Ranch Pizza' },
    description: {
      ar: 'عجينة مقرمشة مع دجاج مشوي، موزاريلا، فلفل، وصوص الرانش.',
      en: 'Stone-baked crust topped with grilled chicken, mozzarella, and creamy ranch.',
    },
    category: 'mains',
    mealPeriod: 'dinner',
    tags: ['hot', 'shareable', 'family'],
  },
  {
    id: 'dn-sliders',
    name: { ar: 'سلايدرز برجر (ثلاثي)', en: 'Brioche Burger Sliders Trio' },
    description: {
      ar: 'ثلاث ميني برجر غنية بالجبنة والصوص، مثالية مع جولة البلياردو أو البينج بونج.',
      en: 'Three gourmet mini brioche burgers ideal alongside a game of billiards.',
    },
    category: 'mains',
    mealPeriod: 'dinner',
    tags: ['hot', 'shareable'],
  },
  // Appetizers / Small Plates
  {
    id: 'ap-loaded-fries',
    name: { ar: 'لوديد فرايز بالجبنة والهالابينو', en: 'Loaded Cheese Fries' },
    description: {
      ar: 'بطاطس مقرمشة مغطاة بصوص الشيدر الدافئ وشرائح الهالابينو والأعشاب.',
      en: 'Crispy fries drizzled with warm cheddar sauce, herbs, and optional jalapenos.',
    },
    category: 'appetizers',
    tags: ['hot', 'shareable'],
    featured: true,
  },
  {
    id: 'ap-mozzarella',
    name: { ar: 'أصابع موزاريلا مقرمشة', en: 'Crispy Mozzarella Sticks' },
    description: {
      ar: 'تقدم ساخنة مع صوص مارينارا ومناسبة للمشاركة على الطاولة.',
      en: 'Golden breaded mozzarella served hot with tangy marinara dip.',
    },
    category: 'appetizers',
    tags: ['hot', 'shareable', 'family'],
  },
  {
    id: 'ap-combo',
    name: { ar: 'طبق شيرينج للمجموعات', en: 'Group Combo Platter' },
    description: {
      ar: 'مكس مقرمشات يجمع بين وينجز، أونيون رينجز، موزاريلا ستيكس، وبطاطس وصوصات.',
      en: 'Shareable board featuring wings, onion rings, mozzarella sticks, fries, and dips.',
    },
    category: 'appetizers',
    tags: ['hot', 'shareable'],
  },
  {
    id: 'ap-wings',
    name: { ar: 'تشيكن وينجز باربيكيو أو بافلو', en: 'BBQ or Buffalo Chicken Wings' },
    description: {
      ar: 'أجنحة دجاج مقرمشة متبلة باختيارك من صوص الباربيكيو المدخن أو البافلو.',
      en: 'Crisp wings glazed in your choice of smoky BBQ or classic tangy buffalo sauce.',
    },
    category: 'appetizers',
    tags: ['hot', 'shareable'],
  },
  // Desserts
  {
    id: 'ds-waffle',
    name: { ar: 'وافل بلجيكي بالكراميل والفراولة', en: 'Belgian Waffle & Berries' },
    description: {
      ar: 'وافل طازج مقرمش من الخارج وطري من الداخل مع كراميل وفراولة أو نوتيلا.',
      en: 'Warm crisp Belgian waffle finished with caramel drizzle and fresh berries.',
    },
    category: 'desserts',
    tags: ['hot', 'shareable', 'family'],
    featured: true,
  },
  {
    id: 'ds-molten',
    name: { ar: 'مولتن كيك شوكولاتة', en: 'Chocolate Molten Cake' },
    description: {
      ar: 'كيك شوكولاتة دافئ بقلب سائل غني يقدم مع بولة آيس كريم فانيليا.',
      en: 'Warm dark chocolate lava cake paired with a scoop of vanilla ice cream.',
    },
    category: 'desserts',
    tags: ['hot'],
  },
  {
    id: 'ds-cheesecake',
    name: { ar: 'تشيز كيك لوتس أو توت', en: 'Lotus or Berry Cheesecake' },
    description: {
      ar: 'تشيز كيك باردة كريمية بطبقة بسكويت مقرمشة واختيارك من التوبينج.',
      en: 'Silky chilled cheesecake on a biscuit crust topped with lotus or mixed berries.',
    },
    category: 'desserts',
    tags: ['cold', 'family'],
  },
  {
    id: 'ds-brownie',
    name: { ar: 'براوني فادج دافئ', en: 'Warm Fudge Brownie' },
    description: {
      ar: 'قطعة براوني غنية بالشوكولاتة والمكسرات، رفيقة مثالية للقهوة المسائية.',
      en: 'Rich dark chocolate brownie square — a classic pairing with evening coffee.',
    },
    category: 'desserts',
    tags: ['hot', 'shareable'],
  },
  // Drinks
  {
    id: 'dr-spanish-iced',
    name: { ar: 'آيس سبانيش لاتيه', en: 'Iced Spanish Latte' },
    description: {
      ar: 'إسبريسو غني مع حليب بارد وطبقة حليب مكثف حلوة ومتوازنة.',
      en: 'Double espresso layered over chilled milk and lightly sweetened condensed cream.',
    },
    category: 'drinks',
    tags: ['cold'],
    featured: true,
  },
  {
    id: 'dr-espresso',
    name: { ar: 'إسبريسو / قهوة مختصة', en: 'Espresso & Classic Coffee' },
    description: {
      ar: 'قهوة ساخنة محمصة بعناية، متاحة سينجل أو دبل أو أمريكانو.',
      en: 'Freshly pulled espresso shots available single, double, or as a smooth Americano.',
    },
    category: 'drinks',
    tags: ['hot'],
  },
  {
    id: 'dr-turkish',
    name: { ar: 'قهوة تركي مضبوطة', en: 'Traditional Turkish Coffee' },
    description: {
      ar: 'تُحضر على أصولها بوش متماسك، ساده أو على الريحة أو مظبوط أو زيادة.',
      en: 'Slow-brewed classic Turkish coffee tailored to your preferred sweetness level.',
    },
    category: 'drinks',
    tags: ['hot'],
  },
  {
    id: 'dr-mojito',
    name: { ar: 'موهيتو نعناع أو باشن فروت', en: 'Mint or Passion Fruit Mojito' },
    description: {
      ar: 'مشروب منعش بالليمون والنعناع الطازج والصودا الباردة لأجواء الكورنيش.',
      en: 'Crisp sparkling refresher with crushed mint, lime, and optional passion fruit.',
    },
    category: 'drinks',
    tags: ['cold'],
  },
  {
    id: 'dr-tea',
    name: { ar: 'شاي بالنعناع / مشروبات دافئة', en: 'Mint Tea & Herbal Infusions' },
    description: {
      ar: 'شاي كلاسيك أو أخضر أو أعشاب دافئة مريحة لسهرات الشتاء والروف.',
      en: 'Classic black tea with fresh mint, green tea, or soothing herbal blends.',
    },
    category: 'drinks',
    tags: ['hot', 'family'],
  },
  {
    id: 'dr-smoothie',
    name: { ar: 'سموذي وميلك شيك', en: 'Fruit Smoothies & Milkshakes' },
    description: {
      ar: 'مانجو، فراولة، أوريو، أو فانيليا — باردة ومحضرة طازجة عند الطلب.',
      en: 'Mango, strawberry, Oreo, or vanilla — blended chilled to order.',
    },
    category: 'drinks',
    tags: ['cold', 'family'],
  },
  // Kids' Menu
  {
    id: 'kd-nuggets',
    name: { ar: 'ناجتس دجاج للأطفال + بطاطس', en: 'Kids Chicken Nuggets & Fries' },
    description: {
      ar: 'قطع ناجتس مقرمشة غير حارة مع بطاطس مقلية وعصير صغير.',
      en: 'Mild crispy chicken nuggets served with golden fries and a kid-size juice.',
    },
    category: 'kids',
    tags: ['hot', 'family'],
    featured: true,
  },
  {
    id: 'kd-mini-burger',
    name: { ar: 'ميني برجر أطفال', en: 'Kids Mini Cheeseburger' },
    description: {
      ar: 'برجر بحجم مناسب للأطفال مع جبنة شيدر وبطاطس محمرة.',
      en: 'Right-sized beef or chicken cheeseburger paired with crispy fries.',
    },
    category: 'kids',
    tags: ['hot', 'family'],
  },
  {
    id: 'kd-mac',
    name: { ar: 'ماك أند تشيز كلاسيك', en: 'Creamy Mac & Cheese' },
    description: {
      ar: 'مكرونة بصوص الجبنة الكريمي اللطيف المفضل لدى الصغار.',
      en: 'Tender pasta folded in a mild, velvety cheddar sauce.',
    },
    category: 'kids',
    tags: ['hot', 'family'],
  },
  {
    id: 'kd-pancake',
    name: { ar: 'ميني بان كيك بالشوكولاتة', en: 'Kids Mini Chocolate Pancakes' },
    description: {
      ar: 'قطع بان كيك صغيرة مع صوص شوكولاتة خفيف أو عسل.',
      en: 'Bite-sized pancakes served with gentle chocolate drizzle or honey.',
    },
    category: 'kids',
    tags: ['hot', 'family'],
  },
];

export const NAV_ITEMS: { path: RoutePath; label: LocalizedText }[] = [
  { path: '/', label: { ar: 'الرئيسية', en: 'Home' } },
  { path: '/menu', label: { ar: 'المنيو', en: 'Menu' } },
  { path: '/games', label: { ar: 'الألعاب واللايف', en: 'Games & Live' } },
  { path: '/reservations', label: { ar: 'الحجز', en: 'Reservations' } },
  { path: '/about', label: { ar: 'عن المكان', en: 'About' } },
  { path: '/contact', label: { ar: 'تواصل معنا', en: 'Contact' } },
];

export const TIME_SLOTS: { value: string; labelAr: string; labelEn: string }[] = [
  { value: '09:00', labelAr: '9:00 ص', labelEn: '9:00 AM' },
  { value: '10:30', labelAr: '10:30 ص', labelEn: '10:30 AM' },
  { value: '12:00', labelAr: '12:00 م', labelEn: '12:00 PM' },
  { value: '13:30', labelAr: '1:30 م', labelEn: '1:30 PM' },
  { value: '15:00', labelAr: '3:00 م', labelEn: '3:00 PM' },
  { value: '16:30', labelAr: '4:30 م', labelEn: '4:30 PM' },
  { value: '18:00', labelAr: '6:00 م', labelEn: '6:00 PM' },
  { value: '19:30', labelAr: '7:30 م', labelEn: '7:30 PM' },
  { value: '21:00', labelAr: '9:00 م', labelEn: '9:00 PM' },
  { value: '22:30', labelAr: '10:30 م', labelEn: '10:30 PM' },
  { value: '00:00', labelAr: '12:00 ص', labelEn: '12:00 AM' },
  { value: '01:30', labelAr: '1:30 ص', labelEn: '1:30 AM' },
  { value: '02:30', labelAr: '2:30 ص', labelEn: '2:30 AM' },
];
