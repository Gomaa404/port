import { PERSONAL_INFO } from '../portfolioData';
import { STORAGE_KEYS, readStorage, writeStorage } from './preferences';

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  phone: string;
  countryName?: string;
  dialCode?: string;
  company?: string;
  planId: string;
  planNumber: string;
  planTitleAr: string;
  planTitleEn: string;
  priceText: string;
  currency: string;
  duration: string;
  features: string[];
  timeline?: string;
  message: string;
  source: string;
  honey?: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  inquiryNumber: string;
  needsActivation?: boolean;
  error?: string;
  mailtoFallback: string;
}

function generateInquiryNumber(): string {
  const prev = Number(readStorage(STORAGE_KEYS.inquiryCounter) || '0');
  const next = Number.isFinite(prev) && prev >= 0 ? prev + 1 : 1;
  writeStorage(STORAGE_KEYS.inquiryCounter, String(next));

  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `AG-${y}${m}${d}-${String(next).padStart(4, '0')}`;
}

function saveLocalInquiryRecord(
  inquiryNumber: string,
  payload: ContactSubmissionPayload
): void {
  try {
    const existingRaw = readStorage(STORAGE_KEYS.inquiryLog);
    const existing = existingRaw ? (JSON.parse(existingRaw) as unknown[]) : [];
    const entry = {
      inquiryNumber,
      createdAt: new Date().toISOString(),
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      planId: payload.planId,
      planNumber: payload.planNumber,
      planTitle: `${payload.planTitleAr} (${payload.planTitleEn})`,
      priceText: payload.priceText,
      currency: payload.currency,
      timeline: payload.timeline || 'حسب الباقة',
    };
    const nextLog = Array.isArray(existing) ? [entry, ...existing].slice(0, 20) : [entry];
    writeStorage(STORAGE_KEYS.inquiryLog, JSON.stringify(nextLog));
  } catch {
    // Ignore localStorage parse/quota errors
  }
}

export async function sendContactEmail(
  payload: ContactSubmissionPayload
): Promise<ContactSubmissionResult> {
  const recipient = PERSONAL_INFO.email;
  const inquiryNumber = generateInquiryNumber();
  const cleanName = payload.name.trim();
  const cleanEmail = payload.email.trim();
  const cleanPhone = payload.phone.trim();
  const cleanCompany = (payload.company || '').trim();
  const cleanMessage = payload.message.trim();
  const hasValidReplyEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
  const senderLabel = cleanName || cleanCompany || cleanPhone || cleanEmail || 'عميل جديد';

  const selectedPlanSummary = `#${payload.planNumber} — ${payload.planTitleAr} (${payload.planTitleEn})`;
  const priceSummary = `${payload.priceText} (${payload.currency}) | المدة: ${payload.duration}`;
  const featuresText = payload.features
    .map((feat, idx) => `${idx + 1}) ${feat}`)
    .join(' | ');

  const subject = `طلب #${inquiryNumber} من ${senderLabel} — باقة #${payload.planNumber}: ${payload.planTitleAr} (${payload.priceText})`;

  const bodyLines = [
    `1. رقم الطلب / Inquiry #: ${inquiryNumber}`,
    `2. الاسم / Name: ${cleanName || 'غير محدد'}`,
    `3. البريد / Email: ${cleanEmail || 'غير محدد'}`,
    `4. الهاتف / Phone: ${cleanPhone ? `${cleanPhone}${payload.countryName ? ` (${payload.countryName})` : ''}` : 'غير محدد'}`,
    `5. الباقة المختارة / Package: ${selectedPlanSummary}`,
    `6. السعر والعملة / Price: ${priceSummary}`,
    `7. مميزات الباقة / Features: ${featuresText}`,
    `8. الشركة والوقت / Company & Timeline: ${cleanCompany || 'غير محدد'} | ${payload.timeline || 'حسب الباقة'}`,
    `9. المصدر / Source: ${payload.source}`,
    '',
    '10. تفاصيل المشروع / Project Brief:',
    cleanMessage || 'غير محدد',
  ].join('\n');

  const mailtoFallback = `mailto:${recipient}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines)}`;

  // Ignore bot submissions quietly if honeypot field was filled
  if (payload.honey && payload.honey.trim() !== '') {
    return { ok: true, inquiryNumber, mailtoFallback };
  }

  // 1. Call Vercel Serverless Function (/api/contact) when deployed
  try {
    const apiRes = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        inquiryNumber,
        ...payload,
      }),
    });

    if (apiRes.ok) {
      const apiJson = await apiRes.json().catch(() => null);
      if (apiJson?.ok && apiJson?.deliveredByServer) {
        saveLocalInquiryRecord(inquiryNumber, payload);
        return { ok: true, inquiryNumber, mailtoFallback };
      }
    }
  } catch {
    // Expected on local static vite preview or when falling back to FormSubmit relay
  }

  // 2. Reliable Browser-Origin FormSubmit AJAX delivery with full numbered fields
  try {
    const formSubmitBody: Record<string, string> = {
      '1_Inquiry_Number': inquiryNumber,
      '2_Client_Name': cleanName || 'غير محدد',
      '3_Client_Email': cleanEmail || 'غير محدد',
      '4_Phone_WhatsApp': cleanPhone
        ? payload.countryName
          ? `${cleanPhone} (${payload.countryName})`
          : cleanPhone
        : 'غير محدد',
      '5_Selected_Plan': selectedPlanSummary,
      '6_Price_And_Currency': priceSummary,
      '7_Plan_Features': featuresText,
      '8_Company_Or_Brand': cleanCompany || 'غير محدد',
      '9_Preferred_Timeline': payload.timeline || 'حسب الباقة',
      '10_Project_Brief': cleanMessage || 'غير محدد',
      '11_Source_And_Date': `${payload.source} (${new Date().toISOString()})`,
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      _honey: payload.honey || '',
    };

    if (hasValidReplyEmail) {
      formSubmitBody._replyto = cleanEmail;
    }

    const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(formSubmitBody),
    });

    const data = await response.json().catch(() => ({}));
    const rawMsg = String(data?.message || '');
    const needsActivation = rawMsg.toLowerCase().includes('activation');

    if (
      response.ok &&
      (data?.success === true || data?.success === 'true' || needsActivation)
    ) {
      saveLocalInquiryRecord(inquiryNumber, payload);
      return { ok: true, inquiryNumber, needsActivation, mailtoFallback };
    }

    return {
      ok: false,
      inquiryNumber,
      needsActivation,
      error: rawMsg || `Request failed (${response.status})`,
      mailtoFallback,
    };
  } catch (err) {
    return {
      ok: false,
      inquiryNumber,
      error: err instanceof Error ? err.message : 'Network error',
      mailtoFallback,
    };
  }
}
