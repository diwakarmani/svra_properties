import { devOutboxEnabled, keep } from './devOutbox.ts'
// Same Brevo HTTP API the SVRA ticket system uses (api.brevo.com over 443)
const BREVO_URL = process.env.MAIL_API_URL || 'https://api.brevo.com/v3/smtp/email'

export type OtpEmail = { subject: string; text: string; html: string }

const escape = (value: string) => value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export function otpEmail(to: string, code: string, minutes: number, year = new Date().getFullYear()): OtpEmail {
  const spaced = `${code.slice(0, 3)} ${code.slice(3)}`
  const address = escape(to)

  const text = `Your SVRA Properties sign-in code

${spaced}

Enter this code on the SVRA Properties sign-in page to continue as ${to}.
It expires in ${minutes} minutes and works once. SVRA will never ask you for this code by phone, chat or email.

Didn't request this? You can ignore this email. Nobody can sign in without the code, and nothing about your account has changed.

SVRA Properties, part of SVRA Tech
This is a service message about your sign-in, so it has no unsubscribe.
(c) ${year} SVRA Tech Private Ltd. All rights reserved.`

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>Your SVRA Properties sign-in code</title></head>
<body style="margin:0;padding:0;background:#f3f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#111827;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${spaced} is your sign-in code. It expires in ${minutes} minutes.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f5f7;padding:32px 12px;"><tr><td align="center">
<table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;">
<tr><td style="padding:0 4px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="width:36px;height:36px;border-radius:10px;background:#0f766e;color:#ffffff;font-size:16px;font-weight:800;text-align:center;vertical-align:middle;">S</td>
<td style="padding-left:10px;"><div style="font-size:16px;font-weight:700;color:#0f172a;">SVRA Properties</div><div style="font-size:12px;color:#64748b;">by SVRA Tech</div></td>
</tr></table></td></tr>
<tr><td style="background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;padding:32px;">
<h1 style="margin:0;font-size:22px;line-height:1.3;color:#0f172a;">Your sign-in code</h1>
<p style="margin:10px 0 0;font-size:15px;line-height:1.6;color:#475569;">Enter this code on the SVRA Properties sign-in page to continue as <strong style="color:#0f172a;">${address}</strong>.</p>
<div style="margin:24px 0;background:#f0fdfa;border:1px solid #99f6e4;border-radius:12px;padding:20px 12px;text-align:center;font-family:'SFMono-Regular',Menlo,Consolas,monospace;font-size:36px;font-weight:700;letter-spacing:8px;color:#0f766e;">${spaced}</div>
<p style="margin:0;font-size:14px;line-height:1.6;color:#475569;">This code expires in <strong style="color:#0f172a;">${minutes} minutes</strong> and works once. SVRA will never ask you for this code by phone, chat or email.</p>
<p style="margin:16px 0 0;padding-top:16px;border-top:1px solid #e2e8f0;font-size:13px;line-height:1.6;color:#64748b;">Didn&#8217;t request this? You can ignore this email. Nobody can sign in without the code, and nothing about your account has changed.</p>
</td></tr>
<tr><td style="padding:16px 4px 0;font-size:12px;line-height:1.6;color:#94a3b8;">
<p style="margin:0;">One SVRA profile works across every SVRA product.</p>
<p style="margin:6px 0 0;">This is a service message about your sign-in, so it has no unsubscribe.</p>
<p style="margin:6px 0 0;">&copy; ${year} SVRA Tech Private Ltd. All rights reserved. &middot; svraproperties.com</p>
</td></tr>
</table></td></tr></table></body></html>`

  return { subject: `${spaced} is your SVRA Properties sign-in code`, text, html }
}

export async function sendOtpEmail(to: string, code: string, minutes: number): Promise<boolean> {
  const email = otpEmail(to, code, minutes)
  if (devOutboxEnabled()) {
    keep(to, email)
    return true
  }
  const apiKey = process.env.MAIL_API_KEY
  if (!apiKey) return false
  const from = process.env.MAIL_FROM || 'noreply@svragroup.com'
  const { subject, text, html } = email

  try {
    const res = await fetch(BREVO_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'api-key': apiKey },
      body: JSON.stringify({
        sender: { name: 'SVRA Properties', email: from },
        to: [{ email: to }],
        subject,
        htmlContent: html,
        textContent: text,
        tags: ['otp'],
      }),
      signal: AbortSignal.timeout(15_000),
    })
    if (!res.ok) console.error('OTP email failed', res.status, await res.text().catch(() => ''))
    return res.ok
  } catch (e) {
    console.error('OTP email error', e instanceof Error ? e.message : e)
    return false
  }
}
