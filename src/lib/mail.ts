import 'server-only'
import nodemailer from 'nodemailer'

/**
 * Sends transactional email via SMTP. When SMTP is not configured (e.g. local
 * dev) the message is logged to the server console instead of sent, so forms
 * still work end-to-end without credentials.
 */

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO } = process.env

const smtpConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS)

let transporter: nodemailer.Transporter | null = null
function getTransporter() {
  if (!smtpConfigured) return null
  if (!transporter) {
    const port = Number(SMTP_PORT || 465)
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  }
  return transporter
}

export type MailInput = {
  subject: string
  text: string
  replyTo?: string
}

export async function sendEnquiryEmail({ subject, text, replyTo }: MailInput): Promise<void> {
  const to = ENQUIRY_TO || SMTP_USER || 'directpcfix@gmail.com'
  const t = getTransporter()

  if (!t) {
    // Dev fallback — no SMTP configured.
    console.info(
      `\n📧 [enquiry email — SMTP not configured, logging only]\nTo: ${to}\nReply-To: ${replyTo ?? '—'}\nSubject: ${subject}\n\n${text}\n`,
    )
    return
  }

  await t.sendMail({
    from: `"Direct Pc Fix Website" <${SMTP_USER}>`,
    to,
    replyTo,
    subject,
    text,
  })
}
