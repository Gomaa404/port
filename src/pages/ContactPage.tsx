import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';
import { SiteFooter } from '../SiteFooter';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../portfolioData';

interface ContactPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

const SERVICE_OPTIONS = [
  { id: 'brand', labelAr: 'هوية بصرية', labelEn: 'Brand Identity' },
  { id: 'digital', labelAr: 'تجربة رقمية', labelEn: 'Digital Experience' },
  { id: 'dev', labelAr: 'تطوير واجهات', labelEn: 'Frontend Dev' },
  { id: 'creative', labelAr: 'توجيه إبداعي', labelEn: 'Creative Direction' },
  { id: 'other', labelAr: 'شيء آخر', labelEn: 'Something Else' },
];

export const ContactPage: React.FC<ContactPageProps> = ({
  theme = 'dark',
  language = 'ar',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    timeline: '',
    details: '',
  });

  const [selectedServices, setSelectedServices] = useState<string[]>(['dev']);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-[#08090b] text-[#f1f1ef]' : 'bg-white text-[#111111]'
      }`}
      data-node-id="20:625"
      data-name="08 · Contact · ar · night · /contact"
    >
      {/* Main content without bulky navbar */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        {/* ========================================================= */}
        {/* 02 Hero                                                   */}
        {/* ========================================================= */}
        <section
          className="relative w-full px-6 sm:px-10 lg:px-14 pt-24 sm:pt-28 pb-16 lg:pb-20 overflow-hidden"
          data-node-id="20:651"
          data-name="02 Hero"
        >
          <div className="flex items-center justify-between pb-2 mb-6">
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[13px] sm:text-[15px] uppercase tracking-wider text-[#f05246]`}
              data-node-id="20:652"
            >
              {isAr ? '٠٨ / تواصل' : '08 / TALK'}
            </p>

            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-current/20 hover:border-[#f05246] hover:text-[#f05246] transition-colors cursor-pointer text-xs sm:text-sm font-mono"
            >
              <span>{isAr ? 'الرئيسية' : 'Back Home'}</span>
              <span>{isAr ? '↖' : '↗'}</span>
            </button>
          </div>

          <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-14">
            <h1
              className={`${
                isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
              } text-5xl sm:text-7xl lg:text-[69px] leading-[1.15] select-none`}
            >
              <span>{isAr ? 'لديك تحدٍّ' : 'HAVE A'}</span>
              <br />
              <span className="text-[#f36b60] relative inline-block">
                {isAr ? 'يستحق؟' : 'CHALLENGE?'}
                <span className="block h-[2.5px] w-24 bg-gradient-to-r from-[#f05246] to-transparent rounded-full mt-2" />
              </span>
            </h1>

            <p
              className={`max-w-[480px] text-lg sm:text-xl lg:text-[19px] leading-relaxed pt-2 ${
                isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
              }`}
              data-node-id="20:655"
            >
              {isAr
                ? 'حدّثني عن فكرتك: علامة جديدة، أو منتج رقمي، أو شيء لم يُصنع بعد.'
                : 'Tell me about your idea: a new project, digital product, or something yet to be made.'}
            </p>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 03 Inquiry Form & Direct Info                             */}
        {/* ========================================================= */}
        <section
          className="w-full px-6 sm:px-10 lg:px-14 py-14 lg:py-20"
          data-node-id="20:656"
          data-name="03 Inquiry form"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Right/Left Info Column (Figma node 20:657) */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <p
                  className={`${
                    isAr ? 'font-cairo' : 'font-mono'
                  } text-[14px] text-[#f36b60] uppercase tracking-wider mb-2`}
                  data-node-id="20:657"
                >
                  {isAr ? 'متاح للتعاون' : 'OPEN FOR COLLABORATION'}
                </p>
                <h3
                  className={`${
                    isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                  } text-2xl sm:text-3xl leading-snug`}
                  data-node-id="20:658"
                >
                  {isAr
                    ? 'كل تعاون ناجح يبدأ بمحادثة.'
                    : 'Every great collaboration starts with a conversation.'}
                </h3>
              </div>

              <div
                className={`text-base sm:text-lg leading-relaxed ${
                  isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                }`}
                data-node-id="20:659"
              >
                <p>
                  {isAr
                    ? 'عمل حر، أو بعقد، أو بدوام كامل. أحضر طموحك، وسأقدّم الفكرة والتنفيذ المتقن.'
                    : 'Freelance, contract, or full-time. Bring your vision, and I will bring thoughtful engineering.'}
                </p>
              </div>

              {/* Direct Quick Call CTA */}
              <div className="pt-2">
                <p
                  className={`text-sm mb-2 ${
                    isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                  }`}
                  data-node-id="20:661"
                >
                  {isAr ? 'تفضّل مكالمة أو تواصل مباشر؟' : 'Prefer a direct message or call?'}
                </p>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="inline-flex items-center gap-2 font-mono text-xl sm:text-2xl text-[#f36b60] hover:underline font-bold"
                  data-node-id="20:662"
                >
                  <span>{PERSONAL_INFO.phone}</span>
                  <span>{isAr ? '↖' : '↗'}</span>
                </a>
              </div>

              {/* Direct Contacts Info */}
              <div
                className={`p-6 rounded-xl border space-y-3 font-mono text-sm ${
                  isDark
                    ? 'bg-[#141418] border-[#34343b]'
                    : 'bg-[#ffffff] border-[#e5e5e5]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[#f36b60] flex-shrink-0" />
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="hover:underline truncate"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-[#f36b60] flex-shrink-0" />
                  <span>{PERSONAL_INFO.phone}</span>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-[#f36b60] flex-shrink-0" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>

              {/* Other Links */}
              <div>
                <p
                  className={`${
                    isAr ? 'font-cairo' : 'font-mono'
                  } text-sm uppercase tracking-wider text-[#f36b60] mb-3`}
                  data-node-id="20:663"
                >
                  {isAr ? 'روابط أخرى' : 'OTHER PROFILES'}
                </p>
                <div className="space-y-2">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between py-1 text-lg hover:text-[#f36b60] transition-colors group"
                    >
                      <span className="font-semibold">{link.label}</span>
                      <span className="text-sm font-mono transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                        {isAr ? '↖' : '↗'}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Left Form Column (Figma node 20:669) */}
            <div className="lg:col-span-8">
              {submitted ? (
                <div
                  className={`p-8 sm:p-12 rounded-2xl border text-center space-y-4 ${
                    isDark
                      ? 'bg-[#141418] border-[#34343b]'
                      : 'bg-[#ffffff] border-[#e5e5e5]'
                  }`}
                >
                  <CheckCircle2 size={56} className="mx-auto text-[#f36b60]" />
                  <h3
                    className={`${
                      isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                    } text-2xl sm:text-3xl`}
                  >
                    {isAr ? 'تم إرسال طلبك بنجاح!' : 'Your message has been sent!'}
                  </h3>
                  <p
                    className={`max-w-md mx-auto ${
                      isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                    }`}
                  >
                    {isAr
                      ? 'شكرًا لتواصلك معي. سأقوم بالرد على استفسارك خلال 24 ساعة.'
                      : 'Thank you for reaching out. I will get back to you within 24 hours.'}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-lg border border-current/20 hover:border-current text-sm font-mono"
                  >
                    {isAr ? 'إرسال رسالة أخرى' : 'Send another message'}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-8"
                  data-node-id="20:669"
                >
                  {/* Step 01: Information */}
                  <div>
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-mono'
                      } text-sm text-[#f36b60] uppercase tracking-wider mb-6`}
                      data-node-id="20:670"
                    >
                      {isAr ? '٠١ / بياناتك' : '01 / YOUR INFORMATION'}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs uppercase tracking-wider font-mono opacity-80">
                          {isAr ? 'اسمك *' : 'YOUR NAME *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder={isAr ? 'بماذا أناديك؟' : 'What is your name?'}
                          className={`w-full py-3 bg-transparent border-b outline-none transition-colors ${
                            isDark
                              ? 'border-[#34343b] focus:border-[#f36b60] text-white'
                              : 'border-[#e5e5e5] focus:border-[#f36b60] text-black'
                          }`}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs uppercase tracking-wider font-mono opacity-80">
                          {isAr ? 'بريدك الإلكتروني *' : 'YOUR EMAIL *'}
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@company.com"
                          className={`w-full py-3 bg-transparent border-b outline-none transition-colors ${
                            isDark
                              ? 'border-[#34343b] focus:border-[#f36b60] text-white'
                              : 'border-[#e5e5e5] focus:border-[#f36b60] text-black'
                          }`}
                        />
                      </div>

                      <div className="md:col-span-2 space-y-2">
                        <label className="block text-xs uppercase tracking-wider font-mono opacity-80">
                          {isAr ? 'الشركة / الموقع' : 'COMPANY / WEBSITE'}
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({ ...formData, company: e.target.value })
                          }
                          placeholder={
                            isAr
                              ? 'أخبرني عن شركتك أو موقعك'
                              : 'Your company or website URL'
                          }
                          className={`w-full py-3 bg-transparent border-b outline-none transition-colors ${
                            isDark
                              ? 'border-[#34343b] focus:border-[#f36b60] text-white'
                              : 'border-[#e5e5e5] focus:border-[#f36b60] text-black'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 02: Services & Details */}
                  <div className="pt-10">
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-mono'
                      } text-sm text-[#f36b60] uppercase tracking-wider mb-4`}
                      data-node-id="20:680"
                    >
                      {isAr ? '٠٢ / ما الذي تفكّر فيه؟' : '02 / WHAT ARE YOU LOOKING FOR?'}
                    </p>

                    <div className="flex flex-wrap gap-3 mb-6">
                      {SERVICE_OPTIONS.map((srv) => {
                        const isSelected = selectedServices.includes(srv.id);
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => toggleService(srv.id)}
                            className={`h-11 px-5 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                              isSelected
                                ? 'bg-[#f36b60] text-[#170d0d] border-[#f36b60] font-bold shadow'
                                : isDark
                                ? 'bg-[#141418] border-[#34343b] text-[#b1b1ac] hover:border-white'
                                : 'bg-[#ffffff] border-[#e5e5e5] text-[#595963] hover:border-black'
                            }`}
                          >
                            {isAr ? srv.labelAr : srv.labelEn}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-2">
                        <label className="block text-xs uppercase tracking-wider font-mono opacity-80">
                          {isAr ? 'الميزانية التقريبية' : 'APPROXIMATE BUDGET'}
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) =>
                            setFormData({ ...formData, budget: e.target.value })
                          }
                          className={`w-full py-3 bg-transparent border-b outline-none transition-colors cursor-pointer ${
                            isDark
                              ? 'border-[#34343b] focus:border-[#f36b60] text-white [&>option]:bg-[#141418]'
                              : 'border-[#e5e5e5] focus:border-[#f36b60] text-black [&>option]:bg-white'
                          }`}
                        >
                          <option value="">
                            {isAr ? 'اختر النطاق ↓' : 'Select range ↓'}
                          </option>
                          <option value="1k-3k">$1,000 – $3,000</option>
                          <option value="3k-5k">$3,000 – $5,000</option>
                          <option value="5k+">$5,000+</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs uppercase tracking-wider font-mono opacity-80">
                          {isAr ? 'موعد البدء المتوقع' : 'IDEAL TIMELINE'}
                        </label>
                        <select
                          value={formData.timeline}
                          onChange={(e) =>
                            setFormData({ ...formData, timeline: e.target.value })
                          }
                          className={`w-full py-3 bg-transparent border-b outline-none transition-colors cursor-pointer ${
                            isDark
                              ? 'border-[#34343b] focus:border-[#f36b60] text-white [&>option]:bg-[#141418]'
                              : 'border-[#e5e5e5] focus:border-[#f36b60] text-black [&>option]:bg-white'
                          }`}
                        >
                          <option value="">
                            {isAr ? 'متى تودّ البدء؟ ↓' : 'When to start? ↓'}
                          </option>
                          <option value="immediately">
                            {isAr ? 'فورًا' : 'Immediately'}
                          </option>
                          <option value="1-2weeks">
                            {isAr ? 'خلال أسبوعين' : 'Within 2 weeks'}
                          </option>
                          <option value="1month">
                            {isAr ? 'خلال شهر' : 'Within a month'}
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Step 03: Project Details */}
                  <div className="pt-10 space-y-4">
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-mono'
                      } text-sm text-[#f36b60] uppercase tracking-wider`}
                      data-node-id="20:697"
                    >
                      {isAr ? '٠٣ / نبذة عن مشروعك *' : '03 / PROJECT DETAILS *'}
                    </p>

                    <textarea
                      required
                      rows={4}
                      value={formData.details}
                      onChange={(e) =>
                        setFormData({ ...formData, details: e.target.value })
                      }
                      placeholder={
                        isAr
                          ? 'الفكرة، والتحدّي، والصورة الكاملة…'
                          : 'The idea, challenge, goals, or anything you’d like to share…'
                      }
                      className={`w-full p-4 rounded-xl border bg-transparent outline-none transition-colors resize-none ${
                        isDark
                          ? 'border-[#34343b] focus:border-[#f36b60] text-white'
                          : 'border-[#e5e5e5] focus:border-[#f36b60] text-black'
                      }`}
                      data-node-id="20:698"
                    />

                    <p
                      className={`text-xs ${
                        isDark ? 'text-[#b1b1ac]' : 'text-[#62625b]'
                      }`}
                      data-node-id="20:700"
                    >
                      {isAr
                        ? 'بإرسال الطلب، توافق على التواصل معك بشأن استفسارك.'
                        : 'By submitting this inquiry, you agree to be contacted regarding your project.'}
                    </p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-16 rounded-xl bg-[#f36b60] hover:bg-[#e0584d] text-[#170d0d] font-bold text-lg flex items-center justify-between px-8 transition-all shadow-xl cursor-pointer group disabled:opacity-50"
                    data-node-id="20:701"
                  >
                    <span className={isAr ? 'font-cairo' : 'font-sans'}>
                      {submitting
                        ? isAr
                          ? 'جارٍ الإرسال…'
                          : 'Sending…'
                        : isAr
                        ? 'أرسل طلبك'
                        : 'SUBMIT INQUIRY'}
                    </span>
                    <span className="text-2xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                      {isAr ? '↖' : '↗'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 04 Site footer */}
      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};
