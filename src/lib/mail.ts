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

async function send(to: string, subject: string, text: string, replyTo?: string, label = 'email'): Promise<void> {
  const t = getTransporter()

  if (!t) {
    // Dev fallback — no SMTP configured.
    console.info(
      `\n📧 [${label} — SMTP not configured, logging only]\nTo: ${to}\nReply-To: ${replyTo ?? '—'}\nSubject: ${subject}\n\n${text}\n`,
    )
    return
  }

  await t.sendMail({
    from: `"Direct Pc Fix" <${SMTP_USER}>`,
    to,
    replyTo,
    subject,
    text,
  })
}

export async function sendEnquiryEmail({ subject, text, replyTo }: MailInput): Promise<void> {
  const to = ENQUIRY_TO || SMTP_USER || 'directpcfix@gmail.com'
  await send(to, subject, text, replyTo, 'enquiry email')
}

export type CustomerConfirmationInput = {
  to: string
  subject: string
  text: string
}

export async function sendCustomerConfirmationEmail({ to, subject, text }: CustomerConfirmationInput): Promise<void> {
  await send(to, subject, text, ENQUIRY_TO || SMTP_USER || 'directpcfix@gmail.com', 'customer confirmation email')
}
