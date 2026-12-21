import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Minus,
  ShoppingBag,
  AlertCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  BRAND,
  BRAND_IMAGES,
  MENU_ITEMS,
  MenuCategory,
  MealPeriod,
  MenuTag,
} from '../data/brandData';
import { useApp } from '../context/AppContext';
import { SmartImage } from '../components/SmartImage';

const CATEGORIES: { id: MenuCategory; ar: string; en: string }[] = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'mains', ar: 'الوجبات الرئيسية', en: 'Main Meals' },
  { id: 'appetizers', ar: 'الأطباق الجانبية', en: 'Appetizers' },
  { id: 'desserts', ar: 'الحلويات', en: 'Desserts' },
  { id: 'drinks', ar: 'المشروبات', en: 'Drinks' },
  { id: 'kids', ar: 'قائمة الأطفال', en: "Kids' Menu" },
];

const MEAL_PERIODS: { id: MealPeriod; ar: string; en: string }[] = [
  { id: 'all', ar: 'كل الوجبات', en: 'All Meals' },
  { id: 'breakfast', ar: 'فطور', en: 'Breakfast' },
  { id: 'brunch', ar: 'برانش', en: 'Brunch' },
  { id: 'lunch', ar: 'غداء', en: 'Lunch' },
  { id: 'dinner', ar: 'عشاء', en: 'Dinner' },
];

const TAG_FILTERS: { id: MenuTag; ar: string; en: string }[] = [
  { id: 'family', ar: 'عائلي / أطفال', en: 'Family / Kids' },
  { id: 'hot', ar: 'ساخن', en: 'Hot' },
  { id: 'cold', ar: 'بارد', en: 'Cold' },
  { id: 'shareable', ar: 'للمشاركة', en: 'Shareable' },
];

