import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ArrowUpRight,
  ArrowUpLeft,
  Clock,
  Sparkles,
  SaudiRiyal,
  AlertCircle,
  Globe,
  ChevronDown,
  Search,
  X,
} from 'lucide-react';
import { SiStackoverflow } from 'react-icons/si';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { BrushUnderline, SectionEyebrow } from './components/SectionHeading';
import {
  CURRENCY_OPTIONS,
  CurrencyCode,
  PERSONAL_INFO,
  SERVICE_PRICING_PLANS,
  ServicePricingPlan,
  SOCIAL_LINKS,
} from './portfolioData';
import { sendContactEmail } from './utils/sendContactEmail';
import {
  STORAGE_KEYS,
  readStorage,
  writeStorage,
  removeStorage,
} from './utils/preferences';

const PRIMARY_CURRENCIES: CurrencyCode[] = ['SAR', 'EGP', 'USD'];
const MIN_BRIEF_WORDS = 5;

function getShortPlanPillLabel(plan: ServicePricingPlan, isAr: boolean): string {
  if (!isAr) {
    if (plan.id === 'landing') return 'Landing';
    if (plan.id === 'dashboard') return 'Dashboard';
    if (plan.id === 'saas') return 'CRM';
    return 'Custom';
  }
  if (plan.id === 'landing') return 'موقع تعريفي';
  if (plan.id === 'dashboard') return 'لوحة تحكم';
  if (plan.id === 'saas') return 'CRM';
  return 'باقات مخصصة';
}

const CURRENCY_SEARCH_KEYWORDS: Record<CurrencyCode, string> = {
  SAR: 'saudi arabia ksa riyal السعودية الرياض جدة الدمام ريال',
  EGP: 'egypt cairo alexandria egyptian pound مصر القاهرة جنيه مصري',
  USD: 'united states usa america canada dollar دولار أمريكا كندا',
  AED: 'uae united arab emirates dubai abu dhabi dirham الإمارات دبي أبوظبي درهم',
  KWD: 'kuwait dinar الكويت دينار',
  QAR: 'qatar doha riyal قطر الدوحة ريال',
  BHD: 'bahrain dinar البحرين دينار',
  OMR: 'oman muscat rial عمان مسقط ريال',
  JOD: 'jordan amman dinar الأردن عمان دينار',
  EUR: 'europe france germany italy spain netherlands euro أوروبا فرنسا ألمانيا إيطاليا إسبانيا يورو',
  GBP: 'uk united kingdom britain england london pound بريطانيا إنجلترا لندن إسترليني',
};

const ARABIC_TO_EN_DIGITS: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

interface PhoneCountryRule {
  iso: string;
  dialCode: string;
  nameAr: string;
  nameEn: string;
  digits: number;
  maxDigits?: number;
  prefixes: string[];
  allowLeadingZero?: boolean;
  placeholderAr: string;
  placeholderEn: string;
}

