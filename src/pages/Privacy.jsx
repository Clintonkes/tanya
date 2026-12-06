import { Link } from 'react-router-dom';
import LegalPage from '@/components/LegalPage';
import { site } from '@/config/site';

const a = site.address;

const sections = [
  {
    id: 'summary',
    title: 'The short version',
    body: (
      <p>
        {site.legalName} (“Tanya M”, “we”) collects only the information you choose to send us through this website, by email or by phone. We use it to reply to you and
        to quote, schedule and carry out lawn care work. We do not sell your information, and this site does not use advertising or cross-site tracking cookies.
      </p>
    ),
  },
  {
    id: 'collect',
    title: 'What we collect',
    body: (
      <>
        <h3>Quote requests</h3>
        <p>
          Your name, email, phone number and property address, plus the services you are interested in, your lawn size and grass type, property details, gate and pet notes,
          scheduling preferences and anything else you add.
        </p>
        <h3>Contact messages</h3>
        <p>Your name, how you would like us to reply (email or phone), the reason you are writing and your message.</p>
        <h3>Technical information</h3>
        <p>
          Our hosting provider may keep standard server logs, such as IP address, browser type and pages requested, for security and reliability. Fonts load from Google
          Fonts, which receives your IP address when your browser requests them. Photographs are served from this website.
        </p>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use it',
    body: (
      <ul>
        <li>To reply to your enquiry and arrange a walk-through of the property.</li>
        <li>To prepare quotes, schedule visits and invoice for work you approve.</li>
        <li>To send visit notes about your property and confirmations of your requests.</li>
        <li>To keep the records required for tax, insurance and legal purposes.</li>
      </ul>
    ),
  },
  {
    id: 'storage',
    title: 'Browser storage and cookies',
    body: (
      <p>
        This site saves a few small values in your browser’s local storage: whether you dismissed the announcement bar, your cookie-notice choice, and an unfinished quote
        request so you can pick up where you left off. They stay on your device and are not used to track you. You can clear them at any time in your browser settings.
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: (
      <>
        <p>We share information only with service providers who help us run the business, and only as much as they need:</p>
        <ul>
          <li>Website and form hosting, including the database that stores form submissions.</li>
          <li>An email delivery provider, to send confirmations and replies.</li>
          <li>Accounting and payment providers, if you become a client.</li>
        </ul>
        <p>We may also disclose information where the law requires it.</p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: <p>Enquiries that do not lead to work are deleted within 24 months. Client records are kept as long as the work requires and as tax and legal rules require.</p>,
  },
  {
    id: 'rights',
    title: 'Your choices',
    body: (
      <p>
        You can ask what information we hold about you, and ask us to correct or delete it, subject to records we must keep by law. Texas residents may have additional rights
        under the Texas Data Privacy and Security Act where it applies. Use the contact details below to make a request.
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: <p>This site is for adults arranging services for a property. We do not knowingly collect information from children under 13.</p>,
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        {site.legalName}, {a.street}, {a.city}, {a.region} {a.postal}. Phone <a href={site.phoneHref}>{site.phoneDisplay}</a>, email{' '}
        <a href={site.emailHref}>{site.email}</a>, or use the <Link to="/contact">contact form</Link>.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      seoTitle="Privacy Policy"
      description="How Tanya M LLC collects, uses and protects information sent through this website, and the choices you have."
      updated="2026-12-06"
      sections={sections}
      other={{ href: '/terms', label: 'Read the terms of service' }}
    />
  );
}
