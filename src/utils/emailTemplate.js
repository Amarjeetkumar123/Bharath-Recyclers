const THEME = {
  background: '#f3f8f4',
  surface: '#ffffff',
  surfaceSoft: '#eef6ef',
  primary: '#22a559',
  primaryHover: '#1b8a49',
  accentGold: '#c9a227',
  textPrimary: '#0f1f17',
  textSecondary: '#2e4a3a',
  border: '#dbe7df',
}

const escapeHtml = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

export function buildEnquiryEmailHtml({
  brandName,
  tradeName,
  firstName,
  email,
  phone,
  subject,
  message,
  submittedAt,
  whatsappLink,
}) {
  const safeMessage = escapeHtml(message || 'No message provided.').replaceAll('\n', '<br />')

  return `
<div style="margin:0;padding:24px;background:${THEME.background};font-family:'DM Sans',Arial,sans-serif;color:${THEME.textPrimary};">
  <div style="max-width:700px;margin:0 auto;background:${THEME.surface};border:1px solid ${THEME.border};border-radius:20px;overflow:hidden;">
    <div style="padding:20px 24px;background:linear-gradient(135deg,${THEME.primary},${THEME.primaryHover});color:#ffffff;">
      <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;opacity:0.9;">New Website Enquiry</p>
      <h2 style="margin:8px 0 4px;font-size:24px;line-height:1.2;font-family:'Syne',Arial,sans-serif;">${escapeHtml(brandName)}</h2>
      <p style="margin:0;font-size:13px;opacity:0.9;">${escapeHtml(tradeName)}</p>
    </div>

    <div style="padding:22px 24px 8px;">
      <p style="margin:0 0 14px;font-size:15px;color:${THEME.textSecondary};">
        A new enquiry has been received from your contact form.
      </p>

      <table style="width:100%;border-collapse:separate;border-spacing:0 8px;">
        <tr>
          <td style="width:34%;padding:10px 12px;background:${THEME.surfaceSoft};border:1px solid ${THEME.border};border-radius:10px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:${THEME.textSecondary};">Name</td>
          <td style="padding:10px 12px;background:${THEME.surface};border:1px solid ${THEME.border};border-radius:10px;color:${THEME.textPrimary};font-weight:600;">${escapeHtml(
            firstName,
          )}</td>
        </tr>
        <tr>
          <td style="padding:10px 12px;background:${THEME.surfaceSoft};border:1px solid ${THEME.border};border-radius:10px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:${THEME.textSecondary};">Email</td>
          <td style="padding:10px 12px;background:${THEME.surface};border:1px solid ${THEME.border};border-radius:10px;color:${THEME.textPrimary};">
            <a href="mailto:${escapeHtml(email)}" style="color:${THEME.primaryHover};text-decoration:none;">${escapeHtml(email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 12px;background:${THEME.surfaceSoft};border:1px solid ${THEME.border};border-radius:10px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:${THEME.textSecondary};">Phone</td>
          <td style="padding:10px 12px;background:${THEME.surface};border:1px solid ${THEME.border};border-radius:10px;color:${THEME.textPrimary};">${escapeHtml(
            phone || 'Not provided',
          )}</td>
        </tr>
        <tr>
          <td style="padding:10px 12px;background:${THEME.surfaceSoft};border:1px solid ${THEME.border};border-radius:10px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:${THEME.textSecondary};">Subject</td>
          <td style="padding:10px 12px;background:${THEME.surface};border:1px solid ${THEME.border};border-radius:10px;color:${THEME.textPrimary};">${escapeHtml(
            subject,
          )}</td>
        </tr>
        <tr>
          <td style="padding:10px 12px;background:${THEME.surfaceSoft};border:1px solid ${THEME.border};border-radius:10px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:${THEME.textSecondary};">Submitted</td>
          <td style="padding:10px 12px;background:${THEME.surface};border:1px solid ${THEME.border};border-radius:10px;color:${THEME.textPrimary};">${escapeHtml(
            submittedAt,
          )}</td>
        </tr>
      </table>
    </div>

    <div style="margin:14px 24px 20px;padding:16px;background:${THEME.surfaceSoft};border:1px solid ${THEME.border};border-radius:14px;">
      <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:${THEME.textSecondary};">
        Message
      </p>
      <p style="margin:0;font-size:15px;line-height:1.6;color:${THEME.textPrimary};">${safeMessage}</p>
    </div>

    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 24px 24px;flex-wrap:wrap;">
      <a href="${escapeHtml(
        whatsappLink,
      )}" style="display:inline-block;padding:11px 18px;border-radius:999px;background:${THEME.primary};color:#ffffff;text-decoration:none;font-weight:700;">
        Open WhatsApp
      </a>
      <p style="margin:0;font-size:12px;color:${THEME.accentGold};letter-spacing:0.04em;">
        ${escapeHtml(brandName)} | Sustainability First
      </p>
    </div>
  </div>
</div>`
}

export function buildEnquiryEmailText({
  brandName,
  firstName,
  email,
  phone,
  subject,
  message,
  submittedAt,
}) {
  return [
    `New enquiry received - ${brandName}`,
    '',
    `Name: ${firstName}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    `Subject: ${subject}`,
    `Submitted: ${submittedAt}`,
    '',
    'Message:',
    message || 'No message provided.',
  ].join('\n')
}
