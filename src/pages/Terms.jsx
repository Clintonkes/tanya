import { Link } from 'react-router-dom';
import LegalPage from '@/components/LegalPage';
import { site } from '@/config/site';

const sections = [
  {
    id: 'about',
    title: 'About these terms',
    body: (
      <p>
        These terms cover your use of this website, run by {site.legalName} of {site.address.city}, Texas. Work on your property is governed by the written quote or service
        agreement you accept, which takes precedence over anything on this site.
      </p>
    ),
  },
  {
    id: 'quotes',
    title: 'Quotes and information on this site',
    body: (
      <>
        <p>
          Service descriptions, seasonal timing, plan inclusions and advice in our field notes are general information. They are not a quote and may not suit every property.
          Prices are given only in a written quote after we have looked at the property.
        </p>
        <p>Sending a quote request does not create a contract or reserve a service day. A booking is confirmed only when you accept a written quote and we confirm a start date.</p>
      </>
    ),
  },
  {
    id: 'scheduling',
    title: 'Scheduling and weather',
    body: (
      <p>
        Lawn work depends on the weather and ground conditions. We may move a visit to the next suitable day to avoid rutting wet turf or working in severe weather, and we
        will let you know when we do.
      </p>
    ),
  },
  {
    id: 'access',
    title: 'Property access and hazards',
    body: (
      <ul>
        <li>You agree to give our crews safe access on scheduled days, and to tell us about pets, gate codes and hazards.</li>
        <li>Please flag sprinkler heads, low-voltage lighting, invisible pet fences and other shallow lines before aeration or bed work.</li>
        <li>Please keep pets indoors and pick up toys, hoses and pet waste before mowing days.</li>
        <li>You are responsible for meeting HOA rules and the City of Fort Worth watering schedule for irrigation you control.</li>
      </ul>
    ),
  },
  {
    id: 'guarantee',
    title: 'Satisfaction guarantee',
    body: (
      <p>
        If something on a visit isn’t right, tell us within 48 hours and we will come back and fix it. The full guarantee terms are written into your service agreement.
      </p>
    ),
  },
  {
    id: 'billing',
    title: 'Billing and cancellation',
    body: (
      <p>
        Weekly service is invoiced monthly for completed visits. One-off jobs are invoiced on completion. Payment terms appear on each invoice. Ongoing service can be
        cancelled with written notice as set out in your agreement.
      </p>
    ),
  },
  {
    id: 'site-use',
    title: 'Using this website',
    body: (
      <p>
        Content on this site, including text, the Tanya M name and logo, is owned by {site.legalName} or used with permission. Photographs are representative stock images
        used under the Pexels license. Please don’t copy site content for commercial use without permission.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <p>
        This website is provided as is. As far as the law allows, {site.legalName} is not liable for losses arising from use of information on this site. Nothing in these
        terms limits liability that cannot be limited under Texas law.
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing law and changes',
    body: (
      <p>
        These terms are governed by the laws of the State of Texas, with venue in Tarrant County. We may update them from time to time, and the date at the top shows the
        latest version. Questions? <Link to="/contact">Contact us</Link>.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of service"
      seoTitle="Terms of Service"
      description="Terms for using the Tanya M LLC website, and how quotes, scheduling, property access and billing work."
      updated="2026-12-06"
      sections={sections}
      other={{ href: '/privacy', label: 'Read the privacy policy' }}
    />
  );
}
