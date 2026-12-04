import { PERSONAL_INFO } from '../portfolioData';

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
  source: string;
  honey?: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  needsActivation?: boolean;
  error?: string;
  mailtoFallback: string;
}

export async function sendContactEmail(
  payload: ContactSubmissionPayload
): Promise<ContactSubmissionResult> {
  const recipient = PERSONAL_INFO.email;
  const subject = `رسالة جديدة من الموقع: ${payload.name} — ${payload.service}`;

  const bodyLines = [
    `الاسم / Name: ${payload.name}`,
    `البريد / Email: ${payload.email}`,
    payload.phone ? `الهاتف / Phone: ${payload.phone}` : '',
    payload.company ? `الشركة / Company: ${payload.company}` : '',
    `الخدمة المختارة / Service: ${payload.service}`,
    payload.budget ? `الميزانية / Budget: ${payload.budget}` : '',
    payload.timeline ? `المدة / Timeline: ${payload.timeline}` : '',
    `المصدر / Source: ${payload.source}`,
    '',
    'التفاصيل / Details:',
    payload.message,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoFallback = `mailto:${recipient}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines)}`;

  // Ignore bot submissions quietly if honeypot field was filled
  if (payload.honey && payload.honey.trim() !== '') {
    return { ok: true, mailtoFallback };
  }

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        phone: payload.phone || 'غير محدد',
        company: payload.company || 'غير محدد',
        service: payload.service,
        budget: payload.budget || 'حسب الباقة المختارة',
        timeline: payload.timeline || 'غير محدد',
        message: payload.message,
        source: payload.source,
        _subject: subject,
        _replyto: payload.email,
        _template: 'table',
        _captcha: 'false',
        _honey: payload.honey || '',
      }),
    });

    const data = await response.json().catch(() => ({}));
    const rawMsg = String(data?.message || '');
    const needsActivation = rawMsg.toLowerCase().includes('activation');

    if (
      response.ok &&
      (data?.success === true || data?.success === 'true' || needsActivation)
    ) {
      return { ok: true, needsActivation, mailtoFallback };
    }

    return {
      ok: false,
      needsActivation,
      error: rawMsg || `Request failed (${response.status})`,
      mailtoFallback,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error',
      mailtoFallback,
    };
  }
}
