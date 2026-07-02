import type { Metadata } from 'next'
import { getSiteSettings } from '../../../lib/data'
import { PageHeader } from '../../../components/PageHeader'
import { buildMetadata } from '../../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'How Direct Pc Fix collects, uses and protects your personal information.',
  path: '/privacy',
  noindex: true,
})

export default async function PrivacyPage() {
  const settings = await getSiteSettings()
  const updated = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle={`Last updated ${updated}`}
        crumbs={[{ name: 'Privacy', path: '/privacy' }]}
      />

      <section className="container-page py-16 lg:py-20">
        <div className="prose-body mx-auto max-w-3xl text-ink-700">
          <p>
            This policy explains how {settings.businessName || 'Direct Pc Fix'} ("we", "us") collects and uses
            your personal information when you use our website or our computer repair services. We are the
            data controller for the information we hold about you.
          </p>

          <h2>Information we collect</h2>
          <ul>
            <li>Contact details you provide via our forms — name, phone number and email address.</li>
            <li>Details about your enquiry — the device, service or care plan you're interested in, and any message you send.</li>
            <li>Basic technical information such as the page you contacted us from and your browser type.</li>
          </ul>

          <h2>How we use your information</h2>
          <ul>
            <li>To respond to your enquiry, provide a quote and arrange your repair or appointment.</li>
            <li>To deliver and manage the services or care plan you request.</li>
            <li>To keep records of work carried out and to comply with our legal obligations.</li>
          </ul>
          <p>
            We rely on your consent and on our legitimate interest in running our business to process this
            information. We will never sell your data.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiry and customer records for as long as necessary to provide our services and to meet
            legal and accounting requirements, after which they are securely deleted.
          </p>

          <h2>Sharing your information</h2>
          <p>
            We do not share your personal information with third parties except where necessary to provide our
            services (for example, our email provider) or where required by law.
          </p>

          <h2>Your rights</h2>
          <p>
            You have the right to access, correct or delete the personal information we hold about you, and to
            object to or restrict its processing. To exercise any of these rights, contact us using the details
            below. You may also complain to the Information Commissioner's Office (ICO).
          </p>

          <h2>Contact us</h2>
          <p>
            {settings.businessName || 'Direct Pc Fix'}<br />
            {settings.street}, {settings.locality}, {settings.region} {settings.postalCode}<br />
            Phone: <a href={`tel:${settings.phoneE164 || ''}`}>{settings.phone}</a><br />
            Email: <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </p>

          <p className="text-sm text-ink-500">
            This is a general template provided as a starting point and should be reviewed to ensure it accurately
            reflects your data practices and legal obligations.
          </p>
        </div>
      </section>
    </>
  )
}
