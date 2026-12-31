import type { Metadata } from 'next';
import Link from 'next/link';
import { homeSetupService } from '@/data/home-setup-service';
import { siteUrl } from '@/lib/seo';

const canonical = new URL(homeSetupService.path, siteUrl).href;
export const metadata: Metadata = {
  title: homeSetupService.title,
  description: homeSetupService.description,
  // English-only service page: explicitly clear the bilingual root layout's alternatives.
  alternates: { canonical, languages: {} },
  robots: { index: true, follow: true },
  openGraph: { type: 'website', title: homeSetupService.title, description: homeSetupService.description,
    url: canonical, siteName: 'Living with Enough', locale: 'en_US',
    images: [{ url: new URL('/images/social.jpg', siteUrl).href }] },
  twitter: { card: 'summary_large_image', title: homeSetupService.title, description: homeSetupService.description,
    images: [new URL('/images/social.jpg', siteUrl).href] },
};

export default function HomeSetupService() {
  return <article className="prose page-shell">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/en/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Home setup service</span></nav>
    <p className="eyebrow">Living with Enough · Home setup service</p>
    <h1>Furnish your home in Japan, without buying too much.</h1>
    <p className="lead">Moving into a home in Japan comes with a long list: what to buy, what to rent, what to skip, and in what order things should arrive. Living with Enough helps you decide — by text only, at your pace. No phone calls, no video meetings, no one visiting your home.</p>
    <p>You send a floor plan, a few photos, and your budget. We reply with a clear plan: what to keep, what to buy, what to rent, and what not to buy at all.</p>

    <h2>How it works</h2>
    <ol>
      <li><strong>Tell us about your home.</strong> Send your floor plan (or room sizes), photos if you have them, your move-in date, how long you plan to stay, and your budget.</li>
      <li><strong>Receive your plan within 3 business days.</strong> A shortlist of furniture and appliances that fit your rooms, with sizes, prices, delivery times, and links — plus a delivery calendar so everything arrives in the right order.</li>
      <li><strong>Order in your own name.</strong> You buy directly from each shop. We never handle your money for furniture, and we tell you clearly when a link earns us a commission.</li>
    </ol>

    <h2>Plans</h2>
    <p><strong>Text Consultation — ¥9,800</strong><br/>A first look at your home: what you already have, what is missing, and a short priority list of about 10 items, with a buy / rent / skip comparison. Follow-up questions by text for 7 days. If you move to a larger plan, this fee is deducted in full.</p>
    <p><strong>Home Setup Plan — ¥49,800 and up</strong><br/>For a 1LDK–2LDK home, up to about 15 items: the full shortlist with sizes, prices, delivery times and alternatives; a check of doorways and elevator size against each piece; a delivery calendar; and step-by-step ordering notes you can follow yourself.</p>
    <p><em>Founding price: the first 3 bookings receive the Home Setup Plan for ¥24,800.</em></p>
    <p><strong>Setup + Move-Out Plan — ¥98,000 and up</strong><br/>Everything above, plus the exit plan for when you leave Japan: what to sell, store, give away, or dispose of, worked backwards from your move-out date, with the procedures and links for each item.</p>
    <p><em>Leaving Japan only? A Move-Out Plan on its own is ¥49,800 and up.</em></p>

    <h2>What this service does not include</h2>
    <p>To keep it simple and honest: no phone or video calls, no visits to your home, no ordering or paying on your behalf, and no negotiation with shops or movers by phone. If something goes wrong with a delivery, we draft the message for you to send. Final confirmation of sizes and delivery access always rests with the shop and delivery company.</p>

    <h2>About Living with Enough</h2>
    <p>Living with Enough is a small Japanese guide to furnishing a home with less: keep what works, let go of what doesn&apos;t, and choose only what earns its place. This service is the same idea, applied to your rooms — a calm second pair of eyes before you spend.</p>

    <h2>Start with a message</h2>
    <p>Send your floor plan or room sizes, your move-in (or move-out) date, how long you plan to stay, and your budget. We reply within 2 business days and tell you honestly whether we can help.</p>
    <p><a href={`mailto:${homeSetupService.email}`}>{homeSetupService.email}</a></p>
    <p>It helps to include:</p>
    <ul>
      <li>Move-in / move-out date:</li>
      <li>City and nearest station:</li>
      <li>Floor plan or room sizes (photo or sketch is fine):</li>
      <li>How long do you plan to stay in Japan?</li>
      <li>Who will live there (adults / children / pets)?</li>
      <li>Budget for furniture and appliances:</li>
      <li>What do you already own?</li>
      <li>Anything you especially want, or want to avoid?</li>
    </ul>
  </article>;
}
