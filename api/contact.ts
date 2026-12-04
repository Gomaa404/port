const RECIPIENT_EMAIL = 'abdallahgomaa.dev@gmail.com';

interface ContactApiPayload {
  inquiryNumber?: string;
  name?: string;
  email?: string;
  phone?: string;
  countryName?: string;
  dialCode?: string;
  company?: string;
  planId?: string;
  planNumber?: string;
  planTitleAr?: string;
  planTitleEn?: string;
  priceText?: string;
  currency?: string;
  duration?: string;
  features?: string[];
  timeline?: string;
  message?: string;
  source?: string;
  honey?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateServerPayload(body: ContactApiPayload): string | null {
  const hasAnyInput = [
    body.name,
    body.email,
    body.phone,
    body.company,
    body.message,
  ].some((value) => (value || '').trim().length > 0);

  if (!hasAnyInput) {
    return 'At least one contact field or detail is required.';
  }
  return null;
}

function buildNumberedHtml(body: ContactApiPayload, inquiryNo: string): string {
  const featuresList = (body.features || [])
    .map((f, idx) => `${idx + 1}. ${escapeHtml(f)}`)
    .join('<br/>');

  const cleanPhone = (body.phone || '').trim();
  const rows: Array<[string, string]> = [
    ['1. رقم الطلب (Inquiry #)', escapeHtml(inquiryNo)],
    ['2. الاسم (Client Name)', escapeHtml((body.name || '').trim() || 'غير محدد')],
    ['3. البريد الإلكتروني (Email)', escapeHtml((body.email || '').trim() || 'غير محدد')],
    [
      '4. الهاتف / واتساب (Phone)',
      cleanPhone
        ? `${escapeHtml(cleanPhone)}${body.countryName ? ` (${escapeHtml(body.countryName)})` : ''}`
        : 'غير محدد',
    ],
    [
      '5. الباقة المختارة (Selected Package)',
      `#${escapeHtml(body.planNumber || '01')} — ${escapeHtml(body.planTitleAr || '')} (${escapeHtml(body.planTitleEn || '')})`,
    ],
    [
      '6. السعر والعملة (Price & Currency)',
      `${escapeHtml(body.priceText || '')} (${escapeHtml(body.currency || 'SAR')}) — ${escapeHtml(body.duration || '')}`,
    ],
    ['7. مميزات الباقة (Plan Features)', featuresList || '-'],
    [
      '8. بيانات إضافية (Company & Timeline)',
      `الشركة: ${escapeHtml((body.company || '').trim() || 'غير محدد')} | التنفيذ: ${escapeHtml(body.timeline || 'حسب الباقة')}`,
    ],
    ['9. تفاصيل المشروع (Project Brief)', escapeHtml((body.message || '').trim() || 'غير محدد').replace(/\n/g, '<br/>')],
    ['10. المصدر (Source)', escapeHtml(body.source || 'Portfolio Website')],
  ];

  return `
    <div dir="rtl" style="font-family: 'Segoe UI', Tahoma, Arial, sans-serif; max-width: 680px; margin: 0 auto; background: #faf4e6; color: #161619; padding: 24px; border: 2px solid #f05246;">
      <h2 style="margin: 0 0 16px; color: #f05246;">طلب مشروع جديد — ${escapeHtml(inquiryNo)}</h2>
      <table style="width: 100%; border-collapse: collapse; background: #ffffff;">
        <tbody>
          ${rows
            .map(
              ([label, val]) => `
            <tr>
              <td style="padding: 10px 12px; border: 1px solid #e5dfd1; font-weight: 700; width: 38%; background: #f2e9d6;">${label}</td>
              <td style="padding: 10px 12px; border: 1px solid #e5dfd1;">${val}</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json().catch(() => null)) as ContactApiPayload | null;
    if (!body) {
      return Response.json({ ok: false, error: 'Invalid JSON payload' }, { status: 400 });
    }

    // Quietly accept honeypot bot submissions
    if (body.honey && body.honey.trim() !== '') {
      return Response.json({ ok: true, deliveredByServer: true, inquiryNumber: body.inquiryNumber || '#BOT' });
    }

    const validationError = validateServerPayload(body);
    if (validationError) {
      return Response.json({ ok: false, error: validationError }, { status: 400 });
    }

    const env =
      (
        globalThis as {
          process?: { env?: Record<string, string | undefined> };
        }
      ).process?.env ?? {};

    const inquiryNo = body.inquiryNumber || `AG-${Date.now().toString().slice(-6)}`;
    const recipient = env.CONTACT_RECIPIENT_EMAIL || RECIPIENT_EMAIL;
    const cleanEmail = (body.email || '').trim();
    const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
    const senderLabel =
      (body.name || '').trim() ||
      (body.company || '').trim() ||
      (body.phone || '').trim() ||
      cleanEmail ||
      'عميل جديد';
    const subject = `طلب ${inquiryNo} من ${senderLabel} — باقة #${body.planNumber || '01'}: ${body.planTitleAr || ''} (${body.priceText || ''})`;

    let deliveredByServer = false;

    // 1. Optional webhook / database notification integration
    const webhookUrl = env.CONTACT_WEBHOOK_URL || env.WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            inquiryNumber: inquiryNo,
            receivedAt: new Date().toISOString(),
            ...body,
          }),
        });
      } catch (err) {
        console.error('Contact webhook forwarding failed:', err);
      }
    }

    // 2. Resend transactional email delivery if configured in Vercel Env Vars
    const resendKey = env.RESEND_API_KEY;
    if (resendKey) {
      const resendResp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
          to: [recipient],
          ...(hasValidEmail ? { reply_to: cleanEmail } : {}),
          subject,
          html: buildNumberedHtml(body, inquiryNo),
        }),
      });

      if (!resendResp.ok) {
        const errBody = await resendResp.text().catch(() => '');
        console.error('Resend API delivery failed:', resendResp.status, errBody);
      } else {
        deliveredByServer = true;
      }
    }

    // 3. Web3Forms fallback if access key is configured
    const web3FormsKey = env.WEB3FORMS_ACCESS_KEY;
    if (!deliveredByServer && web3FormsKey) {
      const w3Resp = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: senderLabel,
          ...(hasValidEmail ? { replyto: cleanEmail } : {}),
          inquiryNumber: inquiryNo,
          package: `#${body.planNumber} - ${body.planTitleAr} (${body.priceText})`,
          phone: (body.phone || '').trim() || 'غير محدد',
          company: (body.company || '').trim() || 'غير محدد',
          timeline: body.timeline || 'حسب الباقة',
          message: (body.message || '').trim() || 'غير محدد',
        }),
      });

      if (w3Resp.ok) {
        deliveredByServer = true;
      } else {
        console.error('Web3Forms delivery failed:', w3Resp.status);
      }
    }

    return Response.json({
      ok: true,
      deliveredByServer,
      inquiryNumber: inquiryNo,
    });
  } catch (err) {
    console.error('Contact API handler error:', err);
    return Response.json(
      { ok: false, error: 'Failed to process contact request' },
      { status: 500 }
    );
  }
}
