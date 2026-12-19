// Same Brevo HTTP API the SVRA ticket system uses (api.brevo.com over 443)
const BREVO_URL = process.env.MAIL_API_URL || 'https://api.brevo.com/v3/smtp/email'

export async function sendOtpEmail(to: string, code: string, minutes: number): Promise<boolean> {
  const apiKey = process.env.MAIL_API_KEY
  if (!apiKey) return false
  const from = process.env.MAIL_FROM || 'noreply@svragroup.com'
  const spaced = `${code.slice(0, 3)} ${code.slice(3)}`

  const text = `Your SVRA Properties sign-in code is ${spaced}.

It expires in ${minutes} minutes and can be used once.

If you did not try to sign in, you can ignore this email. Your account is safe, and nobody can sign in without this code.

SVRA Properties`

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Your SVRA Properties sign-in code</title></head>
<body style="margin:0;padding:0;background:#f4f6f8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">Your sign-in code is ${spaced}. It expires in ${minutes} minutes.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f8;padding:32px 12px;"><tr><td align="center">
<table role="presentation" width="480" cellpadding="0" cellspacing="0" style="max-width:480px;width:100%;background:#ffffff;border-radius:16px;border:1px solid #e5e9ee;">
<tr><td style="padding:32px 32px 8px;"><span style="font-size:18px;font-weight:700;color:#0f766e;">SVRA Properties</span></td></tr>
<tr><td style="padding:8px 32px 0;"><h1 style="margin:0;font-size:22px;line-height:1.3;color:#111827;">Your sign-in code</h1>
<p style="margin:12px 0 0;font-size:15px;line-height:1.6;color:#4b5563;">Enter this code to finish signing in to your dashboard.</p></td></tr>
<tr><td align="center" style="padding:24px 32px;"><div style="background:#f0fdfa;border:1px solid #99f6e4;border-radius:12px;padding:20px 12px;font-family:'SFMono-Regular',Menlo,Consolas,monospace;font-size:40px;font-weight:700;letter-spacing:10px;color:#0f766e;text-align:center;">${code}</div></td></tr>
<tr><td style="padding:0 32px 28px;"><p style="margin:0;font-size:14px;line-height:1.6;color:#4b5563;">This code expires in <strong>${minutes} minutes</strong> and works once. For your security, never share it with anyone.</p>
<p style="margin:12px 0 0;font-size:14px;line-height:1.6;color:#6b7280;">Didn&#8217;t request this? You can safely ignore this email. Nobody can sign in without the code.</p></td></tr>
<tr><td style="border-top:1px solid #e5e9ee;padding:16px 32px;"><p style="margin:0;font-size:12px;color:#9ca3af;">Sent by SVRA Properties &middot; svraproperties.com</p></td></tr>
</table></td></tr></table></body></html>`

  try {
    const res = await fetch(BREVO_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'api-key': apiKey },
      body: JSON.stringify({
        sender: { name: 'SVRA Properties', email: from },
        to: [{ email: to }],
        subject: `${spaced} is your SVRA Properties sign-in code`,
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
