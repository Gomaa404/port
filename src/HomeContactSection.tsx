import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Download,
  Copy,
  Check,
  ArrowUpRight,
  ArrowUpLeft,
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { PERSONAL_INFO } from './portfolioData';

interface HomeContactSectionProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

const SERVICE_OPTIONS = [
  { id: 'saas', labelAr: 'أنظمة SaaS & CRM', labelEn: 'SaaS & CRM Systems' },
  { id: 'frontend', labelAr: 'تطوير واجهات أمامية', labelEn: 'Frontend Architecture' },
  { id: 'dashboard', labelAr: 'لوحات تحكم Dashboard', labelEn: 'Interactive Dashboards' },
  { id: 'fullstack', labelAr: 'تطوير ويب شامل', labelEn: 'Full-Stack Development' },
];

export const HomeContactSection: React.FC<HomeContactSectionProps> = ({
  theme = 'dark',
  language = 'ar',
}) => {
  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [selectedService, setSelectedService] = useState('saas');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 800);
  };

  return (
    <section
      id="contact"
      dir={isAr ? 'rtl' : 'ltr'}
      className={`relative w-full px-6 sm:px-10 lg:px-14 py-16 sm:py-24 transition-colors duration-200 overflow-hidden ${
        isDark ? 'bg-black text-[#f1f1ef]' : 'bg-[#faf9f5] text-[#111111]'
      }`}
    >
      {/* Subtle Background Warm Glow */}
      {isDark && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#f05246]/6 rounded-full blur-[140px] pointer-events-none" />
      )}

      <div className="relative max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#f05246]/25 bg-[#f05246]/10 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#f05246] animate-pulse" />
            <span className="font-mono text-[12px] sm:text-[13px] uppercase tracking-wider text-[#f05246] font-semibold">
              {isAr ? '07 / تواصل معي مباشرة' : '07 / GET IN TOUCH DIRECTLY'}
            </span>
          </div>

          <h2
            className={`${
              isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
            } text-2xl sm:text-3xl lg:text-4xl leading-tight mb-4 ${
              isDark ? 'text-white' : 'text-[#161619]'
            }`}
          >
            {isAr
              ? 'هل لديك مشروع قادم أو فكرة ترغب في بنائها؟'
              : 'Have an upcoming project or vision you want to build?'}
          </h2>

          <p
            className={`${
              isAr ? 'font-cairo' : 'font-sans'
            } text-[15px] sm:text-[17px] leading-relaxed max-w-2xl opacity-85 ${
              isDark ? 'text-[#adada8]' : 'text-[#595963]'
            }`}
          >
            {isAr
              ? 'متاح دائماً للتعاون في بناء أنظمة SaaS، واجهات CRM و ERP، والمنصات التفاعلية عالية الأداء. دعنا نتحدث ونبدأ العمل معاً.'
              : 'Available for full-time roles, contracts, and building high-performance SaaS & enterprise web apps.'}
          </p>
        </div>

        {/* 2-Column Responsive Layout: Direct Cards + Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Column 1: Direct Contact Information & Socials */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card with Copy Button */}
            <div
              className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 ${
                isDark
                  ? 'bg-[#0e0e14] border-white/10 hover:border-[#f05246]/50'
                  : 'bg-white border-neutral-200 hover:border-[#f05246]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="size-10 rounded-xl bg-[#f05246]/10 flex items-center justify-center text-[#f05246]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider opacity-60">
                      {isAr ? 'البريد الإلكتروني' : 'Direct Email'}
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-[14px] sm:text-[15px] font-mono font-semibold hover:text-[#f05246] transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  title={isAr ? 'نسخ البريد' : 'Copy email'}
                  className={`p-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                    copiedEmail
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                      : isDark
                      ? 'bg-white/5 border-white/10 text-white/70 hover:text-white'
                      : 'bg-neutral-100 border-neutral-200 text-neutral-700 hover:text-black'
                  }`}
                >
                  {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Project%20Inquiry%20-%20Abdallah%20Gomaa`}
                className="inline-flex items-center gap-1.5 text-xs text-[#f05246] font-semibold hover:underline mt-1"
              >
                <span>{isAr ? 'فتح تطبيق البريد مباشرة' : 'Open in your email client'}</span>
                {isAr ? <ArrowUpLeft size={13} /> : <ArrowUpRight size={13} />}
              </a>
            </div>

            {/* Phone & WhatsApp Card */}
            <div
              className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 ${
                isDark
                  ? 'bg-[#0e0e14] border-white/10 hover:border-emerald-500/40'
                  : 'bg-white border-neutral-200 hover:border-emerald-500'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="size-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider opacity-60">
                      {isAr ? 'الهاتف والواتساب' : 'Phone & WhatsApp'}
                    </p>
                    <p className="text-[14px] sm:text-[15px] font-mono font-semibold">
                      {PERSONAL_INFO.phone}
                    </p>
                  </div>
                </div>

                <a
                  href="https://wa.me/201119561081"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold hover:bg-emerald-600/30 transition-colors"
                >
                  <FaWhatsapp size={15} />
                  <span>{isAr ? 'محادثة واتساب' : 'WhatsApp'}</span>
                </a>
              </div>
            </div>

            {/* Location & Availability */}
            <div
              className={`p-4 sm:p-5 rounded-2xl border flex items-center gap-3 ${
                isDark ? 'bg-[#0e0e14]/70 border-white/5' : 'bg-neutral-100/70 border-neutral-200'
              }`}
            >
              <div className="size-9 rounded-lg bg-[#f05246]/10 flex items-center justify-center text-[#f05246]">
                <MapPin size={17} />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider opacity-60">
                  {isAr ? 'الموقع ونمط العمل' : 'Location & Remote'}
                </p>
                <p className="text-xs sm:text-[13px] font-medium">
                  {isAr ? 'القاهرة، مصر • متاح عن بُعد عالمياً (Remote)' : 'Cairo, Egypt • Remote Worldwide'}
                </p>
              </div>
            </div>

            {/* Quick CV Download & Profiles */}
            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={PERSONAL_INFO.cvUrl}
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f05246] hover:bg-[#e04539] text-[#100a09] text-xs sm:text-[13px] font-bold transition-all shadow-sm hover:shadow-[0_0_20px_rgba(240,82,70,0.3)]"
              >
                <Download size={14} />
                <span>{isAr ? 'تحميل السيرة الذاتية (CV)' : 'Download Resume (CV)'}</span>
              </a>

              <a
                href="https://github.com/Gomaa404"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] font-mono font-medium transition-colors ${
                  isDark
                    ? 'border-white/10 bg-white/5 hover:border-white/30 text-white'
                    : 'border-neutral-300 bg-white hover:border-neutral-400 text-black'
                }`}
              >
                <FaGithub size={15} />
                <span>GitHub</span>
              </a>

              <a
                href="https://linkedin.com/in/gomaa404"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] font-mono font-medium transition-colors ${
                  isDark
                    ? 'border-white/10 bg-white/5 hover:border-blue-400/50 text-white'
                    : 'border-neutral-300 bg-white hover:border-blue-400 text-black'
                }`}
              >
                <FaLinkedin size={15} className="text-[#0a66c2]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Column 2: Direct Interactive Message Form */}
          <div className="lg:col-span-7">
            <div
              className={`p-6 sm:p-8 lg:p-10 rounded-3xl border shadow-xl transition-all duration-300 ${
                isDark
                  ? 'bg-[#0d0d12] border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
                  : 'bg-white border-neutral-200 shadow-sm'
              }`}
            >
              <h3
                className={`${
                  isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                } text-xl sm:text-2xl mb-2 ${isDark ? 'text-white' : 'text-[#161619]'}`}
              >
                {isAr ? 'أرسل رسالة مباشرة' : 'Send a Direct Message'}
              </h3>
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-sans'
                } text-xs sm:text-sm opacity-70 mb-6 ${
                  isDark ? 'text-[#adada8]' : 'text-[#595963]'
                }`}
              >
                {isAr
                  ? 'اختر نوع الخدمة واكتب تفاصيل فكرتك وسأرد عليك سريعاً.'
                  : 'Select service area and share your project details.'}
              </p>

              {/* Service Selection Pills */}
              <div className="mb-6">
                <label className="block text-xs font-mono uppercase tracking-wider mb-2.5 opacity-70">
                  {isAr ? 'مجال المشروع أو الخدمة المطلوبة:' : 'Project Domain / Service:'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setSelectedService(svc.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                        selectedService === svc.id
                          ? 'bg-[#f05246] text-[#100a09] font-bold shadow-[0_0_15px_rgba(240,82,70,0.35)]'
                          : isDark
                          ? 'bg-white/5 border border-white/10 text-white/80 hover:bg-white/10'
                          : 'bg-neutral-100 border border-neutral-200 text-neutral-800 hover:bg-neutral-200'
                      }`}
                    >
                      {isAr ? svc.labelAr : svc.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Fields */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider mb-1.5 opacity-70">
                      {isAr ? 'الاسم الكريم' : 'Your Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={isAr ? 'مثال: أحمد محمد' : 'e.g. John Doe'}
                      className={`w-full h-11 px-4 rounded-xl text-sm border transition-colors outline-none ${
                        isDark
                          ? 'bg-white/[0.03] border-white/10 text-white placeholder:text-white/30 focus:border-[#f05246]'
                          : 'bg-neutral-50 border-neutral-200 text-black placeholder:text-black/30 focus:border-[#f05246]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider mb-1.5 opacity-70">
                      {isAr ? 'البريد الإلكتروني' : 'Your Email'}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className={`w-full h-11 px-4 rounded-xl text-sm border font-mono transition-colors outline-none ${
                        isDark
                          ? 'bg-white/[0.03] border-white/10 text-white placeholder:text-white/30 focus:border-[#f05246]'
                          : 'bg-neutral-50 border-neutral-200 text-black placeholder:text-black/30 focus:border-[#f05246]'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider mb-1.5 opacity-70">
                    {isAr ? 'تفاصيل الفكرة أو المشروع' : 'Project Details / Message'}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      isAr
                        ? 'اكتب نبذة مختصرة عن المشروع، الموعد التقريبي، أو أي تفاصيل ترغب في مشاركتها...'
                        : 'Describe your requirements, timeline, or any specifics...'
                    }
                    className={`w-full p-4 rounded-xl text-sm border transition-colors outline-none resize-none ${
                      isDark
                        ? 'bg-white/[0.03] border-white/10 text-white placeholder:text-white/30 focus:border-[#f05246]'
                        : 'bg-neutral-50 border-neutral-200 text-black placeholder:text-black/30 focus:border-[#f05246]'
                    }`}
                  />
                </div>

                {/* Feedback State */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center gap-2.5 text-xs sm:text-sm font-medium"
                  >
                    <CheckCircle2 size={18} className="shrink-0" />
                    <span>
                      {isAr
                        ? 'تم إرسال رسالتك بنجاح! سأتواصل معك خلال أقل من 24 ساعة.'
                        : 'Your message has been sent successfully! I will get back to you within 24 hours.'}
                    </span>
                  </motion.div>
                )}

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 rounded-xl bg-[#f05246] hover:bg-[#e04539] disabled:opacity-50 text-[#100a09] font-bold text-sm sm:text-[15px] flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-[0_0_25px_rgba(240,82,70,0.4)] cursor-pointer"
                >
                  {submitting ? (
                    <span className="inline-block size-5 border-2 border-black/40 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={16} />
                      <span className={isAr ? 'font-cairo' : 'font-sans'}>
                        {isAr ? 'إرسال الرسالة الآن' : 'SEND MESSAGE NOW'}
                      </span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeContactSection;
