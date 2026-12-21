import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ExternalLink,
  Wifi,
  CreditCard,
  Users,
  CheckCircle2,
  AlertCircle,
  Send,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brandData';
import { useApp } from '../context/AppContext';

export function ContactPage() {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('general');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError(isAr ? 'يرجى كتابة الاسم.' : 'Please enter your name.');
      return;
    }
    if (message.trim().length < 5) {
      setError(isAr ? 'يرجى كتابة رسالتك أو استفسارك.' : 'Please enter your message.');
      return;
    }
    setError(null);
    const topicLabels: Record<string, string> = {
      general: isAr ? 'استفسار عام' : 'General Inquiry',
      booking: isAr ? 'حجز مجموعة أو مناسبة' : 'Group / Event Booking',
      games: isAr ? 'استفسار عن البلياردو والألعاب' : 'Games & Live Schedule',
      menu: isAr ? 'استفسار عن المنيو أو الأسعار' : 'Menu & Pricing',
    };
    const text = [
      `Up & Down Cafe UnderGround — ${topicLabels[topic] || topic}`,
      `${isAr ? 'الاسم' : 'Name'}: ${name.trim()}`,
      phone.trim() ? `${isAr ? 'الهاتف' : 'Phone'}: ${phone.trim()}` : null,
      `${isAr ? 'الرسالة' : 'Message'}: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    setSentUrl(buildWhatsAppUrl(text));
  };

  const inputCls =
    'w-full bg-[#f5efe6] border border-[#5b3315]/18 rounded-xl px-3.5 py-2.5 text-sm text-[#3d210d] placeholder:text-[#8c705a] focus:outline-none focus:border-[#a86d37]';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12">
      <div className="max-w-3xl space-y-3">
        <span className="inline-block bg-[#a86d37] text-[#fffaf3] text-xs font-extrabold px-3.5 py-0.5 rounded-full -rotate-1">
          {isAr ? 'الموقع والتواصل' : 'CONTACT US'}
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-extrabold text-[#5b3315]">
          {isAr ? 'زورنا في مول كونتينر هاب على الكورنيش' : 'VISIT US AT CONTAINER HUB'}
        </h1>
        <p className="text-sm sm:text-base text-[#8c5627] font-semibold leading-relaxed">
          {BRAND.noDeliveryNotice[lang]}
        </p>
      </div>

      {/* Details + Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 bg-[#fffaf3] border border-[#5b3315]/12 rounded-[26px] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm">
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#a86d37] mt-0.5 shrink-0" />
              <div className="space-y-1">
                <h2 className="text-sm font-extrabold text-[#5b3315]">{isAr ? 'العنوان' : 'Address'}</h2>
                <p className="text-sm text-[#6f523c] leading-relaxed">{BRAND.address[lang]}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#a86d37] mt-0.5 shrink-0" />
              <div className="space-y-1">
                <h2 className="text-sm font-extrabold text-[#5b3315]">{isAr ? 'ساعات العمل' : 'Opening Hours'}</h2>
                <p className="text-sm text-[#6f523c]">{BRAND.hours[lang]}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#a86d37] mt-0.5 shrink-0" />
              <div className="space-y-1">
                <h2 className="text-sm font-extrabold text-[#5b3315]">{isAr ? 'الهاتف وواتساب' : 'Phone & WhatsApp'}</h2>
                <a
                  href={BRAND.phoneHref}
                  className="text-base font-extrabold text-[#a86d37] hover:text-[#5b3315] tabular-nums inline-block"
                  dir="ltr"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-[#5b3315]/10 space-y-2.5">
              <h2 className="text-sm font-extrabold text-[#5b3315]">{isAr ? 'المرافق والخدمات' : 'On-site Amenities'}</h2>
              <ul className="space-y-2 text-sm text-[#6f523c]">
                <li className="flex items-center gap-2">
                  <Wifi className="w-4 h-4 text-[#a86d37]" />
                  <span>{isAr ? 'واي فاي مجاني للضيوف' : 'Free Wi-Fi'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#a86d37]" />
                  <span>{BRAND.paymentLabel[lang]}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#a86d37]" />
                  <span>
                    {isAr
                      ? 'منطقة أطفال · كراسي أطفال · دورات مياه متوفرة'
                      : 'Kids area · High chairs · Restrooms on-site'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#5b3315]/10">
            <a
              href={buildWhatsAppUrl(
                isAr
                  ? 'مرحبًا Up & Down Cafe، أود التواصل معكم.'
                  : 'Hello Up & Down Cafe, I would like to get in touch.'
              )}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] font-bold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
            </a>
            <a
              href={BRAND.mapsQueryUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#ede3d5] hover:bg-[#e1d1bc] text-[#5b3315] font-bold text-sm"
            >
              <ExternalLink className="w-4 h-4 text-[#a86d37]" />
              <span>{isAr ? 'الاتجاهات' : 'Directions'}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#fffaf3] border border-[#5b3315]/12 rounded-[26px] overflow-hidden flex flex-col min-h-[360px] shadow-sm">
          <iframe
            title={isAr ? 'خريطة موقع Up & Down Cafe UnderGround' : 'Up & Down Cafe UnderGround Location Map'}
            src={BRAND.mapsEmbedUrl}
            className="w-full flex-1 min-h-[340px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="px-5 py-3 bg-[#ede3d5] border-t border-[#5b3315]/10 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#5b3315]">
            <span>{BRAND.shortAddress[lang]}</span>
            <a
              href={BRAND.mapsQueryUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#a86d37] hover:text-[#5b3315] font-bold inline-flex items-center gap-1"
            >
              <span>{isAr ? 'افتح في خرائط جوجل' : 'Open in Google Maps'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Inquiry Form */}
      <section className="bg-[#fffaf3] border border-[#5b3315]/12 rounded-[28px] p-6 sm:p-10 max-w-3xl shadow-sm">
        <div className="space-y-2 mb-6">
          <h2 className="font-editorial text-2xl sm:text-3xl font-extrabold text-[#5b3315]">
            {isAr ? 'أرسل استفسارك مباشرة' : 'SEND AN INQUIRY'}
          </h2>
          <p className="text-sm text-[#6f523c]">
            {isAr
              ? 'للاستفسار عن حفلات أو مجموعات كبيرة أو مواعيد اللايف ميوزك أو تفاصيل المنيو.'
              : 'Ask about group gatherings, live music evenings, game tables, or menu availability.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          {sentUrl && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#e9f3ed] border border-[#2b6e52]/30 text-sm text-[#1e4d39]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#2b6e52]" />
                <span>
                  {isAr
                    ? 'تم تجهيز رسالتك بنجاح — اضغط لفتح واتساب وإرسالها.'
                    : 'Your message is ready — tap to open WhatsApp and send.'}
                </span>
              </div>
              <a
                href={sentUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#2b6e52] hover:bg-[#235a42] text-white font-bold text-xs whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{isAr ? 'إرسال الآن' : 'Send Now'}</span>
              </a>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="c-name" className="text-xs font-bold text-[#5b3315] block">
                {isAr ? 'الاسم *' : 'Name *'}
              </label>
              <input
                id="c-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isAr ? 'اسمك' : 'Your name'}
                className={inputCls}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="c-phone" className="text-xs font-bold text-[#5b3315] block">
                {isAr ? 'رقم الهاتف' : 'Phone'}
              </label>
              <input
                id="c-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="012XXXXXXXX"
                className={`${inputCls} tabular-nums text-start`}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="c-topic" className="text-xs font-bold text-[#5b3315] block">
              {isAr ? 'موضوع الرسالة' : 'Topic'}
            </label>
            <select
              id="c-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className={inputCls}
            >
              <option value="general">{isAr ? 'استفسار عام' : 'General Inquiry'}</option>
              <option value="booking">{isAr ? 'حجز مجموعة أو مناسبة' : 'Group / Event Booking'}</option>
              <option value="games">{isAr ? 'الألعاب وعروض اللايف' : 'Games & Live Schedule'}</option>
              <option value="menu">{isAr ? 'المنيو والأسعار' : 'Menu & Pricing'}</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="c-msg" className="text-xs font-bold text-[#5b3315] block">
              {isAr ? 'الرسالة *' : 'Message *'}
            </label>
            <textarea
              id="c-msg"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={isAr ? 'اكتب استفسارك هنا...' : 'Write your message here...'}
              className={inputCls}
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#a86d37] hover:bg-[#8c5627] text-[#fffaf3] font-bold text-sm transition-colors cursor-pointer shadow-sm"
          >
            <Send className="w-4 h-4" />
            <span>{isAr ? 'تجهيز الرسالة لواتساب' : 'Prepare WhatsApp Message'}</span>
          </button>
        </form>
      </section>
    </div>
  );
}