const PHONE_COUNTRIES: PhoneCountryRule[] = [
  {
    iso: 'EG',
    dialCode: '+20',
    nameAr: 'مصر',
    nameEn: 'Egypt',
    digits: 10,
    prefixes: ['10', '11', '12', '15'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 10 أرقام • الرقم يبدأ بـ 10 أو 11 أو 12 أو 15',
    placeholderEn: '10 digits required • starts with 10, 11, 12, or 15',
  },
  {
    iso: 'SA',
    dialCode: '+966',
    nameAr: 'السعودية',
    nameEn: 'Saudi Arabia',
    digits: 9,
    prefixes: ['5'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 5',
    placeholderEn: '9 digits required • starts with 5',
  },
  {
    iso: 'AE',
    dialCode: '+971',
    nameAr: 'الإمارات',
    nameEn: 'UAE',
    digits: 9,
    prefixes: ['5'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 5',
    placeholderEn: '9 digits required • starts with 5',
  },
  {
    iso: 'KW',
    dialCode: '+965',
    nameAr: 'الكويت',
    nameEn: 'Kuwait',
    digits: 8,
    prefixes: ['5', '6', '9'],
    allowLeadingZero: false,
    placeholderAr: 'مطلوب 8 أرقام • الرقم يبدأ بـ 5 أو 6 أو 9',
    placeholderEn: '8 digits required • starts with 5, 6, or 9',
  },
  {
    iso: 'QA',
    dialCode: '+974',
    nameAr: 'قطر',
    nameEn: 'Qatar',
    digits: 8,
    prefixes: ['3', '5', '6', '7'],
    allowLeadingZero: false,
    placeholderAr: 'مطلوب 8 أرقام • الرقم يبدأ بـ 3 أو 5 أو 6 أو 7',
    placeholderEn: '8 digits required • starts with 3, 5, 6, or 7',
  },
  {
    iso: 'BH',
    dialCode: '+973',
    nameAr: 'البحرين',
    nameEn: 'Bahrain',
    digits: 8,
    prefixes: ['3', '6'],
    allowLeadingZero: false,
    placeholderAr: 'مطلوب 8 أرقام • الرقم يبدأ بـ 3 أو 6',
    placeholderEn: '8 digits required • starts with 3 or 6',
  },
  {
    iso: 'OM',
    dialCode: '+968',
    nameAr: 'عُمان',
    nameEn: 'Oman',
    digits: 8,
    prefixes: ['7', '9'],
    allowLeadingZero: false,
    placeholderAr: 'مطلوب 8 أرقام • الرقم يبدأ بـ 7 أو 9',
    placeholderEn: '8 digits required • starts with 7 or 9',
  },
  {
    iso: 'JO',
    dialCode: '+962',
    nameAr: 'الأردن',
    nameEn: 'Jordan',
    digits: 9,
    prefixes: ['7'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 7',
    placeholderEn: '9 digits required • starts with 7',
  },
  {
    iso: 'IQ',
    dialCode: '+964',
    nameAr: 'العراق',
    nameEn: 'Iraq',
    digits: 10,
    prefixes: ['7'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 10 أرقام • الرقم يبدأ بـ 7',
    placeholderEn: '10 digits required • starts with 7',
  },
  {
    iso: 'MA',
    dialCode: '+212',
    nameAr: 'المغرب',
    nameEn: 'Morocco',
    digits: 9,
    prefixes: ['6', '7'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 6 أو 7',
    placeholderEn: '9 digits required • starts with 6 or 7',
  },
  {
    iso: 'DZ',
    dialCode: '+213',
    nameAr: 'الجزائر',
    nameEn: 'Algeria',
    digits: 9,
    prefixes: ['5', '6', '7'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 5 أو 6 أو 7',
    placeholderEn: '9 digits required • starts with 5, 6, or 7',
  },
  {
    iso: 'TN',
    dialCode: '+216',
    nameAr: 'تونس',
    nameEn: 'Tunisia',
    digits: 8,
    prefixes: ['2', '4', '5', '9'],
    allowLeadingZero: false,
    placeholderAr: 'مطلوب 8 أرقام • الرقم يبدأ بـ 2 أو 4 أو 5 أو 9',
    placeholderEn: '8 digits required • starts with 2, 4, 5, or 9',
  },
  {
    iso: 'US',
    dialCode: '+1',
    nameAr: 'أمريكا / كندا',
    nameEn: 'US / Canada',
    digits: 10,
    prefixes: ['2', '3', '4', '5', '6', '7', '8', '9'],
    allowLeadingZero: false,
    placeholderAr: 'مطلوب 10 أرقام • الرقم يبدأ من 2 إلى 9',
    placeholderEn: '10 digits required • starts with 2–9',
  },
  {
    iso: 'GB',
    dialCode: '+44',
    nameAr: 'بريطانيا',
    nameEn: 'UK',
    digits: 10,
    prefixes: ['7'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 10 أرقام • الرقم يبدأ بـ 7',
    placeholderEn: '10 digits required • starts with 7',
  },
  {
    iso: 'DE',
    dialCode: '+49',
    nameAr: 'ألمانيا',
    nameEn: 'Germany',
    digits: 10,
    maxDigits: 11,
    prefixes: ['1'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 10 إلى 11 رقم • الرقم يبدأ بـ 1',
    placeholderEn: '10–11 digits required • starts with 1',
  },
  {
    iso: 'PS',
    dialCode: '+970',
    nameAr: 'فلسطين',
    nameEn: 'Palestine',
    digits: 9,
    prefixes: ['5'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 5',
    placeholderEn: '9 digits required • starts with 5',
  },
  {
    iso: 'LB',
    dialCode: '+961',
    nameAr: 'لبنان',
    nameEn: 'Lebanon',
    digits: 7,
    maxDigits: 8,
    prefixes: ['3', '7', '8'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 7 إلى 8 أرقام • الرقم يبدأ بـ 3 أو 7 أو 8',
    placeholderEn: '7–8 digits required • starts with 3, 7, or 8',
  },
  {
    iso: 'LY',
    dialCode: '+218',
    nameAr: 'ليبيا',
    nameEn: 'Libya',
    digits: 9,
    prefixes: ['9'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 9',
    placeholderEn: '9 digits required • starts with 9',
  },
  {
    iso: 'SD',
    dialCode: '+249',
    nameAr: 'السودان',
    nameEn: 'Sudan',
    digits: 9,
    prefixes: ['9'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 9',
    placeholderEn: '9 digits required • starts with 9',
  },
  {
    iso: 'YE',
    dialCode: '+967',
    nameAr: 'اليمن',
    nameEn: 'Yemen',
    digits: 9,
    prefixes: ['7'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 7',
    placeholderEn: '9 digits required • starts with 7',
  },
  {
    iso: 'SY',
    dialCode: '+963',
    nameAr: 'سوريا',
    nameEn: 'Syria',
    digits: 9,
    prefixes: ['9'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 9',
    placeholderEn: '9 digits required • starts with 9',
  },
  {
    iso: 'TR',
    dialCode: '+90',
    nameAr: 'تركيا',
    nameEn: 'Turkey',
    digits: 10,
    prefixes: ['5'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 10 أرقام • الرقم يبدأ بـ 5',
    placeholderEn: '10 digits required • starts with 5',
  },
  {
    iso: 'FR',
    dialCode: '+33',
    nameAr: 'فرنسا',
    nameEn: 'France',
    digits: 9,
    prefixes: ['6', '7'],
    allowLeadingZero: true,
    placeholderAr: 'مطلوب 9 أرقام • الرقم يبدأ بـ 6 أو 7',
    placeholderEn: '9 digits required • starts with 6 or 7',
  },
];

function getPlanRawPrice(
  plan: ServicePricingPlan,
  currency: CurrencyCode,
  isAr: boolean
): string {
  if (plan.isCustomPrice) {
    return isAr ? 'حسب النطاق' : 'Custom';
  }
  return plan.prices[currency];
}

function getPlanEmailPriceText(
  plan: ServicePricingPlan,
  currency: CurrencyCode,
  isAr: boolean
): string {
  const raw = getPlanRawPrice(plan, currency, isAr);
  if (plan.isCustomPrice) return raw;
  const opt = CURRENCY_OPTIONS.find((c) => c.code === currency);
  if (opt?.prefixSymbol) return raw;
  return `${raw} ${currency}`;
}

const PriceValue: React.FC<{
  value: string;
  currency: CurrencyCode;
  isCustom?: boolean;
}> = ({ value, currency, isCustom = false }) => {
  if (isCustom) {
    return <span className="font-extrabold">{value}</span>;
  }

  if (currency === 'SAR') {
    return (
      <span
        dir="ltr"
        className="inline-flex items-center gap-1.5 font-mono font-extrabold tracking-tight"
      >
        <SaudiRiyal
          className="w-[0.78em] h-[0.78em] shrink-0"
          strokeWidth={2.5}
          aria-hidden="true"
        />
        <span>{value}</span>
      </span>
    );
  }

  const opt = CURRENCY_OPTIONS.find((c) => c.code === currency);
  if (opt?.prefixSymbol) {
    return (
      <span dir="ltr" className="font-mono font-extrabold tracking-tight">
        {value}
      </span>
    );
  }

  return (
    <span
      dir="ltr"
      className="inline-flex items-baseline gap-1.5 font-mono font-extrabold tracking-tight"
    >
      <span>{value}</span>
      <span className="text-[0.52em] font-bold uppercase opacity-80">
        {opt?.symbolText || currency}
      </span>
    </span>
  );
};

function normalizeDigits(value: string): string {
  return value
    .replace(/[٠-٩]/g, (d) => ARABIC_TO_EN_DIGITS[d] || d)
    .replace(/\D/g, '');
}

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  timeline: string;
  message: string;
  honey: string;
}

const EMPTY_CONTACT_FORM: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  timeline: '',
  message: '',
  honey: '',
};

const TIMELINE_OPTIONS = [
  {
    valueAr: 'عاجل (خلال أسبوع)',
    valueEn: 'Urgent (within 1 week)',
  },
  {
    valueAr: 'قياسي حسب الباقة',
    valueEn: 'Standard per package',
  },
  {
    valueAr: 'مرن (بدون استعجال)',
    valueEn: 'Flexible timeline',
  },
] as const;

function readSavedContactDraft(): ContactFormValues {
  const raw = readStorage(STORAGE_KEYS.contactDraft);
  if (!raw) return EMPTY_CONTACT_FORM;
  try {
    const parsed = JSON.parse(raw) as Partial<ContactFormValues>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      company: typeof parsed.company === 'string' ? parsed.company : '',
      timeline: typeof parsed.timeline === 'string' ? parsed.timeline : '',
      message: typeof parsed.message === 'string' ? parsed.message : '',
      honey: '',
    };
  } catch {
    return EMPTY_CONTACT_FORM;
  }
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validateName(name: string, isAr: boolean): string | null {
  const trimmed = name.trim();
  if (!trimmed) {
    return isAr ? 'يرجى إدخال الاسم.' : 'Name is required.';
  }
  if (/[0-9٠-٩]/.test(trimmed) || !/^[\p{L}\s'-]+$/u.test(trimmed)) {
    return isAr
      ? 'الاسم يقبل حروفاً فقط بدون أي أرقام أو رموز.'
      : 'Name must contain letters only without numbers or symbols.';
  }
  if (trimmed.replace(/\s+/g, '').length < 2) {
    return isAr
      ? 'يرجى كتابة اسم لا يقل عن حرفين.'
      : 'Please enter at least 2 letters.';
  }
  return null;
}

function validateEmailAddress(email: string, isAr: boolean): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return isAr ? 'يرجى إدخال البريد الإلكتروني.' : 'Email address is required.';
  }
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  const [localPart = '', domainPart = ''] = trimmed.split('@');
  if (
    !emailRegex.test(trimmed) ||
    trimmed.includes('..') ||
    localPart.startsWith('.') ||
    localPart.endsWith('.') ||
    domainPart.startsWith('.') ||
    domainPart.startsWith('-') ||
    domainPart.endsWith('-')
  ) {
    return isAr
      ? 'يرجى إدخال بريد إلكتروني صحيح (مثال: name@domain.com).'
      : 'Please enter a valid email address (e.g. name@domain.com).';
  }
  return null;
}

function validatePhoneForCountry(
  rawValue: string,
  rule: PhoneCountryRule,
  isAr: boolean
): { error: string | null; normalized: string } {
  const raw = rawValue.trim();
  if (!raw) {
    return {
      error: isAr ? 'يرجى إدخال رقم الهاتف.' : 'Phone number is required.',
      normalized: '',
    };
  }

  // Must contain digits only (plus optional spaces or dashes if typed manually)
  const strippedFormatting = raw.replace(/[\s-]/g, '');
  if (/[^0-9٠-٩]/.test(strippedFormatting)) {
    return {
      error: isAr
        ? 'رقم الهاتف يجب أن يحتوي على أرقام فقط.'
        : 'Phone number must contain digits only.',
      normalized: raw,
    };
  }

  const national = normalizeDigits(strippedFormatting);

  const maxAllowed = rule.maxDigits ?? rule.digits;
  const matchesPrefix = rule.prefixes.some((p) => national.startsWith(p));
  if (!matchesPrefix) {
    return {
      error: isAr
        ? `رقم ${rule.nameAr} يجب أن يبدأ بـ ${rule.prefixes.join(' أو ')}.`
        : `${rule.nameEn} numbers must start with ${rule.prefixes.join(' or ')}.`,
      normalized: `${rule.dialCode} ${national}`,
    };
  }

  if (national.length < rule.digits || national.length > maxAllowed) {
    const lengthLabel =
      rule.digits === maxAllowed
        ? `${rule.digits}`
        : `${rule.digits}-${maxAllowed}`;
    return {
      error: isAr
        ? `يجب أن يتكون الرقم من ${lengthLabel} أرقام بعد ${rule.dialCode}.`
        : `Number must be ${lengthLabel} digits after ${rule.dialCode}.`,
      normalized: `${rule.dialCode} ${national}`,
    };
  }

  return { error: null, normalized: `${rule.dialCode} ${national}` };
}

function validateBrief(message: string, isAr: boolean): string | null {
  const words = countWords(message);
  if (words === 0) {
    return isAr
      ? 'يرجى كتابة نبذة مختصرة عن المشروع.'
      : 'Please write a short project brief.';
  }
  if (words < MIN_BRIEF_WORDS) {
    return isAr
      ? `يرجى كتابة نبذة مختصرة لا تقل عن ${MIN_BRIEF_WORDS} كلمات.`
      : `Please write a brief of at least ${MIN_BRIEF_WORDS} words.`;
  }
  return null;
}

interface HomeContactSectionProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
  selectedPlanId?: ServicePricingPlan['id'];
  onSelectPlan?: (planId: ServicePricingPlan['id']) => void;
  standalonePage?: boolean;
}

export const HomeContactSection: React.FC<HomeContactSectionProps> = ({
  theme = 'dark',
  language = 'ar',
  selectedPlanId,
  onSelectPlan,
  standalonePage = false,
}) => {
  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  const [internalPlanId, setInternalPlanId] = useState<ServicePricingPlan['id']>(
    () => {
      const saved = readStorage(STORAGE_KEYS.plan);
      if (saved && SERVICE_PRICING_PLANS.some((p) => p.id === saved)) {
        return saved as ServicePricingPlan['id'];
      }
      return 'landing';
    }
  );
  const currentPlanId = selectedPlanId ?? internalPlanId;
  const handleSelectPlan = (id: ServicePricingPlan['id']) => {
    setInternalPlanId(id);
    writeStorage(STORAGE_KEYS.plan, id);
    onSelectPlan?.(id);
  };

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    const saved = readStorage(STORAGE_KEYS.currency);
    if (saved && CURRENCY_OPTIONS.some((c) => c.code === saved)) {
      return saved as CurrencyCode;
    }
    return 'SAR';
  });
  useEffect(() => {
    writeStorage(STORAGE_KEYS.currency, currency);
  }, [currency]);

  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const [currencySearch, setCurrencySearch] = useState('');

  const [countryIso, setCountryIso] = useState<string>(() => {
    const saved = readStorage(STORAGE_KEYS.country);
    if (saved && PHONE_COUNTRIES.some((c) => c.iso === saved)) {
      return saved;
    }
    return 'EG';
  });
  useEffect(() => {
    writeStorage(STORAGE_KEYS.country, countryIso);
  }, [countryIso]);

  const [countryMenuOpen, setCountryMenuOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');

  const {
    register,
    handleSubmit: handleRhfSubmit,
    watch,
    setValue,
    reset,
    trigger,
    formState: { errors, touchedFields, submitCount },
  } = useForm<ContactFormValues>({
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: readSavedContactDraft(),
  });

  useEffect(() => {
    const subscription = watch((values) => {
      const draft: Omit<ContactFormValues, 'honey'> = {
        name: values.name || '',
        email: values.email || '',
        phone: values.phone || '',
        company: values.company || '',
        timeline: values.timeline || '',
        message: values.message || '',
      };
      writeStorage(STORAGE_KEYS.contactDraft, JSON.stringify(draft));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const watchedPhone = watch('phone') || '';
  const watchedTimeline = watch('timeline') || '';
  const watchedMessage = watch('message') || '';
  const briefWordCount = countWords(watchedMessage);
  const submitAttempted = submitCount > 0;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<{
    planName: string;
    inquiryNumber: string;
    needsActivation?: boolean;
  } | null>(null);
  const [submitError, setSubmitError] = useState<{
    message: string;
    mailto: string;
  } | null>(null);

  const countryPickerRef = useRef<HTMLDivElement>(null);
  const countrySearchInputRef = useRef<HTMLInputElement>(null);
  const currencyPickerRef = useRef<HTMLDivElement>(null);
  const currencySearchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (countryMenuOpen) {
      const id = window.setTimeout(() => {
        countrySearchInputRef.current?.focus({ preventScroll: true });
      }, 40);
      return () => window.clearTimeout(id);
    }
    setCountrySearch('');
  }, [countryMenuOpen]);

  useEffect(() => {
    if (currencyMenuOpen) {
      const id = window.setTimeout(() => {
        currencySearchInputRef.current?.focus({ preventScroll: true });
      }, 40);
      return () => window.clearTimeout(id);
    }
    setCurrencySearch('');
  }, [currencyMenuOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        countryPickerRef.current &&
        !countryPickerRef.current.contains(e.target as Node)
      ) {
        setCountryMenuOpen(false);
      }
      if (
        currencyPickerRef.current &&
        !currencyPickerRef.current.contains(e.target as Node)
      ) {
        setCurrencyMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCountryMenuOpen(false);
        setCurrencyMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const activePlan =
    SERVICE_PRICING_PLANS.find((p) => p.id === currentPlanId) ||
    SERVICE_PRICING_PLANS[0];
  const activePlanTitle = isAr ? activePlan.titleAr : activePlan.titleEn;
  const activePlanPriceRaw = getPlanRawPrice(activePlan, currency, isAr);
  const activePlanPriceText = getPlanEmailPriceText(activePlan, currency, isAr);

  const selectedCountry = useMemo(
    () =>
      PHONE_COUNTRIES.find((c) => c.iso === countryIso) || PHONE_COUNTRIES[0],
    [countryIso]
  );

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase().replace(/\+/g, '');
    if (!q) return PHONE_COUNTRIES;
    return PHONE_COUNTRIES.filter(
      (c) =>
        c.nameAr.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.iso.toLowerCase().includes(q) ||
        c.dialCode.replace(/\+/g, '').includes(q)
    );
  }, [countrySearch]);

  const filteredCurrencies = useMemo(() => {
    const q = currencySearch.trim().toLowerCase();
    if (!q) return CURRENCY_OPTIONS;
    return CURRENCY_OPTIONS.filter(
      (opt) =>
        opt.code.toLowerCase().includes(q) ||
        opt.labelAr.toLowerCase().includes(q) ||
        opt.labelEn.toLowerCase().includes(q) ||
        opt.symbolText.toLowerCase().includes(q) ||
        CURRENCY_SEARCH_KEYWORDS[opt.code].toLowerCase().includes(q)
    );
  }, [currencySearch]);

  const stackOverflowUrl =
    SOCIAL_LINKS.find((item) => item.name === 'Stack Overflow')?.url ||
    'https://stackoverflow.com/users/27645986/abdallhagomaa';
  const githubUrl =
    SOCIAL_LINKS.find((item) => item.name === 'GitHub')?.url ||
    'https://github.com/Gomaa404';
  const linkedinUrl =
    SOCIAL_LINKS.find((item) => item.name === 'LinkedIn')?.url ||
    'https://linkedin.com/in/gomaa404';

  // Re-translate any active React Hook Form error messages when switching language
  useEffect(() => {
    const activeErrorFields = Object.keys(errors) as Array<
      keyof ContactFormValues
    >;
    if (activeErrorFields.length > 0) {
      void trigger(activeErrorFields);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAr, trigger]);

  const showError = (field: keyof ContactFormValues) =>
    Boolean(errors[field] && (touchedFields[field] || submitAttempted));

  const nameField = register('name', {
    validate: (val) => validateName(val, isAr) || true,
  });

  const emailField = register('email', {
    validate: (val) => validateEmailAddress(val, isAr) || true,
  });

  const phoneField = register('phone', {
    validate: (val) =>
      validatePhoneForCountry(val, selectedCountry, isAr).error || true,
  });

  const companyField = register('company');
  const timelineField = register('timeline');

  const messageField = register('message', {
    validate: (val) => validateBrief(val, isAr) || true,
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const maxPhoneDigits = selectedCountry.maxDigits ?? selectedCountry.digits;

  const handlePhoneChange = (raw: string) => {
    const cleanDigits = normalizeDigits(raw);
    const dialDigits = selectedCountry.dialCode.replace(/\D/g, '');
    let candidate = cleanDigits;

    // Normalize pasted international (+20...) or 0-prefixed full local numbers cleanly
    if (candidate.startsWith(dialDigits) && candidate.length > maxPhoneDigits) {
      candidate = candidate.slice(dialDigits.length);
    } else if (
      candidate.startsWith('0') &&
      candidate.length >= selectedCountry.digits + 1
    ) {
      candidate = candidate.slice(1);
    }

    if (candidate.length > maxPhoneDigits) {
      candidate = candidate.slice(0, maxPhoneDigits);
    }

    setValue('phone', candidate, {
      shouldValidate: Boolean(touchedFields.phone || submitAttempted),
      shouldDirty: true,
    });
  };

  const onValidSubmit = async (data: ContactFormValues) => {
    setSubmitError(null);
    setSubmitting(true);

    const chosenTitle = activePlanTitle;
    const phoneCheck = validatePhoneForCountry(
      data.phone,
      selectedCountry,
      isAr
    );

    const result = await sendContactEmail({
      name: data.name.trim(),
      email: data.email.trim(),
      phone: phoneCheck.normalized,
      countryName: isAr ? selectedCountry.nameAr : selectedCountry.nameEn,
      dialCode: selectedCountry.dialCode,
      company: data.company.trim() || undefined,
      planId: activePlan.id,
      planNumber: activePlan.num,
      planTitleAr: activePlan.titleAr,
      planTitleEn: activePlan.titleEn,
      priceText: activePlanPriceText,
      currency,
      duration: isAr ? activePlan.durationAr : activePlan.durationEn,
      features: isAr ? activePlan.featuresAr : activePlan.featuresEn,
      timeline: data.timeline || undefined,
      message: data.message.trim(),
      source: standalonePage
        ? 'Contact Page (/contact)'
        : 'Home Page (لنتحدث معاً)',
      honey: data.honey,
    });

    setSubmitting(false);

    if (result.ok) {
      setSubmittedState({
        planName: chosenTitle,
        inquiryNumber: result.inquiryNumber,
        needsActivation: result.needsActivation,
      });
      removeStorage(STORAGE_KEYS.contactDraft);
      reset(EMPTY_CONTACT_FORM);
      setTimeout(() => setSubmittedState(null), 12000);
    } else {
      setSubmitError({
        message:
          result.error ||
          (isAr
            ? 'تعذّر الإرسال التلقائي حالياً. يمكنك إرسال الطلب مباشرة إلى البريد الإلكتروني.'
            : 'Automatic delivery could not complete. Please send directly via email.'),
        mailto: result.mailtoFallback,
      });
    }
  };

  const activeCurrencyOption =
    CURRENCY_OPTIONS.find((c) => c.code === currency) || CURRENCY_OPTIONS[0];

  return (
    <section
      id="contact"
      dir={isAr ? 'rtl' : 'ltr'}
      className={`relative w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 transition-colors duration-200 overflow-x-clip ${
        standalonePage
          ? 'bg-transparent pt-2 sm:pt-4 pb-16 sm:pb-24'
          : isDark
          ? 'bg-black text-[#f1f1ef] py-12 sm:py-24'
          : 'bg-[#FAF4E6] text-[#161619] py-12 sm:py-24'
      }`}
    >
      <div
        className={`relative mx-auto ${
          standalonePage ? 'max-w-[1440px]' : 'max-w-6xl'
        }`}
      >
        {/* ================================================================ */}
        {/* 1. EDITORIAL HEADER + CURRENCY SWITCHER                          */}
        {/* ================================================================ */}
        <div
          className={`flex flex-col lg:flex-row justify-between gap-6 ${
            standalonePage
              ? 'lg:items-center mb-6 sm:mb-8 pb-4 border-b ' +
                (isDark ? 'border-white/[0.08]' : 'border-[#161619]/[0.08]')
              : 'lg:items-end mb-10 sm:mb-12'
          }`}
        >
          {standalonePage ? (
            <div className="flex flex-wrap items-center gap-2.5">
              <Sparkles size={15} className="text-[#f05246] shrink-0" />
              <p
                className={`${
                  isAr ? 'font-cairo font-bold' : 'font-mono font-bold'
                } text-sm sm:text-base ${
                  isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                }`}
              >
                {isAr
                  ? 'الباقات والأسعار التقديرية — اختر العملة والباقة المناسبة'
                  : 'Service Packages & Estimated Pricing — Pick Currency & Scope'}
              </p>
            </div>
          ) : (
            <div className="max-w-3xl">
              <SectionEyebrow
                label={isAr ? '07 / لنتحدث معاً' : "07 / LET'S TALK TOGETHER"}
                isDark={isDark}
                isAr={isAr}
              />

              <h2
                className={`${
                  isAr ? 'font-cairo font-black' : 'font-sans font-black'
                } text-[36px] sm:text-[48px] lg:text-[54px] leading-[1.12] tracking-tight mb-4 ${
                  isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                }`}
              >
                {isAr ? (
                  <>
                    لنتحدث عن{' '}
                    <span className="relative inline-block pb-1">
                      <span className="relative z-10 text-[#f05246]">مشروعك القادم</span>
                      <BrushUnderline thick />
                    </span>
                  </>
                ) : (
                  <>
                    LET&apos;S TALK ABOUT{' '}
                    <span className="relative inline-block pb-1">
                      <span className="relative z-10 text-[#f05246]">YOUR NEXT PROJECT</span>
                      <BrushUnderline thick />
                    </span>
                  </>
                )}
              </h2>

              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-sans'
                } text-[15px] sm:text-[17px] leading-relaxed max-w-2xl ${
                  isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
                }`}
              >
                {isAr
                  ? 'اختر الخدمة والباقة التقديرية المناسبة لمشروعك من القائمة أدناه، ثم أرسل تفاصيلك عبر النموذج مباشرة.'
                  : 'Select the service package and starting rate that matches your scope below, then send your brief directly.'}
              </p>
            </div>
          )}

          {/* Right/End Controls: Currency Toggle */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              ref={currencyPickerRef}
              dir="ltr"
              className={`relative inline-flex items-center gap-1 p-1 border ${
                isDark
                  ? 'bg-[#121217] border-white/[0.08]'
                  : 'bg-[#f2e9d6] border-[#161619]/[0.08]'
              }`}
            >
              {PRIMARY_CURRENCIES.map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => {
                    setCurrency(unit);
                    setCurrencyMenuOpen(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 font-mono text-xs font-extrabold transition-colors cursor-pointer ${
                    currency === unit
                      ? 'bg-[#f05246] text-white'
                      : isDark
                      ? 'text-[#b8b8b2] hover:text-white'
                      : 'text-[#4e4a42] hover:text-[#161619]'
                  }`}
                >
                  {unit === 'SAR' && (
                    <SaudiRiyal
                      size={13}
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  )}
                  <span>{unit === 'USD' ? '$ USD' : unit}</span>
                </button>
              ))}

              {/* Styled All-Countries Currency Dropdown */}
              <button
                type="button"
                onClick={() => setCurrencyMenuOpen((prev) => !prev)}
                aria-expanded={currencyMenuOpen}
                aria-label={isAr ? 'اختر عملة بلدك' : 'Select currency'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-xs font-bold transition-colors cursor-pointer ${
                  !PRIMARY_CURRENCIES.includes(currency)
                    ? 'bg-[#f05246] text-white'
                    : isDark
                    ? 'text-[#b8b8b2] hover:text-white'
                    : 'text-[#4e4a42] hover:text-[#161619]'
                }`}
              >
                <Globe size={13} aria-hidden="true" />
                <span>
                  {!PRIMARY_CURRENCIES.includes(currency)
                    ? activeCurrencyOption.code
                    : isAr
                    ? 'أخرى'
                    : 'More'}
                </span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-150 ${
                    currencyMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {currencyMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.14 }}
                    dir={isAr ? 'rtl' : 'ltr'}
                    className={`absolute top-full mt-1.5 end-0 z-50 w-60 sm:w-64 border flex flex-col ${
                      isDark
                        ? 'bg-[#0d0d11] border-white/25'
                        : 'bg-[#fffdf8] border-[#161619]/25'
                    }`}
                  >
                    {/* Search Bar Inside Currency/Country Dropdown */}
                    <div
                      className={`p-2 border-b flex items-center gap-2 shrink-0 ${
                        isDark
                          ? 'border-white/10 bg-[#14141a]'
                          : 'border-[#161619]/10 bg-[#f2e9d6]/70'
                      }`}
                    >
                      <Search
                        size={13}
                        className="text-[#f05246] shrink-0"
                        aria-hidden="true"
                      />
                      <input
                        ref={currencySearchInputRef}
                        type="text"
                        value={currencySearch}
                        onChange={(e) => setCurrencySearch(e.target.value)}
                        placeholder={
                          isAr
                            ? 'ابحث عن الدولة أو العملة...'
                            : 'Search country or currency...'
                        }
                        className={`flex-1 min-w-0 bg-transparent text-xs outline-none ${
                          isDark
                            ? 'text-[#f1f1ef] placeholder:text-white/40'
                            : 'text-[#161619] placeholder:text-[#7c7467]'
                        }`}
                      />
                      {currencySearch && (
                        <button
                          type="button"
                          onClick={() => setCurrencySearch('')}
                          aria-label={isAr ? 'مسح البحث' : 'Clear search'}
                          className="text-xs opacity-60 hover:opacity-100 cursor-pointer"
                        >
                          <X size={12} />
                        </button>
                      )}
                    </div>

                    {/* Bounded Scrollable List */}
                    <div className="max-h-40 overflow-y-auto">
                      {filteredCurrencies.length === 0 ? (
                        <p
                          className={`px-3 py-4 text-center text-[11px] ${
                            isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                          }`}
                        >
                          {isAr
                            ? 'لا توجد عملة مطابقة للبحث'
                            : 'No matching currency found'}
                        </p>
                      ) : (
                        filteredCurrencies.map((opt) => {
                          const isCurrent = opt.code === currency;
                          return (
                            <button
                              key={opt.code}
                              type="button"
                              onClick={() => {
                                setCurrency(opt.code);
                                setCurrencyMenuOpen(false);
                                setCurrencySearch('');
                              }}
                              className={`w-full px-3 py-2 text-start text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'bg-[#f05246] text-white font-bold'
                                  : isDark
                                  ? 'text-[#e5e5e0] hover:bg-white/[0.06]'
                                  : 'text-[#161619] hover:bg-[#f2e9d6]'
                              }`}
                            >
                              <span className={isAr ? 'font-cairo truncate' : 'font-sans truncate'}>
                                {isAr ? opt.labelAr : opt.labelEn}
                              </span>
                              <span className="font-mono text-[10px] opacity-80 shrink-0">
                                {opt.code}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>

                    {/* Distinct Bottom Cap Bar */}
                    <div
                      className={`px-3 py-1.5 border-t flex items-center justify-between text-[10px] font-mono shrink-0 ${
                        isDark
                          ? 'border-white/15 bg-[#14141a] text-[#a3a39d]'
                          : 'border-[#161619]/15 bg-[#f2e9d6]/70 text-[#5c574e]'
                      }`}
                    >
                      <span>
                        {filteredCurrencies.length} {isAr ? 'عملة' : 'currencies'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCurrencyMenuOpen(false)}
                        className="text-[#f05246] font-bold hover:underline cursor-pointer"
                      >
                        {isAr ? 'إغلاق' : 'Close'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* 2. INTERACTIVE SERVICE PRICING TIERS                             */}
        {/* ================================================================ */}
        <div id="pricing-plans" className="mb-10 sm:mb-12 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {SERVICE_PRICING_PLANS.map((plan, index) => {
              const isSelected = currentPlanId === plan.id;
              const isFeatured = Boolean(plan.popular);
              const priceLabel = getPlanRawPrice(plan, currency, isAr);
              const features = isAr ? plan.featuresAr : plan.featuresEn;

              return (
                <motion.button
                  key={plan.id}
                  type="button"
                  onClick={() => handleSelectPlan(plan.id)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group relative flex flex-col justify-between text-start px-5 pb-5 sm:px-6 sm:pb-6 pt-6 sm:pt-7 transition-colors duration-200 cursor-pointer border ${
                    isSelected
                      ? isDark
                        ? 'bg-[#1a1618] border-[#f05246] ring-1 ring-[#f05246]'
                        : 'bg-[#ebe0c8] border-[#f05246] ring-1 ring-[#f05246]'
                      : isFeatured
                      ? isDark
                        ? 'bg-[#171317] border-[#f05246]/65 border-t-2 border-t-[#f05246] hover:border-[#f05246] hover:bg-[#1e181e]'
                        : 'bg-[#f6e8d7] border-[#f05246]/65 border-t-2 border-t-[#f05246] hover:border-[#f05246] hover:bg-[#efe0cb]'
                      : isDark
                      ? 'bg-[#121217] border-white/[0.08] hover:border-white/25 hover:bg-[#17171f]'
                      : 'bg-[#f2e9d6] border-[#161619]/[0.08] hover:border-[#161619]/25 hover:bg-[#ebe0c8]'
                  }`}
                >
                  {/* Prominent Floating Top Badge for Best Choice / Landing Page */}
                  {isFeatured && (
                    <div className="pointer-events-none absolute -top-3.5 inset-x-3 flex justify-center z-10">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10.5px] sm:text-[11px] font-extrabold tracking-wide whitespace-nowrap border ${
                          isAr ? 'font-cairo' : 'font-mono'
                        } ${
                          isDark
                            ? 'bg-[#f05246] text-white border-[#161619]'
                            : 'bg-[#f05246] text-white border-[#FAF4E6]'
                        }`}
                      >
                        <Sparkles size={11} className="shrink-0" aria-hidden="true" />
                        <span>
                          {isAr
                            ? plan.popularBadgeAr || 'أفضل اختيار · الأكثر استخداماً'
                            : plan.popularBadgeEn || 'BEST CHOICE · MOST POPULAR'}
                        </span>
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs font-bold text-[#f05246]">
                        {plan.num}
                      </span>

                      {isSelected ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#f05246] text-white text-[11px] font-bold">
                          <Check size={12} />
                          <span>{isAr ? 'مختارة' : 'SELECTED'}</span>
                        </span>
                      ) : isFeatured ? (
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10.5px] font-bold ${
                            isDark
                              ? 'bg-[#f05246]/15 text-[#ff867c]'
                              : 'bg-[#161619] text-white'
                          }`}
                        >
                          <span>{isAr ? 'توصية سريعة' : 'TOP PICK'}</span>
                        </span>
                      ) : null}
                    </div>

                    <h3
                      className={`${
                        isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                      } text-lg sm:text-[19px] leading-snug mb-2 ${
                        isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                      }`}
                    >
                      {isAr ? plan.titleAr : plan.titleEn}
                    </h3>

                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mb-3">
                      <span
                        className={`font-mono font-extrabold text-2xl sm:text-[28px] tracking-tight ${
                          isSelected
                            ? 'text-[#f05246]'
                            : isDark
                            ? 'text-white'
                            : 'text-[#161619]'
                        }`}
                      >
                        <PriceValue
                          value={priceLabel}
                          currency={currency}
                          isCustom={plan.isCustomPrice}
                        />
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11.5px] ${
                          isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                        }`}
                      >
                        <Clock size={12} className="text-[#f05246]" />
                        <span>{isAr ? plan.durationAr : plan.durationEn}</span>
                      </span>
                    </div>

                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-sans'
                      } text-[12.5px] sm:text-[13px] leading-relaxed mb-4 ${
                        isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
                      }`}
                    >
                      {isAr ? plan.summaryAr : plan.summaryEn}
                    </p>

                    <div
                      className={`pt-3.5 border-t space-y-2 mb-5 ${
                        isDark ? 'border-white/[0.07]' : 'border-[#161619]/[0.08]'
                      }`}
                    >
                      {features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2">
                          <Check
                            size={14}
                            className="text-[#f05246] shrink-0 mt-0.5"
                          />
                          <span
                            className={`${
                              isAr ? 'font-cairo' : 'font-sans'
                            } text-[12px] leading-snug ${
                              isDark ? 'text-[#dadad4]' : 'text-[#2a2722]'
                            }`}
                          >
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`w-full py-2 px-3 text-center text-xs font-bold transition-colors ${
                      isSelected
                        ? 'bg-[#f05246] text-white'
                        : isDark
                        ? 'bg-black/45 text-[#f1f1ef] group-hover:bg-[#f05246] group-hover:text-white'
                        : 'bg-[#FAF4E6] text-[#161619] group-hover:bg-[#f05246] group-hover:text-white'
                    }`}
                  >
                    {isSelected
                      ? isAr
                        ? '✓ تم اختيار هذه الباقة'
                        : '✓ Selected Package'
                      : isAr
                      ? 'اختيار هذه الباقة'
                      : 'Select This Plan'}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* ================================================================ */}
        {/* 3. EQUAL-HEIGHT CONTACT SUMMARY + INTERACTIVE BRIEF FORM         */}
        {/* ================================================================ */}
        <div
          id="contact-brief-panel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
        >
          {/* Column 1: Detailed Plan Summary + Compact Contact Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 h-full">
            {/* Detailed Selected Plan Card matching Form height */}
            <div
              className={`flex-1 p-5 sm:p-6 border-s-4 border-[#f05246] flex flex-col justify-between gap-4 ${
                isDark ? 'bg-[#121217]' : 'bg-[#f2e9d6]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={`text-[10.5px] font-mono uppercase tracking-wider font-semibold ${
                        isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                      }`}
                    >
                      {isAr ? 'الباقة المختارة حالياً' : 'SELECTED TIER'}
                    </p>
                    {activePlan.popular && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#f05246]/15 text-[#f05246] text-[10px] font-bold">
                        <Sparkles size={10} />
                        <span>{isAr ? 'أفضل اختيار' : 'BEST CHOICE'}</span>
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs font-bold text-[#f05246]">
                    #{activePlan.num}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-3 mb-2.5">
                  <h3
                    className={`${
                      isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                    } text-lg sm:text-xl ${
                      isDark ? 'text-white' : 'text-[#161619]'
                    }`}
                  >
                    {activePlanTitle}
                  </h3>
                  <span className="font-mono font-extrabold text-xl sm:text-2xl text-[#f05246] shrink-0">
                    <PriceValue
                      value={activePlanPriceRaw}
                      currency={currency}
                      isCustom={activePlan.isCustomPrice}
                    />
                  </span>
                </div>

                <p
                  className={`${
                    isAr ? 'font-cairo' : 'font-sans'
                  } text-xs sm:text-[13px] leading-relaxed mb-4 ${
                    isDark ? 'text-[#c4c4be]' : 'text-[#4e4a42]'
                  }`}
                >
                  {isAr ? activePlan.summaryAr : activePlan.summaryEn}
                </p>

                <div
                  className={`pt-3.5 border-t space-y-2 ${
                    isDark ? 'border-white/[0.08]' : 'border-[#161619]/[0.08]'
                  }`}
                >
                  {(isAr ? activePlan.featuresAr : activePlan.featuresEn).map(
                    (feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <Check
                          size={14}
                          className="text-[#f05246] shrink-0 mt-0.5"
                        />
                        <span
                          className={`${
                            isAr ? 'font-cairo' : 'font-sans'
                          } text-xs leading-snug ${
                            isDark ? 'text-[#e5e5e0]' : 'text-[#2a2722]'
                          }`}
                        >
                          {feature}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div
                className={`pt-3 border-t flex items-center justify-between gap-2 text-[11.5px] ${
                  isDark
                    ? 'border-white/[0.08] text-[#a3a39d]'
                    : 'border-[#161619]/[0.08] text-[#5c574e]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Clock size={12} className="text-[#f05246]" />
                  <span>
                    {isAr
                      ? `المدة التقديرية: ${activePlan.durationAr}`
                      : `Est. timeline: ${activePlan.durationEn}`}
                  </span>
                </span>
              </div>
            </div>

            {/* Compact Unified Contact Card (WhatsApp + Email + Location) */}
            <div
              className={`p-4 sm:p-5 space-y-3 border ${
                isDark
                  ? 'bg-[#121217] border-white/[0.06]'
                  : 'bg-[#f2e9d6] border-[#161619]/[0.07]'
              }`}
            >
              {/* 1. WhatsApp Row */}
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`size-9 flex items-center justify-center shrink-0 ${
                      isDark
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : 'bg-emerald-600/15 text-emerald-800'
                    }`}
                  >
                    <FaWhatsapp size={17} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[10.5px] font-mono uppercase tracking-wider ${
                        isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                      }`}
                    >
                      {isAr ? 'واتساب' : 'WhatsApp'}
                    </p>
                    <p
                      dir="ltr"
                      className={`text-[13px] font-mono font-bold truncate ${
                        isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                      }`}
                    >
                      {PERSONAL_INFO.whatsapp}
                    </p>
                  </div>
                </div>

                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-3 py-1.5 inline-flex items-center gap-1 text-[11.5px] font-bold transition-colors shrink-0 ${
                    isDark
                      ? 'bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/35'
                      : 'bg-emerald-600/15 text-emerald-900 hover:bg-emerald-600/25'
                  }`}
                >
                  <span>{isAr ? 'مراسلة' : 'Chat'}</span>
                  {isAr ? <ArrowUpLeft size={12} /> : <ArrowUpRight size={12} />}
                </a>
              </div>

              <div
                className={`h-px w-full ${
                  isDark ? 'bg-white/[0.08]' : 'bg-[#161619]/[0.08]'
                }`}
              />

              {/* 2. Email Row */}
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="size-9 bg-[#f05246]/12 flex items-center justify-center text-[#f05246] shrink-0">
                    <Mail size={16} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[10.5px] font-mono uppercase tracking-wider ${
                        isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                      }`}
                    >
                      {isAr ? 'البريد' : 'Email'}
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                        `Project Inquiry (${activePlanTitle} - ${activePlanPriceText})`
                      )}`}
                      className={`block truncate text-[12.5px] sm:text-[13px] font-mono font-semibold hover:text-[#f05246] transition-colors ${
                        isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                      }`}
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title={isAr ? 'نسخ البريد' : 'Copy email'}
                  className={`p-2 text-xs transition-colors cursor-pointer shrink-0 ${
                    copiedEmail
                      ? isDark
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-emerald-500/15 text-emerald-700'
                      : isDark
                      ? 'bg-black/45 hover:bg-[#f05246] text-[#cecec9] hover:text-white'
                      : 'bg-[#FAF4E6] hover:bg-[#f05246] text-[#2a2722] hover:text-white'
                  }`}
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div
                className={`h-px w-full ${
                  isDark ? 'bg-white/[0.08]' : 'bg-[#161619]/[0.08]'
                }`}
              />

              {/* 3. Location Row (Aligned identically underneath WhatsApp & Email) */}
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="size-9 bg-[#f05246]/12 flex items-center justify-center text-[#f05246] shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[10.5px] font-mono uppercase tracking-wider ${
                        isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                      }`}
                    >
                      {isAr ? 'الموقع' : 'Location'}
                    </p>
                    <p
                      className={`text-[12px] sm:text-[12.5px] font-medium leading-snug ${
                        isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                      }`}
                    >
                      {isAr
                        ? 'القاهرة، مصر • متاح عن بُعد • متاح أي وقت'
                        : 'Cairo, Egypt • Remote • Always Available'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Unified Horizontal Social Strip: Stack Overflow + GitHub + LinkedIn */}
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  href: stackOverflowUrl,
                  label: 'Stack Overflow',
                  Icon: SiStackoverflow,
                  iconClass: 'text-[#f48024]',
                },
                {
                  href: githubUrl,
                  label: 'GitHub',
                  Icon: FaGithub,
                  iconClass: isDark ? 'text-[#f1f1ef]' : 'text-[#161619]',
                },
                {
                  href: linkedinUrl,
                  label: 'LinkedIn',
                  Icon: FaLinkedin,
                  iconClass: 'text-[#0a66c2]',
                },
              ].map(({ href, label, Icon, iconClass }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`h-10 px-2 flex items-center justify-center gap-1.5 text-[10.5px] sm:text-[11px] font-mono font-semibold transition-colors border active:border-white active:ring-2 active:ring-white ${
                    isDark
                      ? 'bg-[#121217] border-white/[0.06] hover:border-[#f05246] hover:bg-[#17171f] text-[#f1f1ef]'
                      : 'bg-[#f2e9d6] border-[#161619]/[0.07] hover:border-[#f05246] hover:bg-[#ebe0c8] text-[#161619]'
                  }`}
                >
                  <Icon size={13} className={`${iconClass} shrink-0`} />
                  <span className="truncate">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Interactive Project Brief Form (Submit-Only Validation) */}
          <div className="lg:col-span-7 flex">
            <div
              className={`w-full h-full relative p-4 sm:p-8 flex flex-col justify-between ${
                isDark ? 'bg-[#121217]' : 'bg-[#f2e9d6]'
              }`}
            >
              <div>
                <div className="flex flex-col gap-3 mb-5">
                  <div>
                    <h3
                      className={`${
                        isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                      } text-[18px] sm:text-2xl leading-snug ${
                        isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                      }`}
                    >
                      {isAr
                        ? 'أرسل تفاصيل فكرتك ولنبدأ العمل'
                        : "Share your idea & let's build"}
                    </h3>
                  </div>

                  {/* Quick Inline Plan Switcher Pills (Unified full-width row underneath heading on mobile & desktop) */}
                  <div className="grid grid-cols-4 gap-1.5 sm:gap-2 w-full pt-2.5">
                    {SERVICE_PRICING_PLANS.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => handleSelectPlan(plan.id)}
                        className={`relative px-1 min-[380px]:px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] min-[380px]:text-[10.5px] sm:text-xs font-semibold whitespace-nowrap text-center transition-colors cursor-pointer ${
                          currentPlanId === plan.id
                            ? 'bg-[#f05246] text-white'
                            : isDark
                            ? 'bg-black/45 text-[#b8b8b2] hover:text-white'
                            : 'bg-[#FAF4E6] text-[#4e4a42] hover:text-[#161619]'
                        }`}
                      >
                        {plan.popular && (
                          <span
                            className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 py-px text-[8px] sm:text-[9px] font-extrabold leading-tight whitespace-nowrap border border-[#f05246] ${
                              isAr ? 'font-cairo' : 'font-mono'
                            } bg-[#161619] text-white`}
                          >
                            {isAr ? 'أفضل اختيار' : 'BEST'}
                          </span>
                        )}
                        <span className="block truncate">
                          {getShortPlanPillLabel(plan, isAr)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={handleRhfSubmit(onValidSubmit)}
                  noValidate
                  className="space-y-4"
                >
                  {/* Anti-spam honeypot & hidden RHF timeline registration */}
                  <input
                    type="text"
                    {...register('honey')}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />
                  <input type="hidden" {...timelineField} />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Field */}
                    <div>
                      <label
                        className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                          isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                        }`}
                      >
                        {isAr ? 'الاسم الكريم *' : 'Your Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        {...nameField}
                        placeholder={isAr ? 'مثال: أحمد محمد' : 'e.g. John Doe'}
                        aria-invalid={showError('name')}
                        className={`w-full h-11 px-4 text-sm border transition-colors outline-none ${
                          showError('name')
                            ? 'border-[#f05246]'
                            : 'border-transparent focus:border-[#f05246]'
                        } ${
                          isDark
                            ? 'bg-black/45 text-[#f1f1ef] placeholder:text-white/35'
                            : 'bg-[#FAF4E6] text-[#161619] placeholder:text-[#8c8476]'
                        }`}
                      />
                      {showError('name') && (
                        <p className="mt-1 text-[11px] font-medium text-[#f05246]">
                          {errors.name?.message}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label
                        className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                          isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                        }`}
                      >
                        {isAr ? 'البريد الإلكتروني *' : 'Your Email *'}
                      </label>
                      <input
                        type="email"
                        dir="ltr"
                        required
                        {...emailField}
                        placeholder="name@company.com"
                        aria-invalid={showError('email')}
                        className={`w-full h-11 px-4 text-sm border font-mono transition-colors outline-none ${
                          showError('email')
                            ? 'border-[#f05246]'
                            : 'border-transparent focus:border-[#f05246]'
                        } ${
                          isDark
                            ? 'bg-black/45 text-[#f1f1ef] placeholder:text-white/35'
                            : 'bg-[#FAF4E6] text-[#161619] placeholder:text-[#8c8476]'
                        }`}
                      />
                      {showError('email') && (
                        <p className="mt-1 text-[11px] font-medium text-[#f05246]">
                          {errors.email?.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Styled Site-Native Country Dropdown + Placeholder-Only Phone Validation */}
                  <div>
                    <label
                      className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                        isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                      }`}
                    >
                      {isAr ? 'رقم الهاتف / الواتساب *' : 'Phone / WhatsApp *'}
                    </label>

                    <div
                      ref={countryPickerRef}
                      className={`relative flex items-stretch border transition-colors ${
                        showError('phone')
                          ? 'border-[#f05246]'
                          : countryMenuOpen
                          ? 'border-[#f05246]'
                          : isDark
                          ? 'border-white/[0.08] focus-within:border-[#f05246]'
                          : 'border-[#161619]/[0.12] focus-within:border-[#f05246]'
                      } ${isDark ? 'bg-black/45' : 'bg-[#FAF4E6]'}`}
                    >
                      {/* Site-Native Country Dropdown Trigger */}
                      <button
                        type="button"
                        onClick={() => setCountryMenuOpen((prev) => !prev)}
                        aria-expanded={countryMenuOpen}
                        aria-label={
                          isAr ? 'اختر كود الدولة' : 'Select country code'
                        }
                        className={`h-11 px-3 inline-flex items-center gap-2 shrink-0 border-e transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-[#16161c] hover:bg-[#1e1e26] border-white/[0.08] text-[#f1f1ef]'
                            : 'bg-[#ebe0c8] hover:bg-[#e1d4b8] border-[#161619]/[0.1] text-[#161619]'
                        }`}
                      >
                        <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-[#f05246]/15 text-[#f05246]">
                          {selectedCountry.iso}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono text-xs sm:text-[13px] font-bold"
                        >
                          {selectedCountry.dialCode}
                        </span>
                        <ChevronDown
                          size={13}
                          className={`opacity-70 transition-transform duration-150 ${
                            countryMenuOpen ? 'rotate-180 text-[#f05246]' : ''
                          }`}
                        />
                      </button>

                      {/* Phone Number Input with Dynamic Placeholder */}
                      <input
                        type="tel"
                        inputMode="numeric"
                        dir={watchedPhone ? 'ltr' : isAr ? 'rtl' : 'ltr'}
                        required
                        maxLength={maxPhoneDigits}
                        ref={phoneField.ref}
                        name={phoneField.name}
                        onBlur={phoneField.onBlur}
                        value={watchedPhone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        placeholder={
                          isAr
                            ? selectedCountry.placeholderAr
                            : selectedCountry.placeholderEn
                        }
                        aria-invalid={showError('phone')}
                        className={`flex-1 min-w-0 h-11 px-3.5 text-sm font-mono bg-transparent outline-none ${
                          isAr ? 'text-right placeholder:text-right' : 'text-left'
                        } ${
                          isDark
                            ? 'text-[#f1f1ef] placeholder:text-white/35 placeholder:text-xs'
                            : 'text-[#161619] placeholder:text-[#7c7467] placeholder:text-xs'
                        }`}
                      />

                      {/* Styled Compact & Searchable Dropdown Panel */}
                      <AnimatePresence>
                        {countryMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.14 }}
                            className={`absolute top-full mt-1.5 start-0 z-50 w-60 sm:w-64 border flex flex-col ${
                              isDark
                                ? 'bg-[#0d0d11] border-white/25'
                                : 'bg-[#fffdf8] border-[#161619]/25'
                            }`}
                          >
                            {/* Search Bar Inside Country Dropdown */}
                            <div
                              className={`p-2 border-b flex items-center gap-2 shrink-0 ${
                                isDark
                                  ? 'border-white/10 bg-[#14141a]'
                                  : 'border-[#161619]/10 bg-[#f2e9d6]/70'
                              }`}
                            >
                              <Search
                                size={13}
                                className="text-[#f05246] shrink-0"
                                aria-hidden="true"
                              />
                              <input
                                ref={countrySearchInputRef}
                                type="text"
                                value={countrySearch}
                                onChange={(e) => setCountrySearch(e.target.value)}
                                placeholder={
                                  isAr
                                    ? 'ابحث باسم الدولة أو الكود...'
                                    : 'Search country or +code...'
                                }
                                className={`flex-1 min-w-0 bg-transparent text-xs outline-none ${
                                  isDark
                                    ? 'text-[#f1f1ef] placeholder:text-white/40'
                                    : 'text-[#161619] placeholder:text-[#7c7467]'
                                }`}
                              />
                              {countrySearch && (
                                <button
                                  type="button"
                                  onClick={() => setCountrySearch('')}
                                  aria-label={isAr ? 'مسح البحث' : 'Clear search'}
                                  className="text-xs opacity-60 hover:opacity-100 cursor-pointer"
                                >
                                  <X size={12} />
                                </button>
                              )}
                            </div>

                            {/* Bounded Scrollable List */}
                            <div className="max-h-40 overflow-y-auto">
                              {filteredCountries.length === 0 ? (
                                <p
                                  className={`px-3 py-4 text-center text-[11px] ${
                                    isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                                  }`}
                                >
                                  {isAr
                                    ? 'لا توجد دولة مطابقة للبحث'
                                    : 'No matching country found'}
                                </p>
                              ) : (
                                filteredCountries.map((country) => {
                                  const isCurrent = country.iso === countryIso;
                                  return (
                                    <button
                                      key={country.iso}
                                      type="button"
                                      onClick={() => {
                                        setCountryIso(country.iso);
                                        setCountryMenuOpen(false);
                                        setCountrySearch('');
                                        setValue('phone', '', {
                                          shouldValidate: false,
                                          shouldTouch: false,
                                        });
                                      }}
                                      className={`w-full px-3 py-2 text-start flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                                        isCurrent
                                          ? 'bg-[#f05246] text-white font-bold'
                                          : isDark
                                          ? 'text-[#e5e5e0] hover:bg-white/[0.06]'
                                          : 'text-[#161619] hover:bg-[#f2e9d6]'
                                      }`}
                                    >
                                      <span className="flex items-center gap-2 min-w-0">
                                        <span
                                          className={`px-1.5 py-0.5 font-mono text-[9.5px] font-bold shrink-0 ${
                                            isCurrent
                                              ? 'bg-white/20 text-white'
                                              : 'bg-[#f05246]/15 text-[#f05246]'
                                          }`}
                                        >
                                          {country.iso}
                                        </span>
                                        <span
                                          className={`truncate ${
                                            isAr ? 'font-cairo' : 'font-sans'
                                          }`}
                                        >
                                          {isAr ? country.nameAr : country.nameEn}
                                        </span>
                                      </span>
                                      <span
                                        dir="ltr"
                                        className="font-mono text-[10.5px] font-semibold opacity-85 shrink-0"
                                      >
                                        {country.dialCode}
                                      </span>
                                    </button>
                                  );
                                })
                              )}
                            </div>

                            {/* Distinct Bottom Cap Bar */}
                            <div
                              className={`px-3 py-1.5 border-t flex items-center justify-between text-[10px] font-mono shrink-0 ${
                                isDark
                                  ? 'border-white/15 bg-[#14141a] text-[#a3a39d]'
                                  : 'border-[#161619]/15 bg-[#f2e9d6]/70 text-[#5c574e]'
                              }`}
                            >
                              <span>
                                {filteredCountries.length} {isAr ? 'دولة' : 'countries'}
                              </span>
                              <button
                                type="button"
                                onClick={() => setCountryMenuOpen(false)}
                                className="text-[#f05246] font-bold hover:underline cursor-pointer"
                              >
                                {isAr ? 'إغلاق' : 'Close'}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {showError('phone') && (
                      <p className="mt-1 text-[11px] font-medium text-[#f05246]">
                        {errors.phone?.message}
                      </p>
                    )}
                  </div>

                  {/* Optional Company & Timeline Selections */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                          isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                        }`}
                      >
                        {isAr
                          ? 'الشركة / العلامة التجارية (اختياري)'
                          : 'Company / Brand (Optional)'}
                      </label>
                      <input
                        type="text"
                        {...companyField}
                        placeholder={
                          isAr ? 'مثال: شركة النخبة للتجارة' : 'e.g. Acme Co.'
                        }
                        className={`w-full h-11 px-4 text-sm border border-transparent focus:border-[#f05246] transition-colors outline-none ${
                          isDark
                            ? 'bg-black/45 text-[#f1f1ef] placeholder:text-white/35'
                            : 'bg-[#FAF4E6] text-[#161619] placeholder:text-[#8c8476]'
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                          isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                        }`}
                      >
                        {isAr
                          ? 'التوقيت المفضل للتسليم'
                          : 'Preferred Timeline'}
                      </label>
                      <div className="grid grid-cols-3 gap-1.5 h-11">
                        {TIMELINE_OPTIONS.map((opt) => {
                          const val = isAr ? opt.valueAr : opt.valueEn;
                          const isChosen =
                            watchedTimeline === opt.valueAr ||
                            watchedTimeline === opt.valueEn;
                          return (
                            <button
                              key={opt.valueEn}
                              type="button"
                              onClick={() =>
                                setValue('timeline', isChosen ? '' : val, {
                                  shouldDirty: true,
                                })
                              }
                              className={`px-1.5 text-[10px] sm:text-[10.5px] font-semibold leading-tight text-center transition-colors cursor-pointer ${
                                isChosen
                                  ? 'bg-[#f05246] text-white'
                                  : isDark
                                  ? 'bg-black/45 text-[#b8b8b2] hover:text-white'
                                  : 'bg-[#FAF4E6] text-[#4e4a42] hover:text-[#161619]'
                              }`}
                            >
                              {val}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Project Brief Textarea */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        className={`block text-xs font-mono uppercase tracking-wider ${
                          isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                        }`}
                      >
                        {isAr
                          ? 'نبذة مختصرة عن المشروع *'
                          : 'Short Project Brief *'}
                      </label>
                      <span
                        className={`text-[10.5px] font-mono ${
                          briefWordCount >= MIN_BRIEF_WORDS
                            ? isDark
                              ? 'text-emerald-400'
                              : 'text-emerald-700'
                            : isDark
                            ? 'text-[#a3a39d]'
                            : 'text-[#5c574e]'
                        }`}
                      >
                        {briefWordCount} / {MIN_BRIEF_WORDS}{' '}
                        {isAr ? 'كلمات' : 'words'}
                      </span>
                    </div>

                    <textarea
                      rows={4}
                      required
                      {...messageField}
                      placeholder={
                        isAr
                          ? 'اكتب نبذة مختصرة لا تقل عن 5 كلمات حول المشروع أو المطلوب تنفيذه...'
                          : 'Write a short brief (at least 5 words) about your project or scope...'
                      }
                      aria-invalid={showError('message')}
                      className={`w-full p-4 text-sm border transition-colors outline-none resize-none ${
                        showError('message')
                          ? 'border-[#f05246]'
                          : 'border-transparent focus:border-[#f05246]'
                      } ${
                        isDark
                          ? 'bg-black/45 text-[#f1f1ef] placeholder:text-white/35'
                          : 'bg-[#FAF4E6] text-[#161619] placeholder:text-[#8c8476]'
                      }`}
                    />
                    {showError('message') && (
                      <p className="mt-1 text-[11px] font-medium text-[#f05246]">
                        {errors.message?.message}
                      </p>
                    )}
                  </div>

                  {/* Selected Package & Data Recap Banner (sent verbatim in the email) */}
                  <div
                    className={`px-3.5 py-2.5 border flex flex-wrap items-center justify-between gap-2 text-xs ${
                      isDark
                        ? 'bg-black/40 border-white/[0.08] text-[#e5e5e0]'
                        : 'bg-[#FAF4E6] border-[#161619]/[0.1] text-[#161619]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="px-1.5 py-0.5 font-mono text-[10px] font-bold bg-[#f05246] text-white shrink-0">
                        #{activePlan.num}
                      </span>
                      <span className="font-semibold truncate">
                        {activePlanTitle}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-[#f05246] shrink-0">
                      {activePlanPriceText} •{' '}
                      {isAr ? activePlan.durationAr : activePlan.durationEn}
                    </span>
                  </div>

                  {/* Confirmation / Error Feedback Banners */}
                  {submittedState && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-3.5 flex items-start gap-2.5 text-xs sm:text-sm font-medium ${
                        isDark
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-emerald-500/10 text-emerald-700'
                      }`}
                    >
                      <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                      <span>
                        {submittedState.needsActivation
                          ? isAr
                            ? `تم استلام طلبك رقم #${submittedState.inquiryNumber} لباقة «${submittedState.planName}» وتوجيه رسالة التفعيل لأول مرة إلى ${PERSONAL_INFO.email}.`
                            : `Request #${submittedState.inquiryNumber} for "${submittedState.planName}" queued and first-time activation sent to ${PERSONAL_INFO.email}.`
                          : isAr
                          ? `تم إرسال طلبك رقم #${submittedState.inquiryNumber} لباقة «${submittedState.planName}» بنجاح إلى البريد الإلكتروني! سأتواصل معك في أقرب وقت.`
                          : `Request #${submittedState.inquiryNumber} for "${submittedState.planName}" sent to ${PERSONAL_INFO.email}! I'll get back to you soon.`}
                      </span>
                    </motion.div>
                  )}

                  {submitError && (
                    <div
                      className={`p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs sm:text-sm font-medium ${
                        isDark
                          ? 'bg-red-500/15 text-red-300'
                          : 'bg-red-500/10 text-red-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <AlertCircle size={18} className="shrink-0" />
                        <span>{submitError.message}</span>
                      </div>
                      <a
                        href={submitError.mailto}
                        className="px-3 py-1.5 bg-[#f05246] text-white font-bold text-xs shrink-0 text-center"
                      >
                        {isAr ? 'إرسال بالبريد مباشرة' : 'Open Email App'}
                      </a>
                    </div>
                  )}

                  {/* Full-Width Primary Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`w-full h-12 sm:h-[52px] flex items-center justify-center gap-2 font-bold text-sm sm:text-[15px] bg-[#f05246] hover:bg-[#dc4438] text-white border border-transparent active:border-white active:ring-2 active:ring-white transition-colors duration-200 cursor-pointer ${
                        submitting ? 'opacity-70 cursor-not-allowed' : ''
                      }`}
                    >
                      {submitting ? (
                        <span className="inline-block size-5 border-2 border-black/40 border-t-black rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send size={16} />
                          <span className={isAr ? 'font-cairo' : 'font-sans'}>
                            {isAr ? 'إرسال الطلب الآن' : 'Send Request Now'}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeContactSection;