export function MenuPage() {
  const {
    lang,
    shortlist,
    shortlistCount,
    addToShortlist,
    updateShortlistQty,
    setIsShortlistOpen,
  } = useApp();
  const isAr = lang === 'ar';

  const [category, setCategory] = useState<MenuCategory>('all');
  const [mealPeriod, setMealPeriod] = useState<MealPeriod>('all');
  const [selectedTag, setSelectedTag] = useState<MenuTag | null>(null);
  const [search, setSearch] = useState('');

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (category === 'mains' && mealPeriod !== 'all' && item.mealPeriod !== mealPeriod) {
        return false;
      }
      if (selectedTag && !item.tags.includes(selectedTag)) return false;
      if (q) {
        const hay = `${item.name.ar} ${item.name.en} ${item.description.ar} ${item.description.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, mealPeriod, selectedTag, search]);

  const getTagLabel = (tag: MenuTag) => {
    const found = TAG_FILTERS.find((t) => t.id === tag);
    return found ? (isAr ? found.ar : found.en) : tag;
  };

  const getMealLabel = (period?: string) => {
    const found = MEAL_PERIODS.find((p) => p.id === period);
    return found ? (isAr ? found.ar : found.en) : '';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-3">
          <span className="inline-block bg-[#a86d37] text-[#fffaf3] text-xs font-extrabold px-3.5 py-0.5 rounded-full -rotate-1">
            {isAr ? 'قائمة الطعام والمشروبات' : 'OUR MENU'}
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-[#5b3315]">
            {isAr ? 'منيو Up & Down Cafe UnderGround' : 'DRINKS & PLATES MENU'}
          </h1>
          <p className="text-sm sm:text-base text-[#6f523c] leading-relaxed max-w-2xl">
            {isAr
              ? 'اختر وجبتك المفضلة من الفطور حتى عشاء الفجر، وجهّز قائمة طلبك للاستلام أو للجلوس داخل المكان.'
              : 'Browse everything from morning breakfast to late-night plates, and build your Dine-in or Takeaway shortlist.'}
          </p>
        </div>
        <div className="lg:col-span-5 relative aspect-[16/9] rounded-[24px] overflow-hidden border-4 border-[#fffaf3] shadow-md bg-[#ede3d5]">
          <SmartImage
            src={BRAND_IMAGES.menuSpread}
            alt={isAr ? 'تشكيلة مشروبات ووجبات وحلويات' : 'Menu spread'}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3d210d]/70 via-transparent to-transparent" />
          <p className="absolute bottom-3 inset-x-4 text-xs font-bold text-[#f7d8ae]">
            {BRAND.hoursCompact[lang]}
          </p>
        </div>
      </div>

      {/* Prominent No-Delivery Banner */}
      <div className="p-4 sm:p-5 rounded-[20px] bg-[#a86d37] text-[#fffaf3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#f7d8ae] shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="text-sm font-extrabold">
              {isAr
                ? 'خدمة التوصيل (Delivery) غير متوفرة حاليًا — المتاح Dine-in و Takeaway فقط.'
                : 'Delivery is currently unavailable — Dine-in & Takeaway pickup only.'}
            </p>
            <p className="text-xs text-[#f9efe0]">{BRAND.priceDisclaimer[lang]}</p>
          </div>
        </div>
        <a
          href={BRAND.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#fffaf3] text-[#5b3315] hover:bg-white text-xs font-bold whitespace-nowrap shrink-0 tabular-nums"
          dir="ltr"
        >
          <Phone className="w-3.5 h-3.5 text-[#a86d37]" />
          <span>{BRAND.phoneDisplay}</span>
        </a>
      </div>

      {/* Filter Toolbar */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    if (cat.id !== 'mains') setMealPeriod('all');
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#5b3315] text-[#fffaf3] border-[#5b3315]'
                      : 'bg-[#fffaf3] text-[#5b3315] border-[#5b3315]/15 hover:border-[#a86d37]'
                  }`}
                >
                  {isAr ? cat.ar : cat.en}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#8c705a] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isAr ? 'ابحث في المنيو...' : 'Search menu items...'}
              className="w-full bg-[#fffaf3] border border-[#5b3315]/18 rounded-full ps-10 pe-9 py-2 text-sm text-[#3d210d] placeholder:text-[#8c705a] focus:outline-none focus:border-[#a86d37]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-[#8c705a] hover:text-[#5b3315] cursor-pointer"
                aria-label={isAr ? 'مسح البحث' : 'Clear search'}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {category === 'mains' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-xs font-bold text-[#6f523c] whitespace-nowrap">
              {isAr ? 'الفترة:' : 'Meal time:'}
            </span>
            {MEAL_PERIODS.map((p) => {
              const active = mealPeriod === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setMealPeriod(p.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#a86d37] border-[#a86d37] text-[#fffaf3]'
                      : 'bg-[#fffaf3] border-[#5b3315]/15 text-[#5b3315] hover:border-[#a86d37]'
                  }`}
                >
                  {isAr ? p.ar : p.en}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#5b3315]/10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#6f523c]">{isAr ? 'تصفية:' : 'Filter:'}</span>
            {TAG_FILTERS.map((tag) => {
              const active = selectedTag === tag.id;
              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => setSelectedTag(active ? null : tag.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#2b6e52] border-[#2b6e52] text-white'
                      : 'bg-transparent border-[#5b3315]/18 text-[#5b3315] hover:border-[#a86d37]'
                  }`}
                >
                  {isAr ? tag.ar : tag.en}
                </button>
              );
            })}
            {(selectedTag || search || category !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setMealPeriod('all');
                  setSelectedTag(null);
                  setSearch('');
                }}
                className="text-xs font-bold text-[#a86d37] hover:text-[#5b3315] underline underline-offset-4 cursor-pointer ms-1"
              >
                {isAr ? 'إعادة ضبط' : 'Reset'}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsShortlistOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shadow-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              {isAr ? 'قائمة الاستلام / الطلب' : 'Open Shortlist'}{' '}
              <span className="tabular-nums">({shortlistCount})</span>
            </span>
          </button>
        </div>
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-[#fffaf3] border border-[#5b3315]/12 rounded-[24px] p-12 text-center space-y-2">
          <p className="text-base font-bold text-[#5b3315]">
            {isAr ? 'لا توجد أصناف مطابقة للبحث الحالي' : 'No menu items match your filters'}
          </p>
          <p className="text-sm text-[#6f523c]">
            {isAr ? 'جرّب مسح البحث أو اختيار فئة أخرى.' : 'Try clearing the search query or selecting another category.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const entry = shortlist.find((s) => s.item.id === item.id);
            const catMeta = CATEGORIES.find((c) => c.id === item.category);
            return (
              <article
                key={item.id}
                className="bg-[#fffaf3] border border-[#5b3315]/12 hover:border-[#a86d37]/50 rounded-[22px] p-5 flex flex-col justify-between gap-4 transition-colors shadow-[0_6px_18px_-14px_rgba(91,51,21,0.2)]"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#8c705a]">
                    <span className="text-[#a86d37] font-bold">
                      {item.mealPeriod ? getMealLabel(item.mealPeriod) : catMeta?.[lang]}
                    </span>
                    {item.tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        <span aria-hidden="true">·</span>
                        <span>{getTagLabel(tag)}</span>
                      </span>
                    ))}
                  </div>
                  <h2 className="font-editorial text-xl font-extrabold text-[#5b3315] leading-snug">
                    {item.name[lang]}
                  </h2>
                  <p className="text-sm text-[#6f523c] leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#5b3315]/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#8c705a]">
                    {isAr ? 'السعر عند الطلب' : 'Confirmed in-venue'}
                  </span>

                  {entry ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateShortlistQty(item.id, -1)}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-[#ede3d5] hover:bg-[#e1d1bc] text-[#5b3315] cursor-pointer"
                        aria-label={isAr ? 'إنقاص الكمية' : 'Decrease quantity'}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-extrabold text-[#5b3315] tabular-nums">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateShortlistQty(item.id, 1)}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-white cursor-pointer"
                        aria-label={isAr ? 'زيادة الكمية' : 'Increase quantity'}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => addToShortlist(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ede3d5] hover:bg-[#a86d37] text-[#5b3315] hover:text-[#fffaf3] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isAr ? 'أضف للاستلام' : 'Add'}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
